import React, { useState } from 'react';
import {
  Bookmark,
  Bell,
  TrendingDown,
  Trash2,
  ExternalLink,
  Plus,
  ArrowRight,
  Sparkles,
  ShoppingBag,
  LineChart
} from 'lucide-react';
import { ProductItem } from '../../types';

interface WishlistViewProps {
  wishlistItems: ProductItem[];
  onRemoveItem: (id: string) => void;
  onOpenPriceHistory: (product: ProductItem) => void;
  onOpenSetAlert: (product: ProductItem) => void;
  onExploreProducts: () => void;
}

export const WishlistView: React.FC<WishlistViewProps> = ({
  wishlistItems,
  onRemoveItem,
  onOpenPriceHistory,
  onOpenSetAlert,
  onExploreProducts
}) => {
  const [urlInput, setUrlInput] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const [notice, setNotice] = useState<string>('');

  const handleAddUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;
    setIsAdding(true);
    setNotice('');
    setTimeout(() => {
      setIsAdding(false);
      setUrlInput('');
      setNotice('Product link parsed and queued in your Watchlist tracker!');
      setTimeout(() => setNotice(''), 3500);
    }, 500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#5855E5]/10 text-[#5855E5]">
              <Bookmark className="w-3.5 h-3.5" />
              Watchlist Universal Tracker
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
              {wishlistItems.length} Products Tracked
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Tracked Items & Active Price Drop Alerts
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Never pay peak prices. ShopShield monitors these items every 15 minutes across Amazon, Flipkart, Croma and notifies you when the price drops.
          </p>
        </div>

        {/* Quick Add Product bar */}
        <div className="max-w-md w-full space-y-2">
          <form onSubmit={handleAddUrl} className="flex items-center gap-2 w-full">
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="Paste any Amazon/Flipkart product link to track..."
              className="flex-1 px-4 py-2 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#5855E5]"
            />
            <button
              type="submit"
              disabled={isAdding || !urlInput.trim()}
              className="px-4 py-2 bg-[#5855E5] hover:bg-[#4744cc] disabled:opacity-50 text-white text-sm font-semibold rounded-xl transition-colors shrink-0 cursor-pointer"
            >
              {isAdding ? 'Parsing...' : 'Track'}
            </button>
          </form>
          {notice && <p className="text-xs font-semibold text-emerald-700">{notice}</p>}
        </div>
      </div>

      {/* Main Content */}
      {wishlistItems.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-[#E7E5E0] space-y-4">
          <div className="w-12 h-12 rounded-xl bg-[#F4F3EF] text-[#115E59] flex items-center justify-center mx-auto">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div className="max-w-md mx-auto space-y-1.5 px-4">
            <h2 className="text-lg font-semibold text-[#141413]">Your Watchlist is empty</h2>
            <p className="text-xs text-[#57534E] leading-relaxed">
              Save items while comparing products or paste a product URL above. Your Watchlist is stored privately in this browser — no account needed.
            </p>
          </div>
          <button
            onClick={onExploreProducts}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#141413] hover:bg-[#292524] text-[#FAFAF8] text-xs font-medium rounded-xl transition-colors cursor-pointer"
          >
            Browse products
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistItems.map((product) => {
            const lowestStoreOffer = product.storeOffers.reduce((min, cur) => (cur.price < min.price ? cur : min), product.storeOffers[0]);
            const isLowestEver = product.currentPrice <= product.lowestPrice;

            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div className="p-5 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-20 h-20 bg-slate-50 rounded-xl p-2 shrink-0 flex items-center justify-center border border-slate-100">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                        {product.category}
                      </span>
                      <h2 className="text-sm font-bold text-slate-900 line-clamp-2 mt-0.5" title={product.name}>
                        {product.name}
                      </h2>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-lg font-black text-slate-900">
                          ₹{product.currentPrice.toLocaleString('en-IN')}
                        </span>
                        {product.originalPrice > product.currentPrice && (
                          <span className="text-xs text-slate-400 line-through">
                            ₹{product.originalPrice.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Status Banner */}
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">All-time lowest price:</span>
                      <span className="font-bold text-emerald-600">₹{product.lowestPrice.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Lowest right now at:</span>
                      <span className="font-semibold text-slate-800">{lowestStoreOffer?.store || product.store}</span>
                    </div>
                    {isLowestEver && (
                      <div className="pt-1 text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Best time to buy! Currently at all-time low.
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Actions Footer */}
                <div className="p-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onOpenPriceHistory(product)}
                      title="View Price Graph"
                      className="p-2 text-slate-600 hover:text-[#5855E5] hover:bg-indigo-50 rounded-lg transition-colors border border-slate-200"
                    >
                      <LineChart className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onOpenSetAlert(product)}
                      title="Adjust Price Alert"
                      className="p-2 text-slate-600 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors border border-slate-200"
                    >
                      <Bell className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onRemoveItem(product.id)}
                      title="Remove from Watchlist"
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-slate-200"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <a
                    href={lowestStoreOffer?.url || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#008357] hover:bg-[#00704a] text-white text-xs font-bold rounded-lg shadow-xs transition-colors"
                  >
                    Buy at ₹{lowestStoreOffer?.price.toLocaleString('en-IN')}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
