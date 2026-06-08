import pandas as pd
import random
from datetime import datetime, timedelta
import os

labels = [
    'fake_urgency', 'hidden_costs', 'confirmshaming',
    'trick_questions', 'forced_continuity', 'roach_motel',
    'misdirection', 'social_proof_manipulation', 'not_dark'
]

sites = ['flipkart', 'amazon', 'meesho']

weights = [20, 18, 12, 12, 10, 8, 10, 10, 0]

sample_texts = {
    'fake_urgency': ['Only 2 left!', 'Hurry sale ends soon', 'Only few left', 'Flash deal ending'],
    'hidden_costs': ['Convenience fee ₹49', 'Delivery charges apply', 'GST extra', 'Platform fee added'],
    'confirmshaming': ["No thanks I hate saving", "I don't want free delivery", "I'll pay full price"],
    'trick_questions': ['Add warranty (pre-ticked)', 'Subscribe to newsletter', 'Include damage cover'],
    'forced_continuity': ['Auto-renews at ₹299/month', 'Free trial then billed', 'Subscription continues'],
    'roach_motel': ['Call to cancel', 'Email to unsubscribe', 'Visit store to cancel'],
    'misdirection': ['Recommended plan highlighted', 'Best value pre-selected', 'Premium option shown first'],
    'social_proof_manipulation': ['1842 people viewing', '500 bought today', 'Trending in your area'],
    'not_dark': ['Add to cart', 'View details', 'Customer reviews']
}

rows = []
base_date = datetime.now() - timedelta(days=30)

for i in range(500):
    label = random.choices(labels, weights=weights)[0]
    site = random.choice(sites)
    confidence = round(random.uniform(0.62, 0.97), 3)
    severity = 'high' if confidence >= 0.80 else 'medium' if confidence >= 0.65 else 'low'
    days_offset = random.randint(0, 30)
    hours_offset = random.randint(0, 23)
    timestamp = base_date + timedelta(days=days_offset, hours=hours_offset)
    text = random.choice(sample_texts[label])
    page_url = f"https://www.{site}.{'in' if site != 'meesho' else 'com'}/search?q=mobiles"

    rows.append({
        'timestamp': timestamp.isoformat(),
        'text': text,
        'label': label,
        'confidence': confidence,
        'site': site,
        'severity': severity,
        'page_url': page_url
    })

df = pd.DataFrame(rows)
df = df[df['label'] != 'not_dark']  # only flagged patterns
df = df.sort_values('timestamp').reset_index(drop=True)

os.makedirs('dashboard', exist_ok=True)
df.to_csv('dashboard/detections.csv', index=False)
print(f"Generated {len(df)} mock detection rows")
print(df['label'].value_counts())