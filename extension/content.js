// ── ShopShield AI · Content Script (Manifest V3) ──────────────────────────
const API_BASE = "https://shopshield.tguneev.workers.dev";
const API_URL = `${API_BASE}/api/predict`;
const PRICE_API_URL = `${API_BASE}/api/price-history`;

// ── Clean up any legacy widget left behind before reload ───────────────────
const removeLegacyWidgets = () => {
  const legacy = document.getElementById("buyhatke-floating-widget");
  if (legacy) legacy.remove();
};

// ── Site Detection (all supported stores) ──────────────────────────────────
const getSite = () => {
  const host = window.location.hostname.toLowerCase();
  if (host.includes("flipkart")) return "flipkart";
  if (host.includes("amazon")) return "amazon";
  if (host.includes("meesho")) return "meesho";
  if (host.includes("myntra")) return "myntra";
  if (host.includes("croma")) return "croma";
  if (host.includes("tatacliq")) return "tatacliq";
  if (host.includes("ajio")) return "ajio";
  if (host.includes("nykaa")) return "nykaa";
  return "unknown";
};

// ── Canonical Product Key Generator ────────────────────────────────────────
function getProductKey(site, rawUrl) {
  try {
    const u = new URL(rawUrl);
    if (site === "amazon") {
      const m = u.pathname.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i);
      if (m) return `amazon:${m[1].toUpperCase()}`;
    }
    if (site === "flipkart") {
      const pid = u.searchParams.get("pid");
      if (pid) return `flipkart:${pid}`;
    }
    if (site === "myntra") {
      const m = u.pathname.match(/\/(\d{5,})\/buy/i);
      if (m) return `myntra:${m[1]}`;
    }
    if (site === "meesho") {
      const m = u.pathname.match(/\/p\/([a-z0-9]+)/i);
      if (m) return `meesho:${m[1]}`;
    }
    if (site === "croma") {
      const m = u.pathname.match(/\/p\/(\d+)/i);
      if (m) return `croma:${m[1]}`;
    }
    if (site === "ajio") {
      const m = u.pathname.match(/\/p\/([a-z0-9_-]+)/i);
      if (m) return `ajio:${m[1]}`;
    }
    const cleanPath = u.pathname.replace(/\/+$/, "").toLowerCase();
    return cleanPath && cleanPath !== "/" ? `${site}:${cleanPath.slice(0, 140)}` : null;
  } catch {
    return null;
  }
}

// ── Live Price & Product Extraction ────────────────────────────────────────
function parseRupeePrice(text) {
  if (!text) return 0;
  const cleaned = String(text).replace(/[^\d.]/g, "");
  if (!cleaned) return 0;
  const num = parseFloat(cleaned);
  return Number.isFinite(num) && num >= 1 && num <= 50000000 ? Math.round(num) : 0;
}

function firstText(selectors) {
  for (const sel of selectors) {
    try {
      const el = document.querySelector(sel);
      const t = el?.textContent?.replace(/\s+/g, " ").trim();
      if (t) return t;
    } catch {
      // skip invalid selector
    }
  }
  return "";
}

function firstAttr(selectors, attr) {
  for (const sel of selectors) {
    try {
      const el = document.querySelector(sel);
      const v = el?.getAttribute(attr)?.trim();
      if (v) return v;
    } catch {
      // skip
    }
  }
  return "";
}

function extractFromJsonLd() {
  const scripts = document.querySelectorAll('script[type="application/ld+json"]');
  for (const script of scripts) {
    try {
      const data = JSON.parse(script.textContent || "");
      const nodes = Array.isArray(data) ? data : data["@graph"] ? data["@graph"] : [data];
      for (const node of nodes) {
        if (!node || typeof node !== "object") continue;
        const type = String(node["@type"] || "");
        if (!type.toLowerCase().includes("product")) continue;
        const offers = Array.isArray(node.offers) ? node.offers[0] : node.offers;
        const price = parseRupeePrice(offers?.price ?? offers?.lowPrice);
        const title = typeof node.name === "string" ? node.name.trim() : "";
        const image = Array.isArray(node.image) ? node.image[0] : typeof node.image === "string" ? node.image : "";
        if (title || price > 0) {
          return { title, price, image };
        }
      }
    } catch {
      // skip malformed JSON-LD
    }
  }
  return { title: "", price: 0, image: "" };
}

