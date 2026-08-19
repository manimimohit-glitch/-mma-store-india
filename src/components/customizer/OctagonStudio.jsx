import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import {
  Sparkles,
  Palette,
  Type,
  Shield,
  Layers,
  ShoppingBag,
  MessageCircle,
  CheckCircle2,
  Sliders,
  Award
} from 'lucide-react';
import { formatINR, generateWhatsAppLink } from '../../utils/formatters';

const GEAR_TYPES = [
  {
    id: 'fight-shorts',
    name: 'Custom MMA Fight Shorts',
    price: 1300,
    icon: Shield,
    frontImage: "https://mmastoreindia.com/wp-content/uploads/2026/07/D4B9B050-2065-4AA1-8080-7ADC56D034E1.jpg",
    backImage: "https://mmastoreindia.com/wp-content/uploads/2026/07/IMG_1447.jpg"
  },
  {
    id: 'rashguard-long',
    name: 'Custom Long Sleeve Rashguard',
    price: 1300,
    icon: Layers,
    frontImage: "https://mmastoreindia.com/wp-content/uploads/2026/06/IMG_3231.jpg",
    backImage: "https://mmastoreindia.com/wp-content/uploads/2026/06/IMG_3222.jpg"
  },
  {
    id: 'walkout-tee',
    name: 'Custom Walkout T-Shirt',
    price: 899,
    icon: Award,
    frontImage: "https://mmastoreindia.com/wp-content/uploads/2026/07/IMG_1449-2.jpg",
    backImage: "https://mmastoreindia.com/wp-content/uploads/2026/07/IMG_1447-2.jpg"
  },
  {
    id: 'walkout-jacket',
    name: 'Custom Podium Walkout Jacket',
    price: 2199,
    icon: Award,
    frontImage: "https://mmastoreindia.com/wp-content/uploads/2026/07/IMG_1048.jpg",
    backImage: "https://mmastoreindia.com/wp-content/uploads/2026/07/IMG_1043.jpg"
  },
];

const THEMES = [
  { id: 'stealth-black', name: 'Stealth Black / White' },
  { id: 'crimson-red', name: 'Bloodline Red / Black' },
  { id: 'gold-champ', name: 'Championship Gold' },
  { id: 'emerald-dagestan', name: 'Emerald Dagestan' },
  { id: 'brazil-blue', name: 'Favela Blue / Yellow' },
];

const BELT_ACCENTS = [
  { id: 'none', name: 'Standard (No Belt Rank)', color: '#000000' },
  { id: 'white', name: 'White Belt Rank', color: '#ffffff' },
  { id: 'blue', name: 'Blue Belt Rank', color: '#2563eb' },
  { id: 'purple', name: 'Purple Belt Rank', color: '#9333ea' },
  { id: 'brown', name: 'Brown Belt Rank', color: '#78350f' },
  { id: 'black', name: 'Black Belt Rank', color: '#dc2626' },
];

const SIZES = ['S', 'M', 'L', 'XL', '2XL', '3XL'];

