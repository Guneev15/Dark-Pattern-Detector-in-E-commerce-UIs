import React from 'react';
import { Accordion } from '../common/Accordion';

export const FaqSection: React.FC = () => {
  const faqs = [
    {
      question: 'How does ShopShield detect manipulative Dark Patterns?',
      answer:
        'ShopShield pairs a specialized DistilBERT NLP model with an 8-class rule engine aligned with India Central Consumer Protection Authority (CCPA) 2023 regulations. It inspects countdown timers for artificial resets on reload, flags fake stock scarcity warnings ("Only 2 left!"), reveals hidden convenience and packaging fees, and highlights pre-ticked add-on insurance boxes.'
    },
    {
      question: 'How does the 365-day Price History tracker expose fake festive discounts?',
      answer:
        'E-commerce merchants frequently inflate product base prices 2 to 3 weeks before major festival sales to advertise artificial 50%+ discounts. ShopShield logs hourly price changes across Amazon, Flipkart, Croma, and Reliance Digital, enabling you to inspect true all-time low price curves and make informed buying decisions.'
    },
    {
      question: 'What is Spend Lens and how does it detect stealth surcharges?',
      answer:
        'Spend Lens aggregates your order footprint across top platforms (Amazon, Flipkart, Swiggy, Zomato). It analyzes checkout breakdowns to calculate non-transparent surcharges, delivery fees, and auto-renewals, showing exactly how much money ShopShield has helped you preserve.'
    },
    {
      question: 'Can I compare Quick Commerce grocery baskets and travel fares?',
      answer:
        'Yes! ShopShield includes dedicated comparison tools for quick groceries (Blinkit vs Zepto vs Swiggy Instamart vs BigBasket), domestic flights (IndiGo, MakeMyTrip, EaseMyTrip), and ride-hailing services (Uber vs Ola vs Rapido) to ensure you always pay the genuine lowest fare without surcharges.'
    },
    {
      question: 'Is the ShopShield browser extension free and safe for my privacy?',
      answer:
        'Yes, ShopShield is completely free to install. It runs locally in your browser, never sells your personal browsing history, and does not access payment credentials or passwords.'
    }
  ];

  return (
    <section className="py-16 bg-white border-b border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#4F46E5] px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100">
            Got Questions?
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-3">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Everything you need to know about our deceptive pattern protection, price tracker, and auto-coupons.
          </p>
        </div>

        <Accordion items={faqs} />
      </div>
    </section>
  );
};
