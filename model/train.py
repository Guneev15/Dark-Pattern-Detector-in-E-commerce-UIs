import pandas as pd
import numpy as np
import pickle
import os
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, accuracy_score
from sklearn.pipeline import Pipeline

# ── Load data ──────────────────────────────────────────────
df = pd.read_csv('dataset/labeled/final_dataset.csv')
df = df[df['label'].notna()].reset_index(drop=True)

X = df['text'].astype(str)
y = df['label']

print(f"Total samples: {len(df)}")
print(f"Classes: {y.nunique()}")

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

print(f"Train: {len(X_train)} | Test: {len(X_test)}")

# ── Baseline: TF-IDF + Logistic Regression ─────────────────
print("\n--- Training Baseline (TF-IDF + LR) ---")

baseline = Pipeline([
    ('tfidf', TfidfVectorizer(ngram_range=(1, 2), max_features=10000)),
    ('clf', LogisticRegression(max_iter=1000, C=1.0))
])

baseline.fit(X_train, y_train)
y_pred_baseline = baseline.predict(X_test)

baseline_acc = accuracy_score(y_test, y_pred_baseline)
print(f"Baseline Accuracy: {baseline_acc:.4f}")
print("\nBaseline Classification Report:")
print(classification_report(y_test, y_pred_baseline))

# ── Save baseline ───────────────────────────────────────────
os.makedirs('model', exist_ok=True)
with open('model/baseline_model.pkl', 'wb') as f:
    pickle.dump(baseline, f)
print("Baseline model saved to model/baseline_model.pkl")

# ── DistilBERT Fine-tuning ──────────────────────────────────
print("\n--- Training DistilBERT ---")

from transformers import (
    DistilBertTokenizer,
    DistilBertForSequenceClassification,
    TrainingArguments,
    Trainer
)
import torch
from torch.utils.data import Dataset

# Label encoding
labels = sorted(y.unique())
label2id = {l: i for i, l in enumerate(labels)}
id2label = {i: l for l, i in label2id.items()}

print(f"Label map: {label2id}")

# Save label map for API use later
with open('model/label_map.pkl', 'wb') as f:
    pickle.dump({'label2id': label2id, 'id2label': id2label}, f)

# Dataset class
class DarkPatternDataset(Dataset):
    def __init__(self, texts, labels_list, tokenizer, max_len=128):
        self.encodings = tokenizer(
            list(texts),
            truncation=True,
            padding=True,
            max_length=max_len,
            return_tensors='pt'
        )
        self.labels = torch.tensor(
            [label2id[l] for l in labels_list], dtype=torch.long
        )

    def __len__(self):
        return len(self.labels)

    def __getitem__(self, idx):
        return {
            'input_ids': self.encodings['input_ids'][idx],
            'attention_mask': self.encodings['attention_mask'][idx],
            'labels': self.labels[idx]
        }

tokenizer = DistilBertTokenizer.from_pretrained('distilbert-base-uncased')

train_dataset = DarkPatternDataset(X_train.tolist(), y_train.tolist(), tokenizer)
test_dataset  = DarkPatternDataset(X_test.tolist(),  y_test.tolist(),  tokenizer)

model = DistilBertForSequenceClassification.from_pretrained(
    'distilbert-base-uncased',
    num_labels=len(labels),
    id2label=id2label,
    label2id=label2id
)

training_args = TrainingArguments(
    output_dir='model/distilbert_checkpoints',
    num_train_epochs=10,
    per_device_train_batch_size=16,
    per_device_eval_batch_size=16,
    learning_rate=2e-5,
    eval_strategy='epoch',
    save_strategy='epoch',
    load_best_model_at_end=True,
    metric_for_best_model='accuracy',
    logging_dir='model/logs',
    logging_steps=10,
    warmup_steps=50,
    weight_decay=0.01,
    report_to='none'
)

def compute_metrics(eval_pred):
    logits, labels_arr = eval_pred
    preds = np.argmax(logits, axis=1)
    return {'accuracy': accuracy_score(labels_arr, preds)}

trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=train_dataset,
    eval_dataset=test_dataset,
    compute_metrics=compute_metrics
)

trainer.train()

# ── Evaluate DistilBERT ─────────────────────────────────────
print("\n--- DistilBERT Evaluation ---")
preds_output = trainer.predict(test_dataset)
y_pred_bert = np.argmax(preds_output.predictions, axis=1)
y_pred_bert_labels = [id2label[i] for i in y_pred_bert]

bert_acc = accuracy_score(y_test, y_pred_bert_labels)
print(f"DistilBERT Accuracy: {bert_acc:.4f}")
print("\nDistilBERT Classification Report:")
print(classification_report(y_test, y_pred_bert_labels))

# ── Save best model ─────────────────────────────────────────
model.save_pretrained('model/distilbert_final')
tokenizer.save_pretrained('model/distilbert_final')
print("\nDistilBERT saved to model/distilbert_final/")

print("\n--- Summary ---")
print(f"Baseline Accuracy : {baseline_acc:.4f}")
print(f"DistilBERT Accuracy: {bert_acc:.4f}")
winner = "DistilBERT" if bert_acc > baseline_acc else "Baseline"
print(f"Winner: {winner}")