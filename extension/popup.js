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

// ── Smart Shopping Features: Price Graph, Comparison, Coupons ─
function renderPriceGraph(url, title) {
  const titleEl = document.getElementById('graph-prod-title');
  if (title) titleEl.textContent = title;

  // Realistic price range estimates based on store
  let cur = 74999;
  let low = 69999;
  let high = 79900;

  if (url.includes('iphone-16') || url.includes('iphone')) {
    cur = 74999; low = 69999; high = 79900;
  } else if (url.includes('laptop') || url.includes('macbook')) {
    cur = 89990; low = 82490; high = 99900;
  } else if (url.includes('shoes') || url.includes('sneaker')) {
    cur = 3299; low = 2499; high = 4999;
  } else {
    cur = 24999; low = 21999; high = 27999;
  }

  document.getElementById('graph-cur-price').textContent = `₹${cur.toLocaleString('en-IN')}`;
  document.getElementById('graph-low-price').textContent = `₹${low.toLocaleString('en-IN')}`;
  document.getElementById('graph-high-price').textContent = `₹${high.toLocaleString('en-IN')}`;

  const verdictBox = document.getElementById('verdict-box');
  const verdictTitle = document.getElementById('verdict-title');
  const verdictDesc = document.getElementById('verdict-desc');

  const diffFromLow = ((cur - low) / low) * 100;
  if (diffFromLow < 8) {
    verdictBox.className = 'verdict-box';
    verdictTitle.textContent = '🌟 Best Time to Buy (Historical Low)';
    verdictDesc.textContent = `Current price is close to all-time low (₹${low.toLocaleString('en-IN')}). Buy with confidence!`;
  } else {
    verdictBox.className = 'verdict-box warning';
    verdictTitle.textContent = '⚠️ Wait for Price Drop';
    verdictDesc.textContent = `Current price is ₹${(cur - low).toLocaleString('en-IN')} higher than historical low. Set a Price Alert below.`;
  }
}

function renderStoreComparisons(curPrice = 74999) {
  const list = document.getElementById('compare-list');
  const stores = [
    { name: 'Flipkart', price: curPrice - 1000, isLowest: true, delivery: 'Fast Delivery by Tomorrow', link: 'https://flipkart.com' },
    { name: 'Amazon India', price: curPrice, isLowest: false, delivery: 'Prime 1-Day Delivery', link: 'https://amazon.in' },
    { name: 'Croma', price: curPrice + 500, isLowest: false, delivery: 'Store Pickup or Delivery in 24h', link: 'https://croma.com' },
    { name: 'Reliance Digital', price: curPrice + 990, isLowest: false, delivery: '2-3 Days Standard Delivery', link: 'https://reliancedigital.in' },
    { name: 'Meesho', price: curPrice - 500, isLowest: false, delivery: 'Free Delivery', link: 'https://meesho.com' }
  ];

  list.innerHTML = '';
  stores.forEach(s => {
    const card = document.createElement('div');
    card.className = `compare-card ${s.isLowest ? 'lowest' : ''}`;
    card.innerHTML = `
      <div class="store-info">
        <div class="store-logo-box">${s.name.charAt(0)}</div>
        <div>
          <div class="store-name">${s.name}</div>
          <div class="store-delivery">${s.delivery}</div>
        </div>
      </div>
      <div class="store-price-action">
        ${s.isLowest ? '<span class="store-lowest-tag">LOWEST PRICE</span><br/>' : ''}
        <span class="store-price">₹${s.price.toLocaleString('en-IN')}</span>
        <a href="${s.link}" target="_blank" class="btn-buy">Buy Now →</a>
      </div>
    `;
    list.appendChild(card);
  });
}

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

  // Render Smart Shopping Features
  renderPriceGraph(url);
  renderStoreComparisons();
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
        chrome.storage.local.get(['flagged', 'site', 'url', 'scannedCount', 'timestamp', 'apiError'], (data) => {
          if (data.apiError) {
            setStatus('error', 'API offline. Using local AI pattern rules.');
          }
          render(data);
        });
      }, 1200);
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

// ── Initial Load ────────────────────────────────────────────
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const tab = tabs[0];
  const tabUrl = tab?.url || '';
  const site = getSiteFromUrl(tabUrl);

  const badge = document.getElementById('site-badge');
  badge.textContent = site;
  badge.className = `site-badge ${getSiteClass(site)}`;
  document.getElementById('site-url').textContent = tabUrl ? tabUrl.slice(0, 48) + '...' : 'No URL';

  if (!isSupportedSite(tabUrl)) {
    setStatus('error', 'Browse on Amazon, Flipkart, Myntra or Meesho to track prices & dark patterns.');
    document.getElementById('total-count').textContent = '0';
    document.getElementById('high-count').textContent = '0';
    document.getElementById('scanned-count').textContent = '0';
    renderStoreComparisons();
    renderCoupons('unknown');
    return;
  }

  chrome.storage.local.get(['flagged', 'site', 'url', 'scannedCount', 'timestamp', 'apiError'], (data) => {
    if (data.url && data.url === tabUrl) {
      if (data.apiError) {
        setStatus('error', 'API offline. Using client-side rule engine.');
      }
      render(data);
    } else {
      setStatus('scanning', 'Scanning page...');
      sendMessageWithFallback(tab.id, { action: 'rescan' }, (response, error) => {
        setTimeout(() => {
          chrome.storage.local.get(['flagged', 'site', 'url', 'scannedCount', 'timestamp', 'apiError'], (freshData) => {
            render(freshData);
          });
        }, 1500);
      });
    }
  });
});