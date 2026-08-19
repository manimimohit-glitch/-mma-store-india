import React, { useState, useEffect, useRef } from 'react';
import { useUI } from '../../context/UIContext';
import { PRODUCTS } from '../../data/products';
import { FIGHTERS } from '../../data/categories';
import { Search, X, Flame, ArrowRight, ShieldCheck, Tag } from 'lucide-react';
import { formatINR } from '../../utils/formatters';

export const QuickSearchModal = () => {
  const { isSearchOpen, setIsSearchOpen, openQuickView, navigateToFighter, navigateToCategory } = useUI();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const filteredProducts = PRODUCTS.filter((p) => {
    if (!query.trim()) return false;
    const q = query.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      (p.fighterName && p.fighterName.toLowerCase().includes(q)) ||
      p.category.toLowerCase().includes(q) ||
      (p.badge && p.badge.toLowerCase().includes(q)) ||
      p.description.toLowerCase().includes(q)
    );
  });

  const matchingFighters = FIGHTERS.filter((f) => {
    if (!query.trim()) return false;
    const q = query.toLowerCase();
    return f.name.toLowerCase().includes(q) || f.nickname.toLowerCase().includes(q);
  });

  const popularTags = [
    "Poatan Shorts", "Do Bronx Rashguard", "Islam Makhachev", "Zenith Walkout", "IBJJF Ranked", "16oz Gloves"
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-150">
      <div
        className="w-full max-w-2xl bg-[#0d0d14] border border-combat-700 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center px-4 py-3.5 border-b border-combat-700/80 bg-[#11111a]">
          <Search className="w-5 h-5 text-red-combat mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search fighter gear, rashguards, shorts, walkout kits..."
            className="w-full bg-transparent text-white text-base placeholder-combat-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-combat-400 hover:text-white rounded-md mr-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="px-2 py-1 bg-combat-800 text-combat-300 hover:text-white rounded text-xs font-mono"
          >
            ESC
          </button>
        </div>

        {/* Quick Tag Pills */}
        <div className="px-4 py-2.5 bg-combat-900 border-b border-combat-800 flex items-center gap-2 overflow-x-auto text-xs">
          <span className="text-combat-400 font-mono text-[11px] shrink-0 flex items-center gap-1">
            <Tag className="w-3 h-3 text-gold-metallic" /> Popular:
          </span>
          {popularTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="px-2.5 py-1 rounded-full bg-combat-800 hover:bg-combat-700 text-combat-200 hover:text-white transition-colors shrink-0 text-xs"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Search Results Area */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {/* If no query entered */}
          {!query.trim() && (
            <div className="py-6 text-center text-combat-400 space-y-3">
              <Flame className="w-8 h-8 text-red-combat/60 mx-auto animate-pulse" />
              <p className="text-sm font-medium">Type any fighter, gear type, or size to search immediately.</p>
              <div className="flex flex-wrap justify-center gap-2 max-w-md mx-auto pt-2">
                <button
                  onClick={() => {
                    navigateToCategory('fighter-collection');
                    setIsSearchOpen(false);
                  }}
                  className="text-xs px-3 py-1.5 bg-combat-800 rounded-lg text-combat-200 hover:text-white"
                >
                  ⚡ Browse Fighter Collections
                </button>
                <button
                  onClick={() => {
                    navigateToCategory('rashguards');
                    setIsSearchOpen(false);
                  }}
                  className="text-xs px-3 py-1.5 bg-combat-800 rounded-lg text-combat-200 hover:text-white"
                >
                  🥋 Ranked Rashguards
                </button>
              </div>
            </div>
          )}

          {/* Matching Fighter Signature Collections */}
          {matchingFighters.length > 0 && (
            <div>
              <div className="text-[11px] font-mono uppercase text-gold-metallic tracking-wider mb-2 font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Matching Fighter Lines</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {matchingFighters.map((f) => (
                  <div
                    key={f.id}
                    onClick={() => {
                      navigateToFighter(f.id);
                      setIsSearchOpen(false);
                    }}
                    className="flex items-center gap-3 p-2.5 bg-combat-850 hover:bg-combat-750 border border-combat-700 rounded-xl cursor-pointer transition-all group"
                  >
                    <img
                      src={f.image}
                      alt={f.name}
                      className="w-10 h-10 rounded-lg object-cover border border-combat-600"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-white group-hover:text-gold-metallic truncate">
                        {f.name}
                      </div>
                      <div className="text-[10px] text-combat-400 font-mono">
                        {f.division}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-combat-500 group-hover:text-white transition-transform group-hover:translate-x-1" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Matching Products */}
          {query.trim() && (
            <div>
              <div className="text-[11px] font-mono uppercase text-combat-400 tracking-wider mb-2 font-bold">
                Products ({filteredProducts.length})
              </div>

              {filteredProducts.length === 0 ? (
                <div className="py-8 text-center text-combat-400 text-sm">
                  No matching combat gear found for "{query}". Try checking our full catalog!
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => {
                        openQuickView(product);
                        setIsSearchOpen(false);
                      }}
                      className="flex items-center gap-3.5 p-2.5 bg-combat-850 hover:bg-combat-800 border border-combat-700/60 rounded-xl cursor-pointer transition-all group"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        className="w-14 h-14 object-cover rounded-lg bg-combat-900 border border-combat-700 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-white group-hover:text-red-combat transition-colors truncate">
                            {product.title}
                          </span>
                          {product.badge && (
                            <span className="text-[9px] bg-red-combat/20 text-red-400 font-mono px-1.5 py-0.2 rounded border border-red-500/30">
                              {product.badge}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-3 mt-1 text-xs">
                          <span className="font-mono font-bold text-white">
                            {formatINR(product.price)}
                          </span>
                          <span className="text-combat-400 line-through text-[11px]">
                            {formatINR(product.originalPrice)}
                          </span>
                          <span className="text-emerald-400 text-[10px] font-semibold">
                            In Stock
                          </span>
                        </div>
                      </div>
                      <button className="px-2.5 py-1 text-xs bg-red-combat/20 hover:bg-red-combat text-red-300 hover:text-white rounded-lg transition-colors shrink-0 font-medium">
                        View
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
