import React, { useState } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Download,
  CheckCircle2,
  FolderArchive,
  Lock,
  Globe,
  Cpu,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';

interface StaticPageProps {
  onNavigate?: (view: string) => void;
}

export const AboutPage: React.FC<StaticPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-in fade-in duration-300">
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-[#4F46E5]">
          Transparent Consumer Protection
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          About ShopShield AI
        </h1>
        <p className="text-base text-slate-600 max-w-2xl mx-auto">
          An independent consumer technology SaaS platform engineered to bring complete price transparency and CCPA 2023 deceptive design protection to Indian e-commerce.
        </p>
      </div>

      {/* Honest Technical Highlights */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 text-center shadow-xs">
          <div className="text-2xl font-black text-indigo-600">8 Classes</div>
          <div className="text-xs font-semibold text-slate-500 mt-1">CCPA 2023 Dark Patterns</div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 text-center shadow-xs">
          <div className="text-2xl font-black text-emerald-600">Cloudflare Edge</div>
          <div className="text-xs font-semibold text-slate-500 mt-1">Global Workers + D1 API</div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 text-center shadow-xs">
          <div className="text-2xl font-black text-slate-900">Manifest V3</div>
          <div className="text-xs font-semibold text-slate-500 mt-1">Chrome Web Store Ready</div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 text-center shadow-xs">
          <div className="text-2xl font-black text-emerald-600">Privacy-First</div>
          <div className="text-xs font-semibold text-slate-500 mt-1">Zero Browsing Data Sold</div>
        </div>
      </div>

      {/* Mission & Story */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start pt-4">
        <div className="space-y-4 text-slate-600 leading-relaxed text-sm">
          <h2 className="text-2xl font-extrabold text-slate-900">
            From Deceptive Design Research to Everyday Shopping Protection
          </h2>
          <p>
            ShopShield began as a machine learning initiative pairing a fine-tuned DistilBERT classifier with an 8-class rule engine to audit manipulative UI copy across Indian marketplaces. When retailers accelerated looping countdown timers, pre-selected warranty add-ons, and pre-festival price hikes, we built a real-time browser shield.
          </p>
          <p>
            Today ShopShield runs on Cloudflare&apos;s global edge network, serving instant detections to our Manifest V3 browser extension and offering Enterprise Compliance APIs for D2C brands and consumer-protection teams.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            {onNavigate && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('pricing')}
                  className="px-4 py-2 bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  View SaaS Plans
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Read Privacy Policy
                </button>
              </>
            )}
          </div>
        </div>

        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
          <h3 className="text-base font-bold text-slate-900">
            The 4 Pillars of ShopShield
          </h3>
          <ul className="space-y-3 text-xs text-slate-700">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Real-Time Dark Pattern Buster:</strong> Instant edge &amp; on-device alerts against artificial scarcity, drip pricing, and confirmshaming.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>365-Day Price History Context:</strong> Historical price tracking to distinguish genuine discounts from pre-sale markups.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Unbiased Store Comparison:</strong> Cross-platform price discovery across Amazon, Flipkart, Croma, Reliance Digital, and Meesho.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Enterprise Compliance API:</strong> Automated CCPA 2023 UI linting for e-commerce teams and legal auditors.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Architecture Strip */}
      <div className="bg-slate-950 rounded-3xl p-7 text-white grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <Cpu className="w-5 h-5 text-indigo-400" />
          <h4 className="font-bold text-sm">Hybrid NLP + Rule Engine</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            DistilBERT sequence classification combined with high-precision regex rules for sub-50ms edge inference and zero-downtime offline fallback.
          </p>
        </div>
        <div className="space-y-2">
          <Globe className="w-5 h-5 text-emerald-400" />
          <h4 className="font-bold text-sm">Cloudflare Workers + D1</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Deployed globally in APAC-primary serverless infrastructure with structured observability, traces, and strict CORS &amp; security headers.
          </p>
        </div>
        <div className="space-y-2">
          <Lock className="w-5 h-5 text-sky-400" />
          <h4 className="font-bold text-sm">DPDP &amp; CWS Compliant</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Least-privilege Manifest V3 permissions, XSS-safe rendering, transparent privacy policy, and zero third-party ad tracking.
          </p>
        </div>
      </div>
    </div>
  );
};

export const DownloadPage: React.FC<StaticPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-in fade-in duration-300">
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-[#4F46E5]">
          Works on Chrome, Edge &amp; Brave
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Install the Free ShopShield Extension
        </h1>
        <p className="text-base text-slate-600 max-w-xl mx-auto">
          Get live Dark Pattern Shield alerts, price history insights, store comparisons, and verified coupons across Amazon, Flipkart, Myntra, Meesho &amp; Croma.
        </p>
      </div>

      {/* Main Download Card */}
      <div className="bg-gradient-to-br from-white to-indigo-50/40 rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-md relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-indigo-50 text-[#4F46E5] border border-indigo-100">
                Version 3.0.0 (Manifest V3)
              </span>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                Chrome Web Store Package Ready
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
              Protect your wallet from fake countdowns and hidden checkout fees
            </h2>

            <p className="text-slate-600 text-sm leading-relaxed">
              Connected directly to our global Cloudflare Edge API (<code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">shopshield.tguneev.workers.dev</code>) with a built-in offline 8-class rule engine fallback. Free forever. Zero browsing history sold.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="/downloads/shopshield-extension-v3.0.0.zip"
                download
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#4F46E5] hover:bg-[#4338CA] text-white font-bold rounded-xl shadow-sm transition-colors text-sm cursor-pointer"
              >
                <FolderArchive className="w-4 h-4" />
                <span>Download Extension Package (.zip)</span>
              </a>
              <a
                href="#install-steps"
                className="inline-flex items-center gap-2 px-5 py-3 bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl transition-colors text-sm cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Install Guide</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 space-y-3 shadow-xs">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Web Store Verification Checklist
            </h3>
            <ul className="space-y-2 text-xs text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Manifest V3 compliant</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>16px, 48px &amp; 128px PNG icons</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Live HTTPS Edge API endpoint</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Public Privacy Policy URL</span>
              </li>
            </ul>
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('privacy')}
                className="w-full pt-2 border-t border-slate-100 text-xs font-bold text-[#4F46E5] hover:underline flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>View Privacy Policy</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Install Steps */}
      <div id="install-steps" className="space-y-6 pt-4">
        <h3 className="text-xl font-bold text-slate-900 text-center">
          How to Install in Chrome, Edge, or Brave
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-[#4F46E5] flex items-center justify-center font-black text-sm border border-indigo-100">
              1
            </div>
            <h4 className="font-bold text-slate-900 text-sm">Download &amp; Unzip</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Click <strong>Download Extension Package (.zip)</strong> above and extract the folder to a permanent location on your computer.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-[#4F46E5] flex items-center justify-center font-black text-sm border border-indigo-100">
              2
            </div>
            <h4 className="font-bold text-slate-900 text-sm">Open Extension Manager</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-mono bg-slate-50 p-2 rounded-lg border border-slate-200">
              chrome://extensions
            </p>
            <p className="text-xs text-slate-500">
              Toggle <strong>Developer mode</strong> on, click <strong>Load unpacked</strong>, and select the extracted folder containing <code className="bg-slate-100 px-1 rounded">manifest.json</code>.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-[#4F46E5] flex items-center justify-center font-black text-sm border border-indigo-100">
              3
            </div>
            <h4 className="font-bold text-slate-900 text-sm">Browse &amp; Stay Protected</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Visit Amazon, Flipkart, Myntra, Meesho, or Croma. ShopShield automatically highlights deceptive traps and displays your protection summary!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('dark_pattern_report');
  const [url, setUrl] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, category, url, message }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not submit report. Please verify your inputs.');
        setSubmitting(false);
        return;
      }
      setSubmitted(true);
    } catch {
      setErrorMsg('Network error while submitting. Please try again shortly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-in fade-in duration-300">
      <div className="text-center space-y-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-[#4F46E5]">
          <ShieldAlert className="w-3.5 h-3.5" />
          Support, Reports &amp; Enterprise API
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900">Contact &amp; Feedback</h1>
        <p className="text-sm text-slate-600">
          Report a deceptive e-commerce UI, inquire about Pro or Enterprise CCPA Compliance API plans, or request data deletion.
        </p>
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs">
        {submitted ? (
          <div className="text-center py-8 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900">Report Saved Successfully!</h3>
            <p className="text-xs text-slate-600 max-w-sm mx-auto">
              Thank you for contributing to honest e-commerce in India. Your submission has been stored securely in our review queue.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName('');
                setEmail('');
                setUrl('');
                setMessage('');
              }}
              className="mt-2 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer"
            >
              Submit Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#4F46E5] text-slate-900"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#4F46E5] text-slate-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Topic</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#4F46E5] text-slate-900"
                >
                  <option value="dark_pattern_report">Report a Dark Pattern</option>
                  <option value="enterprise_api">Enterprise &amp; Compliance API</option>
                  <option value="pro_waitlist">ShopShield Pro Inquiry</option>
                  <option value="privacy_request">Privacy / Data Deletion Request</option>
                  <option value="support">Technical Support</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Affected URL (optional)</label>
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://www.flipkart.com/..."
                  className="w-full h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#4F46E5] text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Message / Description</label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe the dark pattern you encountered, or share details about your team's API requirements..."
                className="w-full p-3 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#4F46E5] text-slate-900"
              />
            </div>

            {errorMsg && (
              <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 flex items-center gap-2 font-semibold">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-60 text-white font-bold rounded-lg transition-colors cursor-pointer"
            >
              {submitting ? 'Submitting...' : 'Submit Message'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
