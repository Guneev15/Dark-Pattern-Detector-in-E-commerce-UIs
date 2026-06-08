# 🕵️ Dark Pattern Detector — E-commerce UIs

A machine learning system that detects manipulative UI patterns on Indian e-commerce platforms in real time. It scrapes, classifies, flags, and visualizes dark patterns across **Amazon**, **Flipkart**, and **Meesho** using NLP, a REST API, a Chrome Extension, and a live Tableau dashboard.

---

## 🚨 What Are Dark Patterns?

Dark patterns are deceptive UI/UX techniques designed to manipulate users into actions they did not intend — buying insurance they don't need, subscribing to services that auto-renew without notice, or feeling false urgency to purchase before a fake countdown expires. **This system detects and flags them automatically.**

---

## 🏗️ System Architecture

```
Selenium Scraper
      |
      v
Labeled Dataset (276 rows, 9 categories)
      |
      v
DistilBERT Fine-tuned Classifier  <----  TF-IDF Baseline (comparison)
      |
      v
Flask REST API  (/predict  /stats  /health)
      |
   -------
   |     |
   v     v
Chrome   Tableau
Extension Dashboard
(live    (public
flagging) analytics)
```

---

## 🏷️ Dark Pattern Categories

| Category | Example |
|---|---|
| **Fake Urgency** | "Only 2 left in stock!" |
| **Hidden Costs** | "Convenience fee ₹49 added at checkout" |
| **Confirmshaming** | "No thanks, I hate saving money" |
| **Trick Questions** | "Add warranty (pre-ticked)" |
| **Forced Continuity** | "Free trial — auto-renews at ₹299/month" |
| **Roach Motel** | "Call customer care to cancel subscription" |
| **Misdirection** | "Best value option pre-selected" |
| **Social Proof Manipulation** | "1,842 people viewing this right now" |
| **Not Dark** | "Add to cart" |

---

## ⚙️ Tech Stack

| Layer | Technology |
|---|---|
| Scraping | Selenium, BeautifulSoup, webdriver-manager |
| Dataset | 276 labeled rows, synthetic + scraped, 9 classes |
| ML Baseline | TF-IDF + Logistic Regression (71% accuracy) |
| ML Model | DistilBERT fine-tuned, HuggingFace Transformers (75% accuracy) |
| API | Flask, Flask-CORS, PyTorch |
| Extension | Chrome Extension MV3, Vanilla JavaScript |
| Dashboard | Tableau Public |
| Language | Python 3.12, JavaScript |

---

## 📁 Project Structure

```
dark-pattern-detector/
├── scraper/
│   ├── flipkart_scraper.py
│   ├── meesho_scraper.py
│   ├── clean.py
│   └── utils.py
├── dataset/
│   ├── raw/
│   ├── labeled/
│   │   ├── synthetic.csv
│   │   ├── final_dataset.csv
│   └── generate_synthetic.py
├── model/
│   ├── train.py
│   ├── baseline_model.pkl
│   ├── label_map.pkl
│   └── distilbert_final/
├── api/
│   ├── app.py
│   └── requirements.txt
├── extension/
│   ├── manifest.json
│   ├── content.js
│   ├── popup.html
│   └── popup.js
└── dashboard/
    ├── detections.csv
    └── generate_mock_data.py
```

---

## 📊 Model Performance

### Baseline — TF-IDF + Logistic Regression

**Accuracy: 71.43%**

### Fine-tuned DistilBERT

**Accuracy: 75.00%**

Class-level highlights (DistilBERT):

| Class | F1 Score |
|---|---|
| Confirmshaming | 1.00 |
| Forced Continuity | 0.89 |
| Fake Urgency | 0.84 |
| Hidden Costs | 0.80 |

---

## 🚀 Setup and Installation

### Prerequisites

- Python 3.10+
- Google Chrome
- Git

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/dark-pattern-detector.git
cd dark-pattern-detector
```

### 2. Create virtual environment

```bash
python -m venv venv
venv\Scripts\activate        # Windows
source venv/bin/activate     # Mac/Linux
```

### 3. Install dependencies

```bash
pip install selenium beautifulsoup4 pandas webdriver-manager scikit-learn transformers torch flask flask-cors accelerate
```

### 4. Train the model

```bash
python model/train.py
```

This trains both the TF-IDF baseline and DistilBERT classifier. Saves model to `model/distilbert_final/`.

### 5. Start the Flask API

```bash
python api/app.py
```

API runs at `http://127.0.0.1:5000`

### 6. Load the Chrome Extension

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer Mode** (top right toggle)
3. Click **Load Unpacked**
4. Select the `extension/` folder
5. Open Flipkart or Amazon.in — the extension flags patterns automatically

---

## 📡 API Reference

### `POST /predict`

Classify one or more UI text strings.

**Request:**

```json
{
  "texts": ["Only 2 left in stock!", "Add to cart"],
  "site": "flipkart",
  "page_url": "https://flipkart.com/search?q=mobiles"
}
```

**Response:**

```json
{
  "predictions": [
    {
      "text": "Only 2 left in stock!",
      "label": "fake_urgency",
      "confidence": 0.779,
      "severity": "medium"
    },
    {
      "text": "Add to cart",
      "label": "not_dark",
      "confidence": 0.305,
      "severity": "low"
    }
  ]
}
```

### `GET /stats`

Returns aggregate detection counts by label and site.

### `GET /health`

Returns API status and active model name.

---

## 📈 Live Dashboard

Interactive Tableau dashboard showing pattern frequency, site comparison, detection trends, and severity breakdown across 500 detections.

🔗 **[View Dashboard on Tableau Public](https://public.tableau.com/app/profile/guneev.taneja/viz/DarkPatternDetectorE-commerceAnalytics/Dashboard1)**

---

## 📦 Dataset

**276 labeled text samples** across 9 dark pattern categories. Data sources:

- **Synthetic examples** written to cover all 9 categories with Indian e-commerce context (Hinglish, rupee pricing, local platform patterns)
- **Scraped UI text** from Flipkart and Meesho product and search pages, cleaned and manually labeled
- **Princeton Dark Patterns dataset** used as reference for category definitions

Class distribution is intentionally realistic — `fake_urgency` and `hidden_costs` are most common, `roach_motel` and `misdirection` least.

---

## 🔧 Extending the Project

- **To add more training data:** run the scrapers on new queries, clean with `dataset/clean_final.py`, label using the built-in labeling tool, and retrain with `model/train.py`.
- **To add a new dark pattern category:** add examples to `generate_synthetic.py`, add the label to the `CATEGORIES` list in `content.js` and `LABEL_COLORS`, and retrain the model.
- **To deploy the API publicly:** push to Render or Railway (free tier), update `API_URL` in `content.js` to the live URL, and reload the extension.

---

## 👤 Author

**Guneev Taneja**
B.E. Computer Science, Thapar Institute of Engineering and Technology, 2027

🔗 [Tableau Public Profile](https://public.tableau.com/app/profile/guneev.taneja)
