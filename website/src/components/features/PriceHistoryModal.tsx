import React, { useState } from 'react';
import { ProductItem } from '../../types';
import { Modal } from '../common/Modal';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from 'recharts';
import {
  TrendingDown,
  Bell,
  CheckCircle2,
  AlertTriangle,
  ShoppingBag,
  ExternalLink,
  ShieldAlert
} from 'lucide-react';

interface PriceHistoryModalProps {
  product: ProductItem | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenAlertModal: (product: ProductItem) => void;
}

export const PriceHistoryModal: React.FC<PriceHistoryModalProps> = ({
  product,
  isOpen,
  onClose,
  onOpenAlertModal
}) => {
  const [timeRange, setTimeRange] = useState<'3m' | '6m' | '1y' | 'all'>('1y');

  if (!product) return null;

  // Filter history based on range
  const historyData = product.priceHistory.slice(
    timeRange === '3m' ? -4 : timeRange === '6m' ? -7 : timeRange === '1y' ? -10 : 0
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Price History & Multi-Store Comparison"
      maxWidth="max-w-4xl"
    >
      <div className="space-y-6">
        {/* Product Summary Header */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
          <img
            src={product.image}
            alt={product.name}
            className="w-20 h-20 object-contain rounded-lg bg-white p-2 border border-slate-200"
          />
          <div className="flex-1 text-center sm:text-left">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700">
              {product.category}
            </span>
            <h4 className="text-sm sm:text-base font-bold text-slate-900 mt-1">
              {product.name}
            </h4>
            <div className="mt-2 flex flex-wrap items-baseline justify-center sm:justify-start gap-3">
              <span className="text-xl sm:text-2xl font-black text-slate-900">
                ₹{product.currentPrice.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-slate-400 line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                {product.discountPercentage}% OFF
              </span>
            </div>
          </div>

          <button
            onClick={() => onOpenAlertModal(product)}
            className="px-4 py-2.5 rounded-xl bg-[#5855E5] hover:bg-[#4744D4] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors shrink-0 cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            <span>Set Price Alert</span>
          </button>
        </div>

        {/* 3 Key Price Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
            <div className="text-[10px] font-bold text-emerald-700 uppercase">Lowest Recorded</div>
            <div className="text-base sm:text-lg font-black text-emerald-900 mt-0.5">
              ₹{product.lowestPrice.toLocaleString('en-IN')}
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
            <div className="text-[10px] font-bold text-slate-500 uppercase">Average Price</div>
            <div className="text-base sm:text-lg font-black text-slate-800 mt-0.5">
              ₹{product.averagePrice.toLocaleString('en-IN')}
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-center">
            <div className="text-[10px] font-bold text-rose-700 uppercase">Highest Price</div>
            <div className="text-base sm:text-lg font-black text-rose-900 mt-0.5">
              ₹{product.highestPrice.toLocaleString('en-IN')}
            </div>
          </div>
        </div>

        {/* Recharts Price Graph */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-[#5855E5]" />
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Price Fluctuations Over Time
              </span>
            </div>

            {/* Time Range Pills */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg text-xs font-semibold">
              {(['3m', '6m', '1y', 'all'] as const).map((rng) => (
                <button
                  key={rng}
                  onClick={() => setTimeRange(rng)}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    timeRange === rng
                      ? 'bg-white text-[#5855E5] shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {rng.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historyData} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748b' }} stroke="#cbd5e1" />
                <YAxis
                  domain={['auto', 'auto']}
                  tick={{ fontSize: 11, fill: '#64748b' }}
                  stroke="#cbd5e1"
                  tickFormatter={(val) => `₹${val / 1000}k`}
                />
                <Tooltip
                  formatter={(value: any) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Price']}
                  labelFormatter={(label) => `Date: ${label}`}
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderRadius: '12px',
                    color: '#fff',
                    border: 'none',
                    fontSize: '12px'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="price"
                  stroke="#5855E5"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#5855E5' }}
                  activeDot={{ r: 6, fill: '#38bdf8' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Verdict Box */}
          <div className="mt-4 p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-xs">
              <span className="font-extrabold text-emerald-900 block">
                {product.verdict.title}
              </span>
              <span className="text-emerald-800 leading-relaxed">
                {product.verdict.description}
              </span>
            </div>
          </div>
        </div>

        {/* Dark Pattern Alert If Present */}
        {product.darkPatternsDetected && product.darkPatternsDetected.length > 0 && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div className="text-xs">
              <span className="font-extrabold text-rose-900 block">
                Dark Pattern Flagged: {product.darkPatternsDetected[0].type}
              </span>
              <span className="text-rose-800 leading-relaxed">
                {product.darkPatternsDetected[0].description}
              </span>
            </div>
          </div>
        )}

        {/* Multi-Store Comparison Table */}
        <div>
          <h4 className="text-xs font-extrabold uppercase text-slate-800 tracking-wider mb-3">
            Compare Across Indian Stores
          </h4>
          <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden bg-white">
            {product.storeOffers.map((offer, idx) => (
              <div
                key={idx}
                className={`p-3.5 flex items-center justify-between gap-4 transition-colors ${
                  offer.isLowest ? 'bg-emerald-50/40' : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center font-black text-slate-800 text-xs">
                    {offer.store.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900">{offer.store}</span>
                      {offer.isLowest && (
                        <span className="text-[10px] font-extrabold px-1.5 py-0.2 rounded-sm bg-emerald-600 text-white uppercase">
                          Lowest Price
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-slate-500">{offer.deliveryTime}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm font-extrabold text-slate-950">
                      ₹{offer.price.toLocaleString('en-IN')}
                    </div>
                    <div className="text-[10px] text-slate-400 line-through">
                      ₹{offer.originalPrice.toLocaleString('en-IN')}
                    </div>
                  </div>

                  <a
                    href={offer.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-1.5 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1 transition-colors"
                  >
                    <span>Visit Store</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};
