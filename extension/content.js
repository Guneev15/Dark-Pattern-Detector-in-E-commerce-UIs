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
  const flaggedElements = [];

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
    el.setAttribute("data-dpd-idx", String(flagged.length));

    el.addEventListener("mouseenter", () => showTooltip(el));
    el.addEventListener("mouseleave", hideTooltip);

    flagged.push({
      text: pred.text,
      label: pred.label,
      confidence: pred.confidence,
      severity: pred.severity
    });
    flaggedElements.push(el);
  });

  window.__shopshieldFlaggedEls = flaggedElements;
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

// ── Build Live Authenticity Block HTML for Floating Widget ─────────────────
function getFallbackAuth() {
  const host = window.location.hostname.toLowerCase().replace(/^www\./, "");
  const isHttps = window.location.protocol === "https:";
  const verifiedMap = {
    "amazon.in": "Amazon India",
    "amazon.com": "Amazon",
    "flipkart.com": "Flipkart",
    "meesho.com": "Meesho",
    "myntra.com": "Myntra",
    "croma.com": "Croma",
    "tatacliq.com": "Tata Cliq",
    "ajio.com": "Ajio",
    "nykaa.com": "Nykaa"
  };
  for (const [domain, brand] of Object.entries(verifiedMap)) {
    if (host === domain || host.endsWith("." + domain)) {
      return {
        hostname: host,
        protocol: window.location.protocol,
        verdict: isHttps ? "verified" : "suspicious",
        riskScore: isHttps ? 0 : 55,
        matchedBrand: brand,
        officialDomain: `https://www.${domain}`,
        reasons: [isHttps ? `Verified official ${brand} domain over HTTPS.` : `Matches ${brand} but uses unencrypted HTTP.`]
      };
    }
  }
  return {
    hostname: host,
    protocol: window.location.protocol,
    verdict: "unknown",
    riskScore: 0,
    matchedBrand: null,
    officialDomain: null,
    reasons: ["Store not on verified list."]
  };
}

function buildAuthBlockHtml(auth) {
  const a = auth || window.__shopshieldAuthResult || getFallbackAuth();
  const host = escapeHtml(a.hostname || window.location.hostname);
  const proto = a.protocol === "https:" ? "HTTPS" : "HTTP";

  if (a.verdict === "verified") {
    return `
      <div style="background:#0f2e2b; border:1px solid rgba(45,212,191,0.35); border-radius:10px; padding:9px 11px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
          <span style="color:#5eead4; font-weight:700; font-size:11.5px;">✓ Verified Official Store</span>
          <span style="color:#99f6e4; background:rgba(45,212,191,0.14); font-size:9.5px; font-weight:700; padding:1px 6px; border-radius:999px;">${proto}</span>
        </div>
        <div style="color:#a7f3d0; font-size:10.5px; margin-top:3px; opacity:0.9;">
          ${escapeHtml(a.matchedBrand || host)} · ${host}
        </div>
      </div>
    `;
  }

  if (a.verdict === "phishing_risk") {
    const reason = escapeHtml((a.reasons && a.reasons[0]) || "High clone or phishing risk detected.");
    const officialBtn = a.officialDomain
      ? `<a href="${escapeHtml(a.officialDomain)}" target="_blank" rel="noopener noreferrer" style="display:inline-block; margin-top:6px; color:#fee2e2; font-weight:700; font-size:10.5px; text-decoration:underline;">Open official ${escapeHtml(a.matchedBrand || "store")} →</a>`
      : "";
    return `
      <div style="background:#450a0a; border:1px solid rgba(239,68,68,0.6); border-radius:10px; padding:9px 11px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
          <span style="color:#fca5a5; font-weight:700; font-size:11.5px;">🚨 Possible Clone / Phishing</span>
          <span style="color:#fee2e2; background:rgba(239,68,68,0.3); font-size:9.5px; font-weight:700; padding:1px 6px; border-radius:999px;">Risk ${a.riskScore}/100</span>
        </div>
        <div style="color:#fecaca; font-size:10.5px; margin-top:3px; line-height:1.35;">${reason}</div>
        ${officialBtn}
      </div>
    `;
  }

  if (a.verdict === "suspicious") {
    const reason = escapeHtml((a.reasons && a.reasons[0]) || "Double-check this domain before ordering.");
    return `
      <div style="background:#451a03; border:1px solid rgba(245,158,11,0.5); border-radius:10px; padding:9px 11px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
          <span style="color:#fcd34d; font-weight:700; font-size:11.5px;">⚠ Suspicious Website</span>
          <span style="color:#fef3c7; background:rgba(245,158,11,0.22); font-size:9.5px; font-weight:700; padding:1px 6px; border-radius:999px;">Risk ${a.riskScore}/100</span>
        </div>
        <div style="color:#fde68a; font-size:10.5px; margin-top:3px; line-height:1.35;">${reason}</div>
      </div>
    `;
  }

  return `
    <div style="background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:9px 11px;">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
        <span style="color:#e7e5e0; font-weight:600; font-size:11.5px;">Unverified Store</span>
        <span style="color:#a8a29e; background:rgba(255,255,255,0.08); font-size:9.5px; font-weight:600; padding:1px 6px; border-radius:999px;">${proto}</span>
      </div>
      <div style="color:#a8a29e; font-size:10.5px; margin-top:2px;">${host} · Double-check URL before paying</div>
    </div>
  `;
}

// ── Build Interactive Trap List HTML for Floating Widget ───────────────────
function buildTrapsListHtml(flagged = []) {
  if (!flagged.length) {
    return `
      <div style="background:rgba(17,94,89,0.18); border:1px solid rgba(45,212,191,0.25); border-radius:10px; padding:10px 11px; font-size:11px; color:#a7f3d0; line-height:1.4;">
        ✓ No deceptive countdowns, hidden fee warnings or confirmshaming cues detected on this page.
      </div>
    `;
  }

  const sorted = flagged
    .map((item, origIdx) => ({ ...item, origIdx }))
    .sort((a, b) => b.confidence - a.confidence);

  const rows = sorted
    .map((f) => {
      const color = LABEL_COLORS[f.label] || "#f87171";
      const icon = LABEL_ICONS[f.label] || "⚠";
      const labelTitle = escapeHtml(f.label.replace(/_/g, " "));
      const confPct = Math.round(f.confidence * 100);
      const sevLabel = f.severity === "high" ? "HIGH" : f.severity === "medium" ? "MED" : "LOW";
      const sevBg = f.severity === "high" ? "rgba(239,68,68,0.22)" : "rgba(245,158,11,0.2)";
      const sevColor = f.severity === "high" ? "#fca5a5" : "#fde68a";

      return `
        <button type="button" class="ss-trap-item" data-trap-idx="${f.origIdx}" style="
          width:100%; text-align:left; background:rgba(255,255,255,0.04);
          border:1px solid rgba(255,255,255,0.07); border-left:3px solid ${color};
          border-radius:8px; padding:8px 9px; cursor:pointer; display:flex; flex-direction:column; gap:4px;
          font-family:inherit; transition:background 0.15s ease;
        ">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; width:100%;">
            <span style="color:${color}; font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:0.04em;">
              ${icon} ${labelTitle}
            </span>
            <span style="display:flex; align-items:center; gap:4px; flex-shrink:0;">
              <span style="background:${sevBg}; color:${sevColor}; font-size:9px; font-weight:700; padding:1px 5px; border-radius:4px;">${sevLabel}</span>
              <span style="color:#a8a29e; font-size:9.5px;">${confPct}%</span>
            </span>
          </div>
          <div style="color:#e7e5e0; font-size:11px; line-height:1.35; word-break:break-word;">
            &ldquo;${escapeHtml(f.text)}&rdquo;
          </div>
        </button>
      `;
    })
    .join("");

  return `
    <div style="display:flex; justify-content:space-between; align-items:center; font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:0.05em; color:#a8a29e;">
      <span>Detected Traps (${flagged.length})</span>
      <span style="font-weight:500; text-transform:none; letter-spacing:0;">Click to locate</span>
    </div>
    <div id="ss-traps-scroll" style="display:flex; flex-direction:column; gap:6px; max-height:185px; overflow-y:auto; padding-right:2px;">
      ${rows}
    </div>
  `;
}

// ── On-Page Floating ShopShield Widget (Authenticity + Price + Traps) ──────
function injectFloatingWidget(flagged = [], priceInfo = null, preserveOpen = false) {
  removeLegacyWidgets();
  const existing = document.getElementById("shopshield-floating-widget");
  const wasOpen = preserveOpen && existing?.querySelector("#ss-widget-card")?.style.display === "flex";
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
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, sans-serif;
  `;

  const badgeBg = flaggedCount > 0 ? "#b42318" : "#115e59";
  const badgeText = flaggedCount > 0 ? `${flaggedCount} Trap${flaggedCount === 1 ? "" : "s"}` : "Clean";

  const priceBlock = summary
    ? `
      <div style="background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.07); border-radius:10px; padding:9px 11px; display:flex; flex-direction:column; gap:5px;">
        <div style="font-size:11px; color:#f5f5f4; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
          ${escapeHtml(summary.title)}
        </div>
        <div style="display:flex; justify-content:space-between; align-items:flex-end;">
          <div>
            <div style="font-size:9px; color:#a8a29e; font-weight:600; text-transform:uppercase;">Live Price</div>
            <div style="font-size:16px; font-weight:700; color:#5eead4;">₹${Number(summary.current).toLocaleString("en-IN")}</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:9px; color:#a8a29e; font-weight:600; text-transform:uppercase;">Observed Low</div>
            <div style="font-size:11.5px; font-weight:600; color:#e7e5e0;">₹${Number(summary.low).toLocaleString("en-IN")} · ${summary.observations}pt</div>
          </div>
        </div>
      </div>
    `
    : "";

  const compareUrl = summary
    ? `${API_BASE}/compare?q=${encodeURIComponent(summary.title.slice(0, 80))}`
    : `${API_BASE}/shield`;

  widget.innerHTML = `
    <div id="ss-widget-pill" style="
      background: #141413;
      border: 1px solid ${flaggedCount > 0 ? "rgba(239,68,68,0.55)" : "rgba(45,212,191,0.45)"};
      color: #fafaf8;
      padding: 8px 14px;
      border-radius: 999px;
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
      font-size: 12px;
      font-weight: 600;
      user-select: none;
    ">
      <span style="width:18px; height:18px; border-radius:5px; background:#115e59; color:#fff; display:flex; align-items:center; justify-content:center; font-size:10px; font-weight:800;">✓</span>
      <span>ShopShield</span>
      <span style="background:${badgeBg}; color:#fafaf8; font-size:10px; padding:2px 8px; border-radius:999px; font-weight:700;">${badgeText}</span>
    </div>

    <div id="ss-widget-card" style="
      display: ${wasOpen ? "flex" : "none"};
      position: absolute;
      bottom: 48px;
      right: 0;
      width: 340px;
      max-height: 520px;
      background: #141413;
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 16px;
      padding: 14px;
      color: #fafaf8;
      box-shadow: 0 24px 55px rgba(0,0,0,0.55);
      flex-direction: column;
      gap: 10px;
    ">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid rgba(255,255,255,0.08); padding-bottom:9px;">
        <div style="font-weight:700; font-size:13px; color:#fafaf8; display:flex; align-items:center; gap:7px;">
          <span style="width:20px; height:20px; border-radius:6px; background:#115e59; color:#fff; display:flex; align-items:center; justify-content:center; font-size:11px;">✓</span>
          <span>ShopShield · ${siteName}</span>
        </div>
        <button id="ss-close-btn" type="button" style="background:none; border:none; color:#a8a29e; font-size:15px; cursor:pointer; padding:2px 4px;">✕</button>
      </div>

      <div id="ss-auth-slot">${buildAuthBlockHtml()}</div>

      ${priceBlock}

      <div style="display:flex; flex-direction:column; gap:6px;">
        ${buildTrapsListHtml(flagged)}
      </div>

      <div style="display:flex; gap:8px; padding-top:4px; border-top:1px solid rgba(255,255,255,0.08);">
        <button id="ss-rescan-btn" type="button" style="
          background:rgba(255,255,255,0.08); color:#fafaf8; border:1px solid rgba(255,255,255,0.1);
          padding:8px 11px; border-radius:9px; font-size:11px; font-weight:600; cursor:pointer; white-space:nowrap;
        ">↻ Rescan</button>
        <a href="${compareUrl}" target="_blank" rel="noopener noreferrer" style="
          flex:1; display:block; text-align:center; background:#fafaf8; color:#141413; text-decoration:none;
          padding:8px 10px; border-radius:9px; font-size:11px; font-weight:700;
        ">${summary ? "Compare This Item →" : "Open Shield Workbench →"}</a>
      </div>
    </div>
  `;

  document.body.appendChild(widget);

  const pill = widget.querySelector("#ss-widget-pill");
  const card = widget.querySelector("#ss-widget-card");
  const closeBtn = widget.querySelector("#ss-close-btn");
  const rescanBtn = widget.querySelector("#ss-rescan-btn");

  pill.addEventListener("click", () => {
    card.style.display = card.style.display === "flex" ? "none" : "flex";
  });

  closeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    card.style.display = "none";
  });

  rescanBtn.addEventListener("click", () => {
    rescanBtn.textContent = "Scanning...";
    clearHighlights();
    runFullScan(true).catch(() => {
      rescanBtn.textContent = "↻ Rescan";
    });
  });

  // Scroll to & highlight the clicked trap element directly on the page
  widget.querySelectorAll(".ss-trap-item").forEach((btn) => {
    btn.addEventListener("mouseenter", () => {
      btn.style.background = "rgba(255,255,255,0.09)";
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.background = "rgba(255,255,255,0.04)";
    });
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-trap-idx"));
      const target = window.__shopshieldFlaggedEls?.[idx];
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        target.style.transition = "transform 0.2s ease";
        target.style.transform = "scale(1.03)";
        setTimeout(() => {
          target.style.transform = "";
        }, 650);
      }
    });
  });
}

// Keep floating widget authenticity block in sync when authenticity.js finishes
window.addEventListener("shopshield:auth", (evt) => {
  const slot = document.getElementById("ss-auth-slot");
  if (slot && evt?.detail) {
    slot.innerHTML = buildAuthBlockHtml(evt.detail);
  }
});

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
async function runFullScan(preserveOpen = false) {
  const product = extractProductInfo();
  const [flagged, priceInfo] = await Promise.all([
    flagElements(),
    product ? syncPriceHistory(product) : Promise.resolve(null)
  ]);

  if (!product && chrome?.storage?.local) {
    chrome.storage.local.remove(["activeProduct", "activePriceHistory", "activePriceSummary"]);
  }

  injectFloatingWidget(flagged, priceInfo, preserveOpen);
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
