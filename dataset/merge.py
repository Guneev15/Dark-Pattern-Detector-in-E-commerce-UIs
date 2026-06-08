import pandas as pd
import os
import glob

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

dfs = []

# Load synthetic (already labeled)
dfs.append(pd.read_csv(os.path.join(BASE_DIR, 'labeled/synthetic.csv')))
print(f"Synthetic: {len(dfs[-1])} rows")

# Load cleaned scraped data (unlabeled — label column will be None)
scraped_files = glob.glob(os.path.join(BASE_DIR, 'labeled/to_label*.csv')) + glob.glob(os.path.join(BASE_DIR, 'raw/*_raw.csv'))
for f in scraped_files:
    df = pd.read_csv(f)
    if 'text' in df.columns:
        dfs.append(df)
        print(f"{f}: {len(df)} rows")

merged = pd.concat(dfs, ignore_index=True)
merged = merged.drop_duplicates(subset='text')
merged = merged[merged['text'].str.len() >= 8]
merged = merged.reset_index(drop=True)

out_path = os.path.join(BASE_DIR, 'labeled/full_dataset.csv')
merged.to_csv(out_path, index=False)
print(f"\nTotal merged: {len(merged)} rows")
print(f"Already labeled: {merged['label'].notna().sum()}")
print(f"Still need labeling: {merged['label'].isna().sum()}")