import React from 'react';
import { PieChart, ArrowRight, ShieldCheck, Wallet } from 'lucide-react';

interface SpendLensBannerProps {
  onNavigate: (view: string) => void;
}

export const SpendLensBanner: React.FC<SpendLensBannerProps> = ({ onNavigate }) => {
  return (
    <section className="py-10 bg-slate-50/60 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#4338CA] via-[#4F46E5] to-[#3730A3] text-white p-6 sm:p-8 shadow-lg shadow-indigo-950/10">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl text-center lg:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-semibold">
                <PieChart className="w-3.5 h-3.5" />
                <span>Personal Spending Intelligence</span>
              </div>

              <h2 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                Spend Lens: Know Exactly Where Your Money Goes
              </h2>

              <p className="text-xs sm:text-sm text-indigo-100 leading-relaxed">
                Aggregates your shopping transactions across Amazon, Flipkart, Myntra & Blinkit. See monthly spend breakdowns by category and discover how much you saved from fake sale price spikes and sneak-in fees.
              </p>

              <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-indigo-200">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-300" />
                  <span>100% Private & Encrypted</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Wallet className="w-4 h-4 text-amber-300" />
                  <span>Spot Sneaky Packaging & Surge Fees</span>
                </span>
              </div>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('spend-lens')}
                className="px-6 py-3 rounded-xl bg-white text-[#4338CA] hover:bg-indigo-50 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all hover:scale-102 cursor-pointer"
              >
                <span>Launch Spend Lens</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
