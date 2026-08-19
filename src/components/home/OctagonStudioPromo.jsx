import React from 'react';
import { useUI } from '../../context/UIContext';
import { Sparkles, Palette, Shield, ArrowRight, CheckCircle2 } from 'lucide-react';

export const OctagonStudioPromo = () => {
  const { navigateToView } = useUI();

  return (
    <section className="py-16 bg-[#0c0c10] border-b border-[#1c1c24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#14141c] via-[#121218] to-[#161622] border border-[#242434] rounded-3xl p-8 sm:p-12 shadow-xl overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-950/60 border border-red-500/40 text-red-400 text-xs font-mono font-bold uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>OCTAGON CUSTOM GEAR BUILDER</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight leading-none">
                CUSTOM FIGHTWEAR FOR FIGHTERS & ACADEMIES
              </h2>

              <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
                Design 100% custom-sublimated rashguards and fight shorts with your <strong className="text-white">Fighter Name, Gym Logo, and BJJ Rank Belt Sleeves</strong>. 
                Infused deep into high-density 4-way Lycra that never peels or cracks.
              </p>

              {/* Feature Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs font-mono text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Custom Chest & Back Printing</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>IBJJF Rank Belt Sleeve Accents</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>4-Way Stretch Micro-Ripstop</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Single Pieces or Gym Bulk Orders</span>
                </div>
              </div>

              <div className="pt-3 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => navigateToView('octagon-studio')}
                  className="px-8 py-3.5 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95"
                >
                  <Palette className="w-4 h-4" />
                  <span>Launch Customizer Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => navigateToView('gym-bulk')}
                  className="px-6 py-3.5 bg-[#1a1a24] hover:bg-[#222230] text-slate-300 hover:text-white font-bold text-xs uppercase tracking-wider rounded-xl border border-[#2c2c3e] transition-colors flex items-center justify-center gap-2"
                >
                  <Shield className="w-4 h-4 text-slate-400" />
                  <span>Gym Teamwear Pricing</span>
                </button>
              </div>
            </div>

            {/* Right Photo Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#0b0b0f] border border-[#222230] rounded-2xl p-4 shadow-xl">
                <div className="flex items-center justify-between pb-3 border-b border-[#1c1c26]">
                  <span className="text-xs font-mono font-bold text-white uppercase">
                    Custom Sublimation Sample
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                    Real Production Gear
                  </span>
                </div>

                <div className="my-3 aspect-square rounded-xl overflow-hidden bg-[#0e0e14] border border-[#20202c]">
                  <img
                    src="https://mmastoreindia.com/wp-content/uploads/2026/07/D4B9B050-2065-4AA1-8080-7ADC56D034E1.jpg"
                    alt="Custom Sublimation Fightwear"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-slate-300 pt-1">
                  <span>Custom Unit: <strong className="text-white">₹1,300</strong></span>
                  <span className="text-emerald-400 font-bold">Fast Pan-India Dispatch</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