function extractProductInfo() {
  const site = getSite();
  const productKey = getProductKey(site, window.location.href);
  const ld = extractFromJsonLd();

  let title = "";
  let price = 0;
  let mrp = 0;
  let image = "";

  if (site === "amazon") {
    title = firstText(["#productTitle", "#title", "h1.a-size-large"]);
    price = parseRupeePrice(
      firstText([
        "#corePriceDisplay_desktop_feature_div .a-price .a-offscreen",
        "#corePrice_feature_div .a-price .a-offscreen",
        "#priceblock_ourprice",
        "#priceblock_dealprice",
        ".priceToPay .a-offscreen",
        ".apexPriceToPay .a-offscreen",
        ".a-price .a-offscreen"
      ])
    );
    mrp = parseRupeePrice(
      firstText([
        "#corePriceDisplay_desktop_feature_div .basisPrice .a-offscreen",
        ".a-text-price .a-offscreen",
        "#priceblock_listprice"
      ])
    );
    image = firstAttr(["#landingImage", "#imgTagWrapperId img"], "src");
  } else if (site === "flipkart") {
    title = firstText(["span.VU-ZEz", "span.B_NuCI", "h1._6EBuvT", "h1"]);
    price = parseRupeePrice(
      firstText([
        "div.Nx9bqj.CxhGGd",
        "div._30jeq3._16Jk6d",
        "div.Nx9bqj",
        "div._30jeq3"
      ])
    );
    mrp = parseRupeePrice(
      firstText([
        "div.yRaY8j.A6+E6v",
        "div._3I9_wc._2p6lqe",
        "div.yRaY8j"
      ])
    );
    image = firstAttr(["img.DByuf4", "img._396cs4", "img._2r_T1I"], "src");
  } else if (site === "meesho") {
    title = firstText(["span[class*='ProductTitle']", "h1"]);
    price = parseRupeePrice(firstText(["h4[class*='Price']", "h4", "[class*='sellingPrice']"]));
    mrp = parseRupeePrice(firstText(["p[class*='strikethrough']", "del", "s"]));
  } else if (site === "myntra") {
    const brand = firstText(["h1.pdp-title"]);
    const name = firstText(["h1.pdp-name"]);
    title = [brand, name].filter(Boolean).join(" ") || firstText(["h1"]);
    price = parseRupeePrice(firstText(["span.pdp-price strong", "span.pdp-price"]));
    mrp = parseRupeePrice(firstText(["span.pdp-mrp s", "span.pdp-mrp"]));
  } else if (site === "croma") {
    title = firstText(["h1.pd-title", "h1"]);
    price = parseRupeePrice(firstText(["span.amount", "[data-testid='new-price']"]));
    mrp = parseRupeePrice(firstText(["span.old-price", "[data-testid='old-price']"]));
  } else if (site === "tatacliq") {
    title = firstText(["h1[class*='ProductDetails']", "h1"]);
    price = parseRupeePrice(firstText(["[class*='discountedPrice']", "h3[class*='price']"]));
    mrp = parseRupeePrice(firstText(["[class*='mrp']", "del"]));
  } else if (site === "ajio") {
    title = firstText(["h1.prod-name", "h1"]);
    price = parseRupeePrice(firstText(["div.prod-sp", "[class*='prod-price']"]));
    mrp = parseRupeePrice(firstText(["span.prod-cp", "del"]));
  } else if (site === "nykaa") {
    title = firstText(["h1.css-1gc4x7i", "h1"]);
    price = parseRupeePrice(firstText(["span.css-1jczs19", "[class*='price']"]));
    mrp = parseRupeePrice(firstText(["span.css-u05rr", "del"]));
  }

  // Fallback to JSON-LD and OpenGraph / document metadata
  if (!title) title = ld.title || firstAttr(['meta[property="og:title"]', 'meta[name="twitter:title"]'], "content") || document.title;
  if (!price) price = ld.price || parseRupeePrice(firstAttr(['meta[property="product:price:amount"]', 'meta[property="og:price:amount"]'], "content"));
  if (!image) image = ld.image || firstAttr(['meta[property="og:image"]'], "content");

  title = title.replace(/\s+/g, " ").replace(/\|.*$/, "").replace(/:\s*Amazon\.in.*$/i, "").trim().slice(0, 200);

  if (!price || !productKey) return null;

  return {
    product_key: productKey,
    title: title || "Current Product",
    price,
    mrp: mrp > price ? mrp : 0,
    site,
    url: window.location.href,
    image: image && image.startsWith("http") ? image : ""
  };
}

