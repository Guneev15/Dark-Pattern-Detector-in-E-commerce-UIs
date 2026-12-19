import React, { useState } from 'react';
import { MOCK_COUPONS } from '../../data/mockData';
import { CouponItem } from '../../types';
import { Tag, Search, Copy, Check, ShieldCheck, Sparkles } from 'lucide-react';

interface CouponsViewProps {
  onCopyCoupon: (code: string) => void;
}

export const CouponsView: React.FC<CouponsViewProps> = ({ onCopyCoupon }) => {
  const [selectedStore, setSelectedStore] = useState<string>('All');
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const stores = ['All', 'Flipkart', 'Amazon', 'Myntra', 'Swiggy', 'Zomato', 'Ajio'];

  const filteredCoupons = MOCK_COUPONS.filter((c) => {
    const matchesStore = selectedStore === 'All' || c.store === selectedStore;
    const matchesSearch =
      c.code.toLowerCase().includes(searchFilter.toLowerCase()) ||
      c.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      c.description.toLowerCase().includes(searchFilter.toLowerCase());
    return matchesStore && matchesSearch;
  });

  const handleCopy = (coupon: CouponItem) => {
    navigator.clipboard.writeText(coupon.code);
    setCopiedId(coupon.id);
    onCopyCoupon(coupon.code);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-[#5855E5] text-xs font-bold mb-3">
            <Tag className="w-3.5 h-3.5" />
            <span>100% Tested & Verified Daily</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Verified Promo Codes & Auto-Coupons
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Copy active coupon codes or install our extension to let ShopShield auto-apply the highest savings at checkout.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Store Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            {stores.map((s) => (
              <button
                key={s}
                onClick={() => setSelectedStore(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  selectedStore === s
                    ? 'bg-[#5855E5] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Search coupon or store..."
              className="w-full h-10 pl-9 pr-4 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-hidden focus:border-[#5855E5]"
            />
          </div>
        </div>

        {/* Coupons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCoupons.map((c) => {
            const isCopied = copiedId === c.id;
            return (
              <div
                key={c.id}
                className="bg-white rounded-2xl border border-dashed border-indigo-200 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                      {c.store}
                    </span>
                    <span className="text-xs font-black text-indigo-600">
                      {c.discount}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 leading-snug">
                    {c.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {c.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1.5 rounded-lg bg-indigo-50 border border-indigo-200 text-[#5855E5] font-mono text-xs font-extrabold tracking-wider">
                      {c.code}
                    </span>
                  </div>

                  <button
                    onClick={() => handleCopy(c)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                      isCopied
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#5855E5] hover:bg-[#4744D4] text-white shadow-xs'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
