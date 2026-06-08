import pandas as pd
import os
import warnings
warnings.filterwarnings('ignore', message='.*match groups.*')

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

def clean_scraped(path, site):
    df = pd.read_csv(path)
    print(f"\n{site} raw: {len(df)} rows")

    # Drop rows starting with ₹
    df = df[~df['text'].str.startswith('₹', na=False)]

    # Drop rows with multiple ₹ (price strings)
    df = df[df['text'].str.count('₹') < 2]

    # Drop rows with 4+ consecutive digits
    df = df[~df['text'].str.contains(r'\d{4,}', na=False, regex=True)]

    # Drop navigation junk (3+ title-case words joined by spaces/symbols)
    df = df[~df['text'].str.contains(
        r'^([A-Z][a-z]+[\s&,|]+){3,}', na=False, regex=True
    )]

    # Drop rows with 3+ pipe or ampersand characters (nav menus)
    df = df[df['text'].str.count(r'[&|]') < 3]

    # Length filter
    df = df[df['text'].str.len().between(8, 120)]

    # Must contain at least one letter
    df = df[df['text'].str.contains('[a-zA-Z]', na=False)]

    df = df.drop_duplicates(subset='text').reset_index(drop=True)
    print(f"{site} after cleaning: {len(df)} rows")
    return df

flipkart = clean_scraped(os.path.join(BASE_DIR, 'raw/flipkart_raw.csv'), 'flipkart')
meesho = clean_scraped(os.path.join(BASE_DIR, 'raw/meesho_raw.csv'), 'meesho')

# Combine scraped
scraped = pd.concat([flipkart, meesho], ignore_index=True)
scraped = scraped.drop_duplicates(subset='text').reset_index(drop=True)

# Load synthetic (already labeled)
synthetic = pd.read_csv(os.path.join(BASE_DIR, 'labeled/synthetic.csv'))

# Merge
full = pd.concat([synthetic, scraped], ignore_index=True)
full = full.drop_duplicates(subset='text').reset_index(drop=True)

out_path = os.path.join(BASE_DIR, 'labeled/full_dataset.csv')
full.to_csv(out_path, index=False)

print(f"\n--- Final ---")
print(f"Total rows: {len(full)}")
print(f"Already labeled: {full['label'].notna().sum()}")
print(f"Need labeling: {full['label'].isna().sum()}")
