// ── ShopShield AI · Background Service Worker (Manifest V3) ───────────────
const SUPPORTED_HOSTS = [
  'flipkart.com',
  'amazon.in',
  'amazon.com',
  'meesho.com',
  'myntra.com',
  'croma.com',
  'tatacliq.com',
  'ajio.com',
  'nykaa.com'
];

chrome.runtime.onMessage.addListener((msg, sender) => {
  if (msg.action === 'siteAuthenticityResult' && msg.result) {
    const tabId = sender.tab?.id;
    const { verdict, hostname } = msg.result;

    if (hostname && chrome.storage?.local) {
      chrome.storage.local.set({ [`auth:${hostname}`]: msg.result });
    }

    if (tabId !== undefined) {
      if (verdict === 'phishing_risk') {
        chrome.action.setBadgeText({ text: '!', tabId });
        chrome.action.setBadgeBackgroundColor({ color: '#dc2626', tabId });
      } else if (verdict === 'suspicious') {
        chrome.action.setBadgeText({ text: '?', tabId });
        chrome.action.setBadgeBackgroundColor({ color: '#d97706', tabId });
      } else if (verdict === 'verified') {
        chrome.action.setBadgeText({ text: '✓', tabId });
        chrome.action.setBadgeBackgroundColor({ color: '#115e59', tabId });
      }
    }
  }
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local') return;

  if (changes.flagged) {
    const flagged = changes.flagged.newValue || [];
    const count = flagged.length;
    if (count > 0) {
      chrome.action.setBadgeText({ text: String(count) });
      chrome.action.setBadgeBackgroundColor({ color: '#ef4444' });
    }
  }
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'loading' && tab.url) {
    const isTarget = SUPPORTED_HOSTS.some(site => tab.url.includes(site));
    if (!isTarget) {
      chrome.action.setBadgeText({ text: '', tabId });
    }
  }
});
