// ── Dark Pattern Detector · Content Script ──────────────────
const API_URL = "http://127.0.0.1:5000/predict";

// ── Site Detection ──────────────────────────────────────────
const getSite = () => {
  const host = window.location.hostname;
  if (host.includes("flipkart")) return "flipkart";
  if (host.includes("amazon")) return "amazon";
  if (host.includes("meesho")) return "meesho";
  return "unknown";
};

// ── Label Config ────────────────────────────────────────────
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

// ── Text Utilities ──────────────────────────────────────────
const normalizeText = (text) => text.replace(/\s+/g, ' ').trim().toLowerCase();

const isPriceOnly = (text) => {
  const pricePattern = /^[\s₹$€£%0-9,.\-off\s]+$/i;
  const discountPattern = /^\d+%\s*off$/i;
  const justPrice = /^₹[\d,]+(\s+₹[\d,]+)?(\s+\d+%\s*off)?$/;
  return pricePattern.test(text) || discountPattern.test(text) || justPrice.test(text);
};

// ── Tooltip Component ───────────────────────────────────────
function createTooltip() {
  if (document.getElementById('dpd-tooltip')) return;

  const tooltip = document.createElement('div');
  tooltip.id = 'dpd-tooltip';
  tooltip.innerHTML = `
    <div id="dpd-tooltip-inner">
      <div id="dpd-tooltip-icon"></div>
      <div id="dpd-tooltip-content">
        <div id="dpd-tooltip-label"></div>
        <div id="dpd-tooltip-text"></div>
        <div id="dpd-tooltip-conf"></div>
      </div>
    </div>
  `;

  const style = document.createElement('style');
  style.textContent = `
    #dpd-tooltip {
      position: fixed;
      z-index: 2147483647;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.15s ease, transform 0.15s ease;
      transform: translateY(4px);
    }
    #dpd-tooltip.visible {
      opacity: 1;
      transform: translateY(0);
    }
    #dpd-tooltip-inner {
      background: #1a1d2e;
      border: 1px solid rgba(99, 102, 241, 0.3);
      border-radius: 10px;
      padding: 10px 14px;
      display: flex;
      align-items: flex-start;
      gap: 10px;
      max-width: 300px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.5);
      font-family: 'Inter', -apple-system, sans-serif;
    }
    #dpd-tooltip-icon {
      font-size: 18px;
      line-height: 1;
      flex-shrink: 0;
      margin-top: 2px;
    }
    #dpd-tooltip-label {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 3px;
    }
    #dpd-tooltip-text {
      font-size: 12px;
      color: #a0aec0;
      line-height: 1.4;
      margin-bottom: 4px;
    }
    #dpd-tooltip-conf {
      font-size: 10px;
      color: #4a5568;
    }

    /* Highlight animation */
    @keyframes dpd-glow {
      0%, 100% { box-shadow: 0 0 0 2px var(--dpd-color), 0 0 8px var(--dpd-color-alpha); }
      50% { box-shadow: 0 0 0 2px var(--dpd-color), 0 0 16px var(--dpd-color-alpha); }
    }
    [data-dpd-flagged] {
      position: relative;
      animation: dpd-glow 2s ease-in-out 2;
    }
    [data-dpd-flagged]::after {
      content: attr(data-dpd-icon);
      position: absolute;
      top: -8px;
      right: -8px;
      font-size: 12px;
      background: #1a1d2e;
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
    [data-dpd-hidden] {
      outline: none !important;
      box-shadow: none !important;
      animation: none !important;
    }
    [data-dpd-hidden]::after {
      display: none !important;
    }
  `;

  document.head.appendChild(style);
  document.body.appendChild(tooltip);
}

function showTooltip(el, e) {
  const tooltip = document.getElementById('dpd-tooltip');
  if (!tooltip) return;

  const label = el.getAttribute('data-dpd-label');
  const conf = el.getAttribute('data-dpd-confidence');
  const text = el.getAttribute('data-dpd-text');
  const color = LABEL_COLORS[label] || '#ef4444';
  const icon = LABEL_ICONS[label] || '⚠️';

  document.getElementById('dpd-tooltip-icon').textContent = icon;
  document.getElementById('dpd-tooltip-label').textContent = label.replace(/_/g, ' ');
  document.getElementById('dpd-tooltip-label').style.color = color;
  document.getElementById('dpd-tooltip-text').textContent = `"${text}"`;
  document.getElementById('dpd-tooltip-conf').textContent = `${Math.round(conf * 100)}% confidence`;

  const rect = el.getBoundingClientRect();
  tooltip.style.left = Math.min(rect.left, window.innerWidth - 320) + 'px';
  tooltip.style.top = (rect.bottom + 8) + 'px';
  tooltip.classList.add('visible');
}

function hideTooltip() {
  const tooltip = document.getElementById('dpd-tooltip');
  if (tooltip) tooltip.classList.remove('visible');
}

// ── Element Extraction ──────────────────────────────────────
const extractElements = () => {
  const selectors = [
    "button", "label", "span", "p", "div",
    "[class*='offer']", "[class*='badge']",
    "[class*='stock']", "[class*='deal']",
    "[class*='timer']", "[class*='urgency']",
    "[class*='left']", "[class*='hurry']",
    "[class*='limited']", "[class*='delivery']",
    "[class*='fee']", "[class*='charge']"
  ];

  const seenElements = new Set();
  const seenTexts = new Set();
  const results = [];

  selectors.forEach(sel => {
    try {
      document.querySelectorAll(sel).forEach(el => {
        if (seenElements.has(el)) return;
        seenElements.add(el);

        const rawText = el.innerText?.trim();
        if (!rawText || rawText.length < 8 || rawText.length > 120) return;
        if (el.children.length > 3) return;

        // Skip price-only strings
        if (isPriceOnly(rawText)) return;

        // Normalized dedup
        const normalized = normalizeText(rawText);
        if (seenTexts.has(normalized)) return;
        seenTexts.add(normalized);

        // Parent-child dedup
        const parentText = el.parentElement?.innerText?.trim();
        if (parentText && normalizeText(parentText) === normalized) {
          seenElements.add(el.parentElement);
        }

        results.push({ text: rawText, element: el });
      });
    } catch (e) {
      // Invalid selector, skip
    }
  });

  return results;
};

// ── Flag Elements ───────────────────────────────────────────
const flagElements = async () => {
  createTooltip();

  const items = extractElements();
  if (!items.length) {
    storeResults([], 0);
    return;
  }

  const texts = items.map(i => i.text);
  const site = getSite();

  let predictions;
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        texts,
        site,
        page_url: window.location.href
      })
    });
    const data = await res.json();
    predictions = data.predictions;
  } catch (e) {
    console.warn("Dark Pattern Detector: API unreachable", e);
    storeResults([], items.length, true);
    return;
  }

  let flagged = [];

  predictions.forEach((pred, idx) => {
    if (pred.label === "not_dark" || pred.confidence < 0.60) return;

    const el = items[idx].element;
    const color = LABEL_COLORS[pred.label] || "#ef4444";
    const icon = LABEL_ICONS[pred.label] || "⚠️";

    // Apply highlight styling
    el.style.outline = `2px solid ${color}`;
    el.style.outlineOffset = "2px";
    el.style.setProperty('--dpd-color', color);
    el.style.setProperty('--dpd-color-alpha', color + '40');
    el.setAttribute('data-dpd-flagged', 'true');
    el.setAttribute('data-dpd-label', pred.label);
    el.setAttribute('data-dpd-confidence', pred.confidence);
    el.setAttribute('data-dpd-text', pred.text);
    el.setAttribute('data-dpd-icon', icon);

    // Tooltip events
    el.addEventListener('mouseenter', (e) => showTooltip(el, e));
    el.addEventListener('mouseleave', hideTooltip);

    flagged.push({
      text: pred.text,
      label: pred.label,
      confidence: pred.confidence,
      severity: pred.severity
    });
  });

  storeResults(flagged, items.length);

  // Update badge count
  updateBadge(flagged.length);
};

// ── Storage ─────────────────────────────────────────────────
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
  } catch (e) {
    console.warn("Dark Pattern Detector: chrome.storage unavailable", e);
  }
}

// ── Badge ───────────────────────────────────────────────────
function updateBadge(count) {
  try {
    if (chrome && chrome.action) {
      chrome.action.setBadgeText({ text: count > 0 ? String(count) : '' });
      chrome.action.setBadgeBackgroundColor({
        color: count > 0 ? '#ef4444' : '#22c55e'
      });
    }
  } catch (e) {
    // Badge API not available in content script context
  }
}

// ── Clear Previous Highlights ───────────────────────────────
function clearHighlights() {
  document.querySelectorAll('[data-dpd-flagged]').forEach(el => {
    el.style.outline = '';
    el.style.outlineOffset = '';
    el.removeAttribute('data-dpd-flagged');
    el.removeAttribute('data-dpd-label');
    el.removeAttribute('data-dpd-confidence');
    el.removeAttribute('data-dpd-text');
    el.removeAttribute('data-dpd-icon');
    el.style.removeProperty('--dpd-color');
    el.style.removeProperty('--dpd-color-alpha');
  });
}

// ── Toggle Highlights ───────────────────────────────────────
function toggleHighlights(visible) {
  document.querySelectorAll('[data-dpd-flagged]').forEach(el => {
    if (visible) {
      el.removeAttribute('data-dpd-hidden');
    } else {
      el.setAttribute('data-dpd-hidden', 'true');
    }
  });
}

// ── Message Listener (for popup communication) ──────────────
if (chrome && chrome.runtime && chrome.runtime.onMessage) {
  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.action === 'rescan') {
      clearHighlights();
      flagElements().then(() => {
        sendResponse({ status: 'done' });
      }).catch(err => {
        console.warn("Dark Pattern Detector: Rescan failed", err);
        sendResponse({ status: 'error' });
      });
      return true; // Keep message channel open for async response
    }

    if (msg.action === 'toggleHighlights') {
      toggleHighlights(msg.visible);
      sendResponse({ status: 'ok' });
    }
  });
}

// ── Run on Page Load ────────────────────────────────────────
flagElements().catch(err => console.warn("Dark Pattern Detector:", err));