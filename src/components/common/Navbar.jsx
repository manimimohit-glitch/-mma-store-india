import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { FIGHTERS } from '../../data/categories';
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  ChevronDown,
  PhoneCall,
  Shield,
  Ruler,
  Building2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { formatINR } from '../../utils/formatters';

export const Navbar = () => {
  const { totalItemsCount, subtotal, wishlist } = useCart();
  const {
    setIsCartOpen,
    setIsSearchOpen,
    setIsSizeCalcOpen,
    activeView,
    navigateToView,
    navigateToCategory,
    navigateToFighter,
  } = useUI();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [fighterDropdownOpen, setFighterDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0c0c10]/98 backdrop-blur-lg border-b border-[#1f1f28] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Exact Brand Logo from mmastoreindia.com */}
          <div
            onClick={() => {
              navigateToView('home');
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-3 cursor-pointer group select-none py-2"
          >
            <img
              src="/logo.png"
              alt="MMA Store India Logo"
              className="h-12 sm:h-14 w-auto object-contain filter drop-shadow hover:opacity-90 transition-opacity"
              onError={(e) => {
                // Fallback to high-res header logo if needed
                e.currentTarget.src = "/logo-header.png";
              }}
            />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            <button
              onClick={() => navigateToView('home')}
              className={`px-3.5 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors ${
                activeView === 'home'
                  ? 'text-white bg-[#181822] border border-[#2d2d3c]'
                  : 'text-slate-300 hover:text-white hover:bg-[#14141c]'
              }`}
            >
              Home
            </button>

            <button
              onClick={() => navigateToCategory('all')}
              className={`px-3.5 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors ${
                activeView === 'shop'
                  ? 'text-white bg-[#181822] border border-[#2d2d3c]'
                  : 'text-slate-300 hover:text-white hover:bg-[#14141c]'
              }`}
            >
              Shop All
            </button>

            {/* Fighter Collection Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setFighterDropdownOpen(true)}
              onMouseLeave={() => setFighterDropdownOpen(false)}
            >
              <button
                onClick={() => navigateToCategory('fighter-collection')}
                className="flex items-center gap-1 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-white hover:bg-[#14141c] rounded-lg transition-colors"
              >
                <span>Fighter Collection</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${fighterDropdownOpen ? 'rotate-180 text-red-500' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {fighterDropdownOpen && (
                <div className="absolute top-full left-0 w-72 bg-[#14141c] border border-[#282836] rounded-xl p-2.5 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="text-[10px] font-mono text-slate-400 uppercase px-3 py-1.5 mb-1 border-b border-[#222230] flex items-center justify-between">
                    <span>Signature Athlete Gear</span>
                  </div>
                  <div className="grid grid-cols-1 gap-1">
                    {FIGHTERS.map((f) => (
                      <button
                        key={f.id}
                        onClick={() => {
                          navigateToFighter(f.id);
                          setFighterDropdownOpen(false);
                        }}
                        className="flex items-center justify-between px-3 py-2 text-left text-xs text-slate-200 hover:text-white hover:bg-[#1f1f2c] rounded-lg transition-colors group"
                      >
                        <span className="font-semibold">{f.name}</span>
                        <span className="text-[10px] font-mono text-red-400">
                          {f.nickname}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="mt-2 pt-2 border-t border-[#222230]">
                    <button
                      onClick={() => {
                        navigateToCategory('fighter-collection');
                        setFighterDropdownOpen(false);
                      }}
                      className="w-full py-1.5 px-3 text-xs text-center font-bold text-red-400 hover:text-red-300 hover:bg-red-950/30 rounded-lg transition-colors flex items-center justify-center gap-1"
                    >
                      <span>View All Fighter Lines</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Octagon Customizer */}
            <button
              onClick={() => navigateToView('octagon-studio')}
              className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors ${
                activeView === 'octagon-studio'
                  ? 'bg-red-600/20 text-red-400 border border-red-500/40'
                  : 'text-red-400 hover:text-red-300 hover:bg-red-950/20'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-red-400" />
              <span>Custom Gear</span>
            </button>

            {/* Gym Bulk Portal */}
            <button
              onClick={() => navigateToView('gym-bulk')}
              className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors ${
                activeView === 'gym-bulk'
                  ? 'text-white bg-[#181822] border border-[#2d2d3c]'
                  : 'text-slate-300 hover:text-white hover:bg-[#14141c]'
              }`}
            >
              <Building2 className="w-3.5 h-3.5 text-slate-400" />
              <span>Gym Orders</span>
            </button>

            {/* Size Guide */}
            <button
              onClick={() => setIsSizeCalcOpen(true)}
              className="flex items-center gap-1 px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white hover:bg-[#14141c] rounded-lg transition-colors"
            >
              <Ruler className="w-3.5 h-3.5" />
              <span>Size Guide</span>
            </button>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2 bg-[#161620] hover:bg-[#1f1f2c] text-slate-300 hover:text-white px-3 py-2 rounded-lg border border-[#252535] transition-colors text-xs"
              title="Search products"
            >
              <Search className="w-4 h-4 text-slate-400" />
              <span className="hidden sm:inline font-medium">Search...</span>
            </button>

            {/* Wishlist */}
            <button
              onClick={() => navigateToCategory('all')}
              className="relative p-2.5 text-slate-300 hover:text-red-400 hover:bg-[#161620] rounded-lg transition-colors"
              title="Wishlist"
            >
              <Heart className={`w-5 h-5 ${wishlist.length > 0 ? 'fill-red-500 text-red-500' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-red-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2.5 bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4" />
                {totalItemsCount > 0 && (
                  <span className="absolute -top-2 -right-2.5 bg-white text-black font-mono text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-black shadow">
                    {totalItemsCount}
                  </span>
                )}
              </div>
              <span className="hidden md:inline font-mono">
                {totalItemsCount > 0 ? formatINR(subtotal) : 'Cart'}
              </span>
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className="lg:hidden p-2 text-slate-300 hover:text-white hover:bg-[#161620] rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0e0e14] border-b border-[#222230] px-4 pt-3 pb-6 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                navigateToView('home');
                setMobileMenuOpen(false);
              }}
              className="py-2.5 px-3 text-left font-semibold text-xs bg-[#161620] hover:bg-[#1e1e2c] rounded-lg text-white"
            >
              🏠 Home
            </button>
            <button
              onClick={() => {
                navigateToCategory('all');
                setMobileMenuOpen(false);
              }}
              className="py-2.5 px-3 text-left font-semibold text-xs bg-[#161620] hover:bg-[#1e1e2c] rounded-lg text-white"
            >
              🥊 Shop All Gear
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                navigateToView('octagon-studio');
                setMobileMenuOpen(false);
              }}
              className="py-2.5 px-3 bg-red-600 text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 shadow"
            >
              <Sparkles className="w-4 h-4 text-white" />
              <span>Custom Gear</span>
            </button>

            <button
              onClick={() => {
                navigateToView('gym-bulk');
                setMobileMenuOpen(false);
              }}
              className="py-2.5 px-3 bg-[#161620] text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 border border-[#282838]"
            >
              <Building2 className="w-4 h-4 text-slate-400" />
              <span>Gym Orders</span>
            </button>
          </div>

          <div className="pt-2 border-t border-[#1f1f2a] flex items-center justify-between text-xs text-slate-400 font-mono">
            <button
              onClick={() => {
                setIsSizeCalcOpen(true);
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-1 text-slate-300 hover:text-white"
            >
              <Ruler className="w-3.5 h-3.5" />
              <span>Size Guide</span>
            </button>
            <a
              href="https://wa.me/918112298158"
              target="_blank"
              rel="noreferrer"
              className="text-emerald-400 font-semibold flex items-center gap-1"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>+91 8112298158</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