// ── Record & Fetch Real Price History (Local + Cloudflare D1) ──────────────
async function syncPriceHistory(product) {
  if (!product) return null;

  const storageKey = `ph:${product.product_key}`;
  let localHistory = [];
  try {
    if (chrome?.storage?.local) {
      const existing = await chrome.storage.local.get([storageKey]);
      localHistory = Array.isArray(existing[storageKey]) ? existing[storageKey] : [];
    }
  } catch {
    localHistory = [];
  }

  // Append local observation if price changed or > 6 hours since last local snapshot
  const lastLocal = localHistory[localHistory.length - 1];
  const sixHoursMs = 6 * 60 * 60 * 1000;
  if (
    !lastLocal ||
    Math.abs(lastLocal.price - product.price) >= 1 ||
    Date.now() - new Date(lastLocal.recorded_at).getTime() >= sixHoursMs
  ) {
    localHistory.push({
      title: product.title,
      price: product.price,
      mrp: product.mrp,
      site: product.site,
      url: product.url,
      image: product.image,
      recorded_at: new Date().toISOString()
    });
    if (localHistory.length > 365) localHistory = localHistory.slice(-365);
  }

  let serverData = null;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(PRICE_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
      signal: controller.signal
    });
    clearTimeout(timer);
    if (res.ok) serverData = await res.json();
  } catch {
    // Offline fallback uses local history
  }

  const history = serverData?.history?.length ? serverData.history : localHistory;
  const prices = history.map((h) => h.price);
  const summary = serverData?.summary || {
    title: product.title,
    site: product.site,
    url: product.url,
    image: product.image,
    current: product.price,
    mrp: product.mrp,
    low: Math.min(...prices),
    high: Math.max(...prices),
    avg: Math.round(prices.reduce((a, b) => a + b, 0) / prices.length),
    observations: history.length,
    trackingSince: history[0]?.recorded_at || new Date().toISOString()
  };

  try {
    if (chrome?.storage?.local) {
      await chrome.storage.local.set({
        [storageKey]: history,
        activeProduct: product,
        activePriceHistory: history,
        activePriceSummary: summary
      });
    }
  } catch {
    // ignore storage errors
  }

  return { product, history, summary };
}

// ── Label Config ───────────────────────────────────────────────────────────
const LABEL_COLORS = {
  fake_urgency: "#ef4444",
  hidden_costs: "#f97316",
  confirmshaming: "#8b5cf6",
  trick_questions: "#eab308",
  forced_continuity: "#3b82f6",
  roach_motel: "#ef4444",
  misdirection: "#22c55e",
  social_proof_manipulation: "#06b6d4",
  not_dark: null
};

const LABEL_ICONS = {
  fake_urgency: "⏰",
  hidden_costs: "💰",
  confirmshaming: "😔",
  trick_questions: "❓",
  forced_continuity: "🔄",
  roach_motel: "🪤",
  misdirection: "🎯",
  social_proof_manipulation: "👥"
};

