import React from 'react';
import { ShieldCheck, Heart, Shield, ExternalLink } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="w-full bg-[#0B0E1A] text-slate-400 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Main Columns Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 pb-12 border-b border-slate-800">
          {/* Brand Info */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4F46E5] to-[#2563EB] flex items-center justify-center text-white font-black text-base">
                <Shield className="w-4 h-4 fill-white" />
              </div>
              <span className="text-xl font-black tracking-tight text-white">
                shop<span className="text-[#818CF8]">shield</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              India's premier smart shopping assistant and price history tracker. We empower consumers with genuine discount verification, multi-store comparison, auto-apply coupons, and real-time defense against deceptive dark patterns.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-800/50 text-[11px] font-semibold text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified Clean Shopping Guarantee</span>
              </span>
            </div>
          </div>

          {/* Column 1: Compare Verticals */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Smart Comparators
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => onNavigate('compare')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Electronics & Mobiles
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('grocery')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Grocery (Blinkit vs Zepto)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('flights')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Flight Fares Comparison
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('hotels')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Hotel Bookings
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('rides')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Cab Fares (Ola vs Uber)
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Advanced AI & Shield Tools */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Tools & Analytics
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => onNavigate('deals')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Smart Deal Scanner
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('alerts')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Price Drop Alerts
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('coupons')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Auto-Apply Coupons
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('spend-lens')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Spend Lens Analytics
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('shield')}
                  className="text-rose-400 hover:text-rose-300 font-bold transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>Dark Pattern Shield</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-sm bg-rose-950 text-rose-300 border border-rose-800">USP</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Extension & Company */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Apps & Resources
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => onNavigate('download')}
                  className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>Chrome Web Extension</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('download')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Edge & Brave Add-on
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('pricing')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Pricing &amp; Enterprise API
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Our Mission
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Help & Contact Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('faq')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Frequently Asked Questions
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for smarter, honest e-commerce in India.</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => onNavigate('privacy')}
              className="hover:text-slate-400 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => onNavigate('terms')}
              className="hover:text-slate-400 transition-colors cursor-pointer"
            >
              Terms of Use
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="hover:text-slate-400 transition-colors cursor-pointer"
            >
              Support Desk
            </button>
          </div>

          <div>
            <span>© 2026 ShopShield. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
