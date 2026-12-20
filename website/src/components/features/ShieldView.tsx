import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  ShieldCheck,
  ArrowRight,
  Check,
} from 'lucide-react';
import { CHROME_STORE_URL } from '../../utils/seo';
import { MOCK_DARK_PATTERN_EXAMPLES } from '../../data/mockData';
import { DarkPatternDetection } from '../../types';

const DARK_PATTERN_CLASSES = [
  {
    code: '01',
    name: 'Fake Urgency & Scarcity',
    description: 'Misrepresenting stock counts or countdown timers to rush a purchase decision.',
    example: '"Only 2 left at this price — offer ends in 03:42"',
    risk: 'High',
  },
  {
    code: '02',
    name: 'Hidden Costs & Drip Pricing',
    description: 'Withholding mandatory fees or surcharges until the final checkout screen.',
    example: '"Convenience fee ₹49 added at checkout"',
    risk: 'High',
  },
  {
    code: '03',
    name: 'Confirmshaming',
    description: 'Using guilt-based wording on decline buttons to discourage opting out.',
    example: '"No thanks, I prefer paying full price"',
    risk: 'Medium',
  },
  {
    code: '04',
    name: 'Trick Questions',
    description: 'Pre-selecting optional paid warranties or insurance without clear consent.',
    example: '"Pre-checked: Add 1-year protection plan"',
    risk: 'Medium',
  },
  {
    code: '05',
    name: 'Forced Continuity',
    description: 'Converting free trials into recurring paid charges without clear notice.',
    example: '"Trial auto-renews at ₹299/month"',
    risk: 'High',
  },
  {
    code: '06',
    name: 'Roach Motel',
    description: 'Easy signup paired with difficult, manual or phone-only cancellation.',
    example: '"Call support to cancel your subscription"',
    risk: 'High',
  },
  {
    code: '07',
    name: 'Misdirection',
    description: 'Drawing visual emphasis to costly options while hiding standard or free choices.',
    example: '"Recommended paid plan highlighted by default"',
    risk: 'Medium',
  },
  {
    code: '08',
    name: 'Social Proof Manipulation',
    description: 'High-pressure popularity badges crafted to exploit fear of missing out.',
    example: '"1K+ bought in the past month"',
    risk: 'Medium',
  },
];

const LABEL_DISPLAY_MAP: Record<string, DarkPatternDetection['category']> = {
  fake_urgency: 'Fake Urgency',
  hidden_costs: 'Hidden Costs',
  confirmshaming: 'Confirmshaming',
  trick_questions: 'Trick Questions',
  forced_continuity: 'Forced Continuity',
  roach_motel: 'Roach Motel',
  misdirection: 'Misdirection',
  social_proof_manipulation: 'Social Proof Manipulation',
  not_dark: 'Not Dark',
};

export const ShieldView: React.FC<{ onInstallExtension?: () => void }> = ({ onInstallExtension }) => {
  const [inputText, setInputText] = useState('');
  const [activeDetection, setActiveDetection] = useState<DarkPatternDetection | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [apiStatus, setApiStatus] = useState<'live' | 'local' | 'checking'>('checking');
  const [totalAudited, setTotalAudited] = useState<number>(2098);
  const [siteUrl, setSiteUrl] = useState('');
  const [checkingSite, setCheckingSite] = useState(false);
  const [siteResult, setSiteResult] = useState<{
    hostname: string;
    verdict: 'verified' | 'unknown' | 'suspicious' | 'phishing_risk';
    riskScore: number;
    matchedBrand: string | null;
    officialDomain: string | null;
    reasons: string[];
    recommendation: string;
  } | null>(null);

  const handleCheckSite = async (overrideUrl?: string) => {
    const target = (overrideUrl ?? siteUrl).trim();
    if (!target) return;
    setCheckingSite(true);
    try {
      const res = await fetch('/api/check-site', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: target }),
      });
      if (res.ok) {
        const data = await res.json();
        setSiteResult(data);
      }
    } catch {
      setSiteResult(null);
    } finally {
      setCheckingSite(false);
    }
  };

  useEffect(() => {
    fetch('/api/stats')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: { total?: number }) => {
        if (d.total) setTotalAudited(d.total);
        setApiStatus('live');
      })
      .catch(() => setApiStatus('local'));
  }, []);

  const handleAnalyze = async (textToTest?: string) => {
    const text = (textToTest ?? inputText).trim();
    if (!text) return;
    setIsAnalyzing(true);

    try {
      const res = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          texts: [text],
          site: 'workbench',
          page_url: window.location.href,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          predictions?: Array<{
            text: string;
            label: string;
            confidence: number;
            severity: 'low' | 'medium' | 'high';
            explanation?: string;
          }>;
        };
        const pred = data.predictions?.[0];
        if (pred) {
          setApiStatus('live');
          setActiveDetection({
            text: pred.text,
            category: LABEL_DISPLAY_MAP[pred.label] || 'Not Dark',
            confidence: pred.confidence,
            severity: pred.severity,
            explanation: pred.explanation || 'Evaluated live by ShopShield Edge API.',
          });
          setIsAnalyzing(false);
          return;
        }
      }
    } catch {
      setApiStatus('local');
    }

    const lower = text.toLowerCase();
    let category: DarkPatternDetection['category'] = 'Not Dark';
    let confidence = 0.88;
    let severity: 'low' | 'medium' | 'high' = 'low';
    let explanation = 'Standard product information without manipulative wording.';

    if (lower.includes('only') && (lower.includes('left') || lower.includes('hurry') || lower.includes('expires'))) {
      category = 'Fake Urgency';
      confidence = 0.9;
      severity = 'high';
      explanation = 'Uses artificial scarcity or time pressure to push quick checkout.';
    } else if (lower.includes('convenience') || lower.includes('handling fee') || lower.includes('packaging fee')) {
      category = 'Hidden Costs';
      confidence = 0.88;
      severity = 'high';
      explanation = 'Adds extra charges late in the purchase flow.';
    } else if (lower.includes('no thanks') || lower.includes('prefer paying')) {
      category = 'Confirmshaming';
      confidence = 0.92;
      severity = 'medium';
      explanation = 'Guilt-based phrasing on a decline option.';
    } else if (lower.includes('pre-checked') || lower.includes('warranty') || lower.includes('insurance')) {
      category = 'Trick Questions';
      confidence = 0.86;
      severity = 'medium';
      explanation = 'Adds paid options without clear opt-in consent.';
    }

    setActiveDetection({ text, category, confidence, severity, explanation });
    setIsAnalyzing(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E7E5E0] pb-10">
        <div className="max-w-2xl space-y-3">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#115E59]">
            Shield Workbench
          </div>
          <h1 className="text-[34px] sm:text-[46px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#141413]">
            Dark pattern auditor.
          </h1>
          <p className="text-[15px] text-[#57534E] leading-relaxed">
            Paste any checkout prompt, countdown label or popup copy to classify it against India CCPA 2023 deceptive design categories.
          </p>
        </div>

        <div className="flex items-center gap-6 shrink-0 font-mono text-[12px]">
          <div>
            <div className="text-[20px] font-semibold text-[#141413]">{totalAudited.toLocaleString('en-IN')}+</div>
            <div className="text-[#78716C] text-[11px]">Audited</div>
          </div>
          <div className="h-8 w-px bg-[#E7E5E0]" />
          <div>
            <div className="text-[14px] font-semibold text-[#115E59] flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${apiStatus === 'live' ? 'bg-[#115E59]' : 'bg-[#A8A29E]'}`} />
              {apiStatus === 'live' ? 'Edge Live' : apiStatus === 'checking' ? 'Checking' : 'Local'}
            </div>
            <div className="text-[#78716C] text-[11px]">API status</div>
          </div>
        </div>
      </div>

      {/* Classifier Box */}
      <div className="bg-white border border-[#E7E5E0] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap gap-2">
          {MOCK_DARK_PATTERN_EXAMPLES.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setInputText(item.text);
                handleAnalyze(item.text);
              }}
              className="px-3 py-1.5 rounded-lg text-[12px] bg-[#FAFAF8] hover:bg-[#F4F3EF] border border-[#E7E5E0] text-[#57534E] hover:text-[#141413] transition-colors cursor-pointer"
            >
              {item.category}
            </button>
          ))}
        </div>

        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Paste suspicious UI text, countdown timers, fee warnings or cancel prompts..."
          rows={3}
          className="w-full p-4 rounded-xl border border-[#E7E5E0] focus:border-[#141413] bg-[#FAFAF8] text-[14px] text-[#141413] placeholder:text-[#A8A29E] focus:outline-none transition-colors resize-none"
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="font-mono text-[11px] text-[#78716C]">
            DistilBERT NLP + 8-class CCPA 2023 rule engine
          </span>
          <button
            type="button"
            onClick={() => handleAnalyze()}
            disabled={isAnalyzing || !inputText.trim()}
            className="h-10 px-6 rounded-lg bg-[#141413] hover:bg-[#292524] disabled:opacity-50 text-[#FAFAF8] text-[13px] font-medium transition-colors cursor-pointer"
          >
            {isAnalyzing ? 'Analyzing...' : 'Analyze copy'}
          </button>
        </div>

        {activeDetection && (
          <div
            className={`p-5 rounded-xl border ${
              activeDetection.category === 'Not Dark'
                ? 'bg-[#F0FDFA] border-[#CCFBF1]'
                : 'bg-[#FEF3F2] border-[#FECACA]'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-black/5">
              <div className="flex items-center gap-2">
                {activeDetection.category === 'Not Dark' ? (
                  <ShieldCheck className="w-4 h-4 text-[#115E59]" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-[#B42318]" />
                )}
                <span
                  className={`text-[14px] font-semibold ${
                    activeDetection.category === 'Not Dark' ? 'text-[#115E59]' : 'text-[#B42318]'
                  }`}
                >
                  {activeDetection.category === 'Not Dark'
                    ? 'Clean — no dark pattern detected'
                    : activeDetection.category}
                </span>
              </div>
              <span className="font-mono text-[12px] text-[#57534E]">
                {Math.round(activeDetection.confidence * 100)}% confidence · {activeDetection.severity}
              </span>
            </div>
            <p className="text-[13px] leading-relaxed text-[#57534E] mt-3">
              {activeDetection.explanation}
            </p>
            <a
              href={CHROME_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#115E59] hover:text-[#0F4C47] cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Add ShopShield from Chrome Web Store</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </div>

      {/* Clone / Phishing Website Authenticity Checker */}
      <div className="bg-white border border-[#E7E5E0] rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="space-y-1.5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#115E59]">
            Anti-Phishing Shield
          </div>
          <h2 className="text-[22px] font-semibold tracking-[-0.025em] text-[#141413]">
            Verify if a shopping website is authentic.
          </h2>
          <p className="text-[14px] text-[#57534E]">
            Check any store link for typosquatting, lookalike characters, subdomain spoofing, risky domain extensions and fake clone signals.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { label: 'Official Flipkart', url: 'https://www.flipkart.com' },
            { label: 'Fake Clone', url: 'https://fl1pkart-mega-sale.xyz' },
            { label: 'Subdomain Spoof', url: 'http://amazon.in.secure-deals.top' },
          ].map((sample) => (
            <button
              key={sample.label}
              type="button"
              onClick={() => {
                setSiteUrl(sample.url);
                handleCheckSite(sample.url);
              }}
              className="px-3 py-1.5 rounded-lg text-[12px] bg-[#FAFAF8] hover:bg-[#F4F3EF] border border-[#E7E5E0] text-[#57534E] hover:text-[#141413] transition-colors cursor-pointer"
            >
              {sample.label}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleCheckSite();
          }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <input
            type="text"
            value={siteUrl}
            onChange={(e) => setSiteUrl(e.target.value)}
            placeholder="Enter store URL (e.g. https://flipkart-sale99.xyz)"
            className="flex-1 h-11 px-4 rounded-xl border border-[#E7E5E0] focus:border-[#141413] bg-[#FAFAF8] text-[14px] text-[#141413] placeholder:text-[#A8A29E] focus:outline-none"
          />
          <button
            type="submit"
            disabled={checkingSite || !siteUrl.trim()}
            className="h-11 px-6 rounded-xl bg-[#115E59] hover:bg-[#0F4C47] disabled:opacity-50 text-white text-[13px] font-medium transition-colors cursor-pointer shrink-0"
          >
            {checkingSite ? 'Checking...' : 'Verify website'}
          </button>
        </form>

        {siteResult && (
          <div
            className={`p-5 rounded-xl border ${
              siteResult.verdict === 'verified'
                ? 'bg-[#F0FDFA] border-[#CCFBF1]'
                : siteResult.verdict === 'phishing_risk'
                ? 'bg-[#FEF3F2] border-[#FECACA]'
                : siteResult.verdict === 'suspicious'
                ? 'bg-[#FFFBEB] border-[#FDE68A]'
                : 'bg-[#FAFAF8] border-[#E7E5E0]'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-black/5">
              <div className="flex items-center gap-2">
                {siteResult.verdict === 'verified' ? (
                  <ShieldCheck className="w-4 h-4 text-[#115E59]" />
                ) : (
                  <AlertTriangle
                    className={`w-4 h-4 ${
                      siteResult.verdict === 'phishing_risk' ? 'text-[#B42318]' : 'text-[#B45309]'
                    }`}
                  />
                )}
                <span
                  className={`text-[14px] font-semibold ${
                    siteResult.verdict === 'verified'
                      ? 'text-[#115E59]'
                      : siteResult.verdict === 'phishing_risk'
                      ? 'text-[#B42318]'
                      : siteResult.verdict === 'suspicious'
                      ? 'text-[#92400E]'
                      : 'text-[#141413]'
                  }`}
                >
                  {siteResult.verdict === 'verified'
                    ? `Verified Official Store — ${siteResult.matchedBrand}`
                    : siteResult.verdict === 'phishing_risk'
                    ? 'Possible Clone / Phishing Website'
                    : siteResult.verdict === 'suspicious'
                    ? 'Suspicious Website — Verify Before Paying'
                    : 'Unverified Store'}
                </span>
              </div>
              <span className="font-mono text-[12px] text-[#57534E]">
                Risk score {siteResult.riskScore}/100
              </span>
            </div>

            <ul className="mt-3 space-y-1 text-[13px] text-[#57534E]">
              {siteResult.reasons.map((r) => (
                <li key={r}>• {r}</li>
              ))}
            </ul>
            <p className="mt-3 text-[12px] font-medium text-[#141413]">{siteResult.recommendation}</p>
            {siteResult.officialDomain && siteResult.verdict !== 'verified' && (
              <a
                href={siteResult.officialDomain}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#115E59] hover:underline"
              >
                <span>Open official {siteResult.matchedBrand} site</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        )}
      </div>

      {/* Clean Reference Index */}
      <div id="categories" className="space-y-6">
        <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-[#141413]">
          All 8 CCPA 2023 categories
        </h2>
        <div className="bg-white border border-[#E7E5E0] rounded-2xl divide-y divide-[#E7E5E0] overflow-hidden">
          {DARK_PATTERN_CLASSES.map((c) => (
            <div key={c.code} className="p-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
              <div className="md:col-span-4 flex items-baseline gap-3">
                <span className="font-mono text-[11px] text-[#A8A29E]">{c.code}</span>
                <h3 className="text-[14px] font-semibold text-[#141413]">{c.name}</h3>
              </div>
              <div className="md:col-span-6 space-y-1">
                <p className="text-[13px] text-[#57534E]">{c.description}</p>
                <p className="font-mono text-[11px] text-[#78716C]">{c.example}</p>
              </div>
              <div className="md:col-span-2 md:text-right">
                <span
                  className={`inline-block font-mono text-[11px] px-2 py-0.5 rounded-md border ${
                    c.risk === 'High'
                      ? 'text-[#B42318] bg-[#FEF3F2] border-[#FECACA]'
                      : 'text-[#57534E] bg-[#F4F3EF] border-[#E7E5E0]'
                  }`}
                >
                  {c.risk}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