// ── Offline Rule Engine Fallback (8 CCPA 2023 classes) ─────────────────────
const LOCAL_RULES = [
  [/\d+[kK]?\+?\s*bought\s+in\s+(the\s+)?past\s+month/i, "social_proof_manipulation", 0.92],
  [/\d[\d,]*\+?\s*(people\s+)?(bought|purchased|ordered)\s+(this|in|today)/i, "social_proof_manipulation", 0.88],
  [/\d[\d,]*\+?\s*(people\s+)?(are\s+)?viewing\s+this\s+(right\s+now|now|product)/i, "social_proof_manipulation", 0.88],
  [/\d[\d,]*\+?\s*(people\s+)?(have\s+this\s+in\s+their\s+cart|looking\s+at\s+this)/i, "social_proof_manipulation", 0.85],
  [/amazon'?s?\s+choice/i, "social_proof_manipulation", 0.85],
  [/flipkart\s+assured/i, "social_proof_manipulation", 0.75],
  [/only\s+(\d+|few)\s+left/i, "fake_urgency", 0.90],
  [/(deal|sale|offer)\s+(ends?|expires?)\s+in\s+\d/i, "fake_urgency", 0.90],
  [/(lightning|flash)\s+deal/i, "fake_urgency", 0.85],
  [/limited\s+(time|period|stock)\s+(deal|offer)/i, "fake_urgency", 0.85],
  [/(hurry|grab\s+it|act\s+fast|don.?t\s+miss|selling\s+fast|almost\s+gone)/i, "fake_urgency", 0.83],
  [/(convenience|platform|handling|processing|packaging|service)\s+(fee|charge)/i, "hidden_costs", 0.88],
  [/(shipping|delivery)\s+(charge|fee)s?\s*(applicable|added|extra|not\s+included)/i, "hidden_costs", 0.85],
  [/(taxes?|gst)\s+(calculated|added)\s+(at\s+)?checkout/i, "hidden_costs", 0.82],
  [/no\s+thanks,?\s+i\s+(don.?t|hate|enjoy|prefer|would\s+rather)/i, "confirmshaming", 0.92],
  [/(skip|decline|continue\s+without)\s+.*(saving|protection|warranty|benefit)/i, "confirmshaming", 0.84],
  [/(pre[- ]?selected|pre[- ]?ticked|pre[- ]?checked|checked\s+by\s+default|auto[- ]?added)/i, "trick_questions", 0.89],
  [/(add\s+.*(warranty|protection|insurance|guard|care\s*\+?))/i, "trick_questions", 0.82],
  [/auto[- ]?(renew|bill|charge|continue|activate)/i, "forced_continuity", 0.87],
  [/(free\s+trial|trial).*(auto|card\s+required|charged|billing\s+starts|converts?)/i, "forced_continuity", 0.86],
  [/(call|email|visit\s+store|contact)\s+.*(cancel|unsubscribe|opt\s+out)/i, "roach_motel", 0.88],
  [/(can.?t|cannot)\s+(cancel|unsubscribe|delete|remove)\s+(online|from\s+app)/i, "roach_motel", 0.85],
  [/(recommended|suggested|best\s+value)\s+(plan|option|tier)\s+(pre[- ]?selected|highlighted)/i, "misdirection", 0.82],
  [/most\s+customers?\s+(choose|prefer|select|pick)/i, "misdirection", 0.80]
];

function classifyLocally(texts) {
  return texts.map((text) => {
    const cleaned = text.trim();
    for (const [regex, label, confidence] of LOCAL_RULES) {
      if (regex.test(cleaned)) {
        return {
          text: cleaned,
          label,
          confidence,
          severity: confidence >= 0.84 ? "high" : "medium",
          source: "local-rule"
        };
      }
    }
    return { text: cleaned, label: "not_dark", confidence: 0.88, severity: "low", source: "none" };
  });
}

// ── Text Utilities ─────────────────────────────────────────────────────────
const normalizeText = (text) => text.replace(/\s+/g, " ").trim().toLowerCase();

const isPriceOnly = (text) => {
  const pricePattern = /^[\s₹$€£%0-9,.\-off\s]+$/i;
  const discountPattern = /^\d+%\s*off$/i;
  const justPrice = /^₹[\d,]+(\s+₹[\d,]+)?(\s+\d+%\s*off)?$/;
  return pricePattern.test(text) || discountPattern.test(text) || justPrice.test(text);
};

// ── Escape HTML Helper ─────────────────────────────────────────────────────
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ── Tooltip Component ──────────────────────────────────────────────────────
function createTooltip() {
  if (document.getElementById("shopshield-tooltip")) return;

  const tooltip = document.createElement("div");
  tooltip.id = "shopshield-tooltip";
  tooltip.innerHTML = `
    <div id="shopshield-tooltip-inner">
      <div id="shopshield-tooltip-icon"></div>
      <div id="shopshield-tooltip-content">
        <div id="shopshield-tooltip-label"></div>
        <div id="shopshield-tooltip-text"></div>
        <div id="shopshield-tooltip-conf"></div>
      </div>
    </div>
  `;

  const style = document.createElement("style");
  style.id = "shopshield-styles";
  style.textContent = `
    #shopshield-tooltip {
      position: fixed;
      z-index: 2147483647;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.15s ease, transform 0.15s ease;
      transform: translateY(4px);
    }
    #shopshield-tooltip.visible { opacity: 1; transform: translateY(0); }
    #shopshield-tooltip-inner {
      background: #0f172a;
      border: 1px solid rgba(99, 102, 241, 0.35);
      border-radius: 10px;
      padding: 10px 14px;
      display: flex;
      align-items: flex-start;
      gap: 10px;
      max-width: 300px;
      box-shadow: 0 12px 32px rgba(0,0,0,0.45);
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    #shopshield-tooltip-icon { font-size: 18px; line-height: 1; flex-shrink: 0; margin-top: 2px; }
    #shopshield-tooltip-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 3px; }
    #shopshield-tooltip-text { font-size: 12px; color: #cbd5e1; line-height: 1.4; margin-bottom: 4px; }
    #shopshield-tooltip-conf { font-size: 10px; color: #64748b; }

    @keyframes shopshield-glow {
      0%, 100% { box-shadow: 0 0 0 2px var(--ss-color), 0 0 8px var(--ss-color-alpha); }
      50% { box-shadow: 0 0 0 2px var(--ss-color), 0 0 16px var(--ss-color-alpha); }
    }
    [data-dpd-flagged] { position: relative; animation: shopshield-glow 2s ease-in-out 2; }
    [data-dpd-flagged]::after {
      content: attr(data-dpd-icon);
      position: absolute;
      top: -8px;
      right: -8px;
      font-size: 11px;
      background: #0f172a;
      border-radius: 50%;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 8px rgba(0,0,0,0.4);
      z-index: 1000;
      pointer-events: none;
    }
    [data-dpd-hidden] { outline: none !important; box-shadow: none !important; animation: none !important; }
    [data-dpd-hidden]::after { display: none !important; }
  `;

  document.head.appendChild(style);
  document.body.appendChild(tooltip);
}

function showTooltip(el) {
  const tooltip = document.getElementById("shopshield-tooltip");
  if (!tooltip) return;

  const label = el.getAttribute("data-dpd-label") || "unknown";
  const conf = Number(el.getAttribute("data-dpd-confidence") || 0);
  const text = el.getAttribute("data-dpd-text") || "";
  const color = LABEL_COLORS[label] || "#ef4444";
  const icon = LABEL_ICONS[label] || "⚠️";

  document.getElementById("shopshield-tooltip-icon").textContent = icon;
  const labelEl = document.getElementById("shopshield-tooltip-label");
  labelEl.textContent = label.replace(/_/g, " ");
  labelEl.style.color = color;
  document.getElementById("shopshield-tooltip-text").textContent = `"${text}"`;
  document.getElementById("shopshield-tooltip-conf").textContent = `${Math.round(conf * 100)}% confidence · ShopShield AI`;

  const rect = el.getBoundingClientRect();
  tooltip.style.left = Math.max(8, Math.min(rect.left, window.innerWidth - 320)) + "px";
  tooltip.style.top = Math.min(rect.bottom + 8, window.innerHeight - 110) + "px";
  tooltip.classList.add("visible");
}

function hideTooltip() {
  const tooltip = document.getElementById("shopshield-tooltip");
  if (tooltip) tooltip.classList.remove("visible");
}

// ── Element Extraction ─────────────────────────────────────────────────────
const extractElements = () => {
  const selectors = [
    "button", "label", "span", "p", "div", "a",
    "[class*='offer']", "[class*='badge']", "[class*='stock']", "[class*='deal']",
    "[class*='timer']", "[class*='urgency']", "[class*='left']", "[class*='hurry']",
    "[class*='limited']", "[class*='delivery']", "[class*='fee']", "[class*='charge']",
    "[class*='social']", "[class*='bought']", "[class*='sold']", "[class*='trending']",
    "[class*='popular']", "[class*='bestseller']", "[class*='choice']", "[class*='viewed']",
    "[class*='socialProof']", "[class*='social-proof']", "[class*='a-size-small']",
    "[class*='a-color-secondary']", "[data-component-type='s-messaging']",
    "[class*='subscribe']", "[class*='trial']", "[class*='renew']", "[class*='membership']"
  ];

  const seenElements = new Set();
  const seenTexts = new Set();
  const results = [];

  selectors.forEach((sel) => {
    try {
      document.querySelectorAll(sel).forEach((el) => {
        if (seenElements.has(el) || el.closest("#shopshield-floating-widget")) return;
        seenElements.add(el);

        const rawText = el.innerText?.trim();
        if (!rawText || rawText.length < 5 || rawText.length > 120) return;
        if (el.children.length > 2) return;
        if (rawText.split("\n").length > 3) return;
        if (isPriceOnly(rawText)) return;

        const normalized = normalizeText(rawText);
        if (seenTexts.has(normalized)) return;

        const parentText = el.parentElement?.innerText?.trim();
        if (parentText && normalizeText(parentText) === normalized) {
          seenElements.add(el.parentElement);
        }

        let isDuplicate = false;
        let ancestor = el.parentElement;
        while (ancestor && ancestor !== document.body) {
          if (seenElements.has(ancestor)) {
            const ancestorText = ancestor.innerText?.trim();
            if (ancestorText && normalizeText(ancestorText) === normalized) {
              isDuplicate = true;
              break;
            }
          }
          ancestor = ancestor.parentElement;
        }
        if (isDuplicate) return;

        seenTexts.add(normalized);
        results.push({ text: rawText, element: el });
        if (results.length >= 120) return;
      });
    } catch {
      // Skip invalid selectors
    }
  });

  return results;
};

// ── Flag Elements ──────────────────────────────────────────────────────────
const flagElements = async () => {
  removeLegacyWidgets();
  createTooltip();

  const items = extractElements();
  if (!items.length) {
    storeResults([], 0, false);
    return [];
  }

  const texts = items.map((i) => i.text);
  const site = getSite();

  let predictions;
  let apiError = false;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        texts,
        site,
        page_url: window.location.href
      }),
      signal: controller.signal
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error("API status " + res.status);
    const data = await res.json();
    predictions = data.predictions || [];
  } catch {
    apiError = true;
    predictions = classifyLocally(texts);
  }

  const flagged = [];

  predictions.forEach((pred, idx) => {
    if (!items[idx] || pred.label === "not_dark" || pred.confidence < 0.50) return;

    const el = items[idx].element;
    const color = LABEL_COLORS[pred.label] || "#ef4444";
    const icon = LABEL_ICONS[pred.label] || "⚠️";

    el.style.cssText += `
      outline: 2.5px solid ${color} !important;
      outline-offset: 2px !important;
      background-color: ${color}14 !important;
      --ss-color: ${color};
      --ss-color-alpha: ${color}40;
    `;
    el.setAttribute("data-dpd-flagged", "true");
    el.setAttribute("data-dpd-label", pred.label);
    el.setAttribute("data-dpd-confidence", String(pred.confidence));
    el.setAttribute("data-dpd-text", pred.text);
    el.setAttribute("data-dpd-icon", icon);

    el.addEventListener("mouseenter", () => showTooltip(el));
    el.addEventListener("mouseleave", hideTooltip);

    flagged.push({
      text: pred.text,
      label: pred.label,
      confidence: pred.confidence,
      severity: pred.severity
    });
  });

  storeResults(flagged, items.length, apiError);
  return flagged;
};

