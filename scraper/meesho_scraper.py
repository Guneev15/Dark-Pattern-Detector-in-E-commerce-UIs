from selenium import webdriver
from selenium.webdriver.chrome.service import Service
# pyrefly: ignore [missing-import]
from webdriver_manager.chrome import ChromeDriverManager
from bs4 import BeautifulSoup
import pandas as pd
import time
import random
import os

def scrape_meesho(search_queries, max_pages=3):
    options = webdriver.ChromeOptions()
    options.add_argument('--headless')
    options.add_argument('--no-sandbox')
    options.add_argument('--disable-dev-shm-usage')
    options.add_argument('user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36')

    driver = webdriver.Chrome(
        service=Service(ChromeDriverManager().install()),
        options=options
    )

    results = []

    for query in search_queries:
        print(f"\nScraping Meesho: {query}")
        for page in range(1, max_pages + 1):
            url = f"https://www.meesho.com/search?q={query}&page={page}"
            driver.get(url)
            time.sleep(random.uniform(3, 5))

            soup = BeautifulSoup(driver.page_source, 'html.parser')

            for el in soup.find_all(['span', 'div', 'button', 'label', 'p']):
                text = el.get_text(strip=True)
                if 8 < len(text) < 120 and any(
                    keyword in text.lower() for keyword in [
                        'left', 'only', 'hurry', 'limited', 'offer', 'free',
                        'deal', 'today', 'discount', 'save', 'selling fast',
                        'people', 'viewing', 'bought', 'ends in', 'expires',
                        'no thanks', 'cancel', 'auto', 'renew', 'convenience',
                        'fee', 'charge', 'extra', 'delivery', 'shipping',
                        'flash', 'sale', 'timer', 'stock', 'demand'
                    ]
                ):
                    results.append({
                        'text': text,
                        'site': 'meesho',
                        'label': None
                    })

            print(f"  Page {page} — {len(results)} items so far")

    driver.quit()
    return results


if __name__ == "__main__":
    PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

    queries = [
        "kurta",
        "mobile",
        "shoes",
        "earrings",
        "bags"
    ]

    data = scrape_meesho(queries, max_pages=3)

    df = pd.DataFrame(data)
    df = df.drop_duplicates(subset='text')
    df = df[df['text'].str.contains('[a-zA-Z]', na=False)]
    df = df.reset_index(drop=True)

    os.makedirs(os.path.join(PROJECT_ROOT, 'dataset/raw'), exist_ok=True)
    df.to_csv(os.path.join(PROJECT_ROOT, 'dataset/raw/meesho_raw.csv'), index=False)
    print(f"\nDone. Saved {len(df)} rows to dataset/raw/meesho_raw.csv")