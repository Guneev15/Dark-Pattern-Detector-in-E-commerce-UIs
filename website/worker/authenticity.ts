/**
 * ShopShield AI — E-commerce Authenticity & Anti-Phishing Engine
 * Detects clone websites, typosquatting, homoglyphs, subdomain spoofing,
 * high-risk TLDs, insecure HTTP checkouts and brand impersonation.
 */

export type AuthenticityVerdict = 'verified' | 'unknown' | 'suspicious' | 'phishing_risk';

export interface AuthenticityResult {
  hostname: string;
  protocol: string;
  verdict: AuthenticityVerdict;
  riskScore: number; // 0 (safest) - 100 (highest risk)
  matchedBrand: string | null;
  officialDomain: string | null;
  reasons: string[];
  recommendation: string;
}

interface BrandEntry {
  brand: string;
  token: string;
  domains: string[];
  primary: string;
}

export const VERIFIED_BRANDS: BrandEntry[] = [
  { brand: 'Amazon India', token: 'amazon', domains: ['amazon.in', 'amazon.com'], primary: 'https://www.amazon.in' },
  { brand: 'Flipkart', token: 'flipkart', domains: ['flipkart.com'], primary: 'https://www.flipkart.com' },
  { brand: 'Meesho', token: 'meesho', domains: ['meesho.com'], primary: 'https://www.meesho.com' },
  { brand: 'Myntra', token: 'myntra', domains: ['myntra.com'], primary: 'https://www.myntra.com' },
  { brand: 'Croma', token: 'croma', domains: ['croma.com'], primary: 'https://www.croma.com' },
  { brand: 'Tata Cliq', token: 'tatacliq', domains: ['tatacliq.com'], primary: 'https://www.tatacliq.com' },
  { brand: 'Ajio', token: 'ajio', domains: ['ajio.com'], primary: 'https://www.ajio.com' },
  { brand: 'Nykaa', token: 'nykaa', domains: ['nykaa.com', 'nykaafashion.com', 'nykaaman.com'], primary: 'https://www.nykaa.com' },
  { brand: 'Reliance Digital', token: 'reliancedigital', domains: ['reliancedigital.in'], primary: 'https://www.reliancedigital.in' },
  { brand: 'Vijay Sales', token: 'vijaysales', domains: ['vijaysales.com'], primary: 'https://www.vijaysales.com' },
  { brand: 'JioMart', token: 'jiomart', domains: ['jiomart.com'], primary: 'https://www.jiomart.com' },
  { brand: 'Snapdeal', token: 'snapdeal', domains: ['snapdeal.com'], primary: 'https://www.snapdeal.com' },
  { brand: 'FirstCry', token: 'firstcry', domains: ['firstcry.com'], primary: 'https://www.firstcry.com' },
  { brand: 'BigBasket', token: 'bigbasket', domains: ['bigbasket.com'], primary: 'https://www.bigbasket.com' },
  { brand: 'Blinkit', token: 'blinkit', domains: ['blinkit.com'], primary: 'https://blinkit.com' },
  { brand: 'Zepto', token: 'zepto', domains: ['zeptonow.com', 'zepto.co.in'], primary: 'https://www.zeptonow.com' },
  { brand: 'Swiggy', token: 'swiggy', domains: ['swiggy.com'], primary: 'https://www.swiggy.com' },
  { brand: 'Zomato', token: 'zomato', domains: ['zomato.com'], primary: 'https://www.zomato.com' },
  { brand: 'Apple', token: 'apple', domains: ['apple.com'], primary: 'https://www.apple.com/in/' },
  { brand: 'Samsung', token: 'samsung', domains: ['samsung.com'], primary: 'https://www.samsung.com/in/' },
  { brand: 'OnePlus', token: 'oneplus', domains: ['oneplus.in', 'oneplus.com'], primary: 'https://www.oneplus.in' },
  { brand: 'Nike', token: 'nike', domains: ['nike.com'], primary: 'https://www.nike.com/in/' },
  { brand: 'Adidas', token: 'adidas', domains: ['adidas.co.in', 'adidas.com'], primary: 'https://www.adidas.co.in' },
  { brand: 'Puma', token: 'puma', domains: ['puma.com'], primary: 'https://in.puma.com' },
];

const HIGH_RISK_TLDS = new Set([
  'xyz', 'top', 'shop', 'club', 'vip', 'icu', 'buzz', 'click',
  'tk', 'ml', 'ga', 'cf', 'gq', 'zip', 'mov', 'loan',
  'online', 'site', 'store', 'live', 'monster', 'cyou', 'cfd', 'sbs',
  'work', 'rest', 'cam', 'lol', 'quest', 'bond',
]);

const SCAM_KEYWORDS = [
  'sale', 'offer', 'deal', 'mega', 'bigbillion', 'billion', 'clearance',
  'discount', 'flash', 'loot', 'cheap', '90off', '99rs', 'secure',
  'verify', 'login', 'refund', 'checkout', 'payment', 'upi', 'reward',
  'jackpot', 'festive', 'republic', 'diwali', 'dhamaka',
];