// ── Storage ────────────────────────────────────────────────────────────────
function storeResults(flagged, scannedCount, apiError = false) {
  try {
    if (chrome && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({
        flagged,
        url: window.location.href,
        site: getSite(),
        scannedCount,
        timestamp: Date.now(),
        apiError
      });
    }
  } catch {
    // Ignore storage context errors
  }
}

// ── Clear Highlights ───────────────────────────────────────────────────────
function clearHighlights() {
  document.querySelectorAll("[data-dpd-flagged]").forEach((el) => {
    el.style.outline = "";
    el.style.outlineOffset = "";
    el.style.backgroundColor = "";
    el.removeAttribute("data-dpd-flagged");
    el.removeAttribute("data-dpd-label");
    el.removeAttribute("data-dpd-confidence");
    el.removeAttribute("data-dpd-text");
    el.removeAttribute("data-dpd-icon");
    el.removeAttribute("data-dpd-hidden");
    el.style.removeProperty("--ss-color");
    el.style.removeProperty("--ss-color-alpha");
  });
}

// ── On-Page Floating ShopShield Widget (100% Real Page Data) ───────────────
function injectFloatingWidget(flagged = [], priceInfo = null) {
  removeLegacyWidgets();
  const existing = document.getElementById("shopshield-floating-widget");
  if (existing) existing.remove();

  const flaggedCount = flagged.length;
  const siteName = getSite().toUpperCase();
  const summary = priceInfo?.summary || null;

  const widget = document.createElement("div");
  widget.id = "shopshield-floating-widget";
  widget.style.cssText = `
    position: fixed;
    bottom: 22px;
    right: 22px;
    z-index: 2147483640;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  `;

  const badgeBg = flaggedCount > 0 ? "#ef4444" : "#10b981";
  const badgeText = flaggedCount > 0 ? `${flaggedCount} Trap${flaggedCount === 1 ? "" : "s"}` : "Clean";
  const badgeColor = flaggedCount > 0 ? "#ffffff" : "#052e16";

  const priceBlock = summary
    ? `
      <div style="background:rgba(255,255,255,0.05); border-radius:10px; padding:10px; display:flex; flex-direction:column; gap:6px;">
        <div style="font-size:11px; color:#e2e8f0; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
          ${escapeHtml(summary.title)}
        </div>
        <div style="display:flex; justify-content:space-between; align-items:flex-end;">
          <div>
            <div style="font-size:9px; color:#94a3b8; font-weight:700; text-transform:uppercase;">Live Price</div>
            <div style="font-size:17px; font-weight:900; color:#34d399;">₹${Number(summary.current).toLocaleString("en-IN")}</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:9px; color:#94a3b8; font-weight:700; text-transform:uppercase;">Observed Low</div>
            <div style="font-size:12px; font-weight:800; color:#38bdf8;">₹${Number(summary.low).toLocaleString("en-IN")} · ${summary.observations}pt</div>
          </div>
        </div>
      </div>
    `
    : `
      <div style="background:rgba(255,255,255,0.05); border-radius:10px; padding:10px; font-size:11px; color:#94a3b8;">
        Open any product page to log its live price &amp; build real price history.
      </div>
    `;

  const compareUrl = summary
    ? `${API_BASE}/compare?q=${encodeURIComponent(summary.title.slice(0, 80))}`
    : `${API_BASE}/shield`;

  widget.innerHTML = `
    <div id="ss-widget-pill" style="
      background: linear-gradient(135deg, #0f172a, #1e1b4b);
      border: 1px solid ${flaggedCount > 0 ? "rgba(239,68,68,0.55)" : "rgba(16,185,129,0.55)"};
      color: #ffffff;
      padding: 8px 14px;
      border-radius: 999px;
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      box-shadow: 0 10px 28px rgba(15, 23, 42, 0.4);
      font-size: 12px;
      font-weight: 700;
      user-select: none;
    ">
      <span style="background:#4f46e5; color:#fff; width:20px; height:20px; border-radius:6px; display:flex; align-items:center; justify-content:center; font-size:11px;">🛡️</span>
      <span>ShopShield</span>
      <span style="background:${badgeBg}; color:${badgeColor}; font-size:10px; padding:2px 7px; border-radius:999px; font-weight:800;">${badgeText}</span>
    </div>

    <div id="ss-widget-card" style="
      display: none;
      position: absolute;
      bottom: 48px;
      right: 0;
      width: 310px;
      background: #0f172a;
      border: 1px solid rgba(99,102,241,0.35);
      border-radius: 16px;
      padding: 15px;
      color: #e2e8f0;
      box-shadow: 0 20px 45px rgba(0,0,0,0.55);
      flex-direction: column;
      gap: 11px;
    ">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid rgba(255,255,255,0.08); padding-bottom:9px;">
        <div style="font-weight:800; font-size:13px; color:#ffffff;">🛡️ ShopShield AI · ${siteName}</div>
        <button id="ss-close-btn" style="background:none; border:none; color:#94a3b8; font-size:15px; cursor:pointer;">✕</button>
      </div>

      ${priceBlock}

      <div style="font-size:11px; line-height:1.45; color:#cbd5e1; background:rgba(79,70,229,0.14); border-left:3px solid #6366f1; padding:8px 10px; border-radius:6px;">
        ${
          flaggedCount > 0
            ? `⚠️ Detected <strong>${flaggedCount}</strong> deceptive UI pattern(s) on this page. Hover highlighted elements for details.`
            : "🛡️ No manipulative countdowns, hidden fee warnings, or confirmshaming cues detected on this page."
        }
      </div>

      <div style="font-size:10px; color:#94a3b8; text-align:center;">
        Click the ShopShield toolbar icon for the live chart &amp; breakdown.
      </div>

      <a href="${compareUrl}" target="_blank" rel="noopener noreferrer" style="
        display:block; text-align:center; background:#4f46e5; color:#ffffff; text-decoration:none;
        padding:8px 10px; border-radius:9px; font-size:11px; font-weight:700;
      ">${summary ? "Compare This Item →" : "Open Shield Workbench →"}</a>
    </div>
  `;

  document.body.appendChild(widget);

  const pill = widget.querySelector("#ss-widget-pill");
  const card = widget.querySelector("#ss-widget-card");
  const closeBtn = widget.querySelector("#ss-close-btn");

  pill.addEventListener("click", () => {
    card.style.display = card.style.display === "flex" ? "none" : "flex";
  });

  closeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    card.style.display = "none";
  });
}

// ── Toggle Highlights ──────────────────────────────────────────────────────
function toggleHighlights(visible) {
  document.querySelectorAll("[data-dpd-flagged]").forEach((el) => {
    if (visible) {
      el.removeAttribute("data-dpd-hidden");
    } else {
      el.setAttribute("data-dpd-hidden", "true");
    }
  });
}

// ── Combined Scan Pipeline ─────────────────────────────────────────────────
async function runFullScan() {
  const product = extractProductInfo();
  const [flagged, priceInfo] = await Promise.all([
    flagElements(),
    product ? syncPriceHistory(product) : Promise.resolve(null)
  ]);

  if (!product && chrome?.storage?.local) {
    chrome.storage.local.remove(["activeProduct", "activePriceHistory", "activePriceSummary"]);
  }

  injectFloatingWidget(flagged, priceInfo);
  return { flagged, priceInfo };
}

// ── Message Listener ───────────────────────────────────────────────────────
if (chrome && chrome.runtime && chrome.runtime.onMessage) {
  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (msg.action === "rescan") {
      clearHighlights();
      runFullScan()
        .then(({ flagged }) => sendResponse({ status: "done", count: flagged.length }))
        .catch(() => sendResponse({ status: "error" }));
      return true;
    }

    if (msg.action === "getProductInfo") {
      const product = extractProductInfo();
      sendResponse({ product });
      return true;
    }

    if (msg.action === "toggleHighlights") {
      toggleHighlights(msg.visible);
      sendResponse({ status: "ok" });
    }
  });
}

// ── Auto-Run on Load & Detect SPA Navigation ───────────────────────────────
let lastScannedUrl = window.location.href;
runFullScan().catch(() => injectFloatingWidget([], null));

setInterval(() => {
  if (window.location.href !== lastScannedUrl) {
    lastScannedUrl = window.location.href;
    clearHighlights();
    setTimeout(() => runFullScan().catch(() => {}), 800);
  }
}, 1500);
