import React, { useState } from 'react';
import { ShieldAlert, Sparkles, Check, AlertTriangle, ArrowRight, Clock, ShieldCheck, ShoppingCart, TrendingUp } from 'lucide-react';
import { MOCK_DARK_PATTERN_EXAMPLES } from '../../data/mockData';
import { DarkPatternDetection } from '../../types';

interface DarkPatternShieldSectionProps {
  onNavigate: (view: string) => void;
}

export const DarkPatternShieldSection: React.FC<DarkPatternShieldSectionProps> = ({
  onNavigate
}) => {
  const [inputText, setInputText] = useState(MOCK_DARK_PATTERN_EXAMPLES[0].text);
  const [analyzedResult, setAnalyzedResult] = useState<DarkPatternDetection | null>(MOCK_DARK_PATTERN_EXAMPLES[0]);
  const [isScanning, setIsScanning] = useState(false);

  const testSamples = [
    { label: 'Fake Timer', text: '⚡ HURRY! Flash deal expires in 03:42 mins. 42 people have this in cart!' },
    { label: 'Sneaky Fee', text: 'Order Summary: Item ₹1,299 + ₹89 Platform Handling Fee added at payment.' },
    { label: 'Guilt Button', text: 'No thanks, I prefer paying full price and losing out on extra savings.' },
    { label: 'Pre-Ticked Box', text: '[✓] Pre-checked: Add 1-Year Device Protection Plan for ₹499.' }
  ];

  const handleAnalyze = async (textToScan?: string) => {
    const text = (textToScan ?? inputText).trim();
    if (!text) return;
    setIsScanning(true);

    try {
      const res = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texts: [text], site: 'homepage-demo', page_url: window.location.href }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          predictions?: Array<{ text: string; label: string; confidence: number; severity: 'low' | 'medium' | 'high'; explanation?: string }>;
        };
        const p = data.predictions?.[0];
        if (p) {
          const labelMap: Record<string, DarkPatternDetection['category']> = {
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
          setAnalyzedResult({
            text: p.text,
            category: labelMap[p.label] || 'Not Dark',
            confidence: p.confidence,
            severity: p.severity,
            explanation: p.explanation || 'Evaluated live by ShopShield AI Cloudflare Edge Engine.',
          });
          setIsScanning(false);
          return;
        }
      }
    } catch {
      // Fallback locally below
    }

    const lower = text.toLowerCase();
    let cat: DarkPatternDetection['category'] = 'Not Dark';
    let conf = 0.90;
    let sev: DarkPatternDetection['severity'] = 'low';
    let exp = 'No deceptive pattern detected. Standard product copy.';

    if (lower.includes('hurry') || lower.includes('left in stock') || lower.includes('expires') || lower.includes('viewing') || lower.includes('mins')) {
      cat = 'Fake Urgency';
      conf = 0.90;
      sev = 'high';
      exp = 'Artificial urgency violation: Fabricated countdown timers and fake scarcity to force impulsive checkout without price comparison.';
    } else if (lower.includes('fee') || lower.includes('convenience') || lower.includes('handling') || lower.includes('packaging')) {
      cat = 'Hidden Costs';
      conf = 0.88;
      sev = 'high';
      exp = 'Drip pricing violation: Hidden service/handling fees kept secret until the final OTP screen after user has invested time.';
    } else if (lower.includes('no thanks') || lower.includes('prefer paying') || lower.includes('hate') || lower.includes('losing out')) {
      cat = 'Confirmshaming';
      conf = 0.92;
      sev = 'medium';
      exp = 'Emotional manipulation violation: Guilt-tripping copy on the dismiss button to shame shoppers into accepting popups.';
    } else if (lower.includes('pre-checked') || lower.includes('[✓]') || lower.includes('protection') || lower.includes('warranty')) {
      cat = 'Trick Questions';
      conf = 0.86;
      sev = 'medium';
      exp = 'Sneak-into-basket violation: Pre-selecting expensive optional add-ons without the shopper’s affirmative opt-in consent.';
    }

    setAnalyzedResult({ text, category: cat, confidence: conf, severity: sev, explanation: exp });
    setIsScanning(false);
  };

  return (
    <section className="py-14 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700 mb-2">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
            <span>CCPA 2023 Consumer Protection</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How E-Commerce Manipulates Shoppers <br className="hidden sm:inline" />
            <span className="text-rose-600">(And How ShopShield Protects You)</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
            Major shopping sites use deceptive interface tricks called <strong>Dark Patterns</strong> to make you spend more. Under India’s Department of Consumer Affairs guidelines, these tactics are unlawful. ShopShield detects and blocks them automatically.
          </p>
        </div>

        {/* 2-Column Layout: Left = 4 Concrete Traps, Right = Interactive Tester */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: 4 Real Trap Breakdowns */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Trap 1: Fake Countdown */}
            <div className="p-4 rounded-xl border border-slate-200/90 bg-slate-50/60 hover:bg-white hover:shadow-md transition-all">
              <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center font-bold mb-3">
                <Clock className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">1. Fake Countdown Timers</h3>
              <div className="mt-2 p-2 rounded-md bg-white border border-rose-100 text-[11px] text-rose-800 font-mono">
                "⚡ Flash Deal ends in 03:42!"
              </div>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                <strong className="text-slate-900">How they trick you:</strong> The timer resets every time you refresh the page.
                <br />
                <span className="text-emerald-700 font-semibold">ShopShield Shield:</span> Freezes the timer and shows the actual sale duration.
              </p>
            </div>

            {/* Trap 2: Sneak-In Basket */}
            <div className="p-4 rounded-xl border border-slate-200/90 bg-slate-50/60 hover:bg-white hover:shadow-md transition-all">
              <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold mb-3">
                <ShoppingCart className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">2. Sneak-in Basket Add-ons</h3>
              <div className="mt-2 p-2 rounded-md bg-white border border-amber-100 text-[11px] text-amber-800 font-mono">
                "[✓] Auto-added ₹99 Packaging Fee"
              </div>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                <strong className="text-slate-900">How they trick you:</strong> Auto-ticked warranties & insurance slipped in right at the cart.
                <br />
                <span className="text-emerald-700 font-semibold">ShopShield Shield:</span> Flags the hidden add-on and lets you untick with 1-click.
              </p>
            </div>

            {/* Trap 3: Pre-Sale Markups */}
            <div className="p-4 rounded-xl border border-slate-200/90 bg-slate-50/60 hover:bg-white hover:shadow-md transition-all">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold mb-3">
                <TrendingUp className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">3. Pre-Sale Price Inflation</h3>
              <div className="mt-2 p-2 rounded-md bg-white border border-indigo-100 text-[11px] text-indigo-800 font-mono">
                "Mega Sale: 60% OFF Today Only!"
              </div>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                <strong className="text-slate-900">How they trick you:</strong> Prices are hiked 3 days before festival sales just to show a huge discount tag.
                <br />
                <span className="text-emerald-700 font-semibold">ShopShield Shield:</span> 365-day graph exposes the artificial price increase.
              </p>
            </div>

            {/* Trap 4: Artificial Scarcity */}
            <div className="p-4 rounded-xl border border-slate-200/90 bg-slate-50/60 hover:bg-white hover:shadow-md transition-all">
              <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center font-bold mb-3">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">4. Artificial Scarcity</h3>
              <div className="mt-2 p-2 rounded-md bg-white border border-purple-100 text-[11px] text-purple-800 font-mono">
                "Only 1 left! 80 people viewing now!"
              </div>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                <strong className="text-slate-900">How they trick you:</strong> Fabricated viewer counts to trigger panic and hasty checkout.
                <br />
                <span className="text-emerald-700 font-semibold">ShopShield Shield:</span> Live warehouse inventory audit flags false scarcity claims.
              </p>
            </div>

          </div>

          {/* Right Column: Live Interactive Trap Scanner */}
          <div className="lg:col-span-5">
            <div className="bg-slate-50/80 rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    Interactive Trap Scanner
                  </span>
                </div>
                <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-200">
                  CCPA Guidelines Engine
                </span>
              </div>

              {/* Sample Chips */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold text-slate-500">Test Real Examples:</div>
                <div className="flex flex-wrap gap-1.5">
                  {testSamples.map((sample) => (
                    <button
                      key={sample.label}
                      type="button"
                      onClick={() => {
                        setInputText(sample.text);
                        handleAnalyze(sample.text);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-semibold hover:border-indigo-400 hover:text-[#4F46E5] transition-colors cursor-pointer"
                    >
                      {sample.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Area */}
              <div className="space-y-2">
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Paste any offer text or checkout warning to scan for dark patterns..."
                  rows={3}
                  className="w-full p-3 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-[#4F46E5] focus:ring-1 focus:ring-indigo-100 transition-all font-mono"
                />

                <button
                  type="button"
                  onClick={() => handleAnalyze()}
                  disabled={isScanning}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <ShieldAlert className="w-4 h-4 text-rose-400" />
                  <span>{isScanning ? 'Scanning Text...' : 'Analyze for Dark Patterns'}</span>
                </button>
              </div>

              {/* Analysis Output Box */}
              {analyzedResult && (
                <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-rose-500" />
                      Result: {analyzedResult.category}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                        analyzedResult.severity === 'high'
                          ? 'bg-rose-100 text-rose-800 border border-rose-200'
                          : analyzedResult.severity === 'medium'
                          ? 'bg-amber-100 text-amber-800 border border-amber-200'
                          : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      }`}
                    >
                      {analyzedResult.severity} Risk
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    {analyzedResult.explanation}
                  </p>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                    <span>Confidence: {(analyzedResult.confidence * 100).toFixed(0)}%</span>
                    <button
                      onClick={() => onNavigate('shield')}
                      className="text-[#4F46E5] font-bold hover:underline cursor-pointer"
                    >
                      Open Full CCPA Workbench ↗
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
