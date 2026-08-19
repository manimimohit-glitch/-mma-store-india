import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { Heart, ShoppingBag, Star, Check, Eye } from 'lucide-react';
import { formatINR } from '../../utils/formatters';

export const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const { openQuickView, setIsCartOpen } = useUI();

  const [selectedSize, setSelectedSize] = useState(product.sizes ? product.sizes[0] : 'M');
  const [isAdded, setIsAdded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    addToCart(product, selectedSize, product.colors ? product.colors[0] : 'Standard', 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
    setIsCartOpen(true);
  };

  const handleWishlistClick = (e) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const frontImage = product.images ? product.images[0] : product.image;
  const backImage = product.images && product.images.length > 1 ? product.images[1] : frontImage;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      onClick={() => openQuickView(product)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group bg-[#111116] border border-[#20202c] hover:border-[#38384c] rounded-2xl overflow-hidden cursor-pointer flex flex-col justify-between shadow-sm hover:shadow-2xl transition-colors"
    >
      {/* 1:1 Product Image Container with Crossfade */}
      <div className="relative aspect-square bg-[#0c0c10] overflow-hidden">
        
        {/* Front Image */}
        <motion.img
          src={frontImage}
          alt={product.title}
          animate={{ opacity: isHovered && backImage !== frontImage ? 0 : 1, scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Back Image (Reveals smoothly on Hover) */}
        {backImage !== frontImage && (
          <motion.img
            src={backImage}
            alt={`${product.title} back view`}
            animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )}

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.badge && (
            <span className="text-[10px] font-mono font-bold bg-red-600 text-white px-2 py-0.5 rounded shadow">
              {product.badge}
            </span>
          )}
          {discountPercent > 0 && (
            <span className="text-[10px] font-mono font-bold bg-[#181822] text-amber-400 border border-amber-500/30 px-1.5 py-0.5 rounded shadow">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button with Scale Tap */}
        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.85 }}
          onClick={handleWishlistClick}
          className="absolute top-3 right-3 p-2 rounded-full bg-black/60 backdrop-blur-md text-slate-300 hover:text-red-500 hover:bg-black/90 transition-colors z-10"
          title={isWishlisted(product.id) ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          <Heart
            className={`w-4 h-4 ${isWishlisted(product.id) ? 'fill-red-500 text-red-500' : ''}`}
          />
        </motion.button>

        {/* Floating Quick View on Hover */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-0 bottom-3 px-4 hidden sm:flex justify-center z-10"
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  openQuickView(product);
                }}
                className="w-full py-2.5 bg-black/90 hover:bg-red-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl backdrop-blur-md border border-white/20 transition-colors flex items-center justify-center gap-1.5 shadow-lg"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Quick View</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Content Section */}
      <div className="p-4 sm:p-5 space-y-3 flex-1 flex flex-col justify-between">
        <div>
          {/* Brand & Category */}
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 uppercase">
            <span>MMA Store India</span>
            <div className="flex items-center gap-1 text-amber-400">
              <Star className="w-3 h-3 fill-amber-400" />
              <span className="font-bold text-white text-[11px]">{product.rating}</span>
            </div>
          </div>

          {/* Product Title */}
          <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-red-400 transition-colors line-clamp-2 mt-1 leading-snug">
            {product.title}
          </h3>
        </div>

        <div className="space-y-3 pt-1">
          {/* Size Selector with Animated Selection */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="flex items-center gap-1 overflow-x-auto pb-0.5" onClick={(e) => e.stopPropagation()}>
              <span className="text-[10px] font-mono text-slate-400 mr-1 shrink-0">Size:</span>
              {product.sizes.slice(0, 5).map((size) => (
                <motion.button
                  key={size}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedSize(size)}
                  className={`px-2 py-0.5 text-[10px] font-mono rounded font-semibold transition-colors shrink-0 ${
                    selectedSize === size
                      ? 'bg-red-600 text-white shadow'
                      : 'bg-[#181822] text-slate-300 hover:text-white hover:bg-[#222230]'
                  }`}
                >
                  {size}
                </motion.button>
              ))}
            </div>
          )}

          {/* Price & Action Button */}
          <div className="flex items-center justify-between pt-2 border-t border-[#1e1e2a]">
            <div className="font-mono">
              <div className="text-base sm:text-lg font-black text-white">
                {formatINR(product.price)}
              </div>
              {product.originalPrice && (
                <div className="text-[11px] text-slate-400 line-through">
                  {formatINR(product.originalPrice)}
                </div>
              )}
            </div>

            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={handleQuickAdd}
              disabled={isAdded}
              className={`py-2.5 px-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 shadow ${
                isAdded
                  ? 'bg-emerald-600 text-white'
                  : 'bg-red-600 hover:bg-red-500 text-white'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add</span>
                </>
              )}
            </motion.button>
          </div>
        </div>

      </div>
    </motion.div>
  );
};
