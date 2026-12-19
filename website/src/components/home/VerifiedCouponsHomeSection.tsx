import React, { useState } from 'react';
import { MOCK_COUPONS } from '../../data/mockData';
import { CouponItem } from '../../types';
import { ArrowRight, Check, Copy, Sparkles, Tag } from 'lucide-react';

interface VerifiedCouponsHomeSectionProps {
  onNavigate: (view: string) => void;
  onCopySuccess?: (code: string) => void;
}

export const VerifiedCouponsHomeSection: React.FC<VerifiedCouponsHomeSectionProps> = ({
  onNavigate,
  onCopySuccess
}) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    if (onCopySuccess) onCopySuccess(code);
    setTimeout(() => {
      setCopiedCode(null);
    }, 2000);
  };

  const topCoupons = MOCK_COUPONS.slice(0, 4);

  return (
    <section className="py-12 bg-slate-50/50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-bold text-amber-800 mb-2">
              <Tag className="w-3.5 h-3.5 text-amber-600" />
              <span>Tested & Verified Every 4 Hours</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Verified Working Promo Codes
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Stop trying expired coupon codes. ShopShield automatically tests and applies verified discounts on Amazon, Flipkart, Myntra, Swiggy, and Zomato.
            </p>
          </div>

          <button
            onClick={() => onNavigate('coupons')}
            className="text-xs font-bold text-[#4F46E5] hover:text-[#4338CA] flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <span>View All 200+ Coupons</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Coupon Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {topCoupons.map((coupon) => {
            const isCopied = copiedCode === coupon.code;
            return (
              <div
                key={coupon.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-4 flex flex-col justify-between hover:shadow-md hover:border-amber-300 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                      {coupon.store}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      ✓ Verified Today
                    </span>
                  </div>

                  <div className="text-base font-black text-slate-900 mt-2">
                    {coupon.discount}
                  </div>
                  <div className="text-xs font-bold text-slate-700 mt-0.5">
                    {coupon.title}
                  </div>
                  <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                    {coupon.description}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="font-mono text-xs font-bold px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 select-all">
                    {coupon.code}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(coupon.code)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
                      isCopied
                        ? 'bg-emerald-600 text-white shadow-2xs'
                        : 'bg-amber-500 hover:bg-amber-600 text-white shadow-2xs'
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
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
