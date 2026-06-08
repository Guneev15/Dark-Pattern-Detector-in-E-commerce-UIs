const API_URL = "http://127.0.0.1:5000/predict";

const getSite = () => {
  const host = window.location.hostname;
  if (host.includes("flipkart")) return "flipkart";
  if (host.includes("amazon")) return "amazon";
  if (host.includes("meesho")) return "meesho";
  return "unknown";
};

const LABEL_COLORS = {
  fake_urgency: "#e53e3e",
  hidden_costs: "#dd6b20",
  confirmshaming: "#805ad5",
  trick_questions: "#d69e2e",
  forced_continuity: "#3182ce",
  roach_motel: "#e53e3e",
  misdirection: "#38a169",
  social_proof_manipulation: "#00b5d8",
  not_dark: null
};

const extractElements = () => {
  const selectors = [
    "button", "label", "span", "p", "div",
    "[class*='offer']", "[class*='badge']",
    "[class*='stock']", "[class*='deal']",
    "[class*='timer']", "[class*='urgency']"
  ];

  const seen = new Set();
  const results = [];

  selectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      if (seen.has(el)) return;
      seen.add(el);

      const text = el.innerText?.trim();
      if (!text || text.length < 8 || text.length > 120) return;
      if (el.children.length > 3) return; // skip containers

      results.push({ text, element: el });
    });
  });

  return results;
};

const flagElements = async () => {
  const items = extractElements();
  if (!items.length) return;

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
    return;
  }

  let flagged = [];

  predictions.forEach((pred, idx) => {
    if (pred.label === "not_dark" || pred.confidence < 0.65) return;

    const el = items[idx].element;
    const color = LABEL_COLORS[pred.label] || "#e53e3e";

    el.style.outline = `2px solid ${color}`;
    el.style.outlineOffset = "2px";
    el.setAttribute("data-dark-pattern", pred.label);
    el.setAttribute("data-dark-confidence", pred.confidence);
    el.title = `⚠️ Dark Pattern: ${pred.label.replace(/_/g, " ")} (${Math.round(pred.confidence * 100)}% confidence)`;

    flagged.push({
      text: pred.text,
      label: pred.label,
      confidence: pred.confidence,
      severity: pred.severity
    });
  });

  // Store results for popup
  if (chrome && chrome.storage && chrome.storage.local) {
    chrome.storage.local.set({
      flagged,
      url: window.location.href,
      site,
      timestamp: Date.now()
    });
  }
};

// Run on page load
flaggedElements = [];
flagElements();