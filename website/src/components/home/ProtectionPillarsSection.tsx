import React from 'react';
import { ShieldCheck, LineChart, Lock, Scale, CheckCircle2 } from 'lucide-react';

export const ProtectionPillarsSection: React.FC = () => {
  const pillars = [
    {
      title: '365-Day Historical Price Data',
      subtitle: 'Exposing False Festive Markups',
      icon: LineChart,
      iconColor: 'text-indigo-600',
      iconBg: 'bg-indigo-50',
      description:
        'We track daily historical prices across Amazon, Flipkart, Croma, and Reliance Digital. Before you buy during major sales, you can verify if the discount is genuine or if the price was hiked days prior.'
    },
    {
      title: 'CCPA 2023 Guidelines Compliance',
      subtitle: 'Government Aligned Standards',
      icon: Scale,
      iconColor: 'text-rose-600',
      iconBg: 'bg-rose-50',
      description:
        'Engineered around India’s Central Consumer Protection Authority guidelines to flag 8 unlawful deceptive practices — including looping countdown timers, drip pricing fees, and fake scarcity.'
    },
    {
      title: 'Local & Privacy-First Architecture',
      subtitle: 'Zero Data Harvesting',
      icon: Lock,
      iconColor: 'text-emerald-600',
      iconBg: 'bg-emerald-50',
      description:
        'The extension evaluates product pages directly on your device. We never sell your personal search history, cart items, or checkout information to advertisers or merchants.'
    }
  ];

  return (
    <section className="py-14 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#4F46E5] px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200">
            Our Protection Principles
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 tracking-tight">
            Built for Honest Shopping Transparency
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Independent price comparison and deceptive design detection without sponsored merchant bias.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-slate-50/60 rounded-2xl p-6 border border-slate-200/90 hover:bg-white hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl ${pillar.iconBg} flex items-center justify-center ${pillar.iconColor} mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  <span className="text-xs font-semibold text-slate-400 block mb-0.5">
                    {pillar.subtitle}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mb-2">
                    {pillar.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-200/60 flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>100% Free & Independent</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
