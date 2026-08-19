import React from 'react';
import { motion } from 'framer-motion';
import { useUI } from '../../context/UIContext';
import { CATEGORIES } from '../../data/categories';
import { ArrowRight } from 'lucide-react';

export const CategoryGrid = () => {
  const { navigateToCategory } = useUI();
  const displayCategories = CATEGORIES.filter((c) => c.id !== 'all');

  return (
    <section className="py-16 bg-[#0a0a0d] border-b border-[#1c1c24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4"
        >
          <div>
            <div className="text-xs font-mono font-bold uppercase text-red-500 tracking-widest mb-1.5">
              EXPLORE COLLECTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-tight">
              SHOP BY CATEGORY
            </h2>
          </div>
          <motion.button
            whileHover={{ x: 3 }}
            onClick={() => navigateToCategory('all')}
            className="text-xs font-mono font-bold text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors group"
          >
            <span>View Full Inventory</span>
            <ArrowRight className="w-4 h-4 text-red-500 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>

        {/* High-End Category Grid with Staggered Scroll Animation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayCategories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              onClick={() => navigateToCategory(cat.id)}
              className="group relative h-[380px] rounded-2xl overflow-hidden cursor-pointer border border-[#20202c] hover:border-slate-500 transition-colors shadow-lg flex flex-col justify-end p-6"
            >
              {/* Background Photo with smooth zoom */}
              <div className="absolute inset-0 z-0 overflow-hidden bg-[#121218]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover object-center img-zoom opacity-60 group-hover:opacity-80 transition-opacity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c10] via-[#0c0c10]/40 to-transparent" />
              </div>

              {/* Content on Bottom */}
              <div className="relative z-10 space-y-2">
                <span className="text-[10px] font-mono font-bold uppercase bg-black/70 backdrop-blur-md text-slate-300 px-2.5 py-1 rounded-md border border-white/10 inline-block">
                  {cat.count} Products
                </span>

                <h3 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wide group-hover:text-red-400 transition-colors">
                  {cat.name}
                </h3>

                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>

                <div className="pt-2 flex items-center gap-1.5 text-xs font-mono font-bold text-white group-hover:text-red-400 transition-colors">
                  <span>Shop Collection</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform text-red-500" />
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
