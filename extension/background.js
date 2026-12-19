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

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local') return;

  if (changes.flagged) {
    const flagged = changes.flagged.newValue || [];
    const count = flagged.length;

    chrome.action.setBadgeText({
      text: count > 0 ? String(count) : ''
    });

    chrome.action.setBadgeBackgroundColor({
      color: count > 0 ? '#ef4444' : '#10b981'
    });
  }
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    const isTarget = SUPPORTED_HOSTS.some(site => tab.url.includes(site));
    if (!isTarget) {
      chrome.action.setBadgeText({ text: '', tabId });
    }
  }
});
