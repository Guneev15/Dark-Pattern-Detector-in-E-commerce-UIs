import React, { useState } from 'react';
import { MOCK_GROCERY_ITEMS } from '../../data/mockData';
import { ShoppingBag, CheckCircle2, TrendingDown } from 'lucide-react';

export const GroceryCompareView: React.FC = () => {
  const [items, setItems] = useState(MOCK_GROCERY_ITEMS);
  const [cartQuantities, setCartQuantities] = useState<Record<string, number>>({
    'g-1': 2,
    'g-2': 1,
    'g-3': 2,
    'g-4': 1
  });

  // Calculate total basket price per quick commerce provider
  const basketTotals = {
    blinkit: items.reduce((acc, it) => acc + it.prices.blinkit * (cartQuantities[it.id] || 0), 0),
    zepto: items.reduce((acc, it) => acc + it.prices.zepto * (cartQuantities[it.id] || 0), 0),
    instamart: items.reduce((acc, it) => acc + it.prices.instamart * (cartQuantities[it.id] || 0), 0),
    bigbasket: items.reduce((acc, it) => acc + it.prices.bigbasket * (cartQuantities[it.id] || 0), 0)
  };

  const minBasket = Math.min(...Object.values(basketTotals));
  const maxBasket = Math.max(...Object.values(basketTotals));
  const totalBasketSavings = maxBasket - minBasket;

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold mb-3">
            <ShoppingBag className="w-3.5 h-3.5 text-emerald-600" />
            <span>10-Minute Grocery Price War</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Compare Groceries: Blinkit vs Zepto vs Instamart vs BigBasket
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Every day essential prices fluctuate wildly across quick delivery apps. Compare your daily basket before ordering.
          </p>
        </div>

        {/* Live Basket Saving Banner */}
        <div className="mb-8 p-6 rounded-2xl bg-linear-to-r from-emerald-900 via-slate-900 to-indigo-950 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              Total Basket Comparison
            </span>
            <div className="text-2xl sm:text-3xl font-black">
              Save up to ₹{totalBasketSavings} on this 4-item grocery basket!
            </div>
            <p className="text-xs text-slate-300">
              BigBasket & Zepto currently provide the lowest combined total with 0 hidden surge fees.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0 text-center">
            <div className={`p-3 rounded-xl border ${basketTotals.bigbasket === minBasket ? 'bg-emerald-800/60 border-emerald-400' : 'bg-white/5 border-white/10'}`}>
              <div className="text-[10px] text-slate-300 font-bold uppercase">BigBasket</div>
              <div className="text-lg font-black text-white">₹{basketTotals.bigbasket}</div>
              {basketTotals.bigbasket === minBasket && <span className="text-[9px] bg-emerald-500 text-white px-1.5 py-0.2 rounded-xs font-bold">LOWEST</span>}
            </div>
            <div className={`p-3 rounded-xl border ${basketTotals.zepto === minBasket ? 'bg-emerald-800/60 border-emerald-400' : 'bg-white/5 border-white/10'}`}>
              <div className="text-[10px] text-slate-300 font-bold uppercase">Zepto</div>
              <div className="text-lg font-black text-white">₹{basketTotals.zepto}</div>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <div className="text-[10px] text-slate-300 font-bold uppercase">Blinkit</div>
              <div className="text-lg font-black text-white">₹{basketTotals.blinkit}</div>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <div className="text-[10px] text-slate-300 font-bold uppercase">Instamart</div>
              <div className="text-lg font-black text-white">₹{basketTotals.instamart}</div>
            </div>
          </div>
        </div>

        {/* Grocery Items List */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50 font-bold text-xs text-slate-600 grid grid-cols-12 gap-4">
            <span className="col-span-4">Product Essential</span>
            <span className="col-span-2 text-center">Blinkit</span>
            <span className="col-span-2 text-center">Zepto</span>
            <span className="col-span-2 text-center">Instamart</span>
            <span className="col-span-2 text-center">BigBasket</span>
          </div>

          <div className="divide-y divide-slate-100">
            {items.map((item) => (
              <div key={item.id} className="p-4 grid grid-cols-12 gap-4 items-center text-sm">
                <div className="col-span-4 flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-lg object-contain bg-slate-50 p-1 border border-slate-100 shrink-0"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{item.name}</h4>
                    <span className="text-[11px] text-slate-500">{item.quantity}</span>
                  </div>
                </div>

                {/* Blinkit */}
                <div className="col-span-2 text-center">
                  <div className={`font-black ${item.lowestStore === 'blinkit' ? 'text-emerald-600' : 'text-slate-800'}`}>
                    ₹{item.prices.blinkit}
                  </div>
                  {item.lowestStore === 'blinkit' && (
                    <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-xs bg-emerald-100 text-emerald-800">
                      Lowest
                    </span>
                  )}
                </div>

                {/* Zepto */}
                <div className="col-span-2 text-center">
                  <div className={`font-black ${item.lowestStore === 'zepto' ? 'text-emerald-600' : 'text-slate-800'}`}>
                    ₹{item.prices.zepto}
                  </div>
                  {item.lowestStore === 'zepto' && (
                    <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-xs bg-emerald-100 text-emerald-800">
                      Lowest
                    </span>
                  )}
                </div>

                {/* Instamart */}
                <div className="col-span-2 text-center">
                  <div className={`font-black ${item.lowestStore === 'instamart' ? 'text-emerald-600' : 'text-slate-800'}`}>
                    ₹{item.prices.instamart}
                  </div>
                  {item.lowestStore === 'instamart' && (
                    <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-xs bg-emerald-100 text-emerald-800">
                      Lowest
                    </span>
                  )}
                </div>

                {/* BigBasket */}
                <div className="col-span-2 text-center">
                  <div className={`font-black ${item.lowestStore === 'bigbasket' ? 'text-emerald-600' : 'text-slate-800'}`}>
                    ₹{item.prices.bigbasket}
                  </div>
                  {item.lowestStore === 'bigbasket' && (
                    <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-xs bg-emerald-100 text-emerald-800">
                      Lowest
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
