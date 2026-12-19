import React, { useState } from 'react';
import { Search, ArrowRight, ShieldCheck, Sparkles, TrendingDown, ShieldAlert, CheckCircle2, ExternalLink, LineChart } from 'lucide-react';
import { MOCK_PRODUCTS } from '../../data/mockData';
import { ProductItem } from '../../types';

interface HeroSectionProps {
  onSearch: (query: string) => void;
  onNavigate: (view: string) => void;
  onSelectProduct?: (product: ProductItem) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSearch,
  onNavigate,
  onSelectProduct
}) => {
  const [searchInput, setSearchInput] = useState('');
  const [selectedSpotlightIndex, setSelectedSpotlightIndex] = useState(0);

  const spotlightProducts = [
    MOCK_PRODUCTS[0], // iPhone 16
    MOCK_PRODUCTS[1], // PS5 Slim
    MOCK_PRODUCTS[2]  // MacBook Air M3
  ];

  const currentProduct = spotlightProducts[selectedSpotlightIndex] || spotlightProducts[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSearch(searchInput.trim());
    }
  };

  return (
    <section className="relative pt-8 pb-12 bg-gradient-to-b from-[#F4F5FB] via-[#F8F9FD] to-white border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* ── Left Column: Value Proposition & Universal Search ── */}
          <div className="lg:col-span-7 space-y-6">
            {/* Trust Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/80 text-xs text-[#4F46E5] font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#4F46E5]" />
              <span>India’s Smart Shopping Assistant & Dark Pattern Buster</span>
            </div>

            {/* Main Title */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 leading-[1.18]">
                Never Overpay or Fall for <br className="hidden sm:inline" />
                <span className="text-[#4F46E5] relative inline-block">
                  Fake Sales Again.
                  <svg className="absolute -bottom-1 left-0 w-full h-2 text-indigo-300 fill-current opacity-70" viewBox="0 0 100 20" preserveAspectRatio="none">
                    <path d="M0 15 Q 50 0 100 15" stroke="currentColor" strokeWidth="4" fill="transparent" />
                  </svg>
                </span>
              </h1>
              <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed pt-1">
                Track genuine 365-day price history graphs across Amazon & Flipkart. Compare 100+ stores in real-time, auto-apply tested coupons, and expose fake countdown timers before you pay.
              </p>
            </div>

            {/* High-Utility Search / URL Box */}
            <div className="space-y-3">
              <form
                onSubmit={handleSubmit}
                className="p-2 rounded-2xl bg-white border border-slate-200 shadow-lg shadow-indigo-950/5 flex flex-col sm:flex-row items-center gap-2 focus-within:border-[#4F46E5] focus-within:ring-2 focus-within:ring-indigo-100 transition-all"
              >
                <div className="flex items-center gap-2.5 flex-1 px-3 w-full">
                  <Search className="w-5 h-5 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Paste any Amazon, Flipkart, Myntra URL or search product..."
                    className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none py-1.5 font-medium"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-xs transition-all active:scale-98 shrink-0 cursor-pointer"
                >
                  <span>Check Price & Traps</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Quick Trending Searches */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 pt-0.5">
                <span className="font-semibold text-slate-600 mr-1">Trending:</span>
                <button
                  type="button"
                  onClick={() => onSearch('iPhone 16')}
                  className="px-2.5 py-1 rounded-md bg-white border border-slate-200 hover:border-indigo-300 hover:text-[#4F46E5] text-slate-700 transition-colors cursor-pointer"
                >
                  iPhone 16 Pro
                </button>
                <button
                  type="button"
                  onClick={() => onSearch('PlayStation 5')}
                  className="px-2.5 py-1 rounded-md bg-white border border-slate-200 hover:border-indigo-300 hover:text-[#4F46E5] text-slate-700 transition-colors cursor-pointer"
                >
                  PS5 Slim
                </button>
                <button
                  type="button"
                  onClick={() => onSearch('MacBook Air M3')}
                  className="px-2.5 py-1 rounded-md bg-white border border-slate-200 hover:border-indigo-300 hover:text-[#4F46E5] text-slate-700 transition-colors cursor-pointer"
                >
                  MacBook Air M3
                </button>
                <button
                  type="button"
                  onClick={() => onSearch('Samsung Galaxy S24')}
                  className="px-2.5 py-1 rounded-md bg-white border border-slate-200 hover:border-indigo-300 hover:text-[#4F46E5] text-slate-700 transition-colors cursor-pointer"
                >
                  Galaxy S24 Ultra
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('shield')}
                  className="px-2.5 py-1 rounded-md bg-rose-50 border border-rose-200 hover:bg-rose-100 text-rose-700 font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <ShieldAlert className="w-3 h-3 text-rose-600" />
                  <span>Test Trap Checker</span>
                </button>
              </div>
            </div>

            {/* 4 Trust Checkpoints */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-200/80">
              <div className="p-2.5 rounded-xl bg-white/80 border border-slate-200/70">
                <div className="text-base sm:text-lg font-black text-slate-900 leading-tight">365-Day</div>
                <div className="text-[11px] text-slate-500 font-medium">Daily Price Graphs</div>
              </div>
              <div className="p-2.5 rounded-xl bg-white/80 border border-slate-200/70">
                <div className="text-base sm:text-lg font-black text-[#059669] leading-tight">100+ Stores</div>
                <div className="text-[11px] text-slate-500 font-medium">Amazon, Flipkart, Croma</div>
              </div>
              <div className="p-2.5 rounded-xl bg-white/80 border border-slate-200/70">
                <div className="text-base sm:text-lg font-black text-rose-600 leading-tight">8 CCPA Traps</div>
                <div className="text-[11px] text-slate-500 font-medium">Fake Urgency Flagged</div>
              </div>
              <div className="p-2.5 rounded-xl bg-white/80 border border-slate-200/70">
                <div className="text-base sm:text-lg font-black text-[#4F46E5] leading-tight">100% Free</div>
                <div className="text-[11px] text-slate-500 font-medium">Browser Extension</div>
              </div>
            </div>
          </div>

          {/* ── Right Column: Interactive Live Product Spotlight Card ── */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-900/5 p-4 sm:p-5 relative overflow-hidden">
              {/* Card Header & Switcher */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Live Assistant Preview
                  </span>
                </div>
                {/* Product Switch Tabs */}
                <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg text-[11px] font-semibold text-slate-600">
                  {spotlightProducts.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedSpotlightIndex(idx)}
                      className={`px-2 py-0.5 rounded-md transition-all cursor-pointer ${
                        selectedSpotlightIndex === idx
                          ? 'bg-white text-[#4F46E5] shadow-xs'
                          : 'hover:text-slate-900'
                      }`}
                    >
                      {idx === 0 ? 'iPhone 16' : idx === 1 ? 'PS5' : 'MacBook'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Product Info Block */}
              <div className="flex gap-4 items-start pt-3 pb-3">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-slate-50 border border-slate-100 p-2 shrink-0 flex items-center justify-center">
                  <img
                    src={currentProduct.image}
                    alt={currentProduct.name}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-sm bg-indigo-50 text-[#4F46E5] border border-indigo-100">
                      {currentProduct.store}
                    </span>
                    <span className="text-[11px] text-amber-500 font-bold flex items-center gap-0.5">
                      ★ {currentProduct.rating}
                    </span>
                  </div>

                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2 leading-snug">
                    {currentProduct.name}
                  </h3>

                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-lg sm:text-xl font-black text-slate-900">
                      ₹{currentProduct.currentPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-slate-400 line-through">
                      ₹{currentProduct.originalPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-sm">
                      {currentProduct.discountPercentage}% OFF
                    </span>
                  </div>
                </div>
              </div>

              {/* Price Graph Sparkline & Trend Summary */}
              <div className="p-3 rounded-xl bg-slate-50/80 border border-slate-200/60 my-2 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-600 flex items-center gap-1">
                    <LineChart className="w-3.5 h-3.5 text-indigo-600" />
                    365-Day Price Trend
                  </span>
                  <span className="text-emerald-700 font-bold">
                    All-time Low: ₹{currentProduct.lowestPrice.toLocaleString('en-IN')}
                  </span>
                </div>

                {/* SVG Mini Sparkline */}
                <div className="w-full h-12 flex items-end">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 300 45">
                    <defs>
                      <linearGradient id="heroGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 0 35 Q 40 32 80 20 T 150 25 T 220 12 T 260 40 T 300 18 L 300 45 L 0 45 Z"
                      fill="url(#heroGradient)"
                    />
                    <path
                      d="M 0 35 Q 40 32 80 20 T 150 25 T 220 12 T 260 40 T 300 18"
                      fill="none"
                      stroke="#4F46E5"
                      strokeWidth="2.5"
                    />
                    {/* Lowest price dot */}
                    <circle cx="260" cy="40" r="4" fill="#059669" />
                    <text x="260" y="30" fontSize="8" fill="#059669" fontWeight="bold" textAnchor="middle">₹{currentProduct.lowestPrice.toLocaleString('en-IN')}</text>
                  </svg>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-200/50">
                  <span>Launch: ₹{currentProduct.highestPrice.toLocaleString('en-IN')}</span>
                  <span>Avg: ₹{currentProduct.averagePrice.toLocaleString('en-IN')}</span>
                  <span className="text-slate-900 font-bold">Current: ₹{currentProduct.currentPrice.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Dark Pattern Trap Insight Box */}
              <div className="p-2.5 rounded-xl border mt-2 flex items-start gap-2.5 text-xs bg-amber-50/70 border-amber-200 text-amber-900">
                <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <span className="font-bold text-amber-950">
                    {currentProduct.darkPatternsDetected && currentProduct.darkPatternsDetected.length > 0
                      ? `Shield Alert: ${currentProduct.darkPatternsDetected[0].type} Trap`
                      : 'Shield Verified: Genuine Discount'}
                  </span>
                  <p className="text-[11px] text-amber-800/90 leading-tight mt-0.5">
                    {currentProduct.darkPatternsDetected && currentProduct.darkPatternsDetected.length > 0
                      ? currentProduct.darkPatternsDetected[0].description
                      : 'No artificial countdown timers or hidden packaging add-ons found on this product page.'}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-3.5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSelectProduct && onSelectProduct(currentProduct)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-[#4F46E5] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <LineChart className="w-3.5 h-3.5" />
                  <span>Inspect Price Graph</span>
                </button>

                <button
                  type="button"
                  onClick={() => onSearch(currentProduct.name.split(' ')[0] + ' ' + currentProduct.name.split(' ')[1])}
                  className="py-2.5 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-1 transition-colors cursor-pointer"
                >
                  <span>Compare 5 Stores</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