export const OctagonStudio = () => {
  const { addToCart } = useCart();
  const { setIsCartOpen } = useUI();

  const [selectedGear, setSelectedGear] = useState(GEAR_TYPES[0]);
  const [selectedTheme, setSelectedTheme] = useState(THEMES[0]);
  const [selectedRank, setSelectedRank] = useState(BELT_ACCENTS[0]);
  const [fighterName, setFighterName] = useState('SHARMA');
  const [gymName, setGymName] = useState('ALPHA MMA INDIA');
  const [tagline, setTagline] = useState('BUILT FOR BATTLE');
  const [selectedSize, setSelectedSize] = useState('L');
  const [viewAngle, setViewAngle] = useState('front'); // 'front' or 'back'
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    const customProduct = {
      id: `custom-${Date.now()}`,
      title: `Custom ${selectedGear.name} (${fighterName || 'Athlete'})`,
      price: selectedGear.price,
      originalPrice: selectedGear.price + 500,
      images: [
        selectedGear.frontImage,
        selectedGear.backImage,
      ],
      badge: "Custom Sublimation",
      category: "custom",
      description: `Custom Sublimated Gear for ${fighterName || 'Athlete'}. Gym: ${gymName || 'N/A'}. Theme: ${selectedTheme.name}. Rank Accent: ${selectedRank.name}. Size: ${selectedSize}.`,
    };

    addToCart(customProduct, selectedSize, selectedTheme.name, 1);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      setIsCartOpen(true);
    }, 600);
  };

  const handleWhatsAppOrder = () => {
    const link = generateWhatsAppLink({
      type: 'custom_gear',
      customDesign: {
        gearType: selectedGear.name,
        theme: selectedTheme.name,
        rankBelt: selectedRank.name,
        fighterName: fighterName,
        gymName: gymName,
        size: selectedSize,
        price: selectedGear.price,
      },
      customer: {
        name: fighterName || 'Combat Athlete',
      }
    });
    window.open(link, '_blank');
  };

  return (
    <div className="py-10 bg-[#0a0a0e] min-h-screen text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Studio Banner */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-950/60 border border-amber-500/40 text-amber-400 text-xs font-mono font-bold uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Octagon Customizer</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            Custom Fightwear Studio
          </h1>
          <p className="text-xs sm:text-sm text-combat-400">
            Personalize tournament-grade rashguards, fight shorts, and walkout apparel with your fighter name, academy branding, and belt rank.
          </p>
        </div>

        {/* Studio Workspace: 2-Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Real Product Mockup with Live Text Overlay */}
          <div className="lg:col-span-6 sticky top-24 space-y-4">
            <div className="bg-[#121218] border border-combat-700 rounded-3xl p-6 sm:p-8 shadow-xl relative flex flex-col items-center justify-center">
              
              {/* Top View Toggle */}
              <div className="w-full flex items-center justify-between pb-4 mb-4 border-b border-combat-750">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="text-xs font-mono font-bold uppercase text-white tracking-wider">
                    {selectedGear.name}
                  </span>
                </div>
                <div className="flex gap-1 bg-combat-850 p-1 rounded-lg border border-combat-700">
                  <button
                    onClick={() => setViewAngle('front')}
                    className={`px-3 py-1 text-xs font-mono font-bold rounded ${
                      viewAngle === 'front' ? 'bg-red-600 text-white' : 'text-combat-400 hover:text-white'
                    }`}
                  >
                    Front View
                  </button>
                  <button
                    onClick={() => setViewAngle('back')}
                    className={`px-3 py-1 text-xs font-mono font-bold rounded ${
                      viewAngle === 'back' ? 'bg-red-600 text-white' : 'text-combat-400 hover:text-white'
                    }`}
                  >
                    Back View
                  </button>
                </div>
              </div>

              {/* Mockup Container with Real Photo */}
              <div className="relative w-full max-w-sm aspect-square rounded-2xl overflow-hidden bg-combat-950 border border-combat-700 shadow-2xl">
                <img
                  src={viewAngle === 'front' ? selectedGear.frontImage : selectedGear.backImage}
                  alt={selectedGear.name}
                  className="w-full h-full object-cover"
                />

                {/* Sublimation Overlay Badge */}
                <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-3 py-1 rounded-lg border border-white/20 text-left space-y-0.5">
                  <div className="text-[9px] font-mono text-combat-400 uppercase">
                    Custom Print Preview
                  </div>
                  <div className="text-xs font-bold font-mono text-white">
                    {viewAngle === 'front' ? (gymName || 'YOUR GYM NAME') : (fighterName || 'ATHLETE NAME')}
                  </div>
                </div>

                {/* Rank Belt Sleeve Accent Badge */}
                {selectedRank.id !== 'none' && (
                  <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/20 text-[10px] font-mono text-white flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-white/40 shrink-0"
                      style={{ backgroundColor: selectedRank.color }}
                    />
                    <span>{selectedRank.name}</span>
                  </div>
                )}

                <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-mono text-combat-300">
                  Size: <strong>{selectedSize}</strong>
                </div>
              </div>

              {/* Price & Delivery */}
              <div className="w-full flex items-center justify-between pt-4 mt-4 border-t border-combat-750 font-mono text-xs">
                <div>
                  <span className="text-combat-400">Custom Price: </span>
                  <span className="text-lg font-bold text-white">{formatINR(selectedGear.price)}</span>
                </div>
                <span className="text-emerald-400 font-semibold">Free Shipping Across India</span>
              </div>

            </div>
          </div>

          {/* Right Column: Customizer Controls */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Step 1: Gear Selection */}
            <div className="p-6 bg-[#121218] border border-combat-700 rounded-2xl space-y-3">
              <label className="text-xs font-mono font-bold uppercase text-red-400 block flex items-center gap-1.5">
                <Sliders className="w-4 h-4" />
                <span>1. Select Gear Model</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {GEAR_TYPES.map((gear) => {
                  const Icon = gear.icon;
                  return (
                    <button
                      key={gear.id}
                      onClick={() => setSelectedGear(gear)}
                      className={`p-3.5 rounded-xl border text-left transition-all flex items-start justify-between ${
                        selectedGear.id === gear.id
                          ? 'border-red-600 bg-red-950/30 text-white font-bold'
                          : 'border-combat-750 bg-combat-850 text-combat-300 hover:text-white hover:bg-combat-750'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-xs">
                          <Icon className="w-4 h-4 text-red-500" />
                          <span>{gear.name}</span>
                        </div>
                        <div className="text-xs font-mono font-bold text-white">
                          {formatINR(gear.price)}
                        </div>
                      </div>
                      {selectedGear.id === gear.id && (
                        <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Custom Text Fields */}
            <div className="p-6 bg-[#121218] border border-combat-700 rounded-2xl space-y-4">
              <label className="text-xs font-mono font-bold uppercase text-amber-400 block flex items-center gap-1.5">
                <Type className="w-4 h-4" />
                <span>2. Fighter & Gym Personalization</span>
              </label>
              
              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-mono text-combat-300 block mb-1 font-semibold">
                    Fighter Name (Printed on Back):
                  </label>
                  <input
                    type="text"
                    maxLength={16}
                    value={fighterName}
                    onChange={(e) => setFighterName(e.target.value.toUpperCase())}
                    placeholder="e.g. SHARMA, PEREIRA, RAJPUT"
                    className="w-full bg-combat-850 border border-combat-700 px-3.5 py-2.5 rounded-xl text-white font-mono uppercase focus:outline-none focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="font-mono text-combat-300 block mb-1 font-semibold">
                    Gym / Team Name (Printed on Chest/Waist):
                  </label>
                  <input
                    type="text"
                    maxLength={24}
                    value={gymName}
                    onChange={(e) => setGymName(e.target.value.toUpperCase())}
                    placeholder="e.g. ALPHA COMBAT GYM"
                    className="w-full bg-combat-850 border border-combat-700 px-3.5 py-2.5 rounded-xl text-white font-mono uppercase focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>
            </div>

            {/* Step 3: Belt Rank Accent & Size */}
            <div className="p-6 bg-[#121218] border border-combat-700 rounded-2xl space-y-4">
              <label className="text-xs font-mono font-bold uppercase text-combat-300 block flex items-center gap-1.5">
                <Palette className="w-4 h-4 text-emerald-400" />
                <span>3. Belt Rank Sleeve & Size</span>
              </label>

              {/* Belt Rank */}
              <div className="space-y-2">
                <span className="text-xs text-combat-400 font-mono">BJJ Belt Rank Accent:</span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {BELT_ACCENTS.map((rank) => (
                    <button
                      key={rank.id}
                      onClick={() => setSelectedRank(rank)}
                      className={`p-2.5 rounded-xl border text-xs font-semibold text-left transition-all flex items-center gap-2 ${
                        selectedRank.id === rank.id
                          ? 'border-amber-500 bg-amber-950/30 text-white font-bold'
                          : 'border-combat-750 bg-combat-850 text-combat-300 hover:text-white'
                      }`}
                    >
                      {rank.color !== '#000000' && (
                        <span
                          className="w-3 h-3 rounded-full shrink-0 border border-white/30"
                          style={{ backgroundColor: rank.color }}
                        />
                      )}
                      <span className="truncate">{rank.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div className="space-y-2 pt-2 border-t border-combat-750">
                <span className="text-xs text-combat-400 font-mono">Select Size:</span>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-2 px-4 rounded-xl text-xs font-mono font-bold border transition-all ${
                        selectedSize === size
                          ? 'bg-red-600 text-white border-red-600'
                          : 'bg-combat-850 text-combat-300 border-combat-750 hover:text-white'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              <button
                onClick={handleAddToCart}
                disabled={isAdded}
                className="w-full py-4 bg-red-600 hover:bg-red-500 text-white font-bold text-sm uppercase tracking-wider rounded-2xl shadow-lg flex items-center justify-center gap-2 transition-all active:scale-98"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>
                  {isAdded
                    ? 'Added to Bag!'
                    : `Add Custom Gear to Bag • ${formatINR(selectedGear.price)}`}
                </span>
              </button>

              <button
                onClick={handleWhatsAppOrder}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order Custom Design via WhatsApp</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
