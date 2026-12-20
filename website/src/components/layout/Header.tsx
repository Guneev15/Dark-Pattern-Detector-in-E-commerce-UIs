import React, { useState } from 'react';
import { Menu, X, Bookmark } from 'lucide-react';
import { CHROME_STORE_URL } from '../../utils/seo';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  onSearch: (query: string) => void;
  wishlistCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  wishlistCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'shield', label: 'Shield' },
    { id: 'compare', label: 'Compare' },
    { id: 'coupons', label: 'Coupons' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'about', label: 'About' },
  ];

  const navTo = (view: string) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAFAF8]/90 backdrop-blur-md border-b border-[#E7E5E0]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        {/* Minimal Brand Mark */}
        <button
          type="button"
          onClick={() => navTo('home')}
          className="flex items-center gap-2.5 group cursor-pointer shrink-0"
        >
          <span className="w-7 h-7 rounded-lg bg-[#141413] flex items-center justify-center transition-transform group-hover:scale-105">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 3L19 6V12.2C19 16.2 15.9 19.6 12 21C8.1 19.6 5 16.2 5 12.2V6L12 3Z"
                stroke="#FAFAF8"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M9 12.2L11.1 14.3L15.4 9.8"
                stroke="#2DD4BF"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-[#141413]">
            ShopShield
          </span>
        </button>

        {/* Clean Center Navigation */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {navItems.map((item) => {
            const active =
              currentView === item.id ||
              (item.id === 'compare' && currentView === 'deals');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navTo(item.id)}
                className={`text-[13px] transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'text-[#141413] font-semibold'
                    : 'text-[#57534E] hover:text-[#141413] font-medium'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => navTo('wishlist')}
            className="hidden sm:inline-flex items-center gap-1.5 text-[13px] font-medium text-[#57534E] hover:text-[#141413] transition-colors cursor-pointer px-2 py-1.5"
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>Watchlist</span>
            {wishlistCount > 0 && (
              <span className="font-mono text-[11px] text-[#115E59] bg-[#F0FDFA] border border-[#CCFBF1] px-1.5 py-0.2 rounded-full">
                {wishlistCount}
              </span>
            )}
          </button>

          <a
            href={CHROME_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="h-9 px-4 rounded-lg bg-[#141413] hover:bg-[#292524] text-[#FAFAF8] text-[13px] font-medium inline-flex items-center transition-colors cursor-pointer whitespace-nowrap"
          >
            Get Extension
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 rounded-lg text-[#57534E] hover:bg-[#F4F3EF] transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Minimal Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E7E5E0] bg-[#FAFAF8] px-5 py-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navTo(item.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm cursor-pointer transition-colors ${
                currentView === item.id
                  ? 'bg-[#F4F3EF] text-[#141413] font-semibold'
                  : 'text-[#57534E] hover:bg-[#F4F3EF]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => navTo('wishlist')}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm text-[#57534E] hover:bg-[#F4F3EF] cursor-pointer flex items-center justify-between"
          >
            <span>Watchlist</span>
            <span className="font-mono text-xs text-[#115E59]">{wishlistCount}</span>
          </button>
        </div>
      )}
    </header>
  );
};
