import React, { useState } from 'react';
import {
  ChevronDown,
  Globe,
  Heart,
  Menu,
  X,
  Search,
  ShieldAlert,
  Plane,
  Building,
  ShoppingBag,
  Car,
  PieChart,
  Shield,
  ArrowRight,
  Layers
} from 'lucide-react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  onSearch: (query: string) => void;
  wishlistCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  onSearch,
  wishlistCount
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [compareDropdownOpen, setCompareDropdownOpen] = useState(false);
  const [lensDropdownOpen, setLensDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
    }
  };

  const navTo = (view: string) => {
    onNavigate(view);
    setMobileMenuOpen(false);
    setCompareDropdownOpen(false);
    setLensDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-100 shadow-xs">
      {/* ── Top Campaign Bar ────────────────── */}
      <div className="w-full bg-[#4338CA] text-[#EFEFFF] text-xs py-1.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="hidden sm:inline">🛡️</span>
            <span className="text-[11px] sm:text-xs truncate">
              Spot fake festive discounts & compare 100+ stores • Works automatically with <strong className="text-white">Amazon, Flipkart, Myntra, Meesho, Croma</strong>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6 shrink-0 text-xs">
            <div className="flex items-center gap-1 text-[#EFEFFF] hover:text-white cursor-pointer transition-colors">
              <span className="w-4 h-4 rounded-full bg-emerald-600/30 flex items-center justify-center text-[10px] font-bold">₹</span>
              <span>INR (₹)</span>
            </div>
            <div className="flex items-center gap-1 text-[#EFEFFF] hover:text-white cursor-pointer transition-colors">
              <Globe className="w-3.5 h-3.5" />
              <span>English</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Navigation Bar ────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 sm:gap-6 shrink-0">
          <button
            onClick={() => navTo('home')}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4F46E5] to-[#2563EB] flex items-center justify-center text-white font-extrabold text-base shadow-xs group-hover:scale-105 transition-transform">
              <Shield className="w-4 h-4 fill-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-[#4F46E5] transition-colors leading-none">
                shop<span className="text-[#4F46E5]">shield</span>
              </span>
              <span className="text-[9px] font-semibold text-slate-400 tracking-wider uppercase mt-0.5">
                Smart Shopping & Shield
              </span>
            </div>
          </button>

          {/* Extension Status Badge */}
          <button
            onClick={() => navTo('download')}
            className="hidden 2xl:flex items-center gap-2 px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-left hover:border-slate-300 transition-colors cursor-pointer shrink-0"
          >
            <span className="text-sm">🛡️</span>
            <div>
              <div className="text-[10px] font-bold text-slate-800 leading-tight whitespace-nowrap">Browser Extension</div>
              <div className="text-[9px] text-slate-500 leading-tight whitespace-nowrap">Manifest V3 • Free</div>
            </div>
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-4 2xl:gap-6 text-[13px] font-medium text-slate-700 shrink-0">
          <button
            onClick={() => navTo('deals')}
            className={`hover:text-[#4F46E5] transition-colors cursor-pointer whitespace-nowrap ${
              currentView === 'deals' ? 'text-[#4F46E5] font-semibold' : ''
            }`}
          >
            Deals
          </button>

          {/* Compare Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setCompareDropdownOpen(true)}
            onMouseLeave={() => setCompareDropdownOpen(false)}
          >
            <button
              className="flex items-center gap-1 hover:text-[#4F46E5] transition-colors cursor-pointer py-2"
              onClick={() => navTo('compare')}
            >
              <span>Compare</span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>
            {compareDropdownOpen && (
              <div className="absolute top-full left-0 w-56 bg-white rounded-xl shadow-xl border border-slate-100 p-2 py-2.5 space-y-1 animate-in fade-in zoom-in-95 duration-100 z-50">
                <button
                  onClick={() => navTo('compare')}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-left rounded-lg text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-[#4F46E5] transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#4F46E5]" />
                  <span>Electronics & Gadgets</span>
                </button>
                <button
                  onClick={() => navTo('grocery')}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-left rounded-lg text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-[#4F46E5] transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-emerald-600" />
                  <span>Grocery (Blinkit / Zepto)</span>
                </button>
                <button
                  onClick={() => navTo('flights')}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-left rounded-lg text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-[#4F46E5] transition-colors cursor-pointer"
                >
                  <Plane className="w-4 h-4 text-blue-600" />
                  <span>Flight Fares</span>
                </button>
                <button
                  onClick={() => navTo('hotels')}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-left rounded-lg text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-[#4F46E5] transition-colors cursor-pointer"
                >
                  <Building className="w-4 h-4 text-purple-600" />
                  <span>Hotel Bookings</span>
                </button>
                <button
                  onClick={() => navTo('rides')}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-left rounded-lg text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-[#4F46E5] transition-colors cursor-pointer"
                >
                  <Car className="w-4 h-4 text-amber-600" />
                  <span>Cabs & Rides (Ola/Uber)</span>
                </button>
              </div>
            )}
          </div>

          {/* Lens Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setLensDropdownOpen(true)}
            onMouseLeave={() => setLensDropdownOpen(false)}
          >
            <button
              className="flex items-center gap-1 hover:text-[#4F46E5] transition-colors cursor-pointer py-2"
              onClick={() => navTo('spend-lens')}
            >
              <span>Lens</span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>
            {lensDropdownOpen && (
              <div className="absolute top-full left-0 w-48 bg-white rounded-xl shadow-xl border border-slate-100 p-2 py-2.5 space-y-1 animate-in fade-in zoom-in-95 duration-100 z-50">
                <button
                  onClick={() => navTo('spend-lens')}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-left rounded-lg text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-[#4F46E5] transition-colors cursor-pointer"
                >
                  <PieChart className="w-4 h-4 text-indigo-600" />
                  <span>Spend Lens Analytics</span>
                </button>
                <button
                  onClick={() => navTo('compare')}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-left rounded-lg text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-[#4F46E5] transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4 text-purple-600" />
                  <span>Price Lens Finder</span>
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => navTo('coupons')}
            className={`hover:text-[#4F46E5] transition-colors cursor-pointer whitespace-nowrap ${
              currentView === 'coupons' ? 'text-[#4F46E5] font-semibold' : ''
            }`}
          >
            Coupons
          </button>

          <button
            onClick={() => navTo('alerts')}
            className={`hover:text-[#4F46E5] transition-colors cursor-pointer whitespace-nowrap ${
              currentView === 'alerts' ? 'text-[#4F46E5] font-semibold' : ''
            }`}
          >
            Alerts
          </button>

          <button
            onClick={() => navTo('pricing')}
            className={`hover:text-[#4F46E5] transition-colors cursor-pointer whitespace-nowrap ${
              currentView === 'pricing' ? 'text-[#4F46E5] font-semibold' : ''
            }`}
          >
            Pricing
          </button>

          {/* Dark Pattern Shield Nav Link */}
          <button
            onClick={() => navTo('shield')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              currentView === 'shield'
                ? 'bg-rose-500 text-white shadow-xs'
                : 'bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-200'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
            <span>Dark Pattern Shield</span>
          </button>
        </nav>

        {/* Global Search / Paste URL Input in Header */}
        <form
          onSubmit={handleSearchSubmit}
          className="hidden md:flex items-center relative flex-1 min-w-[160px] max-w-[230px] 2xl:max-w-sm"
        >
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Paste product link or search..."
            className="w-full h-9 pl-9 pr-8 rounded-lg bg-slate-50 border border-slate-200 text-xs focus:bg-white focus:outline-hidden focus:border-[#4F46E5] transition-all text-slate-900 placeholder:text-slate-400"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
          {searchQuery && (
            <button
              type="submit"
              className="absolute right-2 text-[#4F46E5] text-xs font-bold"
            >
              Go
            </button>
          )}
        </form>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Wishlist / Watchlist */}
          <button
            onClick={() => navTo('wishlist')}
            className="h-9 px-3 rounded-lg border border-indigo-100 bg-[#EFEFFF] hover:bg-[#e4e4fc] text-slate-800 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            title="View saved items"
          >
            <Heart className="w-4 h-4 text-[#4F46E5] fill-[#4F46E5]" />
            <span className="hidden sm:inline">Watchlist</span>
            {wishlistCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-[#4F46E5] text-white text-[10px] flex items-center justify-center font-bold">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Add to Chrome CTA */}
          <button
            onClick={() => navTo('download')}
            className="h-9 px-3 sm:px-4 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-semibold flex items-center gap-2 shadow-xs hover:shadow-md transition-all cursor-pointer"
          >
            <span className="text-sm">🌐</span>
            <span className="whitespace-nowrap">Add to Chrome</span>
          </button>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* ── Category Sub-Navigation Ribbon ── */}
      <div className="border-t border-slate-100 bg-[#FAFAFC] px-4 sm:px-8 py-2 overflow-x-auto no-scrollbar shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs font-semibold text-slate-600 whitespace-nowrap gap-4">
          <div className="flex items-center gap-1.5 sm:gap-3">
            <button
              onClick={() => { onSearch(''); }}
              className="flex items-center gap-1.5 hover:text-[#4F46E5] text-slate-900 font-bold transition-colors cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-[#4F46E5]" />
              <span>All Categories</span>
            </button>
            <span className="text-slate-300">|</span>
            <button onClick={() => onSearch('Smartphones')} className="hover:text-[#4F46E5] transition-colors cursor-pointer">
              📱 Mobiles & Tablets
            </button>
            <button onClick={() => onSearch('Laptops')} className="hover:text-[#4F46E5] transition-colors cursor-pointer">
              💻 Laptops & PC
            </button>
            <button onClick={() => onSearch('Audio')} className="hover:text-[#4F46E5] transition-colors cursor-pointer">
              🎧 Headphones
            </button>
            <button onClick={() => onSearch('Gaming')} className="hover:text-[#4F46E5] transition-colors cursor-pointer">
              🎮 Gaming Consoles
            </button>
            <button onClick={() => navTo('grocery')} className="hover:text-emerald-700 transition-colors cursor-pointer">
              🥦 Grocery Wars
            </button>
            <button onClick={() => navTo('flights')} className="hover:text-blue-700 transition-colors cursor-pointer">
              ✈️ Flight Deals
            </button>
            <button onClick={() => navTo('coupons')} className="hover:text-amber-700 transition-colors cursor-pointer">
              🎟️ Working Coupons
            </button>
          </div>

          <button
            onClick={() => navTo('shield')}
            className="flex items-center gap-1 text-rose-600 hover:text-rose-700 font-bold bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200 transition-colors cursor-pointer shrink-0"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Expose Fake Deals & Traps</span>
          </button>
        </div>
      </div>

      {/* ── Mobile Navigation Drawer ──────────── */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-3 animate-in fade-in duration-100 shadow-xl">
          <form onSubmit={handleSearchSubmit} className="relative mb-3">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Paste product link or search..."
              className="w-full h-10 pl-9 pr-4 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:outline-hidden focus:border-[#4F46E5] text-slate-900"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          </form>

          <div className="grid grid-cols-2 gap-2 text-sm font-medium text-slate-800">
            <button
              onClick={() => navTo('home')}
              className="p-2.5 rounded-lg text-left hover:bg-slate-50 cursor-pointer"
            >
              🏠 Home
            </button>
            <button
              onClick={() => navTo('deals')}
              className="p-2.5 rounded-lg text-left hover:bg-slate-50 cursor-pointer"
            >
              🔥 Hot Deals
            </button>
            <button
              onClick={() => navTo('compare')}
              className="p-2.5 rounded-lg text-left hover:bg-slate-50 cursor-pointer"
            >
              ⚖️ Compare Electronics
            </button>
            <button
              onClick={() => navTo('grocery')}
              className="p-2.5 rounded-lg text-left hover:bg-slate-50 cursor-pointer"
            >
              🥦 Compare Groceries
            </button>
            <button
              onClick={() => navTo('flights')}
              className="p-2.5 rounded-lg text-left hover:bg-slate-50 cursor-pointer"
            >
              ✈️ Compare Flights
            </button>
            <button
              onClick={() => navTo('hotels')}
              className="p-2.5 rounded-lg text-left hover:bg-slate-50 cursor-pointer"
            >
              🏨 Compare Hotels
            </button>
            <button
              onClick={() => navTo('rides')}
              className="p-2.5 rounded-lg text-left hover:bg-slate-50 cursor-pointer"
            >
              🚖 Compare Cabs
            </button>
            <button
              onClick={() => navTo('spend-lens')}
              className="p-2.5 rounded-lg text-left hover:bg-slate-50 cursor-pointer"
            >
              📊 Spend Lens
            </button>
            <button
              onClick={() => navTo('coupons')}
              className="p-2.5 rounded-lg text-left hover:bg-slate-50 cursor-pointer"
            >
              🏷️ Verified Coupons
            </button>
            <button
              onClick={() => navTo('shield')}
              className="p-2.5 rounded-lg text-left text-rose-600 bg-rose-50 font-bold cursor-pointer"
            >
              🛡️ Dark Pattern Shield
            </button>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>ShopShield Extension • Manifest V3 (Free)</span>
            <button
              onClick={() => navTo('download')}
              className="text-[#4F46E5] font-bold flex items-center gap-1 cursor-pointer"
            >
              Get Extension <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
