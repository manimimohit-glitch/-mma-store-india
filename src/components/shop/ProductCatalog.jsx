import React, { useState, useMemo } from 'react';
import { useUI } from '../../context/UIContext';
import { PRODUCTS } from '../../data/products';
import { CATEGORIES, FIGHTERS, BELT_RANKS } from '../../data/categories';
import { ProductCard } from './ProductCard';
import {
  Filter,
  SlidersHorizontal,
  X,
  Flame,
  Shield,
  Layers,
  Sparkles,
  ArrowUpDown,
  Search
} from 'lucide-react';

export const ProductCatalog = () => {
  const {
    activeCategory,
    setActiveCategory,
    activeFighter,
    setActiveFighter,
    selectedBeltRank,
    setSelectedBeltRank,
    searchQuery,
    setSearchQuery,
  } = useUI();

  const [sortBy, setSortBy] = useState('featured');
  const [sleeveFilter, setSleeveFilter] = useState('all');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(3000);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filter products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Category filter
      if (activeCategory !== 'all' && product.category !== activeCategory && product.subCategory !== activeCategory) {
        return false;
      }

      // Fighter filter
      if (activeFighter && product.fighterId !== activeFighter) {
        return false;
      }

      // Belt rank filter
      if (selectedBeltRank && product.beltRank !== 'all' && product.beltRank !== selectedBeltRank) {
        return false;
      }

      // Sleeve filter
      if (sleeveFilter !== 'all' && product.sleeve !== sleeveFilter) {
        return false;
      }

      // In stock
      if (inStockOnly && !product.inStock) {
        return false;
      }

      // Price limit
      if (product.price > maxPrice) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const match =
          product.title.toLowerCase().includes(q) ||
          (product.fighterName && product.fighterName.toLowerCase().includes(q)) ||
          product.category.toLowerCase().includes(q) ||
          product.description.toLowerCase().includes(q);
        if (!match) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return 0; // default featured
    });
  }, [
    activeCategory,
    activeFighter,
    selectedBeltRank,
    sleeveFilter,
    inStockOnly,
    maxPrice,
    searchQuery,
    sortBy,
  ]);

  const clearAllFilters = () => {
    setActiveCategory('all');
    setActiveFighter(null);
    setSelectedBeltRank(null);
    setSleeveFilter('all');
    setInStockOnly(false);
    setMaxPrice(3000);
    setSearchQuery('');
  };

  const activeFiltersCount =
    (activeCategory !== 'all' ? 1 : 0) +
    (activeFighter ? 1 : 0) +
    (selectedBeltRank ? 1 : 0) +
    (sleeveFilter !== 'all' ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (maxPrice < 3000 ? 1 : 0) +
    (searchQuery ? 1 : 0);

  const selectedFighterObj = FIGHTERS.find((f) => f.id === activeFighter);
  const selectedCategoryObj = CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <div className="py-10 bg-[#060608] min-h-screen text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Banner / Header */}
        <div className="mb-8 p-6 sm:p-8 bg-gradient-to-r from-[#10101b] via-combat-900 to-[#18101a] border border-combat-700/80 rounded-3xl relative overflow-hidden">
          <div className="absolute inset-0 bg-combat-grid opacity-30 pointer-events-none" />
          <div className="relative z-10 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase text-red-combat">
              <Flame className="w-4 h-4" />
              <span>Full Combat Inventory</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
              {selectedFighterObj
                ? `${selectedFighterObj.name} Collection`
                : selectedCategoryObj?.name || 'All Battle Gear'}
            </h1>
            <p className="text-xs sm:text-sm text-combat-300 max-w-xl">
              {selectedFighterObj
                ? `Official tribute fightwear engineered for ${selectedFighterObj.nickname}.`
                : selectedCategoryObj?.description ||
                  'Filter by champion athlete, rank belt, sleeve length, or price.'}
            </p>
          </div>
        </div>

        {/* Main Grid: Sidebar Filters + Products */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Desktop Left Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 space-y-6 bg-[#0c0c14] border border-combat-700/80 rounded-2xl p-5 sticky top-24">
            
            {/* Header & Clear */}
            <div className="flex items-center justify-between pb-3 border-b border-combat-800">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-white">
                <SlidersHorizontal className="w-4 h-4 text-red-combat" />
                <span>Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
              </div>
              {activeFiltersCount > 0 && (
                <button
                  onClick={clearAllFilters}
                  className="text-xs text-red-400 hover:text-red-300 font-mono underline"
                >
                  Reset
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div className="space-y-2">
              <label className="text-xs font-mono font-bold uppercase text-combat-400 block">
                Category
              </label>
              <div className="space-y-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setActiveFighter(null);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                      activeCategory === cat.id && !activeFighter
                        ? 'bg-red-combat text-white font-bold'
                        : 'text-combat-300 hover:bg-combat-800 hover:text-white'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] opacity-70 font-mono">{cat.count}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Fighter Signature Filter */}
            <div className="space-y-2 pt-3 border-t border-combat-800">
              <label className="text-xs font-mono font-bold uppercase text-gold-metallic block flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" />
                <span>Fighter Signature</span>
              </label>
              <div className="space-y-1">
                {FIGHTERS.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setActiveFighter(activeFighter === f.id ? null : f.id)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between ${
                      activeFighter === f.id
                        ? 'bg-gold-champ text-black font-bold'
                        : 'text-combat-300 hover:bg-combat-800 hover:text-white'
                    }`}
                  >
                    <span className="truncate">{f.name}</span>
                    <span className="text-[10px] font-mono opacity-80">{f.nickname}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Belt Rank Filter (BJJ / IBJJF) */}
            <div className="space-y-2 pt-3 border-t border-combat-800">
              <label className="text-xs font-mono font-bold uppercase text-combat-400 block">
                Ranked Belt Color
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {BELT_RANKS.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setSelectedBeltRank(selectedBeltRank === b.id ? null : b.id)}
                    className={`px-2.5 py-1.5 text-[11px] font-mono rounded-lg border transition-all truncate text-left ${
                      selectedBeltRank === b.id
                        ? 'border-red-combat bg-red-combat/20 text-white font-bold'
                        : 'border-combat-750 bg-combat-850 text-combat-300 hover:text-white'
                    }`}
                  >
                    {b.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Sleeve Filter */}
            <div className="space-y-2 pt-3 border-t border-combat-800">
              <label className="text-xs font-mono font-bold uppercase text-combat-400 block">
                Sleeve Cut
              </label>
              <div className="grid grid-cols-3 gap-1">
                {['all', 'long', 'short'].map((sleeve) => (
                  <button
                    key={sleeve}
                    onClick={() => setSleeveFilter(sleeve)}
                    className={`py-1.5 px-2 text-[11px] font-mono uppercase rounded-lg border transition-colors ${
                      sleeveFilter === sleeve
                        ? 'bg-combat-700 text-white font-bold border-red-500'
                        : 'bg-combat-850 text-combat-400 border-combat-750 hover:text-white'
                    }`}
                  >
                    {sleeve}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="space-y-2 pt-3 border-t border-combat-800 font-mono">
              <div className="flex justify-between text-xs">
                <span className="text-combat-400 uppercase">Max Price:</span>
                <span className="text-white font-bold">₹{maxPrice}</span>
              </div>
              <input
                type="range"
                min={400}
                max={3000}
                step={100}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-red-combat cursor-pointer bg-combat-800"
              />
            </div>

          </aside>

          {/* Right Product Grid Area */}
          <main className="lg:col-span-9 space-y-6">
            
            {/* Top Toolbar: Search + Sort + Mobile Filter Toggle */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-[#0e0e16] border border-combat-700/80 rounded-2xl">
              
              {/* Search Bar Input */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-combat-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by keyword (e.g. Poatan, IBJJF, Black, M)..."
                  className="w-full bg-combat-850 border border-combat-700 text-xs text-white pl-9 pr-3 py-2.5 rounded-xl placeholder-combat-500 focus:outline-none focus:border-red-combat"
                />
              </div>

              {/* Sort selector + Mobile Filter Trigger */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setMobileFilterOpen(prev => !prev)}
                  className="lg:hidden px-3.5 py-2 bg-combat-800 text-white text-xs font-bold rounded-xl border border-combat-700 flex items-center gap-1.5"
                >
                  <Filter className="w-4 h-4 text-red-combat" />
                  <span>Filters ({activeFiltersCount})</span>
                </button>

                <div className="flex items-center gap-1.5 bg-combat-850 border border-combat-700 px-3 py-1.5 rounded-xl text-xs">
                  <ArrowUpDown className="w-3.5 h-3.5 text-combat-400" />
                  <span className="text-combat-400 font-mono hidden sm:inline">Sort:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-transparent text-white text-xs font-semibold focus:outline-none cursor-pointer"
                  >
                    <option value="featured" className="bg-combat-900">Featured</option>
                    <option value="price-low" className="bg-combat-900">Price: Low to High</option>
                    <option value="price-high" className="bg-combat-900">Price: High to Low</option>
                    <option value="rating" className="bg-combat-900">Highest Rated</option>
                    <option value="newest" className="bg-combat-900">New Releases</option>
                  </select>
                </div>
              </div>

            </div>

            {/* Active Filter Tags */}
            {activeFiltersCount > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-[11px] font-mono text-combat-400">Active Filters:</span>
                {activeCategory !== 'all' && (
                  <span className="px-2.5 py-1 bg-combat-800 text-white text-xs rounded-lg flex items-center gap-1">
                    Category: {activeCategory}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setActiveCategory('all')} />
                  </span>
                )}
                {activeFighter && (
                  <span className="px-2.5 py-1 bg-gold-champ/20 text-gold-metallic text-xs rounded-lg border border-gold-champ/40 flex items-center gap-1">
                    Fighter: {selectedFighterObj?.name}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setActiveFighter(null)} />
                  </span>
                )}
                {selectedBeltRank && (
                  <span className="px-2.5 py-1 bg-combat-800 text-white text-xs rounded-lg flex items-center gap-1">
                    Rank: {selectedBeltRank}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedBeltRank(null)} />
                  </span>
                )}
                {sleeveFilter !== 'all' && (
                  <span className="px-2.5 py-1 bg-combat-800 text-white text-xs rounded-lg flex items-center gap-1">
                    Sleeve: {sleeveFilter}
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSleeveFilter('all')} />
                  </span>
                )}
                {searchQuery && (
                  <span className="px-2.5 py-1 bg-combat-800 text-white text-xs rounded-lg flex items-center gap-1">
                    "{searchQuery}"
                    <X className="w-3 h-3 cursor-pointer" onClick={() => setSearchQuery('')} />
                  </span>
                )}
                <button
                  onClick={clearAllFilters}
                  className="text-xs text-red-400 hover:text-red-300 font-mono underline ml-1"
                >
                  Clear All
                </button>
              </div>
            )}

            {/* Results Count */}
            <div className="text-xs font-mono text-combat-400 flex items-center justify-between">
              <span>Showing {filteredProducts.length} Combat Items</span>
              <span className="text-emerald-400 font-semibold">⚡ All-India Express Dispatch</span>
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className="py-16 text-center bg-[#0c0c14] border border-combat-700/80 rounded-2xl p-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-combat-800 text-combat-400 mx-auto flex items-center justify-center">
                  <Shield className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-white uppercase">No Gear Found</h3>
                <p className="text-xs text-combat-400 max-w-sm mx-auto">
                  We couldn't find any combat gear matching your specific filter combinations.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="px-6 py-2.5 bg-red-combat text-white font-bold text-xs rounded-xl uppercase tracking-wider"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

          </main>

        </div>

      </div>
    </div>
  );
};
