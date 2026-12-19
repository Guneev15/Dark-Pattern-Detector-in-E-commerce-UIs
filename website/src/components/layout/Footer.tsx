import React from 'react';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="w-full bg-[#FAFAF8] border-t border-[#E7E5E0] text-[#57534E]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 pb-12 border-b border-[#E7E5E0]">
          {/* Brand Column */}
          <div className="col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded-md bg-[#141413] flex items-center justify-center">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 3L19 6V12.2C19 16.2 15.9 19.6 12 21C8.1 19.6 5 16.2 5 12.2V6L12 3Z"
                    stroke="#FAFAF8"
                    strokeWidth="2.1"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 12.2L11.1 14.3L15.4 9.8"
                    stroke="#2DD4BF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="text-sm font-semibold tracking-tight text-[#141413]">
                ShopShield
              </span>
            </div>
            <p className="text-[13px] leading-relaxed text-[#78716C] max-w-xs">
              Independent dark pattern detection and real price transparency for Indian e-commerce. Built with zero sponsored rankings and zero data resale.
            </p>
          </div>

          {/* Product */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#141413]">
              Product
            </h4>
            <ul className="space-y-2 text-[13px]">
              <li><button type="button" onClick={() => onNavigate('shield')} className="hover:text-[#141413] transition-colors cursor-pointer">Dark Pattern Shield</button></li>
              <li><button type="button" onClick={() => onNavigate('compare')} className="hover:text-[#141413] transition-colors cursor-pointer">Price Compare</button></li>
              <li><button type="button" onClick={() => onNavigate('coupons')} className="hover:text-[#141413] transition-colors cursor-pointer">Coupons</button></li>
              <li><button type="button" onClick={() => onNavigate('download')} className="hover:text-[#141413] transition-colors cursor-pointer">Chrome Extension</button></li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#141413]">
              Company
            </h4>
            <ul className="space-y-2 text-[13px]">
              <li><button type="button" onClick={() => onNavigate('pricing')} className="hover:text-[#141413] transition-colors cursor-pointer">Pricing &amp; API</button></li>
              <li><button type="button" onClick={() => onNavigate('about')} className="hover:text-[#141413] transition-colors cursor-pointer">About</button></li>
              <li><button type="button" onClick={() => onNavigate('faq')} className="hover:text-[#141413] transition-colors cursor-pointer">FAQ</button></li>
              <li><button type="button" onClick={() => onNavigate('contact')} className="hover:text-[#141413] transition-colors cursor-pointer">Contact</button></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#141413]">
              Legal
            </h4>
            <ul className="space-y-2 text-[13px]">
              <li><button type="button" onClick={() => onNavigate('privacy')} className="hover:text-[#141413] transition-colors cursor-pointer">Privacy Policy</button></li>
              <li><button type="button" onClick={() => onNavigate('terms')} className="hover:text-[#141413] transition-colors cursor-pointer">Terms of Use</button></li>
              <li><button type="button" onClick={() => onNavigate('contact')} className="hover:text-[#141413] transition-colors cursor-pointer">Report a Pattern</button></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#78716C]">
          <span>© 2026 ShopShield. All rights reserved.</span>
          <span className="font-mono text-[11px]">CCPA 2023 Aligned · Manifest V3</span>
        </div>
      </div>
    </footer>
  );
};
