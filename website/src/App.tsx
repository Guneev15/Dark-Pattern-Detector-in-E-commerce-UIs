import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { MinimalHome } from './components/home/MinimalHome';
import { FaqSection } from './components/home/FaqSection';

import { PriceHistoryModal } from './components/features/PriceHistoryModal';
import { SetAlertModal } from './components/features/SetAlertModal';
import { CouponsView } from './components/features/CouponsView';
import { GroceryCompareView } from './components/features/GroceryCompareView';
import { FlightCompareView } from './components/features/FlightCompareView';
import { HotelCompareView } from './components/features/HotelCompareView';
import { RideCompareView } from './components/features/RideCompareView';
import { SpendLensView } from './components/features/SpendLensView';
import { ShieldView } from './components/features/ShieldView';
import { WishlistView } from './components/features/WishlistView';
import { AboutPage, DownloadPage, ContactPage } from './components/features/StaticPages';
import { PricingPage } from './components/features/PricingPage';
import { PrivacyPolicyPage, TermsOfServicePage } from './components/features/LegalPages';
import { Toast } from './components/common/Toast';
import { ROUTE_SEO, pathToView, applyRouteSeo } from './utils/seo';

import { MOCK_PRODUCTS } from './data/mockData';
import { ProductItem } from './types';
import {
  Search,
  Filter,
  Eye,
  Bell,
  Heart,
  TrendingDown,
  Star,
  ExternalLink,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export function App() {
  const [currentView, setCurrentView] = useState<string>(() => pathToView(window.location.pathname));
  const [searchQuery, setSearchQuery] = useState<string>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('q') || '';
  });
  const [selectedProductForHistory, setSelectedProductForHistory] = useState<ProductItem | null>(null);
  const [selectedProductForAlert, setSelectedProductForAlert] = useState<ProductItem | null>(null);
  const WATCHLIST_KEY = 'shopshield_watchlist_v1';
  const [wishlist, setWishlist] = useState<ProductItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(WATCHLIST_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage read errors
    }
    return [];
  });
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useEffect(() => {
    try {
      window.localStorage.setItem(WATCHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore storage write errors
    }
  }, [wishlist]);

  // Keep document SEO metadata & browser back/forward in sync with URL
  useEffect(() => {
    applyRouteSeo(currentView);
  }, [currentView]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentView(pathToView(window.location.pathname));
      const params = new URLSearchParams(window.location.search);
      setSearchQuery(params.get('q') || '');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Navigation helper with real History API paths
  const navigateTo = (view: string) => {
    const nextPath = ROUTE_SEO[view]?.path || '/';
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ view }, '', nextPath);
    }
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Search handler
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    const nextUrl = query ? `/compare?q=${encodeURIComponent(query)}` : '/compare';
    window.history.pushState({ view: 'compare' }, '', nextUrl);
    setCurrentView('compare');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Wishlist toggle
  const toggleWishlist = (product: ProductItem) => {
    if (wishlist.some((item) => item.id === product.id)) {
      setWishlist(wishlist.filter((item) => item.id !== product.id));
      setToast({ message: `Removed ${product.name} from Watchlist`, type: 'info' });
    } else {
      setWishlist([...wishlist, product]);
      setToast({ message: `Added ${product.name} to Watchlist`, type: 'success' });
    }
  };

  // Filtered products for Compare/Deals views
  const filteredProducts = MOCK_PRODUCTS.filter((prod) => {
    const matchesSearch =
      !searchQuery ||
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.store.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      prod.category.toLowerCase().includes(selectedCategory.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#141413] flex flex-col font-sans selection:bg-[#115E59] selection:text-white">
      {/* Global Navigation Header */}
      <Header
        currentView={currentView}
        onNavigate={navigateTo}
        onSearch={handleSearch}
        wishlistCount={wishlist.length}
      />

      {/* Main Content Area with Smooth Route Transitions */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
        {/* VIEW: HOME */}
        {currentView === 'home' && (
          <MinimalHome onSearch={handleSearch} onNavigate={navigateTo} />
        )}

        {/* VIEW: COMPARE & PRODUCT SEARCH */}
        {(currentView === 'compare' || currentView === 'deals') && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-in fade-in duration-300">
            {/* Page Header */}
            <div className="border-b border-slate-200 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#115E59]">
                  Price Comparison
                </span>
                <h1 className="text-3xl font-semibold text-[#141413] tracking-tight mt-1">
                  {currentView === 'deals' ? 'Tracked Deals' : 'Compare Products'}
                </h1>
                <p className="text-sm text-[#57534E] mt-1">
                  Side-by-side prices across major Indian electronics and retail stores.
                </p>
              </div>

              {/* Search Bar */}
              <div className="relative max-w-sm w-full">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by product, brand or store..."
                  className="w-full pl-9 pr-4 py-2.5 text-[13px] rounded-xl border border-[#E7E5E0] bg-white text-[#141413] placeholder-[#A8A29E] focus:outline-none focus:border-[#141413]"
                />
                <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-3" />
              </div>
            </div>

            {/* Category Filter Chips */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {['All', 'Smartphones', 'Gaming', 'Laptops', 'Audio'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#141413] text-[#FAFAF8]'
                      : 'bg-white border border-[#E7E5E0] text-[#57534E] hover:border-[#D6D3CB] hover:text-[#141413]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => {
                const inWishlist = wishlist.some((item) => item.id === product.id);
                const lowestOffer = product.storeOffers.reduce(
                  (min, cur) => (cur.price < min.price ? cur : min),
                  product.storeOffers[0]
                );

                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl border border-slate-200/80 p-4 flex flex-col justify-between hover:shadow-xl hover:border-indigo-300 transition-all group"
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                          {product.store}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                            {product.discountPercentage}% OFF
                          </span>
                          <button
                            onClick={() => toggleWishlist(product)}
                            className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                              inWishlist
                                ? 'bg-indigo-50 border-[#4F46E5] text-[#4F46E5]'
                                : 'border-slate-200 text-slate-400 hover:text-slate-600'
                            }`}
                            title="Add to Watchlist"
                          >
                            <Heart className={`w-3.5 h-3.5 ${inWishlist ? 'fill-[#4F46E5]' : ''}`} />
                          </button>
                        </div>
                      </div>

                      {/* Product Image */}
                      <div className="h-44 w-full bg-slate-50 rounded-xl overflow-hidden flex items-center justify-center p-3 mb-3 group-hover:scale-[1.02] transition-transform">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>

                      {/* Name & Rating */}
                      <span className="text-[10px] font-bold uppercase text-slate-400">
                        {product.category}
                      </span>
                      <h3 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2 leading-snug mb-1" title={product.name}>
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-1 text-xs text-slate-500 mb-3">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span className="font-bold text-slate-800">{product.rating}</span>
                        <span>({product.ratingCount.toLocaleString('en-IN')})</span>
                      </div>
                    </div>

                    {/* Price and Action Buttons */}
                    <div className="pt-3 border-t border-slate-100 space-y-3">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-lg font-black text-slate-950">
                            ₹{product.currentPrice.toLocaleString('en-IN')}
                          </span>
                          {product.originalPrice > product.currentPrice && (
                            <span className="text-xs text-slate-400 line-through">
                              ₹{product.originalPrice.toLocaleString('en-IN')}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-emerald-600 font-semibold mt-0.5">
                          <TrendingDown className="w-3.5 h-3.5" />
                          <span>All-time low: ₹{product.lowestPrice.toLocaleString('en-IN')}</span>
                        </div>
                      </div>

                      {/* Comparison Preview Strip */}
                      <div className="bg-slate-50 p-2 rounded-xl text-[11px] text-slate-600 space-y-1">
                        <div className="flex items-center justify-between">
                          <span>Cheapest at:</span>
                          <span className="font-bold text-slate-900">
                            {lowestOffer.store} (₹{lowestOffer.price.toLocaleString('en-IN')})
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setSelectedProductForHistory(product)}
                          className="py-2 px-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Graph</span>
                        </button>
                        <button
                          onClick={() => setSelectedProductForAlert(product)}
                          className="py-2 px-2 rounded-xl bg-[#141413] hover:bg-[#292524] text-[#FAFAF8] text-xs font-medium flex items-center justify-center gap-1 transition-colors cursor-pointer"
                        >
                          <Bell className="w-3.5 h-3.5" />
                          <span>Alert</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* VIEW: GROCERY */}
        {currentView === 'grocery' && <GroceryCompareView />}

        {/* VIEW: FLIGHTS */}
        {currentView === 'flights' && <FlightCompareView />}

        {/* VIEW: HOTELS */}
        {currentView === 'hotels' && <HotelCompareView />}

        {/* VIEW: RIDES */}
        {currentView === 'rides' && <RideCompareView />}

        {/* VIEW: COUPONS */}
        {currentView === 'coupons' && (
          <CouponsView
            onCopyCoupon={(code) => {
              setToast({
                message: `Copied coupon code: ${code}! Auto-apply enabled in extension.`,
                type: 'success'
              });
            }}
          />
        )}

        {/* VIEW: SPEND LENS */}
        {currentView === 'spend-lens' && <SpendLensView />}

        {/* VIEW: DARK PATTERN SHIELD */}
        {currentView === 'shield' && (
          <ShieldView onInstallExtension={() => navigateTo('download')} />
        )}

        {/* VIEW: WATCHLIST / ALERTS */}
        {(currentView === 'wishlist' || currentView === 'alerts') && (
          <WishlistView
            wishlistItems={wishlist}
            onRemoveItem={(id) => {
              setWishlist(wishlist.filter((item) => item.id !== id));
              setToast({ message: 'Item removed from Watchlist', type: 'info' });
            }}
            onOpenPriceHistory={(prod) => setSelectedProductForHistory(prod)}
            onOpenSetAlert={(prod) => setSelectedProductForAlert(prod)}
            onExploreProducts={() => navigateTo('deals')}
          />
        )}

        {/* VIEW: PRICING */}
        {currentView === 'pricing' && <PricingPage onNavigate={navigateTo} />}

        {/* VIEW: DOWNLOAD EXTENSION & APP */}
        {currentView === 'download' && <DownloadPage onNavigate={navigateTo} />}

        {/* VIEW: ABOUT */}
        {currentView === 'about' && <AboutPage onNavigate={navigateTo} />}

        {/* VIEW: CONTACT */}
        {currentView === 'contact' && <ContactPage />}

        {/* VIEW: PRIVACY & TERMS */}
        {currentView === 'privacy' && <PrivacyPolicyPage onNavigate={navigateTo} />}
        {currentView === 'terms' && <TermsOfServicePage onNavigate={navigateTo} />}

        {/* VIEW: FAQ */}
        {currentView === 'faq' && (
          <div className="py-8">
            <FaqSection />
          </div>
        )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Footer */}
      <Footer onNavigate={navigateTo} />

      {/* Price History & Multi-Store Modal */}
      {selectedProductForHistory && (
        <PriceHistoryModal
          product={selectedProductForHistory}
          isOpen={true}
          onClose={() => setSelectedProductForHistory(null)}
          onOpenAlertModal={(prod: ProductItem) => {
            setSelectedProductForHistory(null);
            setSelectedProductForAlert(prod);
          }}
        />
      )}

      {/* Set Alert Modal */}
      {selectedProductForAlert && (
        <SetAlertModal
          product={selectedProductForAlert}
          isOpen={true}
          onClose={() => setSelectedProductForAlert(null)}
          onAlertSet={(productName: string, targetPrice: number) => {
            setToast({
              message: `Price drop alert scheduled for ${productName} at ₹${targetPrice.toLocaleString('en-IN')}!`,
              type: 'success'
            });
          }}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default App;
