import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUI } from '../../context/UIContext';
import {
  ArrowRight,
  Sparkles,
  Truck,
  RotateCcw,
  ShieldCheck,
  Zap,
  ChevronLeft,
  ChevronRight,
  Flame
} from 'lucide-react';

const HERO_SLIDES = [
  {
    id: 'slide-1',
    tag: 'OFFICIAL 2026 COMBAT COLLECTION',
    title: 'BUILT FOR BATTLE.',
    highlight: 'MADE FOR CHAMPIONS.',
    description: 'Tournament-grade 4-way stretch fight shorts, compression rashguards, and custom fight night kits engineered in Meerut for fighters across India.',
    image: 'https://mmastoreindia.com/wp-content/uploads/2026/06/TWM-banners-17-scaled.png',
    badge: 'UFC & BJJ Grade',
    primaryCta: { label: 'Shop All Fightwear', category: 'all' },
    secondaryCta: { label: 'Custom Gear Studio', view: 'octagon-studio' },
    featuredItem: {
      name: 'Jon Jones Signature Shorts',
      price: '₹1,300',
      rating: '4.9 ★ (142 reviews)',
      img: 'https://mmastoreindia.com/wp-content/uploads/2026/07/IMG_8147.jpg'
    }
  },
  {
    id: 'slide-2',
    tag: 'PRO TRAINING RASHGUARDS',
    title: 'ZERO FRICTION.',
    highlight: 'MAXIMUM COMPRESSION.',
    description: '240 GSM high-density poly-elastane engineered for daily tatami mat grinds, No-Gi grappling scrambles, and high-pace sparring.',
    image: 'https://mmastoreindia.com/wp-content/uploads/2026/06/TWM-banners-16-scaled.png',
    badge: 'IBJJF Compliant',
    primaryCta: { label: 'Explore Rashguards', category: 'rashguards' },
    secondaryCta: { label: 'View MMA Shorts', category: 'mma-shorts' },
    featuredItem: {
      name: 'Training Rashguard (Black)',
      price: '₹1,300',
      rating: '4.97 ★ (380 reviews)',
      img: 'https://mmastoreindia.com/wp-content/uploads/2026/06/IMG_3231.jpg'
    }
  },
  {
    id: 'slide-3',
    tag: 'CHAMPIONSHIP TRIBUTE LINES',
    title: 'P4P KINGDOM.',
    highlight: 'DAGSETAN & CHAMA SERIES.',
    description: 'Official tribute fight shorts dedicated to Islam Makhachev, Alex Pereira, Khamzat Chimaev, and Merab Dvalishvili.',
    image: 'https://mmastoreindia.com/wp-content/uploads/2026/06/TWM-banners-18-scaled.png',
    badge: 'Limited Edition',
    primaryCta: { label: 'Fighter Collections', category: 'fighter-collection' },
    secondaryCta: { label: 'Custom Gym Teamwear', view: 'gym-bulk' },
    featuredItem: {
      name: 'Islam Makhachev Custom Shorts',
      price: '₹1,300',
      rating: '4.96 ★ (210 reviews)',
      img: 'https://mmastoreindia.com/wp-content/uploads/2026/07/47F2F46A-1C69-41BD-83DF-BE0B1D45CAC2-2-1-scaled-e1783942365374.jpg'
    }
  }
];

export const HeroBanner = () => {
  const { navigateToCategory, navigateToView } = useUI();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const slide = HERO_SLIDES[currentSlide];

  const handleNext = () => {
    setIsAutoPlay(false);
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setIsAutoPlay(false);
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const quickPills = [
    { label: "🥊 Fighter Collection", cat: "fighter-collection" },
    { label: "🥋 Training Rashguards", cat: "rashguards" },
    { label: "⚡ MMA Fight Shorts", cat: "mma-shorts" },
    { label: "🏆 Walkout Jackets", cat: "fight-night-kits" },
    { label: "✨ Custom Gear", view: "octagon-studio" },
  ];

  return (
    <section
      className="relative bg-[#0a0a0d] border-b border-[#1c1c24] overflow-hidden"
      onMouseEnter={() => setIsAutoPlay(false)}
      onMouseLeave={() => setIsAutoPlay(true)}
    >
      {/* Background with crossfade transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.35, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0 z-0 overflow-hidden"
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0d] via-[#0a0a0d]/60 to-[#0a0a0d]/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0d] via-transparent to-[#0a0a0d]" />
        </motion.div>
      </AnimatePresence>

      {/* Main Interactive Hero Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-16 lg:pb-20">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Animated Copy & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Animated Tag */}
            <motion.div
              key={`tag-${slide.id}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#161620]/90 border border-[#2a2a3a] text-slate-300 text-xs font-mono font-medium shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              <span>{slide.tag}</span>
              <span className="text-slate-600">|</span>
              <span className="text-amber-400 font-bold">{slide.badge}</span>
            </motion.div>

            {/* Animated Main Headline */}
            <motion.div
              key={`title-${slide.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-1"
            >
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tight text-white leading-[0.9]">
                {slide.title}
              </h1>
              <p className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight text-slate-400 leading-[0.9]">
                <span className="text-white underline decoration-red-600 decoration-4 underline-offset-8">
                  {slide.highlight}
                </span>
              </p>
            </motion.div>

            {/* Animated Sub-copy */}
            <motion.p
              key={`desc-${slide.id}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal"
            >
              {slide.description}
            </motion.p>

            {/* Action Buttons with Spring Scaling */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigateToCategory(slide.primaryCta.category)}
                className="w-full sm:w-auto px-8 py-4 bg-red-600 hover:bg-red-500 text-white font-bold text-sm uppercase tracking-wider rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2"
              >
                <span>{slide.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => slide.secondaryCta.view ? navigateToView(slide.secondaryCta.view) : navigateToCategory(slide.secondaryCta.category)}
                className="w-full sm:w-auto px-8 py-4 bg-[#181822] hover:bg-[#222230] text-white font-bold text-sm uppercase tracking-wider rounded-xl border border-[#2e2e3e] hover:border-slate-500 transition-colors flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>{slide.secondaryCta.label}</span>
              </motion.button>
            </motion.div>

            {/* Quick Category Jump Pills */}
            <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-2">
              {quickPills.map((pill, idx) => (
                <motion.button
                  key={idx}
                  whileHover={{ scale: 1.05, backgroundColor: "#20202c" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => pill.view ? navigateToView(pill.view) : navigateToCategory(pill.cat)}
                  className="px-3.5 py-1.5 rounded-lg bg-[#14141c]/90 text-slate-300 hover:text-white border border-[#252535] text-xs font-semibold transition-colors"
                >
                  {pill.label}
                </motion.button>
              ))}
            </div>

          </div>

          {/* Right Column: Interactive Spotlight Card */}
          <div className="lg:col-span-5 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={`card-${slide.id}`}
                initial={{ opacity: 0, x: 30, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -30, scale: 0.95 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative mx-auto max-w-md bg-[#121218] border border-[#262638] rounded-3xl p-5 shadow-2xl overflow-hidden group"
              >
                {/* Header */}
                <div className="flex items-center justify-between pb-3 border-b border-[#1f1f2c]">
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-red-500 animate-bounce" />
                    <span className="text-xs font-mono font-bold uppercase text-white tracking-wider">
                      Featured In This Drop
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                    In Stock
                  </span>
                </div>

                {/* Product Image with Zoom */}
                <div className="relative my-3.5 rounded-2xl overflow-hidden aspect-square bg-[#0b0b0f] border border-[#1f1f2c]">
                  <motion.img
                    src={slide.featuredItem.img}
                    alt={slide.featuredItem.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-mono text-white border border-white/10">
                    Real Photo
                  </div>
                </div>

                {/* Product Info & Action */}
                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold uppercase text-white leading-tight">
                        {slide.featuredItem.name}
                      </h3>
                      <p className="text-xs text-amber-400 font-mono mt-0.5">
                        {slide.featuredItem.rating}
                      </p>
                    </div>
                    <div className="text-right font-mono">
                      <div className="text-lg font-black text-white">{slide.featuredItem.price}</div>
                      <div className="text-[10px] text-emerald-400 font-bold">Free Shipping</div>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => navigateToCategory(slide.primaryCta.category)}
                    className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2 shadow"
                  >
                    <span>View & Buy Item</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </motion.button>
                </div>

              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation Arrows & Dots */}
            <div className="flex items-center justify-center lg:justify-end gap-3 pt-5">
              <button
                onClick={handlePrev}
                className="p-2 rounded-full bg-[#161620] border border-[#252535] text-slate-300 hover:text-white hover:bg-[#20202c] transition-colors"
                title="Previous Slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5">
                {HERO_SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setIsAutoPlay(false);
                      setCurrentSlide(idx);
                    }}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === currentSlide
                        ? 'w-8 bg-red-500'
                        : 'w-2 bg-[#252535] hover:bg-slate-500'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                className="p-2 rounded-full bg-[#161620] border border-[#252535] text-slate-300 hover:text-white hover:bg-[#20202c] transition-colors"
                title="Next Slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* Trust Highlights Strip */}
      <div className="bg-[#0e0e13] border-t border-[#1a1a24] py-4 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-center sm:text-left">
          
          <motion.div
            whileHover={{ y: -2 }}
            className="flex items-center justify-center sm:justify-start gap-3 p-2 cursor-default"
          >
            <div className="p-2.5 rounded-xl bg-[#181824] text-red-500 shrink-0">
              <Truck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white uppercase">Free Express Shipping</div>
              <div className="text-[11px] text-slate-400 font-mono">Orders above ₹999 across India</div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -2 }}
            className="flex items-center justify-center sm:justify-start gap-3 p-2 cursor-default"
          >
            <div className="p-2.5 rounded-xl bg-[#181824] text-amber-400 shrink-0">
              <RotateCcw className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white uppercase">7-Day Size Exchange</div>
              <div className="text-[11px] text-slate-400 font-mono">Hassle-free doorstep pickup</div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -2 }}
            className="flex items-center justify-center sm:justify-start gap-3 p-2 cursor-default"
          >
            <div className="p-2.5 rounded-xl bg-[#181824] text-emerald-400 shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white uppercase">Combat-Grade Ripstop</div>
              <div className="text-[11px] text-slate-400 font-mono">Tested on the mats & in cage</div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -2 }}
            className="flex items-center justify-center sm:justify-start gap-3 p-2 cursor-default"
          >
            <div className="p-2.5 rounded-xl bg-[#181824] text-blue-400 shrink-0">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white uppercase">Made in Meerut, India</div>
              <div className="text-[11px] text-slate-400 font-mono">Direct factory pricing</div>
            </div>
          </motion.div>

        </div>
      </div>

    </section>
  );
};
