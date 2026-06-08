import pandas as pd
import re
import os

PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def clean(path, site):
    df = pd.read_csv(path)
    print(f"\n{site} — before cleaning: {len(df)} rows")

    # Remove rows that are pure price strings (start with ₹ or contain multiple ₹)
    df = df[~df['text'].str.startswith('₹', na=False)]
    df = df[df['text'].str.count('₹') < 2]

    # Remove navigation menus (contain 3+ capital words separated by & or |)
    df = df[~df['text'].str.contains(r'([A-Z][a-z]+[\s&|]{1,3}){3,}', na=False, regex=True)]

    # Remove rows over 120 chars
    df = df[df['text'].str.len() <= 120]

    # Remove rows under 8 chars
    df = df[df['text'].str.len() >= 8]

    # Remove rows that are pure numbers or symbols
    df = df[df['text'].str.contains('[a-zA-Z]', na=False)]

    df = df.drop_duplicates(subset='text').reset_index(drop=True)
    print(f"{site} — after cleaning: {len(df)} rows")
    return df

df_flipkart = clean(os.path.join(PROJECT_ROOT, 'dataset/raw/flipkart_raw.csv'), 'flipkart')

os.makedirs(os.path.join(PROJECT_ROOT, 'dataset/labeled'), exist_ok=True)
df_flipkart.to_csv(os.path.join(PROJECT_ROOT, 'dataset/labeled/to_label.csv'), index=False)
print(f"\nTotal saved: {len(df_flipkart)} rows -> dataset/labeled/to_label.csv")