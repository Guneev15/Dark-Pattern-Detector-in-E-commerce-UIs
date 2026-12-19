// ── ShopShield AI · Content Script (Manifest V3) ──────────────────────────
const API_URL = "https://shopshield.tguneev.workers.dev/api/predict";
const WEB_APP_URL = "https://shopshield.tguneev.workers.dev";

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
  [/(recommended|suggested|best\s+value)\s+(plan|option|tier)\s+(pre[- ]selected|highlighted)/i, "misdirection", 0.82],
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
    #shopshield-tooltip.visible {
      opacity: 1;
      transform: translateY(0);
    }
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

// ── On-Page Floating ShopShield Widget ─────────────────────────────────────
function injectFloatingWidget(flagged = []) {
  const existing = document.getElementById("shopshield-floating-widget");
  if (existing) existing.remove();

  const flaggedCount = flagged.length;
  const highCount = flagged.filter((f) => f.severity === "high").length;
  const siteName = getSite().toUpperCase();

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
      width: 300px;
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
        <div style="font-weight:800; font-size:13px; color:#ffffff;">ShopShield AI · ${siteName}</div>
        <button id="ss-close-btn" style="background:none; border:none; color:#94a3b8; font-size:15px; cursor:pointer;">✕</button>
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
        <div style="background:rgba(255,255,255,0.05); border-radius:10px; padding:9px;">
          <div style="font-size:9px; color:#94a3b8; font-weight:700; text-transform:uppercase;">Patterns Found</div>
          <div style="font-size:18px; font-weight:900; color:${flaggedCount > 0 ? "#f87171" : "#34d399"};">${flaggedCount}</div>
        </div>
        <div style="background:rgba(255,255,255,0.05); border-radius:10px; padding:9px;">
          <div style="font-size:9px; color:#94a3b8; font-weight:700; text-transform:uppercase;">High Severity</div>
          <div style="font-size:18px; font-weight:900; color:${highCount > 0 ? "#fb923c" : "#cbd5e1"};">${highCount}</div>
        </div>
      </div>

      <div style="font-size:11px; line-height:1.45; color:#cbd5e1; background:rgba(79,70,229,0.14); border-left:3px solid #6366f1; padding:8px 10px; border-radius:6px;">
        ${
          flaggedCount > 0
            ? `Detected ${flaggedCount} potential CCPA 2023 dark pattern signal(s) on this page. Hover highlighted elements for details.`
            : "No manipulative countdowns, hidden fee warnings, or confirmshaming cues detected on this page."
        }
      </div>

      <a href="${WEB_APP_URL}/shield" target="_blank" rel="noopener noreferrer" style="
        display:block; text-align:center; background:#4f46e5; color:#ffffff; text-decoration:none;
        padding:8px 10px; border-radius:9px; font-size:11px; font-weight:700;
      ">Open Shield Workbench →</a>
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

// ── Message Listener ───────────────────────────────────────────────────────
if (chrome && chrome.runtime && chrome.runtime.onMessage) {
  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (msg.action === "rescan") {
      clearHighlights();
      flagElements()
        .then((flagged) => {
          injectFloatingWidget(flagged);
          sendResponse({ status: "done", count: flagged.length });
        })
        .catch(() => {
          sendResponse({ status: "error" });
        });
      return true;
    }

    if (msg.action === "toggleHighlights") {
      toggleHighlights(msg.visible);
      sendResponse({ status: "ok" });
    }
  });
}

// ── Auto-Run on Load ───────────────────────────────────────────────────────
flagElements()
  .then((flagged) => injectFloatingWidget(flagged))
  .catch(() => injectFloatingWidget([]));
