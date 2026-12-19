import React, { useState } from 'react';
import { MOCK_PRODUCTS } from '../../data/mockData';
import { ProductItem } from '../../types';
import { ArrowRight, CheckCircle2, ExternalLink, ShieldCheck, Star, TrendingDown, Zap } from 'lucide-react';

interface LivePriceWarSectionProps {
  onSelectProduct: (product: ProductItem) => void;
  onNavigate: (view: string) => void;
}

export const LivePriceWarSection: React.FC<LivePriceWarSectionProps> = ({
  onSelectProduct,
  onNavigate
}) => {
  const [selectedProductId, setSelectedProductId] = useState<string>(MOCK_PRODUCTS[0].id);

  const activeProduct =
    MOCK_PRODUCTS.find((p) => p.id === selectedProductId) || MOCK_PRODUCTS[0];

  // Sort offers by price ascending
  const sortedOffers = [...activeProduct.storeOffers].sort((a, b) => a.price - b.price);
  const lowestOffer = sortedOffers[0];
  const highestOffer = sortedOffers[sortedOffers.length - 1];
  const savings = highestOffer ? highestOffer.price - lowestOffer.price : 0;

  return (
    <section className="py-12 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 mb-2">
              <Zap className="w-3.5 h-3.5 text-emerald-600" />
              <span>Multi-Store Live Price War</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Compare 5 Major Indian Retailers in 1-Click
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Never pay the wrong price. We scan Amazon, Flipkart, Croma, Reliance Digital, and Vijay Sales every 15 minutes to guarantee you buy at the true lowest price.
            </p>
          </div>

          <button
            onClick={() => onNavigate('compare')}
            className="text-xs font-bold text-[#4F46E5] hover:text-[#4338CA] flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <span>Open Full Comparison Tool</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Product Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 no-scrollbar">
          {MOCK_PRODUCTS.map((prod) => (
            <button
              key={prod.id}
              onClick={() => setSelectedProductId(prod.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 border ${
                selectedProductId === prod.id
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <span>{prod.name.split('(')[0].trim()}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-sm ${
                  selectedProductId === prod.id ? 'bg-slate-800 text-indigo-300' : 'bg-slate-200 text-slate-700'
                }`}
              >
                ₹{prod.currentPrice.toLocaleString('en-IN')}
              </span>
            </button>
          ))}
        </div>

        {/* Highlight Card & Comparison Table Container */}
        <div className="bg-slate-50/60 rounded-2xl border border-slate-200 p-4 sm:p-6 space-y-6">
          {/* Winner Savings Banner */}
          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl p-4 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0 text-xl">
                🏆
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-100">
                  Best Price Found on {lowestOffer.store}
                </div>
                <div className="text-sm sm:text-base font-extrabold">
                  Save ₹{savings.toLocaleString('en-IN')} compared to highest store ({highestOffer.store})
                </div>
              </div>
            </div>

            <button
              onClick={() => onSelectProduct(activeProduct)}
              className="px-4 py-2 rounded-lg bg-white text-emerald-800 font-bold text-xs hover:bg-emerald-50 transition-colors shadow-xs shrink-0 cursor-pointer text-center"
            >
              View 365-Day Price History ↗
            </button>
          </div>

          {/* Side-by-Side Store Comparison Table */}
          <div className="overflow-x-auto bg-white rounded-xl border border-slate-200/90 shadow-xs">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-100/80 border-b border-slate-200 text-slate-600 font-bold uppercase text-[11px] tracking-wider">
                  <th className="py-3 px-4">Store / Merchant</th>
                  <th className="py-3 px-4">Live Price</th>
                  <th className="py-3 px-4">Original MRP</th>
                  <th className="py-3 px-4">Delivery Speed</th>
                  <th className="py-3 px-4">Seller Rating</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {sortedOffers.map((offer, idx) => {
                  const isBest = idx === 0;
                  return (
                    <tr
                      key={offer.store}
                      className={`transition-colors ${
                        isBest ? 'bg-emerald-50/40 hover:bg-emerald-50/70 font-semibold' : 'hover:bg-slate-50/60'
                      }`}
                    >
                      {/* Store Column */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900">{offer.store}</span>
                          {isBest && (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-black uppercase tracking-wider shadow-xs">
                              Lowest
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Live Price Column */}
                      <td className="py-3.5 px-4">
                        <span className={`text-base font-black ${isBest ? 'text-emerald-700' : 'text-slate-900'}`}>
                          ₹{offer.price.toLocaleString('en-IN')}
                        </span>
                      </td>

                      {/* Original MRP */}
                      <td className="py-3.5 px-4 text-slate-400">
                        <span className="line-through">₹{offer.originalPrice.toLocaleString('en-IN')}</span>
                        <span className="ml-1.5 text-xs font-semibold text-emerald-600">
                          ({offer.discountPercentage}% off)
                        </span>
                      </td>

                      {/* Delivery Speed */}
                      <td className="py-3.5 px-4 text-slate-600 text-xs">
                        <span className="inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-slate-400" />
                          {offer.deliveryTime}
                        </span>
                      </td>

                      {/* Rating */}
                      <td className="py-3.5 px-4 text-slate-600 text-xs">
                        <span className="inline-flex items-center gap-1 text-amber-500 font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-500" />
                          {offer.rating}
                        </span>
                      </td>

                      {/* Action */}
                      <td className="py-3.5 px-4 text-right">
                        <a
                          href={offer.url}
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            isBest
                              ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                          }`}
                        >
                          <span>Go to Store</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
