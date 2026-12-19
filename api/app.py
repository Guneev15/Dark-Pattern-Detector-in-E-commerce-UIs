from datetime import datetime
from pathlib import Path
import csv
import os
import pickle
import sys

from flask import Flask, jsonify, request
from flask_cors import CORS
import torch
from transformers import DistilBertForSequenceClassification, DistilBertTokenizer

API_DIR = Path(__file__).resolve().parent
ROOT_DIR = API_DIR.parent
if str(API_DIR) not in sys.path:
    sys.path.insert(0, str(API_DIR))

from rules import apply_rules  # noqa: E402

app = Flask(__name__)
CORS(app)

# ── Load models using absolute paths rooted at repo ─────────────────────────
print("Loading models...")

MODEL_DIR = ROOT_DIR / "model"
LOG_FILE = ROOT_DIR / "dashboard" / "detections.csv"

with open(MODEL_DIR / "baseline_model.pkl", "rb") as f:
    baseline = pickle.load(f)

tokenizer = DistilBertTokenizer.from_pretrained(str(MODEL_DIR / "distilbert_final"))
bert_model = DistilBertForSequenceClassification.from_pretrained(
    str(MODEL_DIR / "distilbert_final")
)
bert_model.eval()

with open(MODEL_DIR / "label_map.pkl", "rb") as f:
    label_map = pickle.load(f)
id2label = label_map["id2label"]

print("Models loaded.")

# ── Config ──────────────────────────────────────────────────────────────────
ML_CONFIDENCE_THRESHOLD = float(os.getenv("ML_CONFIDENCE_THRESHOLD", "0.50"))
RULE_CONFIDENCE_THRESHOLD = float(os.getenv("RULE_CONFIDENCE_THRESHOLD", "0.70"))
MAX_BATCH_SIZE = 150


# ── Helpers ─────────────────────────────────────────────────────────────────
def get_severity(confidence: float) -> str:
    if confidence >= 0.80:
        return "high"
    if confidence >= 0.60:
        return "medium"
    return "low"


def predict_bert(text: str):
    inputs = tokenizer(
        text, return_tensors="pt", truncation=True, padding=True, max_length=128
    )
    with torch.no_grad():
        outputs = bert_model(**inputs)
    probs = torch.softmax(outputs.logits, dim=1)
    confidence = probs.max().item()
    label_id = probs.argmax().item()
    return id2label[label_id], confidence


def predict_hybrid(text: str):
    """Combine DistilBERT ML predictions with the CCPA 2023 rule engine."""
    ml_label, ml_conf = predict_bert(text)
    rule_label, rule_conf = apply_rules(text)

    ml_is_dark = ml_label != "not_dark" and ml_conf >= ML_CONFIDENCE_THRESHOLD
    rule_is_dark = rule_label is not None and rule_conf >= RULE_CONFIDENCE_THRESHOLD

    if ml_is_dark and rule_is_dark:
        if ml_conf >= rule_conf:
            return ml_label, ml_conf, "ml+rule"
        return rule_label, rule_conf, "rule+ml"
    if rule_is_dark:
        return rule_label, rule_conf, "rule"
    if ml_is_dark:
        return ml_label, ml_conf, "ml"
    return "not_dark", max(ml_conf, 0.5), "none"


def log_detection(text: str, label: str, confidence: float, site: str, page_url: str):
    LOG_FILE.parent.mkdir(parents=True, exist_ok=True)
    file_exists = LOG_FILE.exists()
    with open(LOG_FILE, "a", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(
            f,
            fieldnames=[
                "timestamp",
                "text",
                "label",
                "confidence",
                "site",
                "severity",
                "page_url",
            ],
        )
        if not file_exists:
            writer.writeheader()
        writer.writerow(
            {
                "timestamp": datetime.utcnow().isoformat() + "Z",
                "text": text[:240],
                "label": label,
                "confidence": round(confidence, 3),
                "site": site[:40],
                "severity": get_severity(confidence),
                "page_url": page_url[:400],
            }
        )


# ── Routes ──────────────────────────────────────────────────────────────────
@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json(silent=True) or {}
    texts = data.get("texts", [])
    site = str(data.get("site", "unknown"))[:40]
    page_url = str(data.get("page_url", ""))[:400]

    if not isinstance(texts, list) or not texts:
        return jsonify({"error": "No texts provided"}), 400

    cleaned = [str(t).strip()[:240] for t in texts if str(t).strip()][:MAX_BATCH_SIZE]
    if not cleaned:
        return jsonify({"error": "No valid text strings provided"}), 400

    predictions = []
    for text in cleaned:
        label, confidence, source = predict_hybrid(text)
        severity = get_severity(confidence)

        if label != "not_dark":
            log_detection(text, label, confidence, site, page_url)

        predictions.append(
            {
                "text": text,
                "label": label,
                "confidence": round(confidence, 3),
                "severity": severity,
                "source": source,
            }
        )

    return jsonify({"predictions": predictions})


@app.route("/stats", methods=["GET"])
def stats():
    if not LOG_FILE.exists():
        return jsonify({"total": 0, "by_label": {}, "by_site": {}})

    import pandas as pd

    df = pd.read_csv(LOG_FILE)
    return jsonify(
        {
            "total": len(df),
            "by_label": df["label"].value_counts().to_dict(),
            "by_site": df["site"].value_counts().to_dict(),
        }
    )


@app.route("/health", methods=["GET"])
def health():
    return jsonify(
        {
            "status": "ok",
            "service": "ShopShield ML API",
            "model": "distilbert_final",
            "rules": "active",
        }
    )


if __name__ == "__main__":
    host = os.getenv("HOST", "0.0.0.0")
    port = int(os.getenv("PORT", "5000"))
    debug = os.getenv("FLASK_DEBUG", "0") == "1"
    app.run(host=host, port=port, debug=debug)
