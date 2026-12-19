// ── ShopShield AI · Popup Controller ──────────────────────────
const SUPPORTED_SITES = ['flipkart.com', 'amazon.in', 'amazon.com', 'meesho.com', 'myntra.com', 'croma.com', 'tatacliq.com', 'ajio.com', 'nykaa.com'];
const API_BASE = 'https://shopshield.tguneev.workers.dev';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const LABEL_COLORS = {
  fake_urgency: "#f87171",
  hidden_costs: "#fb923c",
  confirmshaming: "#a78bfa",
  trick_questions: "#fbbf24",
  forced_continuity: "#60a5fa",
  roach_motel: "#f87171",
  misdirection: "#34d399",
  social_proof_manipulation: "#22d3ee"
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

const LABEL_DESCRIPTIONS = {
  fake_urgency: "Creates artificial time pressure or scarcity ('Only 2 left in stock!')",
  hidden_costs: "Reveals extra charges late in checkout ('Convenience fee added')",
  confirmshaming: "Uses emotional guilt to discourage opting out ('No thanks, I hate saving')",
  trick_questions: "Confusing opt-ins or pre-selected expensive warranties",
  forced_continuity: "Auto-renewing subscriptions with difficult cancellation flows",
  roach_motel: "Extremely easy to sign up, tedious to cancel or delete account",
  misdirection: "Draws visual focus away from standard or cheaper choices",
  social_proof_manipulation: "Fake, unverified or inflated popularity signals"
};

// ── State ───────────────────────────────────────────────────
let highlightsVisible = true;
let currentTabUrl = '';
let currentSite = 'unknown';
let activeProductState = null;
let activeHistoryState = [];
let activeRange = '3m';

// ── Tab Navigation ──────────────────────────────────────────
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const targetTab = btn.getAttribute('data-tab');
    tabButtons.forEach(b => b.classList.remove('active'));
    tabPanels.forEach(p => p.classList.remove('active'));

    btn.classList.add('active');
    const panel = document.getElementById(`panel-${targetTab}`);
    if (panel) panel.classList.add('active');
  });
});

// ── Helper Functions ────────────────────────────────────────
function getSiteFromUrl(url) {
  try {
    const host = new URL(url).hostname;
    if (host.includes('flipkart')) return 'flipkart';
    if (host.includes('amazon')) return 'amazon';
    if (host.includes('meesho')) return 'meesho';
    if (host.includes('myntra')) return 'myntra';
    if (host.includes('croma')) return 'croma';
    if (host.includes('tatacliq')) return 'tatacliq';
    if (host.includes('ajio')) return 'ajio';
    if (host.includes('nykaa')) return 'nykaa';
  } catch (e) {}
  return 'unknown';
}

function isSupportedSite(url) {
  return SUPPORTED_SITES.some(site => url && url.includes(site));
}

function getSiteClass(site) {
  if (site === 'flipkart') return 'site-flipkart';
  if (site === 'amazon') return 'site-amazon';
  if (site === 'meesho') return 'site-meesho';
  if (site === 'myntra') return 'site-myntra';
  if (site === 'croma') return 'site-croma';
  return 'site-unknown';
}

function getTimeSince(timestamp) {
  if (!timestamp) return '';
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return Math.floor(seconds / 60) + 'm ago';
  return Math.floor(seconds / 3600) + 'h ago';
}

function setStatus(type, text) {
  const bar = document.getElementById('status-bar');
  const dot = bar.querySelector('.status-dot');
  const label = document.getElementById('status-text');

  bar.className = type === 'scanning' ? 'scanning' : type === 'error' ? 'error' : '';
  bar.id = 'status-bar';
  dot.className = type === 'scanning' ? 'status-dot pulse' : 'status-dot';
  label.textContent = text;
}

// ── Dark Pattern Breakdown & Item Builders ──────────────────
function buildCategoryBreakdown(flagged) {
  const counts = {};
  flagged.forEach(f => {
    counts[f.label] = (counts[f.label] || 0) + 1;
  });

  const catGrid = document.getElementById('cat-grid');
  const catSection = document.getElementById('categories');
  catGrid.innerHTML = '';

  if (Object.keys(counts).length === 0) {
    catSection.style.display = 'none';
    return;
  }

  catSection.style.display = 'block';
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);

  sorted.forEach(([label, count]) => {
    const color = LABEL_COLORS[label] || '#718096';
    const icon = LABEL_ICONS[label] || '⚠️';
    const chip = document.createElement('div');
    chip.className = 'cat-chip';
    chip.style.color = color;
    chip.style.borderColor = color + '40';
    chip.title = LABEL_DESCRIPTIONS[label] || '';
    chip.innerHTML = `
      <span>${icon}</span>
      <span>${label.replace(/_/g, ' ')}</span>
      <span class="cat-count">${count}</span>
    `;
    catGrid.appendChild(chip);
  });
}

