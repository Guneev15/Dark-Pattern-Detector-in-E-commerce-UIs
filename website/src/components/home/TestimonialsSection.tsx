import React from 'react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const reviews = [
    {
      name: 'Rohan Sharma',
      location: 'Bengaluru',
      role: 'Software Engineer',
      savings: 'Saved ₹12,400 on Laptop',
      review:
        'ShopShield graph showed the laptop was artificially marked up by ₹8,000 right before the festive sale! I waited 2 weeks and bought it at true all-time low. The dark pattern alert also caught a ₹299 auto-ticked insurance.'
    },
    {
      name: 'Pooja Iyer',
      location: 'Mumbai',
      role: 'Product Manager',
      savings: 'Saved ₹3,850 on Grocery & Fashion',
      review:
        'The Grocery Compare feature is a gamechanger. I check milk, olive oil, and kitchen essentials across Blinkit vs Zepto vs Instamart and always get the cheapest basket. Absolutely indispensable shopping assistant!'
    },
    {
      name: 'Amitabh Sen',
      location: 'Delhi NCR',
      role: 'Digital Marketer',
      savings: 'Saved ₹18,000 on Flight Bookings',
      review:
        'I travel between Delhi and Bangalore frequently. Comparing IndiGo and Air India fares across EaseMyTrip and MMT in a single view with zero hidden platform charges has saved my company huge budgets.'
    }
  ];

  return (
    <section className="py-16 bg-slate-50 border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#4F46E5] px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100">
            Real Shopper Stories
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-3">
            Trusted by Smart Shoppers Across India
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            See how regular consumers use ShopShield to spot deceptive deals and save thousands every shopping season.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between hover:shadow-lg transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-indigo-200" />
                </div>

                <div className="inline-block text-xs font-extrabold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 mb-3">
                  {rev.savings}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                  "{rev.review}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{rev.name}</h4>
                  <p className="text-[11px] text-slate-400">{rev.role} • {rev.location}</p>
                </div>
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
