// ── Config ──────────────────────────────────────────────────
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
  fake_urgency: "Creates artificial time pressure or scarcity",
  hidden_costs: "Reveals extra charges late in the flow",
  confirmshaming: "Uses guilt to discourage opting out",
  trick_questions: "Confusing language or pre-selected options",
  forced_continuity: "Auto-renewing subscriptions or hard-to-cancel trials",
  roach_motel: "Easy to sign up, hard to cancel",
  misdirection: "Draws attention away from unfavorable choices",
  social_proof_manipulation: "Fake or inflated popularity signals"
};

// ── State ───────────────────────────────────────────────────
let highlightsVisible = true;

// ── Helper Functions ────────────────────────────────────────
function getSiteClass(site) {
  if (site === 'flipkart') return 'site-flipkart';
  if (site === 'amazon') return 'site-amazon';
  if (site === 'meesho') return 'site-meesho';
  return 'site-unknown';
}

function getTimeSince(timestamp) {
  if (!timestamp) return '';
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return Math.floor(seconds / 60) + 'm ago';
  return Math.floor(seconds / 3600) + 'h ago';
}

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

  // Sort by count descending
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);

  sorted.forEach(([label, count], idx) => {
    const color = LABEL_COLORS[label] || '#718096';
    const icon = LABEL_ICONS[label] || '⚠️';
    const chip = document.createElement('div');
    chip.className = 'cat-chip slide-up';
    chip.style.animationDelay = `${idx * 0.05}s`;
    chip.style.color = color;
    chip.style.borderColor = color + '30';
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
      <div class="empty-state fade-in">
        <div class="empty-icon">✅</div>
        <div class="empty-title">No dark patterns detected</div>
        <div class="empty-desc">This page looks clean! We scanned the UI elements and found no manipulative patterns.</div>
      </div>
    `;
    listCount.textContent = '';
    return;
  }

  listCount.textContent = flagged.length;

  // Sort by confidence descending
  const sorted = [...flagged].sort((a, b) => b.confidence - a.confidence);

  sorted.forEach((f, idx) => {
    const color = LABEL_COLORS[f.label] || '#f87171';
    const icon = LABEL_ICONS[f.label] || '⚠️';
    const confPercent = Math.round(f.confidence * 100);

    const div = document.createElement('div');
    div.className = 'item slide-up';
    div.style.borderLeftColor = color;
    div.style.animationDelay = `${idx * 0.06}s`;
    div.title = LABEL_DESCRIPTIONS[f.label] || '';

    div.innerHTML = `
      <div class="item-top">
        <div class="label" style="color:${color}">
          <span>${icon}</span>
          ${f.label.replace(/_/g, ' ')}
        </div>
        <span class="severity-badge severity-${f.severity}">${f.severity}</span>
      </div>
      <div class="text">"${f.text}"</div>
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

function setStatus(type, text) {
  const bar = document.getElementById('status-bar');
  const dot = bar.querySelector('.status-dot');
  const label = document.getElementById('status-text');

  bar.className = type === 'scanning' ? 'scanning' : type === 'error' ? 'error' : '';
  bar.id = 'status-bar';
  dot.className = type === 'scanning' ? 'status-dot pulse' : 'status-dot';
  label.textContent = text;
}

// ── Main Render ─────────────────────────────────────────────
function render(data) {
  const flagged = data.flagged || [];
  const site = data.site || 'unknown';
  const url = data.url || '';
  const scanned = data.scannedCount || 0;
  const timestamp = data.timestamp;

  // Site info
  const badge = document.getElementById('site-badge');
  badge.textContent = site;
  badge.className = `site-badge ${getSiteClass(site)}`;
  document.getElementById('site-url').textContent = url ? url.slice(0, 50) : 'No URL';

  // Stats
  document.getElementById('total-count').textContent = flagged.length;
  document.getElementById('high-count').textContent = flagged.filter(f => f.severity === 'high').length;
  document.getElementById('scanned-count').textContent = scanned;

  // Status
  const timeStr = getTimeSince(timestamp);
  if (flagged.length > 0) {
    setStatus('done', `Found ${flagged.length} pattern${flagged.length > 1 ? 's' : ''} · ${timeStr}`);
  } else if (timestamp) {
    setStatus('done', `Page is clean · scanned ${timeStr}`);
  } else {
    setStatus('scanning', 'Waiting for scan results...');
  }

  // Category breakdown
  buildCategoryBreakdown(flagged);

  // Detection list
  buildDetectionList(flagged);
}

// ── Button handlers ─────────────────────────────────────────
document.getElementById('btn-rescan').addEventListener('click', () => {
  const btn = document.getElementById('btn-rescan');
  btn.classList.add('spinning');
  setStatus('scanning', 'Rescanning page...');

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) {
      chrome.tabs.sendMessage(tabs[0].id, { action: 'rescan' }, (response) => {
        btn.classList.remove('spinning');
        if (chrome.runtime.lastError) {
          setStatus('error', 'Could not reach content script. Refresh the page.');
          return;
        }
        // Re-render after a short delay to let storage update
        setTimeout(() => {
          chrome.storage.local.get(['flagged', 'site', 'url', 'scannedCount', 'timestamp'], render);
        }, 1500);
      });
    }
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

// ── Load data ───────────────────────────────────────────────
chrome.storage.local.get(['flagged', 'site', 'url', 'scannedCount', 'timestamp'], render);