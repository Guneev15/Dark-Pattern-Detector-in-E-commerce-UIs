-- ShopShield Edge Database Schema (Cloudflare D1)
CREATE TABLE IF NOT EXISTS detections (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  text TEXT NOT NULL,
  label TEXT NOT NULL,
  confidence REAL NOT NULL,
  site TEXT NOT NULL DEFAULT 'unknown',
  severity TEXT NOT NULL DEFAULT 'low',
  source TEXT NOT NULL DEFAULT 'rule',
  page_url TEXT DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_detections_label ON detections(label);
CREATE INDEX IF NOT EXISTS idx_detections_site ON detections(site);
CREATE INDEX IF NOT EXISTS idx_detections_created_at ON detections(created_at);

CREATE TABLE IF NOT EXISTS price_alerts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_name TEXT NOT NULL,
  product_url TEXT DEFAULT '',
  target_price REAL NOT NULL,
  contact TEXT NOT NULL,
  site TEXT DEFAULT 'unknown',
  status TEXT NOT NULL DEFAULT 'active',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS contact_reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'dark_pattern_report',
  message TEXT NOT NULL,
  url TEXT DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS price_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_key TEXT NOT NULL,
  title TEXT NOT NULL,
  price REAL NOT NULL,
  mrp REAL DEFAULT 0,
  site TEXT NOT NULL DEFAULT 'unknown',
  url TEXT DEFAULT '',
  image TEXT DEFAULT '',
  recorded_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_price_history_key ON price_history(product_key, recorded_at);

CREATE TABLE IF NOT EXISTS phishing_checks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  hostname TEXT NOT NULL,
  verdict TEXT NOT NULL,
  risk_score INTEGER NOT NULL,
  matched_brand TEXT DEFAULT '',
  reasons TEXT DEFAULT '[]',
  page_url TEXT DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_phishing_host ON phishing_checks(hostname);
