import React from 'react';
import { useUI } from '../../context/UIContext';
import { FIGHTERS } from '../../data/categories';
import { ArrowRight, Trophy } from 'lucide-react';

export const FighterVault = () => {
  const { navigateToFighter, navigateToCategory } = useUI();

  return (
    <section className="py-16 bg-[#0a0a0d] border-b border-[#1c1c24] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-amber-400 tracking-widest mb-1.5">
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>OFFICIAL TRIBUTE LINES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-tight">
              FIGHTER SIGNATURE COLLECTION
            </h2>
          </div>
          <button
            onClick={() => navigateToCategory('fighter-collection')}
            className="text-xs font-mono font-bold text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors group"
          >
            <span>View All Collections</span>
            <ArrowRight className="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Fighter Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FIGHTERS.map((fighter) => (
            <div
              key={fighter.id}
              onClick={() => navigateToFighter(fighter.id)}
              className="group bg-[#121218] border border-[#20202c] hover:border-[#3a3a4c] rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between"
            >
              {/* Product Photo */}
              <div className="relative aspect-square bg-[#0a0a0e] overflow-hidden">
                <img
                  src={fighter.image}
                  alt={fighter.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded text-[10px] font-mono font-bold text-amber-400 border border-amber-500/30">
                  {fighter.badge}
                </div>
              </div>

              {/* Info Body */}
              <div className="p-4 sm:p-5 space-y-2.5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base sm:text-lg font-bold uppercase text-white group-hover:text-amber-400 transition-colors leading-tight">
                    {fighter.name}
                  </h3>
                  <p className="text-[11px] font-mono text-slate-400 mt-0.5">
                    {fighter.division}
                  </p>
                  <p className="text-xs text-slate-300 italic mt-2 line-clamp-2">
                    "{fighter.quote}"
                  </p>
                </div>

                <div className="pt-3 border-t border-[#1e1e28] flex items-center justify-between text-xs font-mono font-bold text-slate-300 group-hover:text-white">
                  <span>View Tribute Gear</span>
                  <div className="w-6 h-6 rounded-full bg-[#1c1c28] group-hover:bg-amber-500 group-hover:text-black flex items-center justify-center transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
