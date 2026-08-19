import React, { useState } from 'react';
import { useUI } from '../../context/UIContext';
import { useCart } from '../../context/CartContext';
import {
  X,
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  ShoppingBag,
  Heart,
  MessageCircle,
  Sparkles,
  Ruler,
  Check,
  Layers,
  MapPin
} from 'lucide-react';
import { formatINR, generateWhatsAppLink } from '../../utils/formatters';

export const ProductQuickView = () => {
  const { quickViewProduct, closeQuickView, setIsSizeCalcOpen } = useUI();
  const { addToCart, toggleWishlist, isWishlisted, setIsCartOpen } = useCart();

  if (!quickViewProduct) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(
    quickViewProduct.sizes ? quickViewProduct.sizes[0] : 'M'
  );
  const [selectedColor, setSelectedColor] = useState(
    quickViewProduct.colors ? quickViewProduct.colors[0] : 'Standard'
  );
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState('');
  const [pincodeChecked, setPincodeChecked] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const images = quickViewProduct.images || [quickViewProduct.image];

  const handleAddToCart = () => {
    addToCart(quickViewProduct, selectedSize, selectedColor, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      closeQuickView();
      setIsCartOpen(true);
    }, 600);
  };

  const handleWhatsAppBuyNow = () => {
    const link = generateWhatsAppLink({
      type: 'order',
      items: [
        {
          ...quickViewProduct,
          selectedSize,
          selectedColor,
          quantity,
        }
      ],
      total: quickViewProduct.price * quantity,
    });
    window.open(link, '_blank');
  };

  const checkPincode = (e) => {
    e.preventDefault();
    if (pincode.length >= 6) {
      setPincodeChecked(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-4xl bg-[#0d0d16] border border-combat-700 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={closeQuickView}
          className="absolute top-4 right-4 z-20 p-2 text-combat-400 hover:text-white bg-combat-900/80 hover:bg-combat-800 rounded-full border border-combat-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Left Column: Image Gallery */}
          <div className="p-6 bg-[#08080d] flex flex-col justify-between border-b md:border-b-0 md:border-r border-combat-800">
            <div className="relative aspect-square rounded-xl overflow-hidden bg-combat-950 border border-combat-700/80">
              <img
                src={images[activeImageIndex] || images[0]}
                alt={quickViewProduct.title}
                className="w-full h-full object-cover transition-all duration-300"
              />
              {quickViewProduct.badge && (
                <span className="absolute top-3 left-3 bg-red-combat text-white text-xs font-mono font-bold px-2.5 py-1 rounded shadow-neon-red">
                  {quickViewProduct.badge}
                </span>
              )}
            </div>

            {/* Thumbnail switcher */}
            {images.length > 1 && (
              <div className="flex gap-2.5 mt-4 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                      activeImageIndex === idx
                        ? 'border-red-combat shadow-neon-red'
                        : 'border-combat-700 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Quality trust badges */}
            <div className="grid grid-cols-3 gap-2 mt-6 pt-4 border-t border-combat-800 text-[11px] text-combat-400 font-mono text-center">
              <div className="p-2 bg-combat-900 rounded-lg border border-combat-800">
                <ShieldCheck className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                <span>Anti-Tear</span>
              </div>
              <div className="p-2 bg-combat-900 rounded-lg border border-combat-800">
                <Layers className="w-4 h-4 text-cyan-neon mx-auto mb-1" />
                <span>4-Way Flex</span>
              </div>
              <div className="p-2 bg-combat-900 rounded-lg border border-combat-800">
                <RotateCcw className="w-4 h-4 text-gold-metallic mx-auto mb-1" />
                <span>7-Day Swap</span>
              </div>
            </div>
          </div>

          {/* Right Column: Details & Actions */}
          <div className="p-6 flex flex-col justify-between space-y-5 max-h-[85vh] overflow-y-auto">
            
            {/* Header info */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-amber-400 text-xs">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="font-mono font-bold text-white text-xs">{quickViewProduct.rating}</span>
                  <span className="text-combat-400">({quickViewProduct.reviewsCount} fighter reviews)</span>
                </div>
                <button
                  onClick={() => toggleWishlist(quickViewProduct.id)}
                  className="text-combat-400 hover:text-red-combat transition-colors"
                >
                  <Heart className={`w-5 h-5 ${isWishlisted(quickViewProduct.id) ? 'fill-red-combat text-red-combat' : ''}`} />
                </button>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold uppercase text-white tracking-wide leading-tight">
                {quickViewProduct.title}
              </h2>

              {/* Price & Savings */}
              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-2xl sm:text-3xl font-mono font-black text-white">
                  {formatINR(quickViewProduct.price)}
                </span>
                {quickViewProduct.originalPrice && (
                  <span className="text-sm text-combat-400 line-through font-mono">
                    {formatINR(quickViewProduct.originalPrice)}
                  </span>
                )}
                <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded">
                  In Stock & Ready to Ship
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs text-combat-300 leading-relaxed">
              {quickViewProduct.description}
            </p>

            {/* Color Selector */}
            {quickViewProduct.colors && (
              <div className="space-y-2">
                <label className="text-xs font-mono font-bold uppercase text-combat-300">
                  Color / Theme: <span className="text-white font-normal">{selectedColor}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedColor(c)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all ${
                        selectedColor === c
                          ? 'border-red-combat bg-red-combat/20 text-white font-bold'
                          : 'border-combat-700 bg-combat-850 text-combat-300 hover:text-white'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector + Size Guide Link */}
            {quickViewProduct.sizes && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-mono font-bold uppercase text-combat-300">
                    Select Size: <span className="text-white font-normal">{selectedSize}</span>
                  </label>
                  <button
                    onClick={() => setIsSizeCalcOpen(true)}
                    className="text-xs text-gold-metallic hover:underline flex items-center gap-1 font-mono"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>Fit Calculator</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`min-w-[44px] py-2 px-3 text-xs font-mono font-bold rounded-lg border transition-all ${
                        selectedSize === s
                          ? 'border-red-combat bg-red-combat text-white shadow-neon-red'
                          : 'border-combat-700 bg-combat-850 text-combat-300 hover:text-white hover:bg-combat-750'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Indian Pincode Check */}
            <div className="p-3 bg-combat-900 rounded-xl border border-combat-800">
              <form onSubmit={checkPincode} className="flex gap-2 items-center">
                <MapPin className="w-4 h-4 text-red-combat shrink-0" />
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-digit Pincode (e.g. 110001)"
                  className="bg-transparent text-xs text-white placeholder-combat-500 focus:outline-none flex-1 font-mono"
                />
                <button
                  type="submit"
                  className="px-3 py-1 bg-combat-800 hover:bg-combat-700 text-combat-200 text-xs font-bold rounded border border-combat-700"
                >
                  Check
                </button>
              </form>
              {pincodeChecked && (
                <p className="text-[11px] text-emerald-400 font-mono mt-2 flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5" />
                  <span>Express Dispatch available to {pincode}! Delivery in 2-3 days.</span>
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 pt-2">
              <button
                onClick={handleAddToCart}
                disabled={isAdded}
                className="w-full py-3.5 bg-gradient-to-r from-red-combat to-red-dark hover:from-red-neon hover:to-red-combat text-white font-bold text-sm uppercase tracking-wider rounded-xl shadow-neon-red flex items-center justify-center gap-2 transform active:scale-98 transition-all"
              >
                {isAdded ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>Added to Battle Locker!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    <span>Add to Bag • {formatINR(quickViewProduct.price * quantity)}</span>
                  </>
                )}
              </button>

              <button
                onClick={handleWhatsAppBuyNow}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors border border-emerald-500/40"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Instant Buy with WhatsApp</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
