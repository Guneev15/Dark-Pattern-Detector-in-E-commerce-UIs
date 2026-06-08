// ── Background Service Worker ───────────────────────────────
// Handles badge updates when storage changes

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local') return;

  if (changes.flagged) {
    const flagged = changes.flagged.newValue || [];
    const count = flagged.length;

    chrome.action.setBadgeText({
      text: count > 0 ? String(count) : ''
    });

    chrome.action.setBadgeBackgroundColor({
      color: count > 0 ? '#ef4444' : '#22c55e'
    });
  }
});

// Clear badge when navigating to non-target sites
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    const isTarget = ['flipkart.com', 'amazon.in', 'meesho.com'].some(
      site => tab.url.includes(site)
    );
    if (!isTarget) {
      chrome.action.setBadgeText({ text: '' });
    }
  }
});
