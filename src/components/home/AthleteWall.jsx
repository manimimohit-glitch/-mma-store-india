import React from 'react';
import { Shield } from 'lucide-react';

const InstagramIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const AthleteWall = () => {
  const posts = [
    {
      athlete: "Combat Training Camp",
      discipline: "Sparring & Padwork Sessions",
      gear: "Training Rashguard & Fight Shorts",
      image: "https://mmastoreindia.com/wp-content/uploads/2026/06/Muay-Thai-gear-MSM-FIGHT-SHOP-on-Instagram_-Both-Locations-open-today-from-11-to-6_30pm_-Check-out-all-the-cool-swag-in-stock-msmfightshop-fightshop-coachinggear-e1781259553989.jpeg",
      caption: "Real fight gear tested under heavy sparring and pad sessions."
    },
    {
      athlete: "Team MMA India",
      discipline: "Competition Fight Squad",
      gear: "Adrenaline Fight Shorts & Jackets",
      image: "https://mmastoreindia.com/wp-content/uploads/2026/06/out-side-try-this-e1781260688630.jpeg",
      caption: "Fighters equipped with MMA Store India official walkout apparel."
    },
    {
      athlete: "No-Gi Grappling & Wrestling",
      discipline: "BJJ & Wrestling Academy",
      gear: "Training Rashguard (Black)",
      image: "https://mmastoreindia.com/wp-content/uploads/2026/06/download-13-e1781260162794.jpeg",
      caption: "Daily mat grinds with 4-way stretch tear-resistant compression gear."
    },
    {
      athlete: "Custom Gym Squad",
      discipline: "MMA Fight Club",
      gear: "Champions Walkout Tees & Shorts",
      image: "https://mmastoreindia.com/wp-content/uploads/2026/06/IMG_2146-scaled.jpg",
      caption: "Full customized sublimation fight kits delivered across India."
    }
  ];

  return (
    <section className="py-16 bg-[#0a0a0d] border-b border-[#1c1c24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="text-xs font-mono font-bold uppercase text-red-500 tracking-widest mb-1.5">
              TESTED IN BATTLE
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-tight">
              ATHLETES IN ACTION
            </h2>
          </div>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noreferrer"
            className="text-xs font-mono font-bold text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors group"
          >
            <InstagramIcon className="w-4 h-4 text-pink-500" />
            <span>Follow @mmastoreindia</span>
          </a>
        </div>

        {/* Mosaic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map((post, i) => (
            <div
              key={i}
              className="group bg-[#121218] border border-[#20202c] hover:border-slate-500 rounded-2xl overflow-hidden shadow-lg flex flex-col justify-between transition-all duration-300"
            >
              <div className="relative aspect-square overflow-hidden bg-[#0c0c10]">
                <img
                  src={post.image}
                  alt={post.athlete}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-mono text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  <span>Real Combat Gear</span>
                </div>
              </div>

              <div className="p-4 sm:p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white leading-tight">
                    {post.athlete}
                  </h3>
                  <p className="text-[11px] font-mono text-amber-400 mt-0.5">
                    {post.discipline}
                  </p>
                  <p className="text-xs text-slate-300 mt-2 line-clamp-2">
                    {post.caption}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#1e1e28] text-[10px] font-mono text-slate-400">
                  Featured: <span className="text-white font-semibold">{post.gear}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
