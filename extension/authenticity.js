// ── ShopShield AI · Site Authenticity & Anti-Phishing Content Script ───────
// Runs locally first to protect against clone/phishing e-commerce sites without
// sending normal browsing history to any server. Only confirms flagged sites
// against the ShopShield Edge API.
(function () {
  if (window.top !== window) return;

  const CHECK_API_URL = "https://shopshield.tguneev.workers.dev/api/check-site";

  const VERIFIED_BRANDS = [
    { brand: "Amazon India", token: "amazon", domains: ["amazon.in", "amazon.com"], primary: "https://www.amazon.in" },
    { brand: "Flipkart", token: "flipkart", domains: ["flipkart.com"], primary: "https://www.flipkart.com" },
    { brand: "Meesho", token: "meesho", domains: ["meesho.com"], primary: "https://www.meesho.com" },
    { brand: "Myntra", token: "myntra", domains: ["myntra.com"], primary: "https://www.myntra.com" },
    { brand: "Croma", token: "croma", domains: ["croma.com"], primary: "https://www.croma.com" },
    { brand: "Tata Cliq", token: "tatacliq", domains: ["tatacliq.com"], primary: "https://www.tatacliq.com" },
    { brand: "Ajio", token: "ajio", domains: ["ajio.com"], primary: "https://www.ajio.com" },
    { brand: "Nykaa", token: "nykaa", domains: ["nykaa.com", "nykaafashion.com", "nykaaman.com"], primary: "https://www.nykaa.com" },
    { brand: "Reliance Digital", token: "reliancedigital", domains: ["reliancedigital.in"], primary: "https://www.reliancedigital.in" },
    { brand: "Vijay Sales", token: "vijaysales", domains: ["vijaysales.com"], primary: "https://www.vijaysales.com" },
    { brand: "JioMart", token: "jiomart", domains: ["jiomart.com"], primary: "https://www.jiomart.com" },
    { brand: "Snapdeal", token: "snapdeal", domains: ["snapdeal.com"], primary: "https://www.snapdeal.com" },
    { brand: "FirstCry", token: "firstcry", domains: ["firstcry.com"], primary: "https://www.firstcry.com" },
    { brand: "BigBasket", token: "bigbasket", domains: ["bigbasket.com"], primary: "https://www.bigbasket.com" },
    { brand: "Blinkit", token: "blinkit", domains: ["blinkit.com"], primary: "https://blinkit.com" },
    { brand: "Zepto", token: "zepto", domains: ["zeptonow.com", "zepto.co.in"], primary: "https://www.zeptonow.com" },
    { brand: "Swiggy", token: "swiggy", domains: ["swiggy.com"], primary: "https://www.swiggy.com" },
    { brand: "Zomato", token: "zomato", domains: ["zomato.com"], primary: "https://www.zomato.com" },
    { brand: "Apple", token: "apple", domains: ["apple.com"], primary: "https://www.apple.com/in/" },
    { brand: "Samsung", token: "samsung", domains: ["samsung.com"], primary: "https://www.samsung.com/in/" },
    { brand: "OnePlus", token: "oneplus", domains: ["oneplus.in", "oneplus.com"], primary: "https://www.oneplus.in" },
    { brand: "Nike", token: "nike", domains: ["nike.com"], primary: "https://www.nike.com/in/" },
    { brand: "Adidas", token: "adidas", domains: ["adidas.co.in", "adidas.com"], primary: "https://www.adidas.co.in" },
    { brand: "Puma", token: "puma", domains: ["puma.com"], primary: "https://in.puma.com" }
  ];

  const HIGH_RISK_TLDS = new Set([
    "xyz", "top", "shop", "club", "vip", "icu", "buzz", "click",
    "tk", "ml", "ga", "cf", "gq", "zip", "mov", "loan",
    "online", "site", "store", "live", "monster", "cyou", "cfd", "sbs",
    "work", "rest", "cam", "lol", "quest", "bond"
  ]);

  const SCAM_KEYWORDS = [
    "sale", "offer", "deal", "mega", "bigbillion", "billion", "clearance",
    "discount", "flash", "loot", "cheap", "90off", "99rs", "secure",
    "verify", "login", "refund", "checkout", "payment", "upi", "reward",
    "festive", "diwali", "dhamaka"
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isSubdomainOrExact(host, domain) {
    return host === domain || host.endsWith("." + domain);
  }

  function normalizeHomoglyphs(input) {
    return input
      .toLowerCase()
      .replace(/0/g, "o")
      .replace(/1/g, "l")
      .replace(/3/g, "e")
      .replace(/4/g, "a")
      .replace(/5/g, "s")
      .replace(/8/g, "b")
      .replace(/rn/g, "m")
      .replace(/vv/g, "w")
      .replace(/[^a-z]/g, "");
  }

  function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    if (!m) return n;
    if (!n) return m;
    const dp = Array.from({ length: n + 1 }, (_, i) => i);
    for (let i = 1; i <= m; i++) {
      let prev = dp[0];
      dp[0] = i;
      for (let j = 1; j <= n; j++) {
        const temp = dp[j];
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
        prev = temp;
      }
    }
    return dp[n];
  }

  function getRegistrableParts(host) {
    const labels = host.split(".").filter(Boolean);
    if (labels.length < 2) return { sld: host, tld: "", labels };
    const lastTwo = labels.slice(-2).join(".");
    if (["co.in", "net.in", "org.in", "gen.in", "co.uk"].includes(lastTwo) && labels.length >= 3) {
      return { sld: labels[labels.length - 3], tld: lastTwo, labels };
    }
    return { sld: labels[labels.length - 2], tld: labels[labels.length - 1], labels };
  }

  function evaluateLocally() {
    const host = window.location.hostname.toLowerCase().replace(/^www\./, "");
    const protocol = window.location.protocol;
    const titleLower = (document.title || "").toLowerCase();

    // Ignore local dev pages
    if (host === "localhost" || host === "127.0.0.1" || !host.includes(".")) {
      return {
        hostname: host,
        protocol,
        verdict: "unknown",
        riskScore: 0,
        matchedBrand: null,
        officialDomain: null,
        reasons: ["Local or internal page."],
        recommendation: ""
      };
    }

    // 1. Official verified store exact match
    for (const entry of VERIFIED_BRANDS) {
      if (entry.domains.some((d) => isSubdomainOrExact(host, d))) {
        if (protocol !== "https:") {
          return {
            hostname: host,
            protocol,
            verdict: "suspicious",
            riskScore: 55,
            matchedBrand: entry.brand,
            officialDomain: entry.primary,
            reasons: [`Matches ${entry.brand} but connection is unencrypted HTTP.`],
            recommendation: `Switch to the secure HTTPS site: ${entry.primary}`
          };
        }
        return {
          hostname: host,
          protocol,
          verdict: "verified",
          riskScore: 0,
          matchedBrand: entry.brand,
          officialDomain: entry.primary,
          reasons: [`Verified official ${entry.brand} domain over HTTPS.`],
          recommendation: `Authentic ${entry.brand} store.`
        };
      }
    }

    const { sld, tld, labels } = getRegistrableParts(host);
    const fullNormalized = normalizeHomoglyphs(host.replace(/\./g, ""));
    const sldNormalized = normalizeHomoglyphs(sld);
    const reasons = [];
    let riskScore = 0;
    let matchedBrand = null;

    if (host.includes("xn--")) {
      riskScore += 55;
      reasons.push("Uses punycode characters (xn--), a common spoofed domain trick.");
    }

    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
      riskScore += 65;
      reasons.push("Uses a raw IP address instead of a legitimate store domain.");
    }

    for (const entry of VERIFIED_BRANDS) {
      const token = entry.token;
      const rawSldAlpha = sld.toLowerCase().replace(/[^a-z0-9]/g, "");

      if (host.includes(token) || (token.length >= 5 && fullNormalized.includes(token))) {
        matchedBrand = entry;
        const isHomoglyph = !host.includes(token) && fullNormalized.includes(token);
        riskScore += isHomoglyph ? 65 : 55;
        reasons.push(
          isHomoglyph
            ? `Lookalike character swap imitating "${entry.brand}" (${entry.domains[0]}).`
            : `Uses "${entry.brand}" inside an unofficial domain (official: ${entry.domains[0]}).`
        );
        break;
      }

      if (token.length >= 5 && Math.abs(sldNormalized.length - token.length) <= 2) {
        const dist = levenshtein(sldNormalized, token);
        if (dist > 0 && dist <= (token.length >= 7 ? 2 : 1)) {
          matchedBrand = entry;
          riskScore += 60;
          reasons.push(
            `Domain "${sld}" closely mimics official "${entry.brand}" domain "${entry.domains[0]}".`
          );
          break;
        }
      }

      if (token.length >= 5 && rawSldAlpha !== token && sldNormalized === token) {
        matchedBrand = entry;
        riskScore += 65;
        reasons.push(`Domain "${sld}" swaps digits/letters to imitate "${entry.brand}".`);
        break;
      }
    }

    const baseTld = tld.split(".").pop() || "";
    if (HIGH_RISK_TLDS.has(baseTld) && (matchedBrand || SCAM_KEYWORDS.some((w) => host.includes(w)))) {
      riskScore += matchedBrand ? 25 : 20;
      reasons.push(`Uses high-risk domain extension ".${tld}".`);
    }

    const hyphenCount = (host.match(/-/g) || []).length;
    if (hyphenCount >= 2 && (matchedBrand || SCAM_KEYWORDS.some((w) => host.includes(w)))) {
      riskScore += 18;
      reasons.push(`Multiple hyphens (${hyphenCount}) in hostname.`);
    }

    if (labels.length >= 4 && matchedBrand) {
      riskScore += 16;
      reasons.push("Deep subdomain chain used to disguise the real domain.");
    }

    const matchedScamWords = SCAM_KEYWORDS.filter((w) => host.includes(w));
    if (matchedScamWords.length >= 2) {
      riskScore += 22;
      reasons.push(`Hostname combines promotional keywords (${matchedScamWords.slice(0, 3).join(", ")}).`);
    } else if (matchedScamWords.length === 1 && matchedBrand) {
      riskScore += 15;
      reasons.push(`Combines brand name with "${matchedScamWords[0]}" on an unofficial domain.`);
    }

    if (!matchedBrand && titleLower) {
      for (const entry of VERIFIED_BRANDS) {
        if (entry.token.length >= 5 && titleLower.includes(entry.token)) {
          matchedBrand = entry;
          riskScore += 42;
          reasons.push(`Page title claims "${entry.brand}" on unrelated domain "${host}".`);
          break;
        }
      }
    }

    // Only treat HTTP as risky when paired with shopping/brand signals
    if (protocol !== "https:" && (riskScore > 0 || /shop|store|cart|checkout|buy|order/i.test(host + " " + titleLower))) {
      riskScore += 30;
      reasons.push("Unencrypted HTTP connection on a shopping page.");
    }

    // Check extreme scam discounts / prepaid-only cues only when already suspicious
    if (riskScore >= 18) {
      const sample = (document.body?.innerText || "").slice(0, 1200).toLowerCase();
      if (/\b(9[0-9]|8[5-9])\s*%\s*off\b|rs\.?\s*(99|199|299|499)\b.*(iphone|macbook|ps5|samsung|tv)/i.test(sample)) {
        riskScore += 20;
        reasons.push("Unrealistic deep-discount claims detected on an unverified site.");
      }
      if (/(only prepaid|no cod|cash on delivery not available|pay via upi only)/i.test(sample)) {
        riskScore += 15;
        reasons.push("Prepaid / UPI-only payment restriction on an unverified site.");
      }
    }

    riskScore = Math.min(100, riskScore);

    let verdict = "unknown";
    let recommendation = "Not on our verified retail list. Check the URL spelling before entering payment details.";

    if (riskScore >= 65) {
      verdict = "phishing_risk";
      recommendation = matchedBrand
        ? `High clone/phishing risk. Do not enter passwords or payments here. Use the official ${matchedBrand.brand} website.`
        : "High clone/phishing risk. Do not enter UPI PIN, card details or OTP on this site.";
    } else if (riskScore >= 35) {
      verdict = "suspicious";
      recommendation = matchedBrand
        ? `Resembles ${matchedBrand.brand} on an unofficial domain. Verify before paying.`
        : "Unusual domain signals detected. Verify seller authenticity before paying.";
    }

    return {
      hostname: host,
      protocol,
      verdict,
      riskScore,
      matchedBrand: matchedBrand?.brand || null,
      officialDomain: matchedBrand?.primary || null,
      reasons: reasons.length ? reasons : ["No major clone or phishing signals detected."],
      recommendation
    };
  }

  function injectPhishingBanner(result) {
    if (document.getElementById("shopshield-phishing-banner")) return;

    const isCritical = result.verdict === "phishing_risk";
    const bg = isCritical ? "#991b1b" : "#92400e";
    const border = isCritical ? "#ef4444" : "#f59e0b";

    const banner = document.createElement("div");
    banner.id = "shopshield-phishing-banner";
    banner.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 2147483647;
      background: ${bg};
      color: #ffffff;
      border-bottom: 2px solid ${border};
      padding: 12px 18px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      font-size: 13px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.35);
    `;

    const officialLink = result.officialDomain
      ? `<a href="${escapeHtml(result.officialDomain)}" rel="noopener noreferrer" style="background:#ffffff;color:${bg};padding:6px 12px;border-radius:8px;font-weight:700;font-size:12px;text-decoration:none;white-space:nowrap;">Go to Official Site →</a>`
      : "";

    banner.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;min-width:0;">
        <span style="font-size:18px;flex-shrink:0;">${isCritical ? "🚨" : "⚠️"}</span>
        <div style="min-width:0;">
          <div style="font-weight:800;font-size:13px;">
            ${isCritical ? "ShopShield Warning: Possible Clone / Phishing Store" : "ShopShield Caution: Suspicious Website"}
            <span style="font-weight:500;opacity:0.9;margin-left:6px;">(Risk ${result.riskScore}/100)</span>
          </div>
          <div style="font-size:12px;opacity:0.92;margin-top:2px;">
            ${escapeHtml(result.reasons[0] || result.recommendation)}
          </div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
        ${officialLink}
        <button id="ss-phish-dismiss" style="background:rgba(255,255,255,0.16);border:none;color:#fff;padding:6px 10px;border-radius:8px;font-size:12px;font-weight:600;cursor:pointer;">Dismiss</button>
      </div>
    `;

    document.documentElement.appendChild(banner);
    banner.querySelector("#ss-phish-dismiss")?.addEventListener("click", () => banner.remove());
  }

  async function runCheck() {
    let result = evaluateLocally();

    // Only contact the Edge API when a site actually raises suspicion
    if (result.verdict === "suspicious" || result.verdict === "phishing_risk") {
      try {
        const res = await fetch(CHECK_API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            url: window.location.href,
            title: document.title || "",
            bodySample: (document.body?.innerText || "").slice(0, 700)
          })
        });
        if (res.ok) {
          const remote = await res.json();
          if (remote && remote.verdict) result = remote;
        }
      } catch {
        // Keep local verdict if API unreachable
      }

      injectPhishingBanner(result);
    }

    window.__shopshieldAuthResult = result;
    try {
      window.dispatchEvent(new CustomEvent("shopshield:auth", { detail: result }));
    } catch {
      // ignore event dispatch errors
    }

    try {
      chrome.runtime.sendMessage({
        action: "siteAuthenticityResult",
        result
      });
    } catch {
      // ignore messaging errors
    }

    return result;
  }

  runCheck();

  if (chrome?.runtime?.onMessage) {
    chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
      if (msg.action === "checkAuthenticity") {
        runCheck().then((result) => sendResponse({ result }));
        return true;
      }
    });
  }
})();
