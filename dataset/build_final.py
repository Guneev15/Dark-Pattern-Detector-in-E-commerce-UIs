import pandas as pd
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Load both synthetic datasets
synthetic_v1 = pd.read_csv(os.path.join(BASE_DIR, 'labeled/synthetic.csv'))
print(f"Synthetic v1: {len(synthetic_v1)} rows")

synthetic_v2_path = os.path.join(BASE_DIR, 'labeled/synthetic_v2.csv')
if os.path.exists(synthetic_v2_path):
    synthetic_v2 = pd.read_csv(synthetic_v2_path)
    print(f"Synthetic v2: {len(synthetic_v2)} rows")
else:
    synthetic_v2 = pd.DataFrame(columns=['text', 'site', 'label'])
    print("Synthetic v2: not found, skipping")

# Salvaged scraped data
good_scraped = [
    {"text": "Only few left", "site": "flipkart", "label": "fake_urgency"},
    {"text": "Only 1 left", "site": "flipkart", "label": "fake_urgency"},
    {"text": "Only 2 left", "site": "flipkart", "label": "fake_urgency"},
    {"text": "Only 3 left", "site": "flipkart", "label": "fake_urgency"},
    {"text": "Only 4 left", "site": "flipkart", "label": "fake_urgency"},
    {"text": "Only 5 left", "site": "flipkart", "label": "fake_urgency"},
    {"text": "Saver Deal", "site": "flipkart", "label": "misdirection"},
    {"text": "Delivery ₹68", "site": "meesho", "label": "hidden_costs"},
    {"text": "Delivery ₹66", "site": "meesho", "label": "hidden_costs"},
    {"text": "Bank Offer", "site": "flipkart", "label": "misdirection"},
    {"text": "Discount", "site": "flipkart", "label": "not_dark"},
]

scraped_df = pd.DataFrame(good_scraped)
print(f"Salvaged scraped: {len(scraped_df)} rows")

# Combine all
final = pd.concat([synthetic_v1, synthetic_v2, scraped_df], ignore_index=True)
final = final.drop_duplicates(subset='text').reset_index(drop=True)

final.to_csv(os.path.join(BASE_DIR, 'labeled/final_dataset.csv'), index=False)

print(f"\nFinal dataset: {len(final)} rows")
print(f"\nClass distribution:")
print(final['label'].value_counts())
