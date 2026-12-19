import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Info,
  Activity,
} from 'lucide-react';
import { MOCK_DARK_PATTERN_EXAMPLES } from '../../data/mockData';
import { DarkPatternDetection } from '../../types';

const DARK_PATTERN_CATEGORIES_INFO = [
  {
    name: 'Fake Urgency & False Scarcity',
    description: 'Misrepresenting popularity or remaining inventory to pressure immediate purchase decisions.',
    examples: ['Only 2 left at this price — 80 people viewing right now!', 'Deal expires in 03:42 mins!'],
    severity: 'high',
    color: 'border-red-200 bg-red-50/40 text-red-700'
  },
  {
    name: 'Hidden Costs & Drip Pricing',
    description: 'Concealing mandatory platform fees, packaging fees, or surge costs until the checkout OTP screen.',
    examples: ['Convenience fee of ₹89 added at final step', 'Mandatory order processing fee ₹45'],
    severity: 'high',
    color: 'border-red-200 bg-red-50/40 text-red-700'
  },
  {
    name: 'Confirmshaming',
    description: 'Using manipulative guilt-inducing language on cancellation or reject buttons to shame users.',
    examples: ['No thanks, I hate saving money', 'No, I don’t care about protecting my family'],
    severity: 'medium',
    color: 'border-amber-200 bg-amber-50/40 text-amber-700'
  },
  {
    name: 'Trick Questions & Pre-Checked Boxes',
    description: 'Pre-selecting unwanted paid services, insurances, or warranties without affirmative customer consent.',
    examples: ['Pre-ticked "Add 1-Year Device Protection for ₹699"', 'Uncheck if you do not want daily SMS'],
    severity: 'medium',
    color: 'border-amber-200 bg-amber-50/40 text-amber-700'
  },
  {
    name: 'Roach Motel & Forced Continuity',
    description: 'Making subscription signup a 1-click breeze, but hiding cancellation behind tedious customer care phone calls.',
    examples: ['Sign up in 10 seconds. To cancel, write an email 30 days in advance.', 'Auto-renews at full price without notice.'],
    severity: 'high',
    color: 'border-red-200 bg-red-50/40 text-red-700'
  },
  {
    name: 'Misdirection & Visual Interference',
    description: 'De-emphasizing vital opt-out links with tiny, low-contrast grey text while primary CTA is huge and colorful.',
    examples: ['Huge neon green "ACCEPT ALL & PAY" button vs microscopic light grey "skip" text.'],
    severity: 'medium',
    color: 'border-amber-200 bg-amber-50/40 text-amber-700'
  },
  {
    name: 'Social Proof Manipulation',
    description: 'Unverified or inflated popularity signals crafted to create fear of missing out (FOMO).',
    examples: ['1K+ bought in past month', '1,842 people viewing this right now'],
    severity: 'medium',
    color: 'border-cyan-200 bg-cyan-50/40 text-cyan-800'
  },
  {
    name: 'Forced Continuity',
    description: 'Free trials or introductory plans that silently convert into paid recurring subscriptions without clear reminder.',
    examples: ['Free trial — auto-renews at ₹299/month', 'Card will be charged automatically after trial'],
    severity: 'high',
    color: 'border-red-200 bg-red-50/40 text-red-700'
  }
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
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);
  const [apiStatus, setApiStatus] = useState<'live' | 'fallback' | 'checking'>('checking');
  const [stats, setStats] = useState<{ total: number; classes: number; storesSupported: number } | null>(null);

  useEffect(() => {
    fetch('/api/stats')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: { total?: number; classes?: number; storesSupported?: number }) => {
        setStats({
          total: d.total ?? 2094,
          classes: d.classes ?? 8,
          storesSupported: d.storesSupported ?? 8,
        });
        setApiStatus('live');
      })
      .catch(() => {
        setApiStatus('fallback');
      });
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
      if (!res.ok) throw new Error('Edge API error');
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
          explanation:
            pred.explanation || 'Evaluated live by ShopShield AI Cloudflare Edge Engine (CCPA 2023 rules).',
        });
        setIsAnalyzing(false);
        return;
      }
    } catch {
      setApiStatus('fallback');
    }

    // Local fallback if API unreachable (e.g., offline)
    const lower = text.toLowerCase();
    let detectedCategory: DarkPatternDetection['category'] = 'Not Dark';
    let confidence = 0.90;
    let severity: 'low' | 'medium' | 'high' = 'low';
    let explanation = 'This text appears to be standard product information without manipulative UI cues.';

    if (lower.includes('only') && (lower.includes('left') || lower.includes('hurry') || lower.includes('viewing') || lower.includes('expires'))) {
      detectedCategory = 'Fake Urgency';
      confidence = 0.90;
      severity = 'high';
      explanation = 'Employs artificial time pressure and fabricated scarcity to induce hasty checkout anxiety.';
    } else if (lower.includes('convenience') || lower.includes('handling fee') || lower.includes('added at final') || lower.includes('packaging fee')) {
      detectedCategory = 'Hidden Costs';
      confidence = 0.88;
      severity = 'high';
      explanation = 'Drip pricing violation: adds surprise fees late in the transaction after user has already committed.';
    } else if (lower.includes('no thanks') || lower.includes('hate saving') || lower.includes('full price') || lower.includes('lose out')) {
      detectedCategory = 'Confirmshaming';
      confidence = 0.92;
      severity = 'medium';
      explanation = 'Guilt-tripping dialog copy designed to emotionally manipulate the buyer into staying subscribed or accepting popups.';
    } else if (lower.includes('pre-checked') || lower.includes('accidental damage') || lower.includes('warranty') || lower.includes('insurance')) {
      detectedCategory = 'Trick Questions';
      confidence = 0.86;
      severity = 'medium';
      explanation = 'Sneaks additional monetized services into the shopping cart without explicit opt-in confirmation.';
    } else if (lower.includes('call our helpline') || lower.includes('cancel') || lower.includes('auto-renews')) {
      detectedCategory = 'Roach Motel';
      confidence = 0.88;
      severity = 'high';
      explanation = 'Asymmetrical friction: easy subscription signup, but cancellation requires obstacle-ridden steps.';
    }

    setActiveDetection({
      text,
      category: detectedCategory,
      confidence,
      severity,
      explanation,
    });
    setIsAnalyzing(false);
  };

  const handleSelectPreset = (index: number) => {
    setSelectedPreset(index);
    const sample = MOCK_DARK_PATTERN_EXAMPLES[index];
    setInputText(sample.text);
    handleAnalyze(sample.text);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-in fade-in duration-300">
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl border border-slate-800">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-96 h-96 bg-[#5855E5]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <ShieldAlert className="w-4 h-4 text-emerald-400" />
            ShopShield AI Core Mission
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white leading-tight font-heading">
            Dark Pattern Shield & Deceptive Design Auditor
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            E-commerce stores in India use subtle psychological traps to trick you into buying fast, paying hidden fees, and losing refunds. ShopShield uses specialized machine learning and India CCPA 2023 guidelines to detect and neutralize them before you tap pay.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={onInstallExtension}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black rounded-xl shadow-lg shadow-emerald-500/20 transition-transform active:scale-95 cursor-pointer"
            >
              Add Shield Extension to Chrome
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#categories"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-xl backdrop-blur-xs transition-colors text-sm"
            >
              Explore 8 Traps Library
            </a>
          </div>

          <div className="pt-4 grid grid-cols-3 gap-4 max-w-xl border-t border-white/10">
            <div>
              <div className="text-xl sm:text-2xl font-black text-white">
                {stats ? stats.total.toLocaleString('en-IN') : '2,094'}+
              </div>
              <div className="text-[11px] text-slate-400 font-semibold">Patterns Audited</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-black text-emerald-400">8 Classes</div>
              <div className="text-[11px] text-slate-400 font-semibold">CCPA 2023 Aligned</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-black text-indigo-300 flex items-center gap-1.5">
                <Activity className="w-4 h-4" />
                <span>{apiStatus === 'live' ? 'Edge Live' : apiStatus === 'checking' ? 'Syncing' : 'Local'}</span>
              </div>
              <div className="text-[11px] text-slate-400 font-semibold">Cloudflare API</div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Testing Sandbox */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Live Dark Pattern Text Classifier</h2>
          <p className="text-sm text-slate-500 mt-1">
            Test any suspicious notification, checkout button label, urgency banner, or cancel prompt to see what our AI detects.
          </p>
        </div>

        {/* Quick Sample Presets */}
        <div className="space-y-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Try Real Indian E-commerce Samples:</span>
          <div className="flex flex-wrap gap-2">
            {MOCK_DARK_PATTERN_EXAMPLES.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleSelectPreset(idx)}
                className={`text-xs px-3 py-1.5 rounded-lg border text-left transition-all ${
                  selectedPreset === idx
                    ? 'border-[#5855E5] bg-[#5855E5]/10 text-[#5855E5] font-semibold'
                    : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'
                }`}
              >
                {item.category}: "{item.text.slice(0, 36)}..."
              </button>
            ))}
          </div>
        </div>

        {/* Input Box */}
        <div className="space-y-3">
          <div className="relative">
            <textarea
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                setSelectedPreset(null);
              }}
              placeholder="Paste any marketing headline, popup copy, checkbox label, or checkout notice here..."
              rows={3}
              className="w-full p-4 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#5855E5] focus:border-transparent text-sm text-slate-900 placeholder-slate-400 font-sans"
            />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">
              Evaluated via DistilBERT NLP &amp; CCPA 2023 8-class Edge Rule Engine
            </span>
            <button
              onClick={() => handleAnalyze()}
              disabled={isAnalyzing || !inputText.trim()}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-sm font-semibold rounded-xl shadow-xs transition-colors"
            >
              {isAnalyzing ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin text-[#5855E5]" />
                  Classifying...
                </>
              ) : (
                <>
                  <ShieldAlert className="w-4 h-4 text-emerald-400" />
                  Analyze Copy
                </>
              )}
            </button>
          </div>
        </div>

        {/* Result Card */}
        {activeDetection && (
          <div
            className={`p-5 rounded-2xl border transition-all animate-in fade-in duration-200 ${
              activeDetection.category === 'Not Dark'
                ? 'bg-emerald-50/50 border-emerald-200'
                : activeDetection.severity === 'high'
                ? 'bg-red-50/60 border-red-200'
                : 'bg-amber-50/60 border-amber-200'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200/60">
              <div className="flex items-center gap-2">
                {activeDetection.category === 'Not Dark' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                ) : (
                  <AlertTriangle className={`w-5 h-5 ${activeDetection.severity === 'high' ? 'text-red-600' : 'text-amber-600'}`} />
                )}
                <span className="font-bold text-slate-900 text-base">
                  {activeDetection.category === 'Not Dark' ? 'Clean: No Dark Pattern Detected' : `Trap Detected: ${activeDetection.category}`}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold text-slate-500">
                  Confidence: {(activeDetection.confidence * 100).toFixed(0)}%
                </span>
                {activeDetection.category !== 'Not Dark' && (
                  <span
                    className={`px-2 py-0.5 rounded-full font-bold uppercase ${
                      activeDetection.severity === 'high'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {activeDetection.severity} Severity
                  </span>
                )}
              </div>
            </div>

            <p className="text-sm text-slate-700 mt-3 leading-relaxed">
              <strong className="text-slate-900">Why this triggers the shield: </strong>
              {activeDetection.explanation}
            </p>

            <div className="mt-4 p-3 bg-white/80 rounded-xl border border-slate-200/80 text-xs text-slate-600 flex items-center justify-between">
              <span>ShopShield AI Browser Extension automatically highlights these on Amazon & Flipkart pages in real-time.</span>
              <button
                onClick={onInstallExtension}
                className="text-emerald-600 font-bold hover:underline shrink-0 ml-4 inline-flex items-center gap-1"
              >
                Protect in Browser <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Guidelines & Category Encyclopedia Section */}
      <div id="categories" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">All 8 Detected Dark Pattern Classes</h2>
            <p className="text-sm text-slate-500">Aligned with India Central Consumer Protection Authority (CCPA) 2023 regulations</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DARK_PATTERN_CATEGORIES_INFO.map((cat, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between space-y-4 hover:border-[#5855E5]/50 transition-colors">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${cat.color}`}>
                    {cat.severity} Risk
                  </span>
                  <Info className="w-4 h-4 text-slate-400" />
                </div>
                <h3 className="text-base font-bold text-slate-900 pt-1">{cat.name}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{cat.description}</p>
              </div>

              <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-1.5">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Common Examples:</span>
                {cat.examples.map((ex, exIdx) => (
                  <p key={exIdx} className="text-xs text-slate-700 italic font-serif">
                    "{ex}"
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
