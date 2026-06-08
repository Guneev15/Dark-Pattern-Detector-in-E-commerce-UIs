import pandas as pd
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

synthetic = pd.read_csv(os.path.join(BASE_DIR, 'labeled/synthetic.csv'))
print(f"Synthetic: {len(synthetic)} rows")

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

final = pd.concat([synthetic, scraped_df], ignore_index=True)
final = final.drop_duplicates(subset='text').reset_index(drop=True)

final.to_csv(os.path.join(BASE_DIR, 'labeled/final_dataset.csv'), index=False)

print(f"\nFinal dataset: {len(final)} rows")
print(f"\nClass distribution:")
print(final['label'].value_counts())
