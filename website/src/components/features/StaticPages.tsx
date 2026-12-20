import React, { useState } from 'react';
import { Check, AlertCircle, ArrowRight, ExternalLink } from 'lucide-react';
import { CHROME_STORE_URL } from '../../utils/seo';

interface StaticPageProps {
  onNavigate?: (view: string) => void;
}

export const AboutPage: React.FC<StaticPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-14">
      <div className="space-y-4 border-b border-[#E7E5E0] pb-10">
        <div className="font-mono text-[11px] uppercase tracking-wider text-[#115E59]">
          About
        </div>
        <h1 className="text-[34px] sm:text-[46px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#141413]">
          Built for calmer, more honest online shopping.
        </h1>
        <p className="text-[16px] text-[#57534E] leading-relaxed max-w-2xl">
          ShopShield is an independent consumer technology project focused on exposing manipulative e-commerce interfaces and replacing guesswork with real price observations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-[15px] leading-relaxed text-[#57534E]">
        <div className="space-y-4">
          <h2 className="text-[18px] font-semibold text-[#141413]">Why we built this</h2>
          <p>
            Modern retail checkouts routinely use looping timers, pre-selected add-ons and surprise handling fees to rush buyers. Under India CCPA 2023 guidelines, these practices are recognized as deceptive dark patterns.
          </p>
          <p>
            ShopShield started as a machine learning research tool combining DistilBERT classification with a rule engine. Today it runs as a lightweight Manifest V3 extension backed by Cloudflare Workers and D1.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-[18px] font-semibold text-[#141413]">What we do not do</h2>
          <ul className="space-y-3 text-[14px]">
            <li className="flex items-start gap-2.5"><Check className="w-4 h-4 text-[#115E59] shrink-0 mt-0.5" /> No sponsored rankings or paid store placements</li>
            <li className="flex items-start gap-2.5"><Check className="w-4 h-4 text-[#115E59] shrink-0 mt-0.5" /> No invented past price curves</li>
            <li className="flex items-start gap-2.5"><Check className="w-4 h-4 text-[#115E59] shrink-0 mt-0.5" /> No ads injected into shopping pages</li>
            <li className="flex items-start gap-2.5"><Check className="w-4 h-4 text-[#115E59] shrink-0 mt-0.5" /> No selling or sharing of browsing history</li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-[#E7E5E0] grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#78716C]">Model</div>
          <div className="text-[14px] font-semibold text-[#141413] mt-1">DistilBERT + CCPA Rules</div>
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#78716C]">Infrastructure</div>
          <div className="text-[14px] font-semibold text-[#141413] mt-1">Cloudflare Workers + D1</div>
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#78716C]">Extension</div>
          <div className="text-[14px] font-semibold text-[#141413] mt-1">Manifest V3 (v3.1.0)</div>
        </div>
      </div>

      {onNavigate && (
        <div className="flex flex-wrap gap-3">
          <a
            href={CHROME_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 px-5 rounded-xl bg-[#141413] hover:bg-[#292524] text-[#FAFAF8] text-[13px] font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <span>Get Extension</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={() => onNavigate('privacy')}
            className="h-11 px-5 rounded-xl bg-white hover:bg-[#F4F3EF] border border-[#E7E5E0] text-[#141413] text-[13px] font-medium transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
        </div>
      )}
    </div>
  );
};

export const DownloadPage: React.FC<StaticPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-14">
      <div className="space-y-4">
        <div className="font-mono text-[11px] uppercase tracking-wider text-[#115E59]">
          Chrome Web Store · Manifest V3
        </div>
        <h1 className="text-[34px] sm:text-[46px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#141413]">
          Add ShopShield to Chrome, Edge and Brave.
        </h1>
        <p className="text-[16px] text-[#57534E] leading-relaxed max-w-2xl">
          Install directly from the official Chrome Web Store in one click. Flags deceptive UI patterns, verifies store authenticity against phishing clones and tracks real product prices.
        </p>

        <div className="pt-4 flex flex-wrap gap-3">
          <a
            href={CHROME_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="h-12 px-6 rounded-xl bg-[#141413] hover:bg-[#292524] text-[#FAFAF8] text-[14px] font-medium inline-flex items-center gap-2 transition-colors"
          >
            <span>Add from Chrome Web Store</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="h-12 px-6 rounded-xl bg-white hover:bg-[#F4F3EF] border border-[#E7E5E0] text-[#141413] text-[14px] font-medium transition-colors cursor-pointer"
            >
              Read Privacy Policy
            </button>
          )}
        </div>
        <p className="text-[12px] text-[#78716C] pt-1">
          Free forever with no account required. Compatible with all Chromium browsers.
        </p>
      </div>

      <div className="border-t border-[#E7E5E0] pt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-2.5">
          <div className="font-mono text-[12px] text-[#115E59]">01</div>
          <h3 className="text-[16px] font-semibold text-[#141413]">Open Chrome Web Store</h3>
          <p className="text-[13px] text-[#57534E] leading-relaxed">
            Click Add from Chrome Web Store above and hit Add to Chrome.
          </p>
        </div>
        <div className="space-y-2.5">
          <div className="font-mono text-[12px] text-[#115E59]">02</div>
          <h3 className="text-[16px] font-semibold text-[#141413]">Pin the icon</h3>
          <p className="text-[13px] text-[#57534E] leading-relaxed">
            Pin ShopShield to your toolbar for instant access to authenticity status and price history.
          </p>
        </div>
        <div className="space-y-2.5">
          <div className="font-mono text-[12px] text-[#115E59]">03</div>
          <h3 className="text-[16px] font-semibold text-[#141413]">Browse normally</h3>
          <p className="text-[13px] text-[#57534E] leading-relaxed">
            Open any shopping page. The floating ShopShield card displays website authenticity and every detected trap right on the page.
          </p>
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
        setErrorMsg(data.error || 'Please check your inputs and try again.');
        setSubmitting(false);
        return;
      }
      setSubmitted(true);
    } catch {
      setErrorMsg('Network error. Please try again shortly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-10">
      <div className="space-y-3">
        <div className="font-mono text-[11px] uppercase tracking-wider text-[#115E59]">
          Contact
        </div>
        <h1 className="text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] text-[#141413]">
          Support and pattern reports.
        </h1>
        <p className="text-[15px] text-[#57534E]">
          Report a deceptive shopping interface, ask about API access or request deletion of submitted data.
        </p>
      </div>

      <div className="bg-white border border-[#E7E5E0] rounded-2xl p-6 sm:p-8">
        {submitted ? (
          <div className="py-10 text-center space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#F0FDFA] text-[#115E59] flex items-center justify-center mx-auto">
              <Check className="w-5 h-5" />
            </div>
            <h3 className="text-[18px] font-semibold text-[#141413]">Message received</h3>
            <p className="text-[13px] text-[#57534E] max-w-sm mx-auto">
              Saved securely in our review queue. Thank you for helping keep Indian e-commerce transparent.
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
              className="mt-2 px-4 py-2 rounded-lg border border-[#E7E5E0] text-[12px] font-medium text-[#141413] hover:bg-[#F4F3EF] cursor-pointer"
            >
              Send another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-[13px]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-medium text-[#141413] mb-1.5">Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full h-10 px-3 rounded-lg bg-[#FAFAF8] border border-[#E7E5E0] focus:border-[#141413] focus:outline-none text-[#141413]"
                />
              </div>
              <div>
                <label className="block font-medium text-[#141413] mb-1.5">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full h-10 px-3 rounded-lg bg-[#FAFAF8] border border-[#E7E5E0] focus:border-[#141413] focus:outline-none text-[#141413]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-medium text-[#141413] mb-1.5">Topic</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg bg-[#FAFAF8] border border-[#E7E5E0] focus:border-[#141413] focus:outline-none text-[#141413]"
                >
                  <option value="dark_pattern_report">Report a dark pattern</option>
                  <option value="enterprise_api">Compliance API</option>
                  <option value="pro_waitlist">Pro access</option>
                  <option value="privacy_request">Privacy or deletion request</option>
                  <option value="support">Technical support</option>
                </select>
              </div>
              <div>
                <label className="block font-medium text-[#141413] mb-1.5">Page URL (optional)</label>
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full h-10 px-3 rounded-lg bg-[#FAFAF8] border border-[#E7E5E0] focus:border-[#141413] focus:outline-none text-[#141413]"
                />
              </div>
            </div>

            <div>
              <label className="block font-medium text-[#141413] mb-1.5">Message</label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe what you saw or how we can help..."
                className="w-full p-3 rounded-lg bg-[#FAFAF8] border border-[#E7E5E0] focus:border-[#141413] focus:outline-none text-[#141413] resize-none"
              />
            </div>

            {errorMsg && (
              <div className="p-3 rounded-lg bg-[#FEF3F2] border border-[#FECACA] text-[#B42318] flex items-center gap-2 text-[12px]">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-11 rounded-xl bg-[#141413] hover:bg-[#292524] disabled:opacity-60 text-[#FAFAF8] font-medium transition-colors cursor-pointer"
            >
              {submitting ? 'Sending...' : 'Send message'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
