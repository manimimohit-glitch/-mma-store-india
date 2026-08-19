import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

const FREE_SHIPPING_THRESHOLD = 999;
const STANDARD_SHIPPING_FEE = 99;

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('mma_store_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('mma_store_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [coupon, setCoupon] = useState({
    code: '',
    discountPercent: 0,
    discountFlat: 0,
    applied: false,
    message: ''
  });

  useEffect(() => {
    try {
      localStorage.setItem('mma_store_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error("Cart save error", e);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem('mma_store_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error("Wishlist save error", e);
    }
  }, [wishlist]);

  // Cart actions
  const addToCart = (product, selectedSize = null, selectedColor = null, quantity = 1) => {
    const size = selectedSize || (product.sizes && product.sizes[0]) || 'M';
    const color = selectedColor || (product.colors && product.colors[0]) || 'Standard';
    const cartItemId = `${product.id}-${size}-${color}`;

    setCartItems(prev => {
      const existing = prev.find(item => item.cartItemId === cartItemId);
      if (existing) {
        return prev.map(item =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          ...product,
          cartItemId,
          selectedSize: size,
          selectedColor: color,
          quantity
        }
      ];
    });
  };

  const removeFromCart = (cartItemId) => {
    setCartItems(prev => prev.filter(item => item.cartItemId !== cartItemId));
  };

  const updateQuantity = (cartItemId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.cartItemId === cartItemId ? { ...item, quantity: newQty } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setCoupon({ code: '', discountPercent: 0, discountFlat: 0, applied: false, message: '' });
  };

  // Wishlist actions
  const toggleWishlist = (productId) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const isWishlisted = (productId) => wishlist.includes(productId);

  // Coupon handling
  const applyCoupon = (code) => {
    const clean = code.trim().toUpperCase();
    if (!clean) return { success: false, message: 'Please enter a coupon code' };

    if (clean === 'CHAMPION10' || clean === 'CHAMP10') {
      setCoupon({
        code: clean,
        discountPercent: 10,
        discountFlat: 0,
        applied: true,
        message: '10% Champion Discount Applied!'
      });
      return { success: true, message: '10% discount applied!' };
    } else if (clean === 'OCTAGON200' || clean === 'OCTAGON') {
      setCoupon({
        code: clean,
        discountPercent: 0,
        discountFlat: 200,
        applied: true,
        message: '₹200 Octagon Pass discount applied!'
      });
      return { success: true, message: '₹200 discount applied!' };
    } else if (clean === 'INDIAWARRIOR' || clean === 'WARRIOR') {
      setCoupon({
        code: clean,
        discountPercent: 15,
        discountFlat: 0,
        applied: true,
        message: '15% Warrior Discount Applied!'
      });
      return { success: true, message: '15% discount applied!' };
    } else {
      return { success: false, message: 'Invalid or expired code. Try CHAMPION10 or OCTAGON' };
    }
  };

  const removeCoupon = () => {
    setCoupon({ code: '', discountPercent: 0, discountFlat: 0, applied: false, message: '' });
  };

  // Computations
  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  let discountAmount = 0;
  if (coupon.applied) {
    if (coupon.discountPercent > 0) {
      discountAmount = Math.round((subtotal * coupon.discountPercent) / 100);
    } else if (coupon.discountFlat > 0) {
      discountAmount = Math.min(coupon.discountFlat, subtotal);
    }
  }

  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0;
  const shippingFee = isFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const totalAmount = Math.max(0, subtotal - discountAmount + shippingFee);

  const amountNeededForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <CartContext.Provider
      value={{
        cartItems,
        wishlist,
        totalItemsCount,
        subtotal,
        discountAmount,
        shippingFee,
        totalAmount,
        isFreeShipping,
        amountNeededForFreeShipping,
        freeShippingProgress,
        coupon,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
        applyCoupon,
        removeCoupon,
        FREE_SHIPPING_THRESHOLD,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
