import pandas as pd
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

df = pd.read_csv(os.path.join(BASE_DIR, 'labeled/full_dataset.csv'))
unlabeled = df[df['label'].isna()].reset_index(drop=True)
unlabeled.to_csv(os.path.join(BASE_DIR, 'labeled/to_label_manual.csv'), index=False)
print(f"Exported {len(unlabeled)} rows to to_label_manual.csv")
