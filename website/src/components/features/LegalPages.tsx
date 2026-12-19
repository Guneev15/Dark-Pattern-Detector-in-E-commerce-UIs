import React from 'react';
import { ShieldCheck, FileText, Lock, Mail } from 'lucide-react';

interface LegalPageProps {
  onNavigate: (view: string) => void;
}

export const PrivacyPolicyPage: React.FC<LegalPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="space-y-3 border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
          <Lock className="w-3.5 h-3.5" />
          <span>Chrome Web Store &amp; DPDP Act Aligned</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-500">
          Effective Date: December 19, 2026 · Last Updated: December 19, 2026
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 text-sm text-slate-700 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">1. Our Privacy-First Commitment</h2>
          <p>
            ShopShield (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) builds browser-based consumer protection software to detect deceptive e-commerce UI patterns (&ldquo;dark patterns&rdquo;) and provide price transparency. We do <strong>not</strong> sell, rent, or trade your personal information or browsing history to third parties, advertisers, or data brokers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">2. Data the Chrome Extension Processes</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
            <li>
              <strong>Local-First Anti-Phishing Verification:</strong> To protect shoppers from fake clone websites, the extension inspects the current tab&apos;s hostname, protocol (HTTP/HTTPS) and page title <em>locally inside your browser</em>. No normal browsing history is sent to our servers. Only when a domain raises phishing or clone-risk signals (or when you explicitly open the popup) is the URL checked against <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">https://shopshield.tguneev.workers.dev/api/check-site</code>.
            </li>
            <li>
              <strong>Short UI Copy Snippets:</strong> On supported shopping sites (Amazon India, Flipkart, Myntra, Meesho, Croma, Tata Cliq, Ajio, and Nykaa), the extension extracts short visible UI text strings (5–120 characters, such as &ldquo;Only 2 left in stock!&rdquo; or &ldquo;Convenience fee added&rdquo;) and sends them to our Cloudflare Edge classification API (<code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">https://shopshield.tguneev.workers.dev/api/predict</code>) solely to identify dark patterns.
            </li>
            <li>
              <strong>No Personal or Payment Data:</strong> We never read, collect, or transmit passwords, credit/debit card details, UPI IDs, OTPs, addresses, emails from web pages, or authentication cookies.
            </li>
            <li>
              <strong>Local Storage:</strong> Recent scan results for the active tab and any user-entered watchlist items or alert preferences are stored locally in your browser using <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">chrome.storage.local</code>.
            </li>
            <li>
              <strong>Aggregate Detection Telemetry:</strong> When a deceptive UI pattern is identified, the matched generic UI snippet, category label, confidence score, store domain, and page URL may be logged in aggregate to improve detection accuracy and publish consumer transparency statistics.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">3. Optional Data You Voluntarily Submit</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
            <li><strong>Price Drop Alerts:</strong> If you opt in to receive a price alert, we store the product name/URL, target price, and contact email/phone strictly to manage your alert request.</li>
            <li><strong>Contact &amp; Dark Pattern Reports:</strong> When you submit a report via the Contact page, we store your name, email, and report details to investigate and respond.</li>
            <li><strong>Newsletter:</strong> If you subscribe to deal or dark pattern updates, we store your email until you unsubscribe.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">4. Chrome Extension Permissions Justification</h2>
          <p className="text-slate-600">
            We follow the principle of least privilege under Manifest V3:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
            <li><code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">activeTab</code> &amp; <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">tabs</code>: Detect whether the active tab is a supported shopping store to display scan results and update the toolbar badge.</li>
            <li><code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">scripting</code>: Run the dark pattern scanner when you manually click &ldquo;Rescan&rdquo; on an already-open supported shopping tab.</li>
            <li><code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">storage</code>: Persist scan results and user-configured price alerts locally.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">5. Infrastructure &amp; Security</h2>
          <p className="text-slate-600">
            Our web application, Edge API, and database run on Cloudflare Workers and Cloudflare D1 over encrypted HTTPS/TLS connections with strict security headers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">6. Data Retention, Deletion &amp; Contact</h2>
          <p className="text-slate-600">
            You can clear all locally stored extension data at any time by uninstalling the extension or clearing extension storage in Chrome. To request deletion of any voluntarily submitted alert, newsletter email, or contact report, please reach out through our{' '}
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="text-[#4F46E5] font-semibold hover:underline cursor-pointer"
            >
              Contact &amp; Support Desk
            </button>
            .
          </p>
        </section>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            ShopShield AI — Independent Consumer Protection Platform
          </span>
          <button
            type="button"
            onClick={() => onNavigate('terms')}
            className="text-[#4F46E5] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" /> View Terms of Service
          </button>
        </div>
      </div>
    </div>
  );
};

export const TermsOfServicePage: React.FC<LegalPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="space-y-3 border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-[#4F46E5] text-xs font-bold">
          <FileText className="w-3.5 h-3.5" />
          <span>Service Agreement</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Terms of Service
        </h1>
        <p className="text-xs text-slate-500">
          Effective Date: December 19, 2026 · Last Updated: December 19, 2026
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 text-sm text-slate-700 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">1. Acceptance of Terms</h2>
          <p className="text-slate-600">
            By accessing the ShopShield website, Edge API, or Chrome Extension, you agree to be bound by these Terms of Service and our{' '}
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="text-[#4F46E5] font-semibold hover:underline cursor-pointer"
            >
              Privacy Policy
            </button>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">2. Informational &amp; Advisory Nature</h2>
          <p className="text-slate-600">
            ShopShield provides automated dark pattern detection, historical price analytics, store comparisons, and coupon suggestions for informational and consumer-awareness purposes. Classifications are generated probabilistically by rule-based and machine learning systems and do not constitute formal legal advice.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">3. Third-Party E-Commerce Platforms</h2>
          <p className="text-slate-600">
            ShopShield is an independent platform and is not affiliated with, endorsed by, or sponsored by Amazon, Flipkart, Myntra, Meesho, Croma, Tata Cliq, Ajio, Nykaa, or any listed retailer, airline, or delivery service. Product names and trademarks belong to their respective owners. Final checkout prices, stock availability, and coupon validity are determined by the respective merchant.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">4. Acceptable Use</h2>
          <p className="text-slate-600">
            You agree not to abuse, overwhelm, reverse-engineer, or disrupt the ShopShield API endpoints (<code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">/api/*</code>), submit malicious payloads, or use automated scraping that degrades availability for other users.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">5. Limitation of Liability</h2>
          <p className="text-slate-600">
            ShopShield is provided &ldquo;as is&rdquo; without warranties of any kind. We are not liable for any indirect, incidental, or consequential damages resulting from purchasing decisions, missed price drops, or coupon expirations.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">6. Contact</h2>
          <p className="text-slate-600">
            For legal, partnership, or compliance inquiries, please reach out via our{' '}
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="text-[#4F46E5] font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" /> Contact Page
            </button>
            .
          </p>
        </section>
      </div>
    </div>
  );
};
