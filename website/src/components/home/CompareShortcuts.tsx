import React from 'react';
import { ArrowRight, ShoppingBag, Plane, Building, Car, ShieldAlert } from 'lucide-react';

interface CompareShortcutsProps {
  onNavigate: (view: string) => void;
}

export const CompareShortcuts: React.FC<CompareShortcutsProps> = ({ onNavigate }) => {
  const cards = [
    {
      id: 'shield',
      title: 'Dark Pattern Shield',
      desc: 'Expose fake timers & hidden fees',
      icon: ShieldAlert,
      color: 'bg-[#FFF1F2]',
      iconColor: 'text-rose-600',
      badgeColor: 'bg-rose-600',
      action: 'shield'
    },
    {
      id: 'grocery',
      title: 'Grocery Compare',
      desc: 'Blinkit, Zepto, Instamart & BigBasket',
      icon: ShoppingBag,
      color: 'bg-[#FFF3E4]',
      iconColor: 'text-amber-700',
      badgeColor: 'bg-amber-600',
      action: 'grocery'
    },
    {
      id: 'flights',
      title: 'Flight Compare',
      desc: 'IndiGo, EaseMyTrip, MakeMyTrip',
      icon: Plane,
      color: 'bg-[#EFEFFF]',
      iconColor: 'text-indigo-700',
      badgeColor: 'bg-indigo-600',
      action: 'flights'
    },
    {
      id: 'hotels',
      title: 'Hotel Compare',
      desc: 'Booking.com, Agoda, MakeMyTrip',
      icon: Building,
      color: 'bg-[#F2EFFF]',
      iconColor: 'text-purple-700',
      badgeColor: 'bg-purple-600',
      action: 'hotels'
    },
    {
      id: 'rides',
      title: 'Cab Compare',
      desc: 'Uber, Ola, Rapido fares live',
      icon: Car,
      color: 'bg-[#E7F3FF]',
      iconColor: 'text-blue-700',
      badgeColor: 'bg-blue-600',
      action: 'rides'
    }
  ];

  return (
    <section className="py-10 bg-white border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              One Search, Every Store Compared
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Compare prices across groceries, flights, hotels, cabs & check pages for deceptive dark pattern traps.
            </p>
          </div>
          <button
            onClick={() => onNavigate('compare')}
            className="text-xs font-bold text-[#4F46E5] hover:text-[#4338CA] flex items-center gap-1 shrink-0 cursor-pointer"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 5-Card Responsive Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                onClick={() => onNavigate(card.action)}
                className={`p-4 rounded-2xl ${card.color} border border-slate-200/60 flex flex-col justify-between text-left hover:-translate-y-1 hover:shadow-md transition-all cursor-pointer min-h-[140px]`}
              >
                <div className="w-10 h-10 rounded-xl bg-white shadow-xs flex items-center justify-center">
                  <Icon className={`w-5 h-5 ${card.iconColor}`} />
                </div>
                <div>
                  <div className="flex items-center justify-between gap-2 mt-3">
                    <span className="text-sm font-bold text-slate-900 leading-tight">
                      {card.title}
                    </span>
                    <span className={`w-5 h-5 rounded-full ${card.badgeColor} text-white flex items-center justify-center text-xs shrink-0`}>
                      →
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-600 leading-tight block mt-1 line-clamp-1">
                    {card.desc}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
