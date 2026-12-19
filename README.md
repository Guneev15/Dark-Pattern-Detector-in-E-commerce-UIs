# 🛡️ ShopShield AI — Dark Pattern Detector & Smart Shopping SaaS

An end-to-end consumer protection and smart shopping SaaS platform built for Indian e-commerce. **ShopShield AI** detects manipulative UI patterns ("dark patterns") aligned with **India's CCPA 2023 Guidelines** across **Amazon India, Flipkart, Myntra, Meesho, Croma, Tata Cliq, Ajio, and Nykaa** using a **Cloudflare Workers Edge API + D1 database**, a **Manifest V3 Chrome Extension**, a **fine-tuned DistilBERT ML backend**, and a full **React + TypeScript SaaS web app**.

- 🌐 **Live Web App & Edge API:** https://shopshield.tguneev.workers.dev/
- 🛡️ **Live Shield Workbench:** https://shopshield.tguneev.workers.dev/shield
- 💰 **SaaS & Enterprise API Pricing:** https://shopshield.tguneev.workers.dev/pricing
- 📦 **Extension Download (`.zip`):** https://shopshield.tguneev.workers.dev/downloads/shopshield-extension-v3.0.0.zip
- 🔒 **Privacy Policy (Chrome Web Store URL):** https://shopshield.tguneev.workers.dev/privacy
- 📜 **Terms of Service:** https://shopshield.tguneev.workers.dev/terms

---

## 🏗️ Architecture

```text
React 19 + Vite + Tailwind SaaS Frontend (SEO + History API SPA Routing)
                     │
                     ▼
     Cloudflare Workers Edge Runtime (cf deploy)
     ├── Static Assets (SPA, sitemap.xml, robots.txt, llms.txt, og-image.png, extension .zip)
     ├── POST /api/predict   → 8-Class CCPA 2023 Dark Pattern Engine
     ├── GET  /api/stats     → Live D1 Detection Telemetry + Baseline
     ├── GET  /api/health    → Edge Runtime & D1 Health Check
     ├── POST /api/alerts    → Price Drop Alerts (persisted to D1)
     ├── POST /api/contact   → Dark Pattern Reports & B2B API Inquiries (D1)
     └── POST /api/newsletter→ Deal & Consumer Alert Subscriptions (D1)
                     │
                     ▼
          Cloudflare D1 (SQLite Edge DB, APAC)

Companion ML Pipeline (Python / Flask):
  Selenium Scraper → Labeled Dataset → DistilBERT + TF-IDF Baseline → Flask Hybrid API (`api/app.py`)
```

---

## 🏷️ 8 CCPA 2023 Dark Pattern Categories

| Category | Example |
|---|---|
| **Fake Urgency** | `"Only 2 left in stock!"` / `"Flash deal expires in 03:42!"` |
| **Hidden Costs** | `"Convenience fee ₹49 added at checkout"` |
| **Confirmshaming** | `"No thanks, I prefer paying full price"` |
| **Trick Questions** | `"Pre-checked: Add 1-Year Protection Plan"` |
| **Forced Continuity** | `"Free trial — auto-renews at ₹299/month"` |
| **Roach Motel** | `"Call customer care to cancel subscription"` |
| **Misdirection** | `"Recommended paid tier pre-selected"` |
| **Social Proof Manipulation** | `"1K+ bought in past month"` / `"1,842 people viewing now"` |

---

## 📁 Project Structure

```text
├── website/                  # React 19 SaaS frontend + Cloudflare Worker + D1
│   ├── cloudflare.config.ts  # Typed cf CLI Worker & D1 configuration
│   ├── worker/               # Edge API (index.ts, rules.ts, schema.sql)
│   ├── public/               # SEO assets (og-image.png, sitemap.xml, robots.txt, llms.txt, downloads/)
│   └── src/                  # Components, pages, routes, SEO utilities
├── extension/                # Chrome Extension (Manifest V3, Web Store ready)
│   ├── manifest.json         # Production permissions & live Worker API host
│   ├── icons/                # 16px, 48px, 128px PNG brand icons
│   ├── content.js            # Live Edge API + offline 8-class rule fallback + floating widget
│   ├── background.js         # Badge & tab listener for all 8 stores
│   ├── popup.html            # Premium tabbed extension popup
│   └── popup.js              # XSS-safe popup controller + API alert sync
├── api/                      # Companion Python Flask + DistilBERT hybrid ML API
│   ├── app.py
│   └── rules.py
├── model/                    # Training script & label map (large weights gitignored)
├── dataset/                  # Scraped + synthetic labeled datasets
├── scraper/                  # Flipkart & Meesho scrapers
└── shopshield-extension-v3.0.0.zip  # Ready-to-upload Chrome Web Store package
```

---

## 🚀 Chrome Web Store Publishing Checklist

1. Zip file ready: `shopshield-extension-v3.0.0.zip` (upload directly in the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)).
2. Privacy Policy URL: `https://shopshield.tguneev.workers.dev/privacy`
3. Homepage / Support URL: `https://shopshield.tguneev.workers.dev/` / `https://shopshield.tguneev.workers.dev/contact`
4. Icons included: `16x16`, `48x48`, `128x128` PNG.
5. Backend API: Live HTTPS Cloudflare Worker (`https://shopshield.tguneev.workers.dev/api/predict`) with built-in offline fallback.

---

## 💻 Local Development & Deployment

```bash
# Run web app locally
npm run dev

# Build production SaaS bundle
npm run build

# Deploy to Cloudflare Workers (uses cf CLI)
cd website && cf deploy
```

### Run Companion Python DistilBERT API (Optional)

```bash
python -m venv venv
venv\Scripts\activate
pip install -r api/requirements.txt
python api/app.py
```

---

## 👤 Author

**Guneev Taneja**  
B.E. Computer Science, Thapar Institute of Engineering and Technology
