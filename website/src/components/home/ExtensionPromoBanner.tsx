import React from 'react';
import { ArrowRight, Star, ShieldCheck, Download, Smartphone } from 'lucide-react';

interface ExtensionPromoBannerProps {
  onNavigate: (view: string) => void;
}

export const ExtensionPromoBanner: React.FC<ExtensionPromoBannerProps> = ({ onNavigate }) => {
  return (
    <section className="py-16 bg-gradient-to-b from-white to-indigo-50/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="bg-gradient-to-br from-[#4F46E5] via-[#4338CA] to-[#312E81] rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Decorative aura */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-4 max-w-xl text-center lg:text-left z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-bold text-white border border-white/20">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              <span>Manifest V3 • 100% Free & Open Source</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black leading-tight tracking-tight">
              Get the Free ShopShield Extension
            </h2>

            <p className="text-sm sm:text-base text-indigo-100 leading-relaxed">
              Price history graphs, real-time store comparisons, instant coupon applications, and dark pattern alerts injected directly into Amazon, Flipkart, Myntra, and Meesho product pages!
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-indigo-200">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-300" />
                <span>Compatible with Chrome, Edge & Brave</span>
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-300" />
                <span>Privacy-First: Zero Browsing History Sold</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 z-10 w-full sm:w-auto">
            <button
              onClick={() => onNavigate('download')}
              className="h-12 px-6 rounded-xl bg-white hover:bg-slate-100 text-[#4F46E5] font-extrabold text-sm flex items-center justify-center gap-2.5 shadow-lg transition-transform hover:scale-105 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Add to Chrome (Free)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('shield')}
              className="h-12 px-6 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm flex items-center justify-center gap-2 border border-white/20 backdrop-blur-sm transition-colors cursor-pointer"
            >
              <span>Explore Shield Workbench</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
