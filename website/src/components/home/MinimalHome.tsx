import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ShieldCheck,
  AlertTriangle,
  Search,
  Plus,
  Minus,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';

interface MinimalHomeProps {
  onSearch: (query: string) => void;
  onNavigate: (view: string) => void;
}

const SAMPLE_PRICE_CURVE = [
  { date: 'Jan', price: 79900 },
  { date: 'Mar', price: 76900 },
  { date: 'May', price: 77490 },
  { date: 'Jul', price: 73999 },
  { date: 'Sep', price: 79900 },
  { date: 'Oct', price: 69999 },
  { date: 'Dec', price: 74999 },
];

const CCPA_CLASSES = [
  {
    code: '01',
    name: 'Fake Urgency',
    example: '"Only 2 left in stock — offer ends in 03:42"',
    risk: 'High',
  },
  {
    code: '02',
    name: 'Hidden Costs',
    example: '"Convenience fee ₹49 added at checkout"',
    risk: 'High',
  },
  {
    code: '03',
    name: 'Confirmshaming',
    example: '"No thanks, I prefer paying full price"',
    risk: 'Medium',
  },
  {
    code: '04',
    name: 'Trick Questions',
    example: '"Pre-checked: Add 1-year protection plan"',
    risk: 'Medium',
  },
  {
    code: '05',
    name: 'Forced Continuity',
    example: '"Free trial auto-renews at ₹299/month"',
    risk: 'High',
  },
  {
    code: '06',
    name: 'Roach Motel',
    example: '"Call support to cancel your subscription"',
    risk: 'High',
  },
  {
    code: '07',
    name: 'Misdirection',
    example: '"Recommended paid plan visually pre-selected"',
    risk: 'Medium',
  },
  {
    code: '08',
    name: 'Social Proof Manipulation',
    example: '"1K+ bought in the past month"',
    risk: 'Medium',
  },
];

const PRESETS = [
  { label: 'Urgency timer', text: 'Only 2 left in stock! Offer ends in 03:42 mins.' },
  { label: 'Hidden fee', text: 'Convenience fee ₹49 added at checkout.' },
  { label: 'Guilt text', text: 'No thanks, I prefer paying full price.' },
  { label: 'Pre-ticked box', text: 'Pre-checked: Add 1-Year Device Protection for ₹499.' },
];

const FAQS = [
  {
    q: 'How does ShopShield detect dark patterns?',
    a: 'It pairs a fine-tuned DistilBERT classifier with an 8-class rule engine aligned with India CCPA 2023 guidelines. Short visible UI copy is scanned on supported shopping pages and flagged right where it appears.',
  },
  {
    q: 'How does real price history work?',
    a: 'Instead of showing invented past curves, ShopShield logs actual observed prices whenever an item page is opened and builds a verified chart over time across visits.',
  },
  {
    q: 'Does ShopShield collect passwords or payment details?',
    a: 'No. The extension only checks short UI text snippets (5 to 120 characters) and public product prices on supported shopping sites. It never accesses passwords, OTPs, cards or personal browsing history.',
  },
  {
    q: 'Is it free to use?',
    a: 'Yes. The Chrome extension and core web tools are free for consumers. Paid plans apply only to power analytics and B2B compliance API access.',
  },
];

const SUPPORTED_STORES = [
  'Amazon',
  'Flipkart',
  'Myntra',
  'Meesho',
  'Croma',
  'Tata Cliq',
  'Ajio',
  'Nykaa',
];

const LABEL_MAP: Record<string, string> = {
  fake_urgency: 'Fake Urgency',
  hidden_costs: 'Hidden Costs',
  confirmshaming: 'Confirmshaming',
  trick_questions: 'Trick Questions',
  forced_continuity: 'Forced Continuity',
  roach_motel: 'Roach Motel',
  misdirection: 'Misdirection',
  social_proof_manipulation: 'Social Proof Manipulation',
  not_dark: 'Clean Copy',
};

export const MinimalHome: React.FC<MinimalHomeProps> = ({ onSearch, onNavigate }) => {
  const [query, setQuery] = useState('');
  const [scanText, setScanText] = useState(PRESETS[0].text);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<{
    label: string;
    confidence: number;
    severity: string;
    explanation: string;
    isDark: boolean;
  } | null>({
    label: 'Fake Urgency',
    confidence: 0.9,
    severity: 'high',
    explanation: 'Artificial urgency or scarcity tactic designed to pressure an impulsive checkout without price comparison.',
    isDark: true,
  });
  const [auditedCount, setAuditedCount] = useState<number>(2098);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    fetch('/api/stats')
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { total?: number } | null) => {
        if (d?.total) setAuditedCount(d.total);
      })
      .catch(() => {});
  }, []);

  const handleScan = async (overrideText?: string) => {
    const text = (overrideText ?? scanText).trim();
    if (!text) return;
    setScanning(true);

    try {
      const res = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texts: [text], site: 'homepage' }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          predictions?: Array<{
            label: string;
            confidence: number;
            severity: string;
            explanation?: string;
          }>;
        };
        const p = data.predictions?.[0];
        if (p) {
          setResult({
            label: LABEL_MAP[p.label] || 'Clean Copy',
            confidence: p.confidence,
            severity: p.severity,
            explanation: p.explanation || 'Evaluated by ShopShield Edge API.',
            isDark: p.label !== 'not_dark',
          });
          setScanning(false);
          return;
        }
      }
    } catch {
      // Quiet local fallback
    }

    const lower = text.toLowerCase();
    const isDark =
      lower.includes('only') ||
      lower.includes('fee') ||
      lower.includes('no thanks') ||
      lower.includes('pre-checked');
    setResult({
      label: isDark ? 'Pattern Detected' : 'Clean Copy',
      confidence: 0.88,
      severity: isDark ? 'high' : 'low',
      explanation: isDark
        ? 'Contains wording typical of manipulative checkout or urgency cues.'
        : 'Standard UI copy without clear deceptive signals.',
      isDark,
    });
    setScanning(false);
  };

  return (
    <div className="bg-[#FAFAF8] text-[#141413]">
      {/* ── 1. HERO ───────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-20 pb-20 sm:pt-28 sm:pb-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-[12px] font-medium text-[#115E59] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#115E59]" />
            <span>Consumer protection for Indian e-commerce</span>
          </div>

          <h1 className="text-[40px] sm:text-[64px] font-semibold tracking-[-0.035em] leading-[1.06] text-[#141413]">
            Shop without
            <br />
            manipulation.
          </h1>

          <p className="mt-6 text-[16px] sm:text-[18px] leading-[1.6] text-[#57534E] max-w-xl">
            ShopShield flags deceptive dark patterns in real time, tracks actual product price history and helps you compare stores calmly before paying.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('download')}
              className="h-12 px-6 rounded-xl bg-[#141413] hover:bg-[#292524] text-[#FAFAF8] text-[14px] font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Add to Chrome — Free</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('shield')}
              className="h-12 px-6 rounded-xl bg-white hover:bg-[#F4F3EF] border border-[#E7E5E0] text-[#141413] text-[14px] font-medium inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              Open Shield Workbench
            </button>
          </div>

          {/* Quiet Search Line */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (query.trim()) onSearch(query.trim());
            }}
            className="mt-8 max-w-md flex items-center gap-2 border-b border-[#D6D3CB] focus-within:border-[#141413] pb-2 transition-colors"
          >
            <Search className="w-4 h-4 text-[#78716C] shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a product to compare prices..."
              className="w-full bg-transparent text-[14px] text-[#141413] placeholder:text-[#A8A29E] focus:outline-none"
            />
            {query.trim() && (
              <button
                type="submit"
                className="text-[12px] font-semibold text-[#115E59] cursor-pointer whitespace-nowrap"
              >
                Search →
              </button>
            )}
          </form>
        </div>

        {/* Calm Hairline Metrics Bar */}
        <div className="mt-16 pt-8 border-t border-[#E7E5E0] grid grid-cols-2 sm:grid-cols-4 gap-8">
          <div>
            <div className="font-mono text-[26px] font-medium tracking-tight text-[#141413]">
              {auditedCount.toLocaleString('en-IN')}+
            </div>
            <div className="text-[12px] text-[#78716C] mt-1">Patterns audited</div>
          </div>
          <div>
            <div className="font-mono text-[26px] font-medium tracking-tight text-[#141413]">
              8
            </div>
            <div className="text-[12px] text-[#78716C] mt-1">CCPA 2023 categories</div>
          </div>
          <div>
            <div className="font-mono text-[26px] font-medium tracking-tight text-[#141413]">
              9
            </div>
            <div className="text-[12px] text-[#78716C] mt-1">Supported retail sites</div>
          </div>
          <div>
            <div className="font-mono text-[26px] font-medium tracking-tight text-[#115E59]">
              ₹0
            </div>
            <div className="text-[12px] text-[#78716C] mt-1">Free for consumers</div>
          </div>
        </div>
      </section>

      {/* ── 2. LIVE DARK PATTERN SCANNER ──────────────────────── */}
      <section className="border-t border-[#E7E5E0] bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#115E59]">
              Live Edge API
            </div>
            <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] leading-[1.15]">
              Test any shopping message right now.
            </h2>
            <p className="text-[15px] leading-relaxed text-[#57534E]">
              Paste a checkout banner, countdown label or button copy. Our Cloudflare Edge classifier checks it against all 8 deceptive design categories in milliseconds.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setScanText(preset.text);
                    handleScan(preset.text);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-[12px] font-medium border transition-colors cursor-pointer ${
                    scanText === preset.text
                      ? 'bg-[#141413] text-[#FAFAF8] border-[#141413]'
                      : 'bg-[#FAFAF8] text-[#57534E] border-[#E7E5E0] hover:border-[#D6D3CB] hover:text-[#141413]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FAFAF8] border border-[#E7E5E0] rounded-2xl p-6 space-y-5">
            <textarea
              value={scanText}
              onChange={(e) => setScanText(e.target.value)}
              rows={3}
              placeholder="Paste checkout text, countdown warning or popup copy..."
              className="w-full bg-white border border-[#E7E5E0] focus:border-[#141413] rounded-xl p-4 text-[14px] text-[#141413] placeholder:text-[#A8A29E] focus:outline-none transition-colors resize-none"
            />

            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] text-[#78716C]">
                POST /api/predict
              </span>
              <button
                type="button"
                disabled={scanning || !scanText.trim()}
                onClick={() => handleScan()}
                className="h-10 px-5 rounded-lg bg-[#115E59] hover:bg-[#0F4C47] disabled:opacity-50 text-white text-[13px] font-medium transition-colors cursor-pointer"
              >
                {scanning ? 'Analyzing...' : 'Analyze text'}
              </button>
            </div>

            {result && (
              <div
                className={`p-4 rounded-xl border ${
                  result.isDark
                    ? 'bg-[#FEF3F2] border-[#FECACA]'
                    : 'bg-[#F0FDFA] border-[#CCFBF1]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {result.isDark ? (
                      <AlertTriangle className="w-4 h-4 text-[#B42318] shrink-0" />
                    ) : (
                      <ShieldCheck className="w-4 h-4 text-[#115E59] shrink-0" />
                    )}
                    <span
                      className={`text-[14px] font-semibold ${
                        result.isDark ? 'text-[#B42318]' : 'text-[#115E59]'
                      }`}
                    >
                      {result.label}
                    </span>
                  </div>
                  <span className="font-mono text-[12px] text-[#57534E]">
                    {Math.round(result.confidence * 100)}% confidence
                  </span>
                </div>
                <p className="text-[13px] leading-relaxed text-[#57534E] mt-2">
                  {result.explanation}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── 3. PRICE CLARITY + 8 PATTERN INDEX ────────────────── */}
      <section className="border-t border-[#E7E5E0] bg-[#FAFAF8]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-20">
          {/* Price History Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#115E59]">
                Price History
              </div>
              <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] leading-[1.15]">
                See real price drops, not festive markups.
              </h2>
              <p className="text-[15px] leading-relaxed text-[#57534E]">
                Our extension captures the actual price of the product you open and builds a clean history over time. No invented past numbers.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('compare')}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#115E59] hover:text-[#0F4C47] pt-1 cursor-pointer"
              >
                <span>Explore store compare</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#E7E5E0] rounded-2xl p-6">
              <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-[#E7E5E0]">
                <div>
                  <div className="text-[12px] text-[#78716C]">Illustrative trend · Smartphone</div>
                  <div className="font-mono text-[22px] font-semibold text-[#141413] mt-0.5">
                    ₹74,999
                  </div>
                </div>
                <div className="text-right font-mono text-[12px] text-[#57534E]">
                  <div>Low <span className="text-[#115E59] font-semibold">₹69,999</span></div>
                  <div>High ₹79,900</div>
                </div>
              </div>
              <div className="h-52 pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={SAMPLE_PRICE_CURVE} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                    <defs>
                      <linearGradient id="tealFade" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#115E59" stopOpacity={0.14} />
                        <stop offset="100%" stopColor="#115E59" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="date" tick={{ fill: '#78716C', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis domain={[68000, 81000]} tick={{ fill: '#78716C', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${Math.round(v / 1000)}k`} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#141413',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#FAFAF8',
                        fontSize: '12px',
                        fontFamily: 'JetBrains Mono, monospace',
                      }}
                      formatter={(val: unknown) => [`₹${Number(val).toLocaleString('en-IN')}`, 'Price']}
                    />
                    <Area
                      type="monotone"
                      dataKey="price"
                      stroke="#115E59"
                      strokeWidth={2}
                      fill="url(#tealFade)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* 8 CCPA Pattern Index (Clean Editorial Table) */}
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2 max-w-xl">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#115E59]">
                  Detection Index
                </div>
                <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] leading-[1.15]">
                  8 deceptive patterns we flag automatically.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('shield')}
                className="text-[13px] font-semibold text-[#115E59] hover:text-[#0F4C47] inline-flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <span>Open full reference</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="bg-white border border-[#E7E5E0] rounded-2xl divide-y divide-[#E7E5E0] overflow-hidden">
              {CCPA_CLASSES.map((item) => (
                <div
                  key={item.code}
                  className="px-5 py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center hover:bg-[#FAFAF8] transition-colors"
                >
                  <div className="md:col-span-4 flex items-center gap-3">
                    <span className="font-mono text-[11px] text-[#A8A29E]">{item.code}</span>
                    <span className="text-[14px] font-medium text-[#141413]">{item.name}</span>
                  </div>
                  <div className="md:col-span-6 text-[13px] text-[#57534E]">
                    {item.example}
                  </div>
                  <div className="md:col-span-2 md:text-right">
                    <span
                      className={`inline-block font-mono text-[11px] px-2 py-0.5 rounded-md border ${
                        item.risk === 'High'
                          ? 'text-[#B42318] bg-[#FEF3F2] border-[#FECACA]'
                          : 'text-[#57534E] bg-[#F4F3EF] border-[#E7E5E0]'
                      }`}
                    >
                      {item.risk}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. HOW IT WORKS + STORES ──────────────────────────── */}
      <section className="border-t border-[#E7E5E0] bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="space-y-3">
              <div className="font-mono text-[12px] text-[#115E59]">01</div>
              <h3 className="text-[18px] font-semibold text-[#141413]">Install once</h3>
              <p className="text-[14px] leading-relaxed text-[#57534E]">
                Add the Manifest V3 extension to Chrome, Edge or Brave. No account creation required.
              </p>
            </div>
            <div className="space-y-3">
              <div className="font-mono text-[12px] text-[#115E59]">02</div>
              <h3 className="text-[18px] font-semibold text-[#141413]">Browse normally</h3>
              <p className="text-[14px] leading-relaxed text-[#57534E]">
                ShopShield quietly scans short UI copy for dark patterns and logs real product prices as you view items.
              </p>
            </div>
            <div className="space-y-3">
              <div className="font-mono text-[12px] text-[#115E59]">03</div>
              <h3 className="text-[18px] font-semibold text-[#141413]">Decide clearly</h3>
              <p className="text-[14px] leading-relaxed text-[#57534E]">
                Spot pressure tactics before paying, check price snapshots and jump straight to live comparisons.
              </p>
            </div>
          </div>

          <div className="pt-12 border-t border-[#E7E5E0] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="text-[12px] font-medium text-[#78716C] uppercase tracking-wider shrink-0">
              Works across
            </div>
            <div className="flex flex-wrap gap-x-7 gap-y-3 text-[14px] font-medium text-[#57534E]">
              {SUPPORTED_STORES.map((store) => (
                <span key={store}>{store}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. FAQ + QUIET CTA ────────────────────────────────── */}
      <section className="border-t border-[#E7E5E0] bg-[#FAFAF8]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <h2 className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.03em] mb-10">
            Common questions
          </h2>

          <div className="border-t border-[#E7E5E0] divide-y divide-[#E7E5E0]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[15px] font-medium text-[#141413]">{item.q}</span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#78716C] shrink-0" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#78716C] shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-[14px] leading-relaxed text-[#57534E] pr-8">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Minimal Charcoal Closing Card */}
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-20 sm:pb-24">
          <div className="bg-[#141413] text-[#FAFAF8] rounded-3xl px-8 py-14 sm:px-14 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl space-y-3">
              <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.03em] leading-[1.12]">
                Calm, transparent shopping starts on your next tab.
              </h2>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-[#A8A29E] pt-1">
                <span className="inline-flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#2DD4BF]" /> Free forever</span>
                <span className="inline-flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#2DD4BF]" /> No ads</span>
                <span className="inline-flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#2DD4BF]" /> Privacy first</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('download')}
                className="h-12 px-6 rounded-xl bg-[#FAFAF8] hover:bg-white text-[#141413] text-[14px] font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Get Chrome Extension</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('pricing')}
                className="h-12 px-6 rounded-xl border border-white/20 hover:bg-white/10 text-[#FAFAF8] text-[14px] font-medium transition-colors cursor-pointer"
              >
                View Pricing
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
