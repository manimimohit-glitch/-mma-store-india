import React from 'react';
import { Layers, ShieldCheck, Zap, Sparkles, Droplets, CheckCircle2 } from 'lucide-react';

export const QualityTechSection = () => {
  const specs = [
    {
      icon: Layers,
      title: "4-Way Stretch Micro-Ripstop",
      desc: "Engineered with 92% micro-polyester and 8% high-memory elastane that flexes under heavy wrestling and guard scrambles.",
      badge: "Competition Weight"
    },
    {
      icon: Sparkles,
      title: "High-Definition Dye Sublimation",
      desc: "Molecularly infused inks that become part of the fabric itself. Won't crack, peel, or fade under heavy friction or repeated washings.",
      badge: "Zero-Peel"
    },
    {
      icon: ShieldCheck,
      title: "Reinforced Flatlock Seams",
      desc: "Industrial-grade flatlock stitching lays flat against skin to prevent chafing and irritation during long training sessions.",
      badge: "Anti-Chafe"
    },
    {
      icon: Droplets,
      title: "Moisture-Wicking Dry-Fit",
      desc: "Hydrophobic fibers draw sweat away from the body to keep athletes cool, dry, and lightweight throughout 5-round wars.",
      badge: "Fast-Drying"
    },
    {
      icon: Zap,
      title: "Anti-Slip Silicone Waistband",
      desc: "Integrated rubberized silicone grip hem prevents rashguards from riding up during sparring and ground drills.",
      badge: "Secure Fit"
    },
    {
      icon: CheckCircle2,
      title: "Crafted in Meerut, India",
      desc: "Manufactured in India's sports goods capital, combining heritage sports manufacturing with modern sublimation technology.",
      badge: "Made in India"
    }
  ];

  return (
    <section className="py-16 bg-[#0c0c10] border-t border-combat-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div className="text-xs font-mono font-bold uppercase text-red-500 tracking-widest">
            ENGINEERED IN INDIA
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold uppercase text-white tracking-tight">
            Built for Heavy Combat
          </h2>
          <p className="text-xs sm:text-sm text-combat-400">
            Every piece of fightwear is designed to endure daily sparring on abrasive tatami mats and in the cage.
          </p>
        </div>

        {/* Spec Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specs.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#121218] border border-combat-750 hover:border-combat-600 transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-combat-800 text-red-500">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-slate-300 bg-[#1a1a24] px-2 py-0.5 rounded border border-[#2d2d3c]">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white uppercase">
                  {item.title}
                </h3>

                <p className="text-xs text-combat-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
