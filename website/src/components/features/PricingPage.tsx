import React, { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { CHROME_STORE_URL } from '../../utils/seo';

interface PricingPageProps {
  onNavigate: (view: string) => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onNavigate }) => {
  const [annual, setAnnual] = useState(true);

  const tiers = [
    {
      name: 'Free',
      tagline: 'Everyday protection for online shoppers.',
      price: '₹0',
      period: 'forever',
      highlight: false,
      cta: 'Install extension',
      ctaAction: () => window.open(CHROME_STORE_URL, '_blank', 'noopener,noreferrer'),
      features: [
        'Real-time 8-class dark pattern detection',
        'Live product price tracking & chart',
        'Cross-store comparison links',
        'Up to 10 active price drop alerts',
        'Built-in offline rule engine',
      ],
    },
    {
      name: 'Pro',
      tagline: 'Extended history and unlimited alerts for frequent buyers.',
      price: annual ? '₹149' : '₹199',
      period: '/ month',
      highlight: true,
      cta: 'Request Pro access',
      ctaAction: () => onNavigate('contact'),
      features: [
        'Everything in Free',
        'Unlimited price drop alerts',
        '365-day CSV price history exports',
        'Monthly hidden surcharge summary',
        'Up to 4 browser profiles',
      ],
    },
    {
      name: 'API',
      tagline: 'Compliance auditing for e-commerce teams and legal reviewers.',
      price: annual ? '₹14,999' : '₹19,999',
      period: '/ month',
      highlight: false,
      cta: 'Contact sales',
      ctaAction: () => onNavigate('contact'),
      features: [
        'Dedicated REST API (/api/predict)',
        'CCPA 2023 audit reports',
        'CI/CD UI copy linting webhook',
        '1M classifications / month',
        'Cloudflare Edge deployment SLA',
      ],
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-16">
      <div className="max-w-2xl space-y-4">
        <div className="font-mono text-[11px] uppercase tracking-wider text-[#115E59]">
          Pricing
        </div>
        <h1 className="text-[36px] sm:text-[48px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#141413]">
          Free for shoppers.
          <br />
          Priced simply for teams.
        </h1>
        <p className="text-[16px] text-[#57534E] leading-relaxed">
          Consumer protection stays free with no ads. Teams can subscribe to Pro analytics or integrate the Edge API directly.
        </p>

        <div className="pt-3 inline-flex items-center gap-1 p-1 rounded-xl bg-[#F4F3EF] border border-[#E7E5E0] text-[12px] font-medium">
          <button
            type="button"
            onClick={() => setAnnual(false)}
            className={`px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
              !annual ? 'bg-white text-[#141413] shadow-2xs' : 'text-[#78716C]'
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            className={`px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
              annual ? 'bg-white text-[#141413] shadow-2xs' : 'text-[#78716C]'
            }`}
          >
            Annual (−25%)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={`rounded-2xl p-8 flex flex-col justify-between border ${
              tier.highlight
                ? 'bg-[#141413] text-[#FAFAF8] border-[#141413]'
                : 'bg-white text-[#141413] border-[#E7E5E0]'
            }`}
          >
            <div className="space-y-6">
              <div>
                <h2 className="text-[18px] font-semibold">{tier.name}</h2>
                <p className={`text-[13px] mt-1.5 leading-relaxed ${tier.highlight ? 'text-[#A8A29E]' : 'text-[#57534E]'}`}>
                  {tier.tagline}
                </p>
              </div>

              <div className="flex items-baseline gap-1.5">
                <span className="font-mono text-[34px] font-semibold tracking-tight">{tier.price}</span>
                <span className={`text-[13px] ${tier.highlight ? 'text-[#A8A29E]' : 'text-[#78716C]'}`}>
                  {tier.period}
                </span>
              </div>

              <ul className={`space-y-3 pt-6 border-t text-[13px] ${tier.highlight ? 'border-white/10' : 'border-[#E7E5E0]'}`}>
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check className={`w-4 h-4 shrink-0 mt-0.5 ${tier.highlight ? 'text-[#2DD4BF]' : 'text-[#115E59]'}`} />
                    <span className={tier.highlight ? 'text-[#E7E5E0]' : 'text-[#57534E]'}>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={tier.ctaAction}
              className={`mt-8 h-11 w-full rounded-xl text-[13px] font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                tier.highlight
                  ? 'bg-[#FAFAF8] hover:bg-white text-[#141413]'
                  : 'bg-[#141413] hover:bg-[#292524] text-[#FAFAF8]'
              }`}
            >
              <span>{tier.cta}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Minimal API Snippet */}
      <div className="border-t border-[#E7E5E0] pt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-3">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#115E59]">
            Compliance API
          </div>
          <h3 className="text-[24px] font-semibold tracking-[-0.025em] text-[#141413]">
            Audit UI copy before release.
          </h3>
          <p className="text-[14px] text-[#57534E] leading-relaxed">
            Send button labels, checkout notices or promotional banners to our edge endpoint to check for dark pattern violations automatically.
          </p>
        </div>

        <div className="lg:col-span-7 bg-[#141413] text-[#E7E5E0] rounded-2xl p-6 font-mono text-[12px] overflow-x-auto leading-relaxed">
          <div className="text-[#78716C] mb-2"># Classify UI strings on the edge</div>
          <div className="text-[#2DD4BF]">
            curl -X POST https://shopshield.tguneev.workers.dev/api/predict \
          </div>
          <div className="pl-4">-H &quot;Content-Type: application/json&quot; \</div>
          <div className="pl-4 text-[#FDE68A]">
            -d &apos;&#123;&quot;texts&quot;: [&quot;Only 2 left in stock!&quot;], &quot;site&quot;: &quot;store&quot;&#125;&apos;
          </div>
          <div className="mt-4 pt-4 border-t border-white/10 text-[#A8A29E]">
            &#123; &quot;label&quot;: &quot;fake_urgency&quot;, &quot;confidence&quot;: 0.9, &quot;severity&quot;: &quot;high&quot; &#125;
          </div>
        </div>
      </div>
    </div>
  );
};
