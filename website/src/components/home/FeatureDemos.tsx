import React, { useState } from 'react';
import {
  Bell,
  ArrowLeftRight,
  LineChart,
  ShieldAlert,
  CheckCircle2,
  Wand2
} from 'lucide-react';

interface FeatureDemosProps {
  onNavigate: (view: string) => void;
  onOpenAlertModal: () => void;
}

export const FeatureDemos: React.FC<FeatureDemosProps> = ({
  onNavigate,
  onOpenAlertModal
}) => {
  const [activeDemo, setActiveDemo] = useState<string | null>(null);

  const features = [
    {
      id: 'dark-pattern-shield',
      title: 'Dark Pattern Shield',
      tagline: 'CCPA 2023 Compliant',
      desc: 'Expose fake countdown timers ("Offer ends in 03:42"), artificial scarcity ("Only 1 left!"), and pre-checked warranty fees.',
      icon: ShieldAlert,
      iconColor: 'text-rose-600',
      iconBg: 'bg-rose-50',
      badge: 'ML + Rules Engine',
      actionTitle: 'Test Shield',
      onAction: () => onNavigate('shield')
    },
    {
      id: 'price-graph',
      title: 'Price History Graph',
      tagline: 'Spot Fake Festival Sales',
      desc: 'See daily historical prices over 365 days across Amazon & Flipkart. Discover if festive discounts are genuine or artificially marked up.',
      icon: LineChart,
      iconColor: 'text-indigo-600',
      iconBg: 'bg-indigo-50',
      badge: '365-Day Daily Data',
      actionTitle: 'Explore Deals',
      onAction: () => onNavigate('deals')
    },
    {
      id: 'price-compare',
      title: 'Multi-Store Compare',
      tagline: 'Compare 100+ stores in 1-click',
      desc: 'See identical products side-by-side across Amazon, Flipkart, Croma, Reliance Digital with the cheapest authentic seller spotlighted.',
      icon: ArrowLeftRight,
      iconColor: 'text-blue-600',
      iconBg: 'bg-blue-50',
      badge: 'Live Stock & Rates',
      actionTitle: 'Compare Now',
      onAction: () => onNavigate('compare')
    },
    {
      id: 'auto-coupons',
      title: 'Auto Coupons',
      tagline: 'Max savings at checkout',
      desc: 'Our browser extension tests every verified coupon code automatically at checkout to guarantee the lowest bill without dead promo codes.',
      icon: Wand2,
      iconColor: 'text-amber-600',
      iconBg: 'bg-amber-50',
      badge: 'Tested Daily',
      actionTitle: 'Find Coupons',
      onAction: () => onNavigate('coupons')
    }
  ];

  return (
    <section className="py-14 bg-slate-50/60 border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#4F46E5] px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100">
            Smart Shopping Superpowers
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-3">
            Why Millions Shop with ShopShield
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Automated tools designed to protect your wallet from price hikes, false sales, and deceptive marketing tricks.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.id}
                className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Icon & Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl ${feat.iconBg} flex items-center justify-center ${feat.iconColor}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      {feat.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    {feat.title}
                  </h3>
                  <div className="text-xs font-semibold text-[#4F46E5] mb-2">
                    {feat.tagline}
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>

                {/* Card Actions */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2">
                  <button
                    onClick={() => setActiveDemo(feat.title)}
                    className="flex-1 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Demo
                  </button>
                  <button
                    onClick={feat.onAction}
                    className="flex-1 py-2 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                  >
                    {feat.actionTitle}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Quick Demo Notification Modal if clicked */}
        {activeDemo && (
          <div className="mt-6 p-4 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-between animate-in fade-in duration-150">
            <div className="flex items-center gap-2 text-xs text-indigo-950 font-medium">
              <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>
                <strong>{activeDemo} Live Simulation:</strong> Scanning current page data against 100+ stores & 8 deceptive pattern rule classes.
              </span>
            </div>
            <button
              onClick={() => setActiveDemo(null)}
              className="text-xs text-indigo-600 font-bold ml-4 hover:underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
