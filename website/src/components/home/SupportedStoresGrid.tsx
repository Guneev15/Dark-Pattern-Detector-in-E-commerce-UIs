import React from 'react';
import { StoreBadge } from '../common/StoreBadge';

export const SupportedStoresGrid: React.FC = () => {
  const stores = [
    { name: 'Amazon', feature: 'Price Graph & Shield' },
    { name: 'Flipkart', feature: 'Coupons & Alerts' },
    { name: 'Myntra', feature: 'Fashion Price Tracker' },
    { name: 'Croma', feature: 'Electronics Compare' },
    { name: 'Reliance Digital', feature: 'Gadget Deals' },
    { name: 'Meesho', feature: 'True Price Tracker' },
    { name: 'Tata Cliq', feature: 'Luxury & Electronics' },
    { name: 'Nykaa', feature: 'Beauty & Skincare' },
  ];

  return (
    <section className="py-12 bg-white border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 text-center">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
          Compatible Ecosystem
        </h3>
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-8">
          Works Seamlessly Across India&apos;s Top 100+ Stores
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {stores.map((s) => (
            <div
              key={s.name}
              className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-indigo-200 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 cursor-default"
            >
              <StoreBadge name={s.name} size="md" />
              <span className="text-xs font-bold text-slate-800">{s.name}</span>
              <span className="text-[10px] text-slate-400 leading-tight">{s.feature}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
