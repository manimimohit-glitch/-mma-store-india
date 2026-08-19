import React from 'react';
import { TESTIMONIALS } from '../../data/testimonials';
import { Star, ShieldCheck, MapPin } from 'lucide-react';

export const Testimonials = () => {
  return (
    <section className="py-16 bg-[#0c0c10] border-b border-[#1c1c24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div className="text-xs font-mono font-bold uppercase text-amber-400 tracking-widest">
            VERIFIED ATHLETE FEEDBACK
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-tight">
            WHAT FIGHTERS SAY
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Real reviews from practitioners, coaches, and gym owners across India.
          </p>
        </div>

        {/* 3-Column Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="p-6 rounded-2xl bg-[#121218] border border-[#20202c] hover:border-[#38384a] transition-all flex flex-col justify-between space-y-4 shadow-sm"
            >
              <div className="space-y-3">
                {/* Stars & Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-amber-400 gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/40 px-2 py-0.5 rounded flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    Verified Buyer
                  </span>
                </div>

                {/* Comment */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                  "{t.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-[#1e1e28] flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-[#282838]"
                />
                <div>
                  <h4 className="text-xs font-bold text-white leading-tight">
                    {t.name}
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    {t.title}
                  </p>
                  <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-red-500" />
                    <span>{t.location}</span>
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
