import React, { useState } from 'react';
import { MOCK_PRODUCTS } from '../../data/mockData';
import { ProductItem } from '../../types';
import { ShieldCheck, Tag, TrendingDown, ArrowRight, Eye, Star, ShieldAlert, ExternalLink, ArrowLeftRight } from 'lucide-react';

interface DealScannerSectionProps {
  onSelectProduct: (product: ProductItem) => void;
  onNavigate: (view: string) => void;
}

export const DealScannerSection: React.FC<DealScannerSectionProps> = ({
  onSelectProduct,
  onNavigate
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeFilter, setActiveFilter] = useState<'all' | 'lowest' | 'min10'>('all');

  const categories = ['All', 'Smartphones', 'Laptops', 'Gaming'];

  const filteredProducts = MOCK_PRODUCTS.filter((prod) => {
    const matchesCategory = selectedCategory === 'All' || prod.category === selectedCategory;
    const matchesFilter =
      activeFilter === 'all' ||
      (activeFilter === 'lowest' && prod.currentPrice <= prod.lowestPrice * 1.05) ||
      (activeFilter === 'min10' && prod.discountPercentage >= 10);
    return matchesCategory && matchesFilter;
  });

  return (
    <section className="py-12 bg-slate-50/50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-bold text-[#4F46E5] mb-2">
              <Tag className="w-3.5 h-3.5" />
              <span>Verified Price Drops & Genuine Markdowns</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Today's Top Verified Deals
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Only deals that pass our price history scanner — genuine discounts verified against 365 days of historical price data with zero fake pre-sale markups.
            </p>
          </div>

          <button
            onClick={() => onNavigate('deals')}
            className="text-xs font-bold text-[#4F46E5] hover:text-[#4338CA] flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <span>Explore All 1,000+ Deals</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Filter Tabs Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 bg-white p-2 rounded-xl border border-slate-200/80 shadow-2xs">
          {/* Category Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#4F46E5] text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {cat === 'All' ? 'All Categories' : cat}
              </button>
            ))}
          </div>

          {/* Quick Filter Badges */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setActiveFilter(activeFilter === 'lowest' ? 'all' : 'lowest')}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-all cursor-pointer ${
                activeFilter === 'lowest'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-300 font-bold'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              🔥 All-Time Lowest (±5%)
            </button>
            <button
              onClick={() => setActiveFilter(activeFilter === 'min10' ? 'all' : 'min10')}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-all cursor-pointer ${
                activeFilter === 'min10'
                  ? 'bg-indigo-50 text-[#4F46E5] border-indigo-300 font-bold'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              🏷️ Min 10% Off
            </button>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredProducts.map((prod) => {
            const hasTrap = Boolean(prod.darkPatternsDetected && prod.darkPatternsDetected.length > 0);
            const trapType = prod.darkPatternsDetected?.[0]?.type || 'Deceptive Pattern';
            return (
              <div
                key={prod.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-4 flex flex-col justify-between hover:shadow-lg hover:border-indigo-300 transition-all group"
              >
                <div>
                  {/* Store Badge & Discount Pill */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                      {prod.store}
                    </span>
                    <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {prod.discountPercentage}% OFF
                    </span>
                  </div>

                  {/* Product Image */}
                  <div className="h-44 w-full bg-slate-50 rounded-xl overflow-hidden flex items-center justify-center p-3 mb-3 group-hover:scale-[1.02] transition-transform">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="max-h-full max-w-full object-contain mix-blend-multiply"
                    />
                  </div>

                  {/* Title & Rating */}
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2 leading-snug mb-1">
                    {prod.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
                    <span className="inline-flex items-center text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-500 shrink-0 mr-0.5" />
                      {prod.rating}
                    </span>
                    <span>({prod.ratingCount.toLocaleString('en-IN')} ratings)</span>
                  </div>

                  {/* Dark Pattern Status Badge */}
                  <div
                    className={`p-1.5 rounded-lg text-[11px] font-medium flex items-center gap-1.5 mb-3 border ${
                      hasTrap
                        ? 'bg-rose-50 border-rose-200 text-rose-700'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    }`}
                  >
                    {hasTrap ? (
                      <>
                        <ShieldAlert className="w-3.5 h-3.5 shrink-0 text-rose-600" />
                        <span className="truncate">Alert: {trapType}</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
                        <span>Verified Genuine Deal</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Pricing & Actions */}
                <div className="pt-3 border-t border-slate-100 space-y-3">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-black text-slate-900">
                        ₹{prod.currentPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-slate-400 line-through">
                        ₹{prod.originalPrice.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 text-[11px] text-emerald-600 font-semibold mt-0.5">
                      <TrendingDown className="w-3 h-3" />
                      <span>Lowest: ₹{prod.lowestPrice.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(prod)}
                      className="py-2 px-2 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-[#4F46E5] text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Price Graph</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(prod)}
                      className="py-2 px-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                    >
                      <ArrowLeftRight className="w-3.5 h-3.5" />
                      <span>Compare</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
