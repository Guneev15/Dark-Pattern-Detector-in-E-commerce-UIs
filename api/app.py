from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import torch
from transformers import DistilBertTokenizer, DistilBertForSequenceClassification
import csv
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)

# ── Load models ─────────────────────────────────────────────
print("Loading models...")

# Baseline
with open('model/baseline_model.pkl', 'rb') as f:
    baseline = pickle.load(f)

# DistilBERT
tokenizer = DistilBertTokenizer.from_pretrained('model/distilbert_final')
bert_model = DistilBertForSequenceClassification.from_pretrained('model/distilbert_final')
bert_model.eval()

# Label map
with open('model/label_map.pkl', 'rb') as f:
    label_map = pickle.load(f)
id2label = label_map['id2label']

print("Models loaded.")

# ── Helpers ──────────────────────────────────────────────────
def get_severity(confidence):
    if confidence >= 0.80:
        return 'high'
    elif confidence >= 0.60:
        return 'medium'
    return 'low'

def predict_bert(text):
    inputs = tokenizer(
        text, return_tensors='pt',
        truncation=True, padding=True, max_length=128
    )
    with torch.no_grad():
        outputs = bert_model(**inputs)
    probs = torch.softmax(outputs.logits, dim=1)
    confidence = probs.max().item()
    label_id = probs.argmax().item()
    label = id2label[label_id]
    return label, confidence

def log_detection(text, label, confidence, site, page_url):
    log_file = 'dashboard/detections.csv'
    os.makedirs('dashboard', exist_ok=True)
    file_exists = os.path.exists(log_file)
    with open(log_file, 'a', newline='', encoding='utf-8') as f:
        writer = csv.DictWriter(f, fieldnames=[
            'timestamp', 'text', 'label', 'confidence', 'site', 'severity', 'page_url'
        ])
        if not file_exists:
            writer.writeheader()
        writer.writerow({
            'timestamp': datetime.now().isoformat(),
            'text': text,
            'label': label,
            'confidence': round(confidence, 3),
            'site': site,
            'severity': get_severity(confidence),
            'page_url': page_url
        })

# ── Routes ───────────────────────────────────────────────────
@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    texts = data.get('texts', [])
    site = data.get('site', 'unknown')
    page_url = data.get('page_url', '')

    if not texts:
        return jsonify({'error': 'No texts provided'}), 400

    predictions = []
    for text in texts:
        label, confidence = predict_bert(text)
        severity = get_severity(confidence)

        if label != 'not_dark' and confidence > 0.60:
            log_detection(text, label, confidence, site, page_url)

        predictions.append({
            'text': text,
            'label': label,
            'confidence': round(confidence, 3),
            'severity': severity
        })

    return jsonify({'predictions': predictions})


@app.route('/stats', methods=['GET'])
def stats():
    log_file = 'dashboard/detections.csv'
    if not os.path.exists(log_file):
        return jsonify({'total': 0, 'by_label': {}, 'by_site': {}})

    import pandas as pd
    df = pd.read_csv(log_file)

    return jsonify({
        'total': len(df),
        'by_label': df['label'].value_counts().to_dict(),
        'by_site': df['site'].value_counts().to_dict()
    })


@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok', 'model': 'distilbert_final'})


if __name__ == '__main__':
    app.run(debug=True, port=5000)