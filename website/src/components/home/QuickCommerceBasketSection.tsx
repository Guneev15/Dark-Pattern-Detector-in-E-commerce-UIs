import React from 'react';
import { ArrowRight, CheckCircle2, ShoppingBag, Sparkles, TrendingDown } from 'lucide-react';

interface QuickCommerceBasketSectionProps {
  onNavigate: (view: string) => void;
}

export const QuickCommerceBasketSection: React.FC<QuickCommerceBasketSectionProps> = ({
  onNavigate
}) => {
  const basketItems = [
    { name: 'Amul Taaza Homogenised Toned Milk (1L)', blinkit: 74, zepto: 72, instamart: 74, bigbasket: 74 },
    { name: 'Britannia 100% Whole Wheat Bread (400g)', blinkit: 50, zepto: 48, instamart: 50, bigbasket: 50 },
    { name: 'Amul Salted Butter (100g)', blinkit: 60, zepto: 58, instamart: 60, bigbasket: 59 },
    { name: 'Farm Fresh White Eggs (Pack of 6)', blinkit: 55, zepto: 52, instamart: 58, bigbasket: 54 },
    { name: 'Shimla Fresh Royal Delicious Apples (500g)', blinkit: 110, zepto: 99, instamart: 115, bigbasket: 105 }
  ];

  const appSummaries = [
    {
      name: 'Zepto',
      logo: '⚡',
      itemsTotal: 329,
      handlingFee: 4,
      deliveryFee: 15,
      total: 348,
      speed: '10 Mins',
      isCheapest: true
    },
    {
      name: 'Blinkit',
      logo: '🟡',
      itemsTotal: 349,
      handlingFee: 5,
      deliveryFee: 16,
      total: 370,
      speed: '11 Mins',
      isCheapest: false
    },
    {
      name: 'BigBasket Now',
      logo: '🟢',
      itemsTotal: 342,
      handlingFee: 3,
      deliveryFee: 25,
      total: 370,
      speed: '15 Mins',
      isCheapest: false
    },
    {
      name: 'Swiggy Instamart',
      logo: '🟠',
      itemsTotal: 357,
      handlingFee: 6,
      deliveryFee: 20,
      total: 383,
      speed: '12 Mins',
      isCheapest: false
    }
  ];

  return (
    <section className="py-12 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 mb-2">
              <ShoppingBag className="w-3.5 h-3.5 text-emerald-600" />
              <span>Quick-Commerce Grocery Wars</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Blinkit vs Zepto vs Instamart vs BigBasket
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Quick-commerce apps secretly charge different item prices, platform fees, and surge charges. See which app is cheapest for a daily household essentials basket today.
            </p>
          </div>

          <button
            onClick={() => onNavigate('grocery')}
            className="text-xs font-bold text-[#4F46E5] hover:text-[#4338CA] flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <span>Custom Grocery Basket Tool</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4 App Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {appSummaries.map((app) => (
            <div
              key={app.name}
              className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                app.isCheapest
                  ? 'bg-emerald-50/50 border-emerald-300 ring-2 ring-emerald-400/20 shadow-sm'
                  : 'bg-slate-50/50 border-slate-200 hover:border-slate-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{app.logo}</span>
                    <span className="font-extrabold text-slate-900 text-sm">{app.name}</span>
                  </div>
                  {app.isCheapest && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-black uppercase tracking-wider">
                      Cheapest
                    </span>
                  )}
                </div>

                <div className="space-y-1.5 pt-2 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Items Total (5 essentials):</span>
                    <span className="font-semibold text-slate-900">₹{app.itemsTotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Handling / Platform Fee:</span>
                    <span className="font-semibold text-slate-700">₹{app.handlingFee}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Charge:</span>
                    <span className="font-semibold text-slate-700">₹{app.deliveryFee}</span>
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-500">
                    <span>Est. Delivery Speed:</span>
                    <span className="font-semibold">{app.speed}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 mt-3 border-t border-slate-200/60 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-bold uppercase text-slate-400">Total Order Cost</div>
                  <div className={`text-xl font-black ${app.isCheapest ? 'text-emerald-700' : 'text-slate-900'}`}>
                    ₹{app.total}
                  </div>
                </div>

                <button
                  onClick={() => onNavigate('grocery')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    app.isCheapest
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-2xs'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Order
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 5-Item Sample Table */}
        <div className="bg-slate-50/70 rounded-xl border border-slate-200 p-4">
          <div className="text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
            Live Item-Level Breakdown (Same 5 Daily Essentials):
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-semibold">
                  <th className="py-2 pr-4">Item Name</th>
                  <th className="py-2 px-3 text-right text-emerald-700">Zepto</th>
                  <th className="py-2 px-3 text-right">Blinkit</th>
                  <th className="py-2 px-3 text-right">BigBasket</th>
                  <th className="py-2 px-3 text-right">Instamart</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {basketItems.map((item) => (
                  <tr key={item.name} className="hover:bg-white/60">
                    <td className="py-2 pr-4 font-semibold text-slate-900">{item.name}</td>
                    <td className="py-2 px-3 text-right font-bold text-emerald-700">₹{item.zepto}</td>
                    <td className="py-2 px-3 text-right">₹{item.blinkit}</td>
                    <td className="py-2 px-3 text-right">₹{item.bigbasket}</td>
                    <td className="py-2 px-3 text-right">₹{item.instamart}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
};
