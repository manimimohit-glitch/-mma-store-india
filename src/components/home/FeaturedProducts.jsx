import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUI } from '../../context/UIContext';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../shop/ProductCard';
import { ArrowRight } from 'lucide-react';

export const FeaturedProducts = () => {
  const { navigateToCategory } = useUI();
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All Best Sellers' },
    { id: 'fighter-collection', label: 'Fighter Collection' },
    { id: 'rashguards', label: 'Rashguards' },
    { id: 'mma-shorts', label: 'MMA Shorts' },
    { id: 'fight-night-kits', label: 'Fight Night Kits' },
  ];

  const displayedProducts = PRODUCTS.filter((p) => {
    if (activeTab === 'all') return p.isFeatured || p.isBestSeller;
    return p.category === activeTab;
  }).slice(0, 8);

  return (
    <section className="py-16 bg-[#0c0c10] border-b border-[#1c1c24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Animated Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6"
        >
          <div>
            <div className="text-xs font-mono font-bold uppercase text-red-500 tracking-widest mb-1.5">
              PRO COMBAT EQUIPMENT
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-tight">
              FEATURED FIGHTWEAR
            </h2>
          </div>

          {/* Clean Segmented Control Tabs with Sliding Pill */}
          <div className="flex items-center gap-1.5 p-1 bg-[#15151e] rounded-xl border border-[#242434] overflow-x-auto relative">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap z-10 ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="featured-tab-pill"
                      className="absolute inset-0 bg-red-600 rounded-lg shadow-sm -z-10"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 4-Column Product Grid with AnimatePresence */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {displayedProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigateToCategory(activeTab === 'all' ? 'all' : activeTab)}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#161620] hover:bg-[#20202c] text-white font-bold text-xs uppercase tracking-wider rounded-xl border border-[#282838] hover:border-slate-500 transition-colors group shadow-md"
          >
            <span>Browse Complete Store Catalog</span>
            <ArrowRight className="w-4 h-4 text-red-500 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
};
