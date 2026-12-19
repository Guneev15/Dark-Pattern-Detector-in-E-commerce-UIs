import React, { useState } from 'react';
import { CheckCircle2, Shield, Sparkles, Building2, ArrowRight, Code2, Zap } from 'lucide-react';

interface PricingPageProps {
  onNavigate: (view: string) => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onNavigate }) => {
  const [annual, setAnnual] = useState(true);

  const tiers = [
    {
      name: 'Consumer Free',
      tagline: 'Everything everyday shoppers need to stay protected.',
      price: '₹0',
      period: 'forever',
      badge: 'Most Popular',
      highlight: false,
      cta: 'Install Free Extension',
      ctaAction: () => onNavigate('download'),
      features: [
        'Real-time 8-class Dark Pattern Shield',
        'Amazon, Flipkart, Myntra, Meesho & Croma support',
        'On-page deceptive countdown & fee highlights',
        'Up to 10 active price drop alerts',
        'Verified coupon scanner & copy tool',
        'Zero personal browsing data sold',
      ],
    },
    {
      name: 'ShopShield Pro',
      tagline: 'Power savings & automated auditing for frequent buyers.',
      price: annual ? '₹149' : '₹199',
      period: '/ month',
      badge: 'Best Value',
      highlight: true,
      cta: 'Start 14-Day Free Trial',
      ctaAction: () => onNavigate('contact'),
      features: [
        'Everything in Consumer Free',
        'Unlimited price drop alerts (Email & WhatsApp)',
        '365-day CSV price history exports',
        'Spend Lens stealth surcharge monthly audit',
        'Priority DistilBERT deep-context classification',
        'Family sharing (up to 4 Chrome profiles)',
      ],
    },
    {
      name: 'Enterprise & Compliance API',
      tagline: 'For D2C brands, marketplaces, legal teams & regulators.',
      price: annual ? '₹14,999' : '₹19,999',
      period: '/ month',
      badge: 'B2B SaaS',
      highlight: false,
      cta: 'Contact Sales & API Access',
      ctaAction: () => onNavigate('contact'),
      features: [
        'Dedicated REST API (/api/predict & batch scans)',
        'India CCPA 2023 compliance audit PDF reports',
        'CI/CD UI copy linting webhook integration',
        '1M API classifications / month included',
        'SLA 99.9% uptime on Cloudflare Global Edge',
        'Custom rule-set tuning & dedicated support',
      ],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-[#4F46E5]">
          <Sparkles className="w-3.5 h-3.5" />
          Transparent SaaS &amp; API Pricing
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
          Free for Shoppers. Built to Scale for Enterprises.
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          ShopShield empowers Indian consumers for free while offering automated CCPA 2023 Dark Pattern compliance infrastructure for brands, agencies, and legal teams.
        </p>

        {/* Billing Toggle */}
        <div className="pt-2 flex items-center justify-center gap-3 text-xs font-bold">
          <span className={!annual ? 'text-slate-900' : 'text-slate-400'}>Monthly</span>
          <button
            type="button"
            onClick={() => setAnnual(!annual)}
            className={`w-12 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
              annual ? 'bg-[#4F46E5]' : 'bg-slate-300'
            }`}
            aria-label="Toggle annual billing"
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                annual ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
          <span className={annual ? 'text-slate-900' : 'text-slate-400'}>
            Annual <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 ml-1">Save 25%</span>
          </span>
        </div>
      </div>

      {/* Tiers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={`rounded-3xl p-7 flex flex-col justify-between border transition-all ${
              tier.highlight
                ? 'bg-slate-950 text-white border-indigo-500 shadow-2xl shadow-indigo-950/20 lg:-translate-y-2'
                : 'bg-white text-slate-900 border-slate-200 shadow-xs hover:shadow-md'
            }`}
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                    tier.highlight
                      ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-400/30'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {tier.badge}
                </span>
                {tier.name.includes('Enterprise') ? (
                  <Building2 className="w-5 h-5 text-indigo-600" />
                ) : tier.highlight ? (
                  <Zap className="w-5 h-5 text-emerald-400" />
                ) : (
                  <Shield className="w-5 h-5 text-[#4F46E5]" />
                )}
              </div>

              <div>
                <h2 className="text-xl font-extrabold">{tier.name}</h2>
                <p className={`text-xs mt-1 ${tier.highlight ? 'text-slate-400' : 'text-slate-500'}`}>
                  {tier.tagline}
                </p>
              </div>

              <div className="flex items-baseline gap-1.5 pt-2">
                <span className="text-4xl font-black tracking-tight">{tier.price}</span>
                <span className={`text-xs font-semibold ${tier.highlight ? 'text-slate-400' : 'text-slate-500'}`}>
                  {tier.period}
                </span>
              </div>

              <ul className="space-y-3 pt-4 border-t border-slate-200/20 text-xs">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        tier.highlight ? 'text-emerald-400' : 'text-emerald-600'
                      }`}
                    />
                    <span className={tier.highlight ? 'text-slate-200' : 'text-slate-700'}>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={tier.ctaAction}
              className={`mt-8 w-full py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                tier.highlight
                  ? 'bg-[#4F46E5] hover:bg-[#4338CA] text-white shadow-lg shadow-indigo-500/30'
                  : 'bg-slate-900 hover:bg-slate-800 text-white'
              }`}
            >
              <span>{tier.cta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Developer API Preview Box (Investor Value Prop) */}
      <div className="bg-slate-950 rounded-3xl p-7 sm:p-10 text-white border border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
            <Code2 className="w-4 h-4" />
            <span>Live Compliance Edge API</span>
          </div>
          <h3 className="text-2xl font-extrabold leading-tight">
            Embed CCPA 2023 Audits Right Into Your Checkout Pipeline
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Prevent regulatory fines before deployment. Our low-latency Cloudflare Workers API scans product copy, checkout modals, and promo banners in real time.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('shield')}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-slate-950 font-bold rounded-xl text-xs hover:bg-slate-100 transition-colors cursor-pointer"
          >
            Test Live API in Workbench <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="lg:col-span-7 bg-[#0B0E17] border border-slate-800 rounded-2xl p-5 font-mono text-[11px] sm:text-xs text-slate-300 overflow-x-auto leading-relaxed">
          <div className="text-slate-500 mb-2"># Scan UI strings against 8 CCPA 2023 dark pattern classes</div>
          <div className="text-emerald-400">
            curl -X POST https://shopshield.tguneev.workers.dev/api/predict \
          </div>
          <div className="pl-4 text-slate-300">-H &quot;Content-Type: application/json&quot; \</div>
          <div className="pl-4 text-amber-300">
            -d &apos;&#123;&quot;texts&quot;: [&quot;Only 2 left in stock!&quot;, &quot;Add to cart&quot;], &quot;site&quot;: &quot;flipkart&quot;&#125;&apos;
          </div>
          <div className="mt-4 pt-4 border-t border-slate-800 text-indigo-300">
            &#123; &quot;label&quot;: &quot;fake_urgency&quot;, &quot;confidence&quot;: 0.9, &quot;severity&quot;: &quot;high&quot; &#125;
          </div>
        </div>
      </div>
    </div>
  );
};
