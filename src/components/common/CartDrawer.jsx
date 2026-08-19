import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Truck,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Tag,
  MessageCircle,
  CheckCircle2
} from 'lucide-react';
import { formatINR, generateWhatsAppLink } from '../../utils/formatters';

export const CartDrawer = () => {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    totalItemsCount,
    subtotal,
    discountAmount,
    shippingFee,
    totalAmount,
    isFreeShipping,
    amountNeededForFreeShipping,
    freeShippingProgress,
    coupon,
    updateQuantity,
    removeFromCart,
    applyCoupon,
    removeCoupon,
    FREE_SHIPPING_THRESHOLD,
  } = useCart();

  const { setIsCheckoutOpen, setCurrentView } = useUI();
  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState(null);

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    setCouponFeedback(res);
  };

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    setCurrentView('checkout');
  };

  const handleWhatsAppOrder = () => {
    const link = generateWhatsAppLink({
      type: 'order',
      items: cartItems,
      total: totalAmount,
    });
    window.open(link, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0b0b12] border-l border-combat-700/80 shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-combat-700 bg-[#0e0e18] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-red-combat/20 rounded-lg text-red-combat border border-red-500/30">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white uppercase tracking-wider">
                  Battle Gear Bag
                </h2>
                <p className="text-xs text-combat-400 font-mono">
                  {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'} in locker
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-combat-400 hover:text-white hover:bg-combat-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Meter */}
          <div className="px-4 py-3 bg-combat-900 border-b border-combat-800">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <div className="flex items-center gap-1.5 text-white font-medium">
                <Truck className="w-4 h-4 text-emerald-400" />
                {isFreeShipping ? (
                  <span className="text-emerald-400 font-semibold">
                    🎉 You unlocked FREE Pan-India Shipping!
                  </span>
                ) : (
                  <span>
                    Add <span className="font-bold text-gold-metallic">{formatINR(amountNeededForFreeShipping)}</span> more for FREE Shipping!
                  </span>
                )}
              </div>
              <span className="text-[11px] font-mono text-combat-400">
                {freeShippingProgress}%
              </span>
            </div>
            {/* Progress bar */}
            <div className="w-full h-1.5 bg-combat-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-red-combat to-emerald-400 transition-all duration-500 rounded-full"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 divide-y divide-combat-800/60">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-combat-850 flex items-center justify-center border border-combat-700 text-combat-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Your gear locker is empty</h3>
                  <p className="text-xs text-combat-400 mt-1 max-w-xs">
                    Gear up with championship rashguards, combat shorts, and official walkout kits.
                  </p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-2.5 bg-red-combat hover:bg-red-neon text-white font-bold text-xs rounded-lg transition-colors uppercase tracking-wider"
                >
                  Explore Battle Gear
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item.cartItemId} className="pt-3 first:pt-0 flex gap-3 group">
                  <img
                    src={item.images ? item.images[0] : item.image}
                    alt={item.title}
                    className="w-20 h-20 object-cover rounded-xl bg-combat-900 border border-combat-700 shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="text-xs font-bold text-white group-hover:text-red-combat transition-colors line-clamp-1">
                          {item.title}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.cartItemId)}
                          className="text-combat-500 hover:text-red-combat p-1 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-[11px] text-combat-400 font-mono">
                        <span className="bg-combat-800 px-1.5 py-0.5 rounded text-white font-bold">
                          Size: {item.selectedSize}
                        </span>
                        {item.selectedColor && (
                          <span className="truncate max-w-[120px]">
                            {item.selectedColor}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-combat-700 bg-combat-850 rounded-lg overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          className="p-1.5 text-combat-400 hover:text-white hover:bg-combat-750 transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-mono font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          className="p-1.5 text-combat-400 hover:text-white hover:bg-combat-750 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right font-mono">
                        <div className="text-sm font-bold text-white">
                          {formatINR(item.price * item.quantity)}
                        </div>
                        {item.originalPrice && (
                          <div className="text-[10px] text-combat-500 line-through">
                            {formatINR(item.originalPrice * item.quantity)}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Area */}
          {cartItems.length > 0 && (
            <div className="p-4 sm:p-5 bg-[#0d0d16] border-t border-combat-700/80 space-y-3.5">
              {/* Coupon input */}
              <div>
                {!coupon.applied ? (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 text-combat-400 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Coupon: CHAMPION10 or OCTAGON"
                        className="w-full bg-combat-850 border border-combat-700 text-xs text-white pl-8 pr-3 py-2 rounded-lg uppercase placeholder:normal-case placeholder-combat-500 focus:outline-none focus:border-red-combat"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-3 py-2 bg-combat-750 hover:bg-combat-700 text-white text-xs font-bold rounded-lg border border-combat-650"
                    >
                      Apply
                    </button>
                  </form>
                ) : (
                  <div className="flex items-center justify-between bg-emerald-950/40 border border-emerald-500/40 px-3 py-1.5 rounded-lg text-xs">
                    <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Coupon '{coupon.code}' applied</span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-red-400 hover:text-red-300 font-mono text-[11px] underline"
                    >
                      Remove
                    </button>
                  </div>
                )}
                {couponFeedback && !coupon.applied && (
                  <p className="text-[11px] text-red-400 mt-1 pl-1">
                    {couponFeedback.message}
                  </p>
                )}
              </div>

              {/* Order Calculations */}
              <div className="space-y-1.5 text-xs text-combat-300 font-mono border-t border-combat-800 pt-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-white font-semibold">{formatINR(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount</span>
                    <span>-{formatINR(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping (Pan-India)</span>
                  <span className={shippingFee === 0 ? "text-emerald-400 font-bold" : "text-white"}>
                    {shippingFee === 0 ? 'FREE' : formatINR(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white pt-1.5 border-t border-combat-800">
                  <span className="uppercase tracking-wider">Total Amount</span>
                  <span className="text-red-400 text-base">{formatINR(totalAmount)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-1">
                <button
                  onClick={handleCheckoutClick}
                  className="w-full py-3.5 bg-gradient-to-r from-red-combat via-red-neon to-red-dark hover:from-red-neon hover:to-red-combat text-white font-bold text-sm uppercase tracking-wider rounded-xl shadow-neon-red flex items-center justify-center gap-2 transform active:scale-[0.99] transition-all"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Proceed to Indian Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={handleWhatsAppOrder}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors border border-emerald-500/40"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>1-Click Order via WhatsApp</span>
                </button>
              </div>

              <div className="flex items-center justify-center gap-3 text-[10px] text-combat-400 font-mono">
                <span>🛡️ 100% Authentic Gear</span>
                <span>•</span>
                <span>🔄 7-Day Hassle-Free Size Exchange</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