function isSubdomainOrExact(host: string, domain: string): boolean {
  return host === domain || host.endsWith('.' + domain);
}

function normalizeHomoglyphs(input: string): string {
  return input
    .toLowerCase()
    .replace(/0/g, 'o')
    .replace(/1/g, 'l')
    .replace(/3/g, 'e')
    .replace(/4/g, 'a')
    .replace(/5/g, 's')
    .replace(/8/g, 'b')
    .replace(/rn/g, 'm')
    .replace(/vv/g, 'w')
    .replace(/[^a-z]/g, '');
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[] = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[n];
}

function getRegistrableParts(host: string): { sld: string; tld: string; labels: string[] } {
  const labels = host.split('.').filter(Boolean);
  if (labels.length < 2) return { sld: host, tld: '', labels };
  // Handle two-part country TLDs like .co.in, .com.in, .org.in
  const lastTwo = labels.slice(-2).join('.');
  if (['co.in', 'net.in', 'org.in', 'gen.in', 'co.uk'].includes(lastTwo) && labels.length >= 3) {
    return { sld: labels[labels.length - 3], tld: lastTwo, labels };
  }
  return { sld: labels[labels.length - 2], tld: labels[labels.length - 1], labels };
}

export function checkSiteAuthenticity(input: {
  url: string;
  title?: string;
  bodySample?: string;
}): AuthenticityResult {
  let parsed: URL;
  try {
    const raw = /^https?:\/\//i.test(input.url.trim())
      ? input.url.trim()
      : `https://${input.url.trim()}`;
    parsed = new URL(raw);
  } catch {
    return {
      hostname: input.url,
      protocol: 'invalid',
      verdict: 'suspicious',
      riskScore: 45,
      matchedBrand: null,
      officialDomain: null,
      reasons: ['Invalid or malformed website URL.'],
      recommendation: 'Double-check the web address before entering any details.',
    };
  }

  const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
  const protocol = parsed.protocol;
  const reasons: string[] = [];
  let riskScore = 0;
  let matchedBrand: BrandEntry | null = null;

  // 1. Check exact match against verified official stores
  for (const entry of VERIFIED_BRANDS) {
    if (entry.domains.some((d) => isSubdomainOrExact(host, d))) {
      if (protocol !== 'https:') {
        return {
          hostname: host,
          protocol,
          verdict: 'suspicious',
          riskScore: 55,
          matchedBrand: entry.brand,
          officialDomain: entry.primary,
          reasons: [
            `Domain matches ${entry.brand} but connection is unencrypted HTTP instead of HTTPS.`,
          ],
          recommendation: `Switch to the secure HTTPS site: ${entry.primary}`,
        };
      }
      return {
        hostname: host,
        protocol,
        verdict: 'verified',
        riskScore: 0,
        matchedBrand: entry.brand,
        officialDomain: entry.primary,
        reasons: [`Verified official ${entry.brand} domain secured with HTTPS.`],
        recommendation: `Authentic ${entry.brand} website. ShopShield Dark Pattern Shield is active.`,
      };
    }
  }

  const { sld, tld, labels } = getRegistrableParts(host);
  const fullNormalized = normalizeHomoglyphs(host.replace(/\./g, ''));
  const sldNormalized = normalizeHomoglyphs(sld);

  // 2. Punycode / IDN homograph check
  if (host.includes('xn--')) {
    riskScore += 55;
    reasons.push('Uses internationalized punycode characters (xn--), a common homograph spoofing technique.');
  }

  // 3. Raw IP address check
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
    riskScore += 65;
    reasons.push('Hosted on a raw IP address instead of a legitimate store domain.');
  }

  // 4. Insecure HTTP check
  if (protocol !== 'https:') {
    riskScore += 30;
    reasons.push('Insecure HTTP connection — legitimate e-commerce checkouts always use HTTPS.');
  }

  // 5. Brand spoofing / typosquatting / homoglyph checks against domain labels
  for (const entry of VERIFIED_BRANDS) {
    const token = entry.token;
    const rawSldAlpha = sld.toLowerCase().replace(/[^a-z0-9]/g, '');

    // Exact brand name inside an unofficial domain or subdomain (e.g. flipkart-sale.xyz, amazon.in.fake.com)
    if (host.includes(token) || (token.length >= 5 && fullNormalized.includes(token))) {
      matchedBrand = entry;
      const isHomoglyph = !host.includes(token) && fullNormalized.includes(token);
      riskScore += isHomoglyph ? 65 : 55;
      reasons.push(
        isHomoglyph
          ? `Lookalike character substitution mimicking "${entry.brand}" (official: ${entry.domains[0]}).`
          : `Uses "${entry.brand}" inside an unofficial domain (official: ${entry.domains[0]}).`
      );
      break;
    }

    // Typosquatting distance check on main domain label (avoid tiny tokens like 'mi' or 'ajio' false positives)
    if (token.length >= 5 && Math.abs(sldNormalized.length - token.length) <= 2) {
      const dist = levenshtein(sldNormalized, token);
      if (dist > 0 && dist <= (token.length >= 7 ? 2 : 1)) {
        matchedBrand = entry;
        riskScore += 60;
        reasons.push(
          `Domain "${sld}" closely resembles official "${entry.brand}" domain "${entry.domains[0]}" (typosquatting risk).`
        );
        break;
      }
    }

    // Catch digit-substituted SLD exact matches (e.g. fl1pkart, amaz0n)
    if (token.length >= 5 && rawSldAlpha !== token && sldNormalized === token) {
      matchedBrand = entry;
      riskScore += 65;
      reasons.push(
        `Domain "${sld}" swaps digits/letters to imitate "${entry.brand}" (${entry.domains[0]}).`
      );
      break;
    }
  }

  // 6. High-risk TLD
  const baseTld = tld.split('.').pop() || '';
  if (HIGH_RISK_TLDS.has(baseTld)) {
    riskScore += matchedBrand ? 25 : 18;
    reasons.push(`Uses high-risk domain extension ".${tld}" frequently abused by fake shopping clones.`);
  }

  // 7. Excessive hyphens or subdomains
  const hyphenCount = (host.match(/-/g) || []).length;
  if (hyphenCount >= 2) {
    riskScore += 18;
    reasons.push(`Contains ${hyphenCount} hyphens in hostname, common on temporary scam store domains.`);
  }
  if (labels.length >= 4) {
    riskScore += 16;
    reasons.push('Uses unusually deep subdomains to obscure the real website domain.');
  }

  // 8. Scam/discount tokens in hostname
  const matchedScamWords = SCAM_KEYWORDS.filter((w) => host.includes(w));
  if (matchedScamWords.length >= 2) {
    riskScore += 22;
    reasons.push(`Domain bundles promotional/urgency words (${matchedScamWords.slice(0, 3).join(', ')}).`);
  } else if (matchedScamWords.length === 1 && matchedBrand) {
    riskScore += 15;
    reasons.push(`Combines brand name with "${matchedScamWords[0]}" in an unofficial domain.`);
  }

  // 9. Page title brand impersonation check
  const titleLower = (input.title || '').toLowerCase();
  if (!matchedBrand && titleLower) {
    for (const entry of VERIFIED_BRANDS) {
      if (entry.token.length >= 5 && titleLower.includes(entry.token)) {
        matchedBrand = entry;
        riskScore += 42;
        reasons.push(
          `Page title claims "${entry.brand}" while hosted on unrelated domain "${host}".`
        );
        break;
      }
    }
  }

  // 10. Extreme scam cues in page copy on unverified domains
  const bodyLower = (input.bodySample || '').toLowerCase();
  if (bodyLower) {
    const hasExtremeDiscount = /\b(9[0-9]|8[5-9])\s*%\s*off\b|rs\.?\s*(99|199|299|499)\b.*(iphone|macbook|ps5|samsung|tv)/i.test(bodyLower);
    const hasPrepaidOnly = /(only prepaid|no cod|cash on delivery not available|pay via upi only)/i.test(bodyLower);
    if (hasExtremeDiscount && (riskScore >= 18 || hasPrepaidOnly)) {
      riskScore += 20;
      reasons.push('Shows unrealistic deep-discount pricing cues commonly seen on fake sale clones.');
    }
    if (hasPrepaidOnly && riskScore >= 18) {
      riskScore += 15;
      reasons.push('Restricts payment to prepaid/UPI only on an unverified website.');
    }
  }

  riskScore = Math.min(100, riskScore);

  let verdict: AuthenticityVerdict = 'unknown';
  let recommendation =
    'This store is not in our verified Indian retail list. Double-check reviews, domain spelling and HTTPS before paying.';

  if (riskScore >= 65) {
    verdict = 'phishing_risk';
    recommendation = matchedBrand
      ? `Avoid entering payments or passwords here. Visit the official ${matchedBrand.brand} website instead: ${matchedBrand.primary}`
      : 'High clone/phishing risk detected. Do not enter UPI PIN, card details or OTP on this website.';
  } else if (riskScore >= 35) {
    verdict = 'suspicious';
    recommendation = matchedBrand
      ? `This site resembles or references ${matchedBrand.brand} on an unofficial domain. Verify via ${matchedBrand.primary} before ordering.`
      : 'Suspicious domain signals detected. Verify seller authenticity and never rush payment.';
  }

  return {
    hostname: host,
    protocol,
    verdict,
    riskScore,
    matchedBrand: matchedBrand?.brand ?? null,
    officialDomain: matchedBrand?.primary ?? null,
    reasons: reasons.length
      ? reasons
      : ['Domain is not on the verified list, with no major clone or phishing signals detected.'],
    recommendation,
  };
}
