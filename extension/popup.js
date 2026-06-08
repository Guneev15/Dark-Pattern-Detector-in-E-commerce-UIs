const LABEL_COLORS = {
  fake_urgency: "#fc8181",
  hidden_costs: "#f6ad55",
  confirmshaming: "#b794f4",
  trick_questions: "#f6e05e",
  forced_continuity: "#63b3ed",
  roach_motel: "#fc8181",
  misdirection: "#68d391",
  social_proof_manipulation: "#76e4f7"
};

chrome.storage.local.get(['flagged', 'site', 'url'], (data) => {
  const flagged = data.flagged || [];
  const site = data.site || 'unknown';

  document.getElementById('site-label').textContent = site + ' — ' + (data.url || '').slice(0, 40) + '...';
  document.getElementById('count').textContent = flagged.length;

  const highCount = flagged.filter(f => f.severity === 'high').length;
  document.getElementById('high-count').textContent = highCount;

  const container = document.getElementById('items');

  if (flagged.length === 0) {
    container.innerHTML = '<p style="color:#4a5568; font-size:13px; text-align:center; padding:16px 0;">No dark patterns detected on this page.</p>';
    return;
  }

  flagged.forEach(f => {
    const color = LABEL_COLORS[f.label] || '#fc8181';
    const div = document.createElement('div');
    div.className = 'item';
    div.style.borderLeftColor = color;
    div.innerHTML = `
      <div class="label" style="color:${color}">${f.label.replace(/_/g, ' ')}</div>
      <div class="text">${f.text}</div>
      <div class="conf">${Math.round(f.confidence * 100)}% confidence · ${f.severity} severity</div>
    `;
    container.appendChild(div);
  });
});