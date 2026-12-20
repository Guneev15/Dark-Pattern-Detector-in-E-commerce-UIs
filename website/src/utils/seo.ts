export const SITE_URL = 'https://shopshield.tguneev.workers.dev';
export const CHROME_STORE_URL =
  'https://chromewebstore.google.com/detail/fjmekpmdaopfjnpklgdafdkcilopailh';

export interface RouteSeo {
  path: string;
  title: string;
  description: string;
}

export const ROUTE_SEO: Record<string, RouteSeo> = {
  home: {
    path: '/',
    title: 'ShopShield AI — Dark Pattern Detector, Price History Tracker & Smart Shopping',
    description:
      "India's independent shopping guardian. Detect CCPA 2023 deceptive dark patterns in real time, track 365-day price history graphs, compare 100+ stores, and find verified coupons.",
  },
  shield: {
    path: '/shield',
    title: 'Dark Pattern Shield Workbench — Live CCPA 2023 Deceptive Design Auditor | ShopShield',
    description:
      'Analyze suspicious checkout copy, fake countdown timers, drip pricing fees, and confirmshaming traps live using ShopShield AI Edge API.',
  },
  compare: {
    path: '/compare',
    title: 'Multi-Store Price Comparison — Amazon, Flipkart, Croma & More | ShopShield',
    description:
      'Compare real-time prices across Amazon India, Flipkart, Croma, Reliance Digital, and Vijay Sales with 365-day all-time low insights.',
  },
  deals: {
    path: '/deals',
    title: 'Verified Deals & Genuine Discount Scanner | ShopShield',
    description:
      'Browse genuine price drops verified against historical curves so you never fall for inflated festive sale discounts.',
  },
  coupons: {
    path: '/coupons',
    title: 'Verified Coupons & Promo Codes — Amazon, Flipkart, Myntra & More | ShopShield',
    description: 'Copy active, tested promo codes for leading Indian e-commerce, fashion, and food delivery platforms.',
  },
  grocery: {
    path: '/grocery',
    title: 'Quick Commerce Basket Compare — Blinkit vs Zepto vs Instamart | ShopShield',
    description: 'Compare grocery basket totals across Blinkit, Zepto, Swiggy Instamart, and BigBasket before checkout.',
  },
  flights: {
    path: '/flights',
    title: 'Domestic Flight Fare Comparison — True Checkout Prices | ShopShield',
    description: 'Compare flight fares across EaseMyTrip, MakeMyTrip, Cleartrip, and IndiGo without surprise convenience fees.',
  },
  hotels: {
    path: '/hotels',
    title: 'Hotel Price Comparison Without Drip Pricing | ShopShield',
    description: 'Compare hotel room rates across top booking portals and expose late-stage taxes and service charges.',
  },
  rides: {
    path: '/rides',
    title: 'Cab Fare Comparison — Ola vs Uber vs Rapido | ShopShield',
    description: 'Compare city ride fares side by side to avoid inflated surge pricing.',
  },
  'spend-lens': {
    path: '/spend-lens',
    title: 'Spend Lens Analytics — Track Hidden Surcharges & Savings | ShopShield',
    description: 'Analyze your e-commerce spending footprint and uncover sneaky platform, delivery, and handling fees.',
  },
  wishlist: {
    path: '/watchlist',
    title: 'Watchlist & Universal Price Drop Tracker | ShopShield',
    description: 'Save products from any Indian e-commerce store and trigger instant price drop alerts.',
  },
  alerts: {
    path: '/alerts',
    title: 'Price Drop Alerts & Deal Watchers | ShopShield',
    description: 'Manage target prices and get notified immediately when your tracked products hit a genuine low.',
  },
  pricing: {
    path: '/pricing',
    title: 'Pricing — Free Consumer Extension, Pro & Enterprise CCPA API | ShopShield',
    description:
      'ShopShield is free forever for consumers. Explore Pro power analytics and Enterprise Compliance API plans for brands and regulators.',
  },
  download: {
    path: '/download',
    title: 'Download ShopShield Chrome Extension (Manifest V3) — Free | ShopShield',
    description:
      'Install the ShopShield browser extension for Chrome, Edge, and Brave. Real-time dark pattern alerts, price history graphs, and verified coupons.',
  },
  about: {
    path: '/about',
    title: 'About ShopShield — Mission, Architecture & Consumer Protection Principles',
    description:
      'Learn how ShopShield combines DistilBERT NLP, an 8-class CCPA 2023 rule engine, and Cloudflare Edge infrastructure to protect online shoppers.',
  },
  contact: {
    path: '/contact',
    title: 'Contact & Report Dark Patterns | ShopShield',
    description: 'Report deceptive e-commerce UIs, request Enterprise API access, or reach the ShopShield support desk.',
  },
  faq: {
    path: '/faq',
    title: 'Frequently Asked Questions | ShopShield',
    description: 'Answers about dark pattern detection, price history tracking, privacy guarantees, and browser extension security.',
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy Policy — Chrome Extension & Web App | ShopShield',
    description: 'Transparent privacy policy explaining how ShopShield processes UI text snippets and protects your personal data.',
  },
  terms: {
    path: '/terms',
    title: 'Terms of Service | ShopShield',
    description: 'Terms and conditions for using the ShopShield website, Edge API, and browser extension.',
  },
};

export function pathToView(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return 'home';
  const entry = Object.entries(ROUTE_SEO).find(([, meta]) => meta.path === clean);
  return entry ? entry[0] : 'home';
}

export function applyRouteSeo(view: string): void {
  const meta = ROUTE_SEO[view] || ROUTE_SEO.home;
  document.title = meta.title;

  const setMeta = (selector: string, attr: string, value: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  };

  const fullUrl = `${SITE_URL}${meta.path}`;
  setMeta('meta[name="description"]', 'content', meta.description);
  setMeta('link[rel="canonical"]', 'href', fullUrl);
  setMeta('meta[property="og:url"]', 'content', fullUrl);
  setMeta('meta[property="og:title"]', 'content', meta.title);
  setMeta('meta[property="og:description"]', 'content', meta.description);
  setMeta('meta[name="twitter:url"]', 'content', fullUrl);
  setMeta('meta[name="twitter:title"]', 'content', meta.title);
  setMeta('meta[name="twitter:description"]', 'content', meta.description);
}