function buildDetectionList(flagged) {
  const container = document.getElementById('items');
  const listCount = document.getElementById('list-count');
  container.innerHTML = '';

  if (flagged.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🛡️</div>
        <div class="empty-title">Clean & Fair UI</div>
        <div class="empty-desc">No deceptive patterns, fake timers, or sneaky add-ons detected on this page.</div>
      </div>
    `;
    listCount.textContent = '';
    return;
  }

  listCount.textContent = flagged.length;
  const sorted = [...flagged].sort((a, b) => b.confidence - a.confidence);

  sorted.forEach((f) => {
    const color = LABEL_COLORS[f.label] || '#f87171';
    const icon = LABEL_ICONS[f.label] || '⚠️';
    const confPercent = Math.round(f.confidence * 100);

    const div = document.createElement('div');
    div.className = 'item';
    div.style.borderLeftColor = color;
    div.title = LABEL_DESCRIPTIONS[f.label] || '';

    div.innerHTML = `
      <div class="item-top">
        <div class="label" style="color:${color}">
          <span>${icon}</span>
          ${f.label.replace(/_/g, ' ')}
        </div>
        <span class="severity-badge severity-${f.severity}">${f.severity}</span>
      </div>
      <div class="text">"${escapeHtml(f.text)}"</div>
      <div class="meta">
        <span>${confPercent}% confidence</span>
        <div class="confidence-bar">
          <div class="confidence-fill" style="width:${confPercent}%; background:${color};"></div>
        </div>
      </div>
    `;
    container.appendChild(div);
  });
}

// ── Smart Shopping Features: Real Price Graph, Comparison, Coupons ─
function formatShortDate(iso) {
  try {
    return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  } catch {
    return '';
  }
}

function getRangeCutoff(range) {
  const days = range === '1m' ? 30 : range === '3m' ? 90 : range === '6m' ? 180 : 365;
  return Date.now() - days * 24 * 60 * 60 * 1000;
}

function drawPriceChart(history) {
  const svg = document.getElementById('price-svg');
  if (!svg) return;

  const gradDef = `
    <defs>
      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#5855E5" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#5855E5" stop-opacity="0"/>
      </linearGradient>
    </defs>
  `;

  if (!history || history.length === 0) {
    svg.innerHTML = gradDef + `
      <line x1="16" y1="55" x2="344" y2="55" stroke="#334155" stroke-width="1.5" stroke-dasharray="5 5"/>
      <text x="180" y="48" text-anchor="middle" fill="#64748b" font-size="11" font-family="Inter, sans-serif">No product price detected on this tab yet</text>
    `;
    return;
  }

  const prices = history.map(h => Number(h.price));
  const minP = Math.min(...prices);
  const maxP = Math.max(...prices);
  const padX = 20;
  const padTop = 18;
  const padBottom = 26;
  const width = 360 - padX * 2;
  const height = 110 - padTop - padBottom;

  if (history.length === 1) {
    const y = padTop + height / 2;
    const pStr = `₹${prices[0].toLocaleString('en-IN')}`;
    const dStr = formatShortDate(history[0].recorded_at) || 'Today';
    svg.innerHTML = gradDef + `
      <line x1="${padX}" y1="${y}" x2="${360 - padX}" y2="${y}" stroke="#4f46e5" stroke-width="2" stroke-dasharray="4 4"/>
      <circle cx="180" cy="${y}" r="6" fill="#34d399" stroke="#0f172a" stroke-width="2.5"/>
      <text x="180" y="${y - 14}" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="700" font-family="Inter, sans-serif">${pStr} (${dStr})</text>
      <text x="180" y="102" text-anchor="middle" fill="#64748b" font-size="9.5" font-family="Inter, sans-serif">1st snapshot recorded — revisit later to see price changes</text>
    `;
    return;
  }

  const span = maxP - minP || Math.max(minP * 0.05, 1);
  const pts = history.map((h, i) => {
    const x = padX + (i / (history.length - 1)) * width;
    const y = padTop + height - ((Number(h.price) - minP) / span) * height;
    return { x, y, price: Number(h.price), date: h.recorded_at };
  });

  const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const areaD = `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${110 - padBottom} L ${pts[0].x.toFixed(1)} ${110 - padBottom} Z`;
  const last = pts[pts.length - 1];
  const lowPt = pts.reduce((a, b) => (b.price < a.price ? b : a), pts[0]);

  const firstDate = formatShortDate(pts[0].date);
  const lastDate = formatShortDate(last.date);

  svg.innerHTML = gradDef + `
    <path d="${areaD}" fill="url(#chartGrad)"/>
    <path d="${lineD}" fill="none" stroke="#6366f1" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${lowPt.x.toFixed(1)}" cy="${lowPt.y.toFixed(1)}" r="4" fill="#34d399"/>
    <circle cx="${last.x.toFixed(1)}" cy="${last.y.toFixed(1)}" r="5" fill="#38bdf8" stroke="#0f172a" stroke-width="2"/>
    <text x="${padX}" y="102" fill="#64748b" font-size="9.5" font-family="Inter, sans-serif">${escapeHtml(firstDate)}</text>
    <text x="${360 - padX}" y="102" text-anchor="end" fill="#64748b" font-size="9.5" font-family="Inter, sans-serif">${escapeHtml(lastDate)}</text>
  `;
}

function renderPriceGraph(product, history, summary) {
  const titleEl = document.getElementById('graph-prod-title');
  const curEl = document.getElementById('graph-cur-price');
  const lowEl = document.getElementById('graph-low-price');
  const highEl = document.getElementById('graph-high-price');
  const metaLabel = document.getElementById('chart-meta-label');
  const verdictBox = document.getElementById('verdict-box');
  const verdictIcon = document.getElementById('verdict-icon');
  const verdictTitle = document.getElementById('verdict-title');
  const verdictDesc = document.getElementById('verdict-desc');

  if (!product && !summary) {
    titleEl.textContent = 'Open a product page to track its real price';
    curEl.textContent = '—';
    lowEl.textContent = '—';
    highEl.textContent = '—';
    metaLabel.textContent = 'LIVE PRICE HISTORY';
    verdictBox.className = 'verdict-box';
    verdictIcon.textContent = '📊';
    verdictTitle.textContent = 'No Product Detected';
    verdictDesc.textContent = 'Browse a specific product page on Amazon, Flipkart, Myntra, Meesho or Croma. ShopShield automatically logs its real price.';
    drawPriceChart([]);
    return;
  }

  const cutoff = getRangeCutoff(activeRange);
  const filtered = (history || []).filter(h => new Date(h.recorded_at).getTime() >= cutoff);
  const chartData = filtered.length ? filtered : (history || []);

  const prices = chartData.map(h => Number(h.price));
  const cur = summary?.current ?? product?.price ?? prices[prices.length - 1] ?? 0;
  const low = prices.length ? Math.min(...prices) : cur;
  const high = prices.length ? Math.max(...prices) : cur;
  const title = summary?.title || product?.title || 'Current Product';
  const obsCount = chartData.length;

  titleEl.textContent = title;
  curEl.textContent = `₹${cur.toLocaleString('en-IN')}`;
  lowEl.textContent = `₹${low.toLocaleString('en-IN')}`;
  highEl.textContent = `₹${high.toLocaleString('en-IN')}`;
  metaLabel.textContent = `LIVE HISTORY · ${obsCount} SNAPSHOT${obsCount === 1 ? '' : 'S'}`;

  drawPriceChart(chartData);

  if (obsCount <= 1) {
    verdictBox.className = 'verdict-box';
    verdictIcon.textContent = '🆕';
    verdictTitle.textContent = 'Tracking Started for This Item';
    const since = formatShortDate(summary?.trackingSince || new Date().toISOString());
    const mrpNote = (summary?.mrp || product?.mrp) > cur
      ? ` Listed MRP is ₹${(summary?.mrp || product?.mrp).toLocaleString('en-IN')}.`
      : '';
    verdictDesc.textContent = `First real snapshot recorded (${since}) at ₹${cur.toLocaleString('en-IN')}.${mrpNote} Price changes are logged automatically across visits.`;
  } else {
    const diffFromLow = low > 0 ? ((cur - low) / low) * 100 : 0;
    if (diffFromLow <= 5) {
      verdictBox.className = 'verdict-box';
      verdictIcon.textContent = '🌟';
      verdictTitle.textContent = 'At or Near Observed Low';
      verdictDesc.textContent = `Current price ₹${cur.toLocaleString('en-IN')} is within 5% of the lowest recorded price (₹${low.toLocaleString('en-IN')}) across ${obsCount} snapshots.`;
    } else {
      verdictBox.className = 'verdict-box warning';
      verdictIcon.textContent = '⚠️';
      verdictTitle.textContent = 'Above Observed Low';
      verdictDesc.textContent = `Currently ₹${(cur - low).toLocaleString('en-IN')} above the lowest recorded price (₹${low.toLocaleString('en-IN')}). Consider setting a Price Alert below.`;
    }
  }
}

function renderStoreComparisons(product) {
  const list = document.getElementById('compare-list');
  const query = encodeURIComponent((product?.title || '').slice(0, 90));
  const curSite = product?.site || currentSite;

  const stores = [
    { key: 'amazon', name: 'Amazon India', delivery: 'Check live Prime price', link: query ? `https://www.amazon.in/s?k=${query}` : 'https://www.amazon.in' },
    { key: 'flipkart', name: 'Flipkart', delivery: 'Check live sale price', link: query ? `https://www.flipkart.com/search?q=${query}` : 'https://www.flipkart.com' },
    { key: 'croma', name: 'Croma', delivery: 'Store pickup & delivery', link: query ? `https://www.croma.com/searchB?q=${query}` : 'https://www.croma.com' },
    { key: 'reliance', name: 'Reliance Digital', delivery: 'Check electronics offers', link: query ? `https://www.reliancedigital.in/search?q=${query}` : 'https://www.reliancedigital.in' },
    { key: 'meesho', name: 'Meesho', delivery: 'Check budget listings', link: query ? `https://www.meesho.com/search?q=${query}` : 'https://www.meesho.com' }
  ];

  list.innerHTML = '';
  stores.forEach(s => {
    const isCurrent = s.key === curSite && product?.price;
    const card = document.createElement('div');
    card.className = `compare-card ${isCurrent ? 'lowest' : ''}`;
    card.innerHTML = `
      <div class="store-info">
        <div class="store-logo-box">${s.name.charAt(0)}</div>
        <div>
          <div class="store-name">${s.name}</div>
          <div class="store-delivery">${isCurrent ? 'Currently viewing here' : s.delivery}</div>
        </div>
      </div>
      <div class="store-price-action">
        ${isCurrent ? `<span class="store-lowest-tag">OPEN NOW</span><br/><span class="store-price">₹${Number(product.price).toLocaleString('en-IN')}</span>` : ''}
        <a href="${s.link}" target="_blank" rel="noopener noreferrer" class="btn-buy">${isCurrent ? 'Open →' : 'Search Live →'}</a>
      </div>
    `;
    list.appendChild(card);
  });
}

// Wire 1M / 3M / 6M / 1Y range filter buttons
document.querySelectorAll('.range-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.range-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeRange = btn.getAttribute('data-range') || '3m';
    renderPriceGraph(activeProductState, activeHistoryState, null);
  });
});

function renderCoupons(site = 'flipkart') {
  const list = document.getElementById('coupon-list');
  const couponsBySite = {
    flipkart: [
      { code: 'FLIPKART500', desc: 'Flat ₹500 off on orders above ₹4,999' },
      { code: 'BIGSAVER10', desc: '10% instant discount on HDFC/ICICI cards' },
      { code: 'SUPERCOIN50', desc: 'Use 50 SuperCoins to save ₹150' }
    ],
    amazon: [
      { code: 'AMZPRIME200', desc: 'Flat ₹200 cashback for Prime Members' },
      { code: 'APAY100', desc: 'Pay via Amazon Pay UPI and save ₹100' },
      { code: 'ELECTRO5', desc: '5% extra instant discount on select gadgets' }
    ],
    myntra: [
      { code: 'MYNTRA400', desc: '₹400 off on first purchase above ₹1,999' },
      { code: 'STYLE15', desc: '15% extra off on top premium brands' }
    ],
    unknown: [
      { code: 'SHIELD200', desc: 'ShopShield Verified: Extra ₹200 off across partner stores' },
      { code: 'FESTIVE500', desc: 'Flat ₹500 discount on eligible orders above ₹4,999' }
    ]
  };

  const coupons = couponsBySite[site] || couponsBySite['unknown'];
  list.innerHTML = '';

  coupons.forEach(c => {
    const div = document.createElement('div');
    div.className = 'coupon-card';
    div.innerHTML = `
      <div>
        <span class="coupon-code-badge">${c.code}</span>
        <div class="coupon-desc">${c.desc}</div>
      </div>
      <button class="btn-copy" data-code="${c.code}">Copy Code</button>
    `;
    list.appendChild(div);
  });

  // Attach copy listeners
  list.querySelectorAll('.btn-copy').forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.getAttribute('data-code');
      navigator.clipboard.writeText(code).then(() => {
        btn.textContent = '✓ Copied!';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = 'Copy Code';
          btn.classList.remove('copied');
        }, 2000);
      });
    });
  });
}

// ── Alert Handler ───────────────────────────────────────────
document.getElementById('btn-save-alert').addEventListener('click', () => {
  const priceInput = document.getElementById('alert-price');
  const contactInput = document.getElementById('alert-contact');
  const successBox = document.getElementById('alert-success');

  const price = priceInput.value.trim();
  const contact = contactInput.value.trim();

  if (!price) {
    alert('Please enter a target price.');
    return;
  }

  // Save in local storage and sync to ShopShield Edge API
  const alertData = { price, contact, url: currentTabUrl, date: new Date().toISOString() };
  chrome.storage.local.get(['savedAlerts'], (res) => {
    const alerts = res.savedAlerts || [];
    alerts.push(alertData);
    chrome.storage.local.set({ savedAlerts: alerts });
  });
  fetch(`${API_BASE}/api/alerts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      productName: document.getElementById('graph-prod-title')?.textContent || 'Tracked Product',
      productUrl: currentTabUrl,
      targetPrice: Number(price),
      contact: contact || 'browser-popup',
      site: currentSite
    })
  }).catch(() => {});

  successBox.style.display = 'block';
  setTimeout(() => {
    successBox.style.display = 'none';
  }, 4000);
});

// ── Main Render Pipeline ────────────────────────────────────
function render(data) {
  const flagged = data.flagged || [];
  const site = data.site || getSiteFromUrl(data.url) || 'unknown';
  const url = data.url || '';
  const scanned = data.scannedCount || 0;
  const timestamp = data.timestamp;

  currentTabUrl = url;
  currentSite = site;

  // Site info
  const badge = document.getElementById('site-badge');
  badge.textContent = site;
  badge.className = `site-badge ${getSiteClass(site)}`;
  document.getElementById('site-url').textContent = url ? url.slice(0, 48) + '...' : 'No active page';

  // Stats
  document.getElementById('total-count').textContent = flagged.length;
  document.getElementById('high-count').textContent = flagged.filter(f => f.severity === 'high').length;
  document.getElementById('scanned-count').textContent = scanned;

  // Status
  const timeStr = getTimeSince(timestamp);
  if (flagged.length > 0) {
    setStatus('done', `Shield Active: Flagged ${flagged.length} dark patterns · ${timeStr}`);
  } else if (timestamp) {
    setStatus('done', `Shield Active: Page verified fair · ${timeStr}`);
  } else {
    setStatus('scanning', 'Scanning for dark patterns & prices...');
  }

  // Category breakdown & Detection list
  buildCategoryBreakdown(flagged);
  buildDetectionList(flagged);

  // Render Smart Shopping Features using REAL product data from current tab
  const productMatchesTab = data.activeProduct && data.activeProduct.url === url;
  activeProductState = productMatchesTab ? data.activeProduct : null;
  activeHistoryState = productMatchesTab ? (data.activePriceHistory || []) : [];
  const activeSummary = productMatchesTab ? (data.activePriceSummary || null) : null;

  renderPriceGraph(activeProductState, activeHistoryState, activeSummary);
  renderStoreComparisons(activeProductState);
  renderCoupons(site);
}

// ── Content Script Injection & Communication ────────────────
async function injectContentScript(tabId) {
  try {
    await chrome.scripting.executeScript({
      target: { tabId },
      files: ['content.js']
    });
    return true;
  } catch (e) {
    console.warn('ShopShield AI: Failed to inject content script', e);
    return false;
  }
}

function sendMessageWithFallback(tabId, message, callback) {
  chrome.tabs.sendMessage(tabId, message, async (response) => {
    if (chrome.runtime.lastError) {
      const injected = await injectContentScript(tabId);
      if (injected) {
        setTimeout(() => {
          chrome.tabs.sendMessage(tabId, message, (retryResponse) => {
            if (chrome.runtime.lastError) {
              callback(null, 'injection_ran');
            } else {
              callback(retryResponse, null);
            }
          });
        }, 1500);
      } else {
        callback(null, 'injection_failed');
      }
    } else {
      callback(response, null);
    }
  });
}

// ── Button Handlers ─────────────────────────────────────────
document.getElementById('btn-rescan').addEventListener('click', () => {
  const btn = document.getElementById('btn-rescan');
  btn.classList.add('spinning');
  setStatus('scanning', 'Rescanning page with AI Shield...');

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (!tabs[0]) {
      btn.classList.remove('spinning');
      setStatus('error', 'No active tab found.');
      return;
    }

    const tab = tabs[0];
    const tabUrl = tab.url || '';

    if (!isSupportedSite(tabUrl)) {
      btn.classList.remove('spinning');
      setStatus('error', 'Site not supported. Try Amazon, Flipkart, Myntra, or Meesho.');
      return;
    }

    sendMessageWithFallback(tab.id, { action: 'rescan' }, (response, error) => {
      btn.classList.remove('spinning');
      if (error === 'injection_failed') {
        setStatus('error', 'Could not inject scanner. Try refreshing the page.');
        return;
      }

      setTimeout(() => {
        chrome.storage.local.get(
          ['flagged', 'site', 'url', 'scannedCount', 'timestamp', 'apiError', 'activeProduct', 'activePriceHistory', 'activePriceSummary'],
          (data) => {
            if (data.apiError) {
              setStatus('error', 'API offline. Using local AI pattern rules.');
            }
            render(data);
          }
        );
      }, 1400);
    });
  });
});

document.getElementById('btn-toggle').addEventListener('click', () => {
  highlightsVisible = !highlightsVisible;
  const btn = document.getElementById('btn-toggle');
  btn.textContent = highlightsVisible ? '👁️' : '👁️‍🗨️';
  btn.title = highlightsVisible ? 'Hide highlights on page' : 'Show highlights on page';

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) {
      chrome.tabs.sendMessage(tabs[0].id, {
        action: 'toggleHighlights',
        visible: highlightsVisible
      });
    }
  });
});

// ── Site Authenticity Card Renderer ───────────────────────
function renderAuthenticity(auth) {
  const card = document.getElementById('auth-card');
  const title = document.getElementById('auth-title');
  const score = document.getElementById('auth-score');
  const desc = document.getElementById('auth-desc');
  const reasonsEl = document.getElementById('auth-reasons');
  const link = document.getElementById('auth-official-link');
  if (!card || !auth) return;

  card.style.display = 'block';
  reasonsEl.innerHTML = '';
  link.style.display = 'none';

  if (auth.verdict === 'verified') {
    card.style.background = 'rgba(17, 94, 89, 0.22)';
    card.style.borderColor = 'rgba(45, 212, 191, 0.35)';
    title.style.color = '#5eead4';
    title.textContent = `✓ Verified Official Store (${auth.matchedBrand || auth.hostname})`;
    score.textContent = 'HTTPS';
    score.style.background = 'rgba(45, 212, 191, 0.16)';
    score.style.color = '#99f6e4';
    desc.textContent = auth.recommendation || `Confirmed authentic domain: ${auth.hostname}`;
  } else if (auth.verdict === 'phishing_risk') {
    card.style.background = 'rgba(153, 27, 27, 0.35)';
    card.style.borderColor = 'rgba(239, 68, 68, 0.55)';
    title.style.color = '#fca5a5';
    title.textContent = '🚨 Possible Clone / Phishing Site';
    score.textContent = `Risk ${auth.riskScore}/100`;
    score.style.background = 'rgba(239, 68, 68, 0.28)';
    score.style.color = '#fee2e2';
    desc.textContent = auth.recommendation || 'Do not enter passwords, cards or UPI details.';
    (auth.reasons || []).slice(0, 3).forEach(r => {
      const li = document.createElement('div');
      li.textContent = `• ${r}`;
      reasonsEl.appendChild(li);
    });
    if (auth.officialDomain) {
      link.href = auth.officialDomain;
      link.textContent = `Open Official ${auth.matchedBrand || 'Store'} →`;
      link.style.display = 'block';
    }
  } else if (auth.verdict === 'suspicious') {
    card.style.background = 'rgba(146, 64, 14, 0.28)';
    card.style.borderColor = 'rgba(245, 158, 11, 0.45)';
    title.style.color = '#fcd34d';
    title.textContent = '⚠️ Suspicious Website — Verify URL';
    score.textContent = `Risk ${auth.riskScore}/100`;
    score.style.background = 'rgba(245, 158, 11, 0.22)';
    score.style.color = '#fef3c7';
    desc.textContent = auth.recommendation || 'Double-check the web address before ordering.';
    (auth.reasons || []).slice(0, 2).forEach(r => {
      const li = document.createElement('div');
      li.textContent = `• ${r}`;
      reasonsEl.appendChild(li);
    });
    if (auth.officialDomain) {
      link.href = auth.officialDomain;
      link.textContent = `Verify on Official ${auth.matchedBrand || 'Store'} →`;
      link.style.display = 'block';
    }
  } else {
    card.style.background = 'rgba(255, 255, 255, 0.04)';
    card.style.borderColor = 'rgba(255, 255, 255, 0.1)';
    title.style.color = '#cbd5e1';
    title.textContent = 'ℹ️ Unverified Store';
    score.textContent = auth.protocol === 'https:' ? 'HTTPS' : 'HTTP';
    score.style.background = 'rgba(255, 255, 255, 0.08)';
    score.style.color = '#cbd5e1';
    desc.textContent = auth.recommendation || `Domain "${auth.hostname}" is not on the verified list.`;
  }
}

function checkActiveTabAuthenticity(tab) {
  if (!tab || !tab.url || !/^https?:/i.test(tab.url)) return;
  let host = '';
  try { host = new URL(tab.url).hostname.toLowerCase().replace(/^www\./, ''); } catch { return; }

  // Show cached result immediately if available
  chrome.storage.local.get([`auth:${host}`], (res) => {
    if (res[`auth:${host}`]) renderAuthenticity(res[`auth:${host}`]);
  });

  // Confirm live via Edge API so even newly opened / non-refreshed tabs are verified
  fetch(`${API_BASE}/api/check-site`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url: tab.url, title: tab.title || '' })
  })
    .then(r => (r.ok ? r.json() : null))
    .then(data => {
      if (data && data.verdict) {
        renderAuthenticity(data);
        chrome.storage.local.set({ [`auth:${host}`]: data });
      }
    })
    .catch(() => {});
}

// ── Initial Load ────────────────────────────────────────────
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const tab = tabs[0];
  const tabUrl = tab?.url || '';
  const site = getSiteFromUrl(tabUrl);

  checkActiveTabAuthenticity(tab);

  const badge = document.getElementById('site-badge');
  badge.textContent = site;
  badge.className = `site-badge ${getSiteClass(site)}`;
  document.getElementById('site-url').textContent = tabUrl ? tabUrl.slice(0, 48) + '...' : 'No URL';

  if (!isSupportedSite(tabUrl)) {
    setStatus('error', 'Browse on Amazon, Flipkart, Myntra or Meesho to track prices & dark patterns.');
    document.getElementById('total-count').textContent = '0';
    document.getElementById('high-count').textContent = '0';
    document.getElementById('scanned-count').textContent = '0';
    renderPriceGraph(null, [], null);
    renderStoreComparisons(null);
    renderCoupons('unknown');
    return;
  }

  chrome.storage.local.get(
    ['flagged', 'site', 'url', 'scannedCount', 'timestamp', 'apiError', 'activeProduct', 'activePriceHistory', 'activePriceSummary'],
    (data) => {
      if (data.url && data.url === tabUrl && data.timestamp) {
        if (data.apiError) {
          setStatus('error', 'API offline. Using client-side rule engine.');
        }
        render(data);
      } else {
        setStatus('scanning', 'Scanning page & logging live price...');
        sendMessageWithFallback(tab.id, { action: 'rescan' }, () => {
          setTimeout(() => {
            chrome.storage.local.get(
              ['flagged', 'site', 'url', 'scannedCount', 'timestamp', 'apiError', 'activeProduct', 'activePriceHistory', 'activePriceSummary'],
              (freshData) => {
                render(freshData);
              }
            );
          }, 1600);
        });
      }
    }
  );
});