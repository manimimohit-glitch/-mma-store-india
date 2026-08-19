import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, User, CreditCard, Truck, Shield, CheckCircle, ArrowLeft } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { formatINR } from '../../utils/formatters';
import { RazorpayCheckout } from './RazorpayCheckout';

const steps = [
  { id: 'shipping', label: 'Shipping', icon: Truck },
  { id: 'payment', label: 'Payment', icon: CreditCard },
  { id: 'review', label: 'Review', icon: Shield },
];

export const CheckoutPage = () => {
  const { cartItems, clearCart } = useCart();
  const { closeCart, setCurrentView } = useUI();

  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    landmark: '',
  });
  const [errors, setErrors] = useState({});
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentResult, setPaymentResult] = useState(null);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= 1999 ? 0 : 99;
  const total = subtotal + shipping;

  const orderId = `MMA${Date.now().toString().slice(-8)}`;

  const validateShipping = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^[6-9]\d{9}$/.test(formData.phone)) newErrors.phone = 'Invalid Indian phone number';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.pincode.trim()) newErrors.pincode = 'Pincode is required';
    else if (!/^\d{6}$/.test(formData.pincode)) newErrors.pincode = 'Invalid pincode (6 digits)';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleShippingNext = () => {
    if (validateShipping()) {
      setCurrentStep(1);
    }
  };

  const handlePaymentSuccess = (result) => {
    setPaymentResult(result);
    setShowPaymentModal(false);
    setCurrentStep(2);
  };

  const handlePaymentClose = () => {
    setShowPaymentModal(false);
  };

  const handlePaymentError = (error) => {
    console.error('Payment error:', error);
  };

  const placeOrder = () => {
    // In production, send order to backend
    console.log('Order placed:', { orderId, formData, items: cartItems, total });
    clearCart();
    setPaymentResult({ orderId, ...paymentResult });
  };

  if (cartItems.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-screen bg-[#060608] flex items-center justify-center p-4"
      >
        <div className="text-center">
          <Truck className="w-16 h-16 mx-auto text-slate-600 mb-4" />
          <h2 className="font-ufc text-3xl text-white mb-2">Cart is Empty</h2>
          <p className="text-slate-400 mb-6">Add some fight gear to proceed to checkout</p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => { closeCart(); setCurrentView('shop'); }}
            className="px-8 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl uppercase tracking-wider"
          >
            Continue Shopping
          </motion.button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen bg-[#060608] pt-20 pb-16 px-4"
    >
      <div className="max-w-4xl mx-auto">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-0.5 bg-[#2a2a3a] z-0" />
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                whileHover={{ scale: 1.05 }}
                className="relative z-10 flex flex-col items-center"
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                    index < currentStep
                      ? 'bg-red-600 text-white border-2 border-red-600'
                      : index === currentStep
                      ? 'bg-[#111116] text-red-400 border-2 border-red-400 shadow-lg shadow-red-600/20'
                      : 'bg-[#111116] text-slate-500 border-2 border-[#2a2a3a]'
                  }`}
                >
                  {index < currentStep ? <CheckCircle className="w-6 h-6" /> : <step.icon className="w-6 h-6" />}
                </div>
                <span className={`mt-2 text-sm font-mono font-medium ${
                  index <= currentStep ? 'text-white' : 'text-slate-500'
                }`}>
                  {step.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          {currentStep === 0 && (
            <motion.div
              key="shipping"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="grid lg:grid-cols-2 gap-8"
            >
              {/* Shipping Form */}
              <div className="space-y-6">
                <h2 className="font-ufc text-2xl text-white">Shipping Details</h2>
                <p className="text-slate-400 text-sm">Where should we send your gear?</p>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-mono text-slate-400 mb-1">Full Name *</label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-[#111116] border ${
                        errors.fullName ? 'border-red-500' : 'border-[#2a2a3a] focus:border-red-400'
                      } text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-red-600/20 transition-colors`}
                      placeholder="John Doe"
                    />
                    {errors.fullName && <p className="text-red-400 text-sm mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-mono text-slate-400 mb-1">Email *</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-[#111116] border ${
                        errors.email ? 'border-red-500' : 'border-[#2a2a3a] focus:border-red-400'
                      } text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-red-600/20 transition-colors`}
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-mono text-slate-400 mb-1">Phone *</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-[#111116] border ${
                        errors.phone ? 'border-red-500' : 'border-[#2a2a3a] focus:border-red-400'
                      } text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-red-600/20 transition-colors`}
                      placeholder="9876543210"
                    />
                    {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-mono text-slate-400 mb-1">Address *</label>
                    <textarea
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      rows={2}
                      className={`w-full px-4 py-3 rounded-xl bg-[#111116] border ${
                        errors.address ? 'border-red-500' : 'border-[#2a2a3a] focus:border-red-400'
                      } text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-red-600/20 transition-colors resize-none`}
                      placeholder="Flat/House No, Building, Street"
                    />
                    {errors.address && <p className="text-red-400 text-sm mt-1">{errors.address}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-mono text-slate-400 mb-1">Landmark</label>
                    <input
                      type="text"
                      value={formData.landmark}
                      onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#111116] border border-[#2a2a3a] focus:border-red-400 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-red-600/20 transition-colors"
                      placeholder="Near Metro Station, Opposite Mall"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-mono text-slate-400 mb-1">City *</label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl bg-[#111116] border ${
                          errors.city ? 'border-red-500' : 'border-[#2a2a3a] focus:border-red-400'
                        } text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-red-600/20 transition-colors`}
                        placeholder="Mumbai"
                      />
                      {errors.city && <p className="text-red-400 text-sm mt-1">{errors.city}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-mono text-slate-400 mb-1">State *</label>
                      <input
                        type="text"
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl bg-[#111116] border ${
                          errors.state ? 'border-red-500' : 'border-[#2a2a3a] focus:border-red-400'
                        } text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-red-600/20 transition-colors`}
                        placeholder="Maharashtra"
                      />
                      {errors.state && <p className="text-red-400 text-sm mt-1">{errors.state}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-mono text-slate-400 mb-1">Pincode *</label>
                      <input
                        type="text"
                        value={formData.pincode}
                        onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl bg-[#111116] border ${
                          errors.pincode ? 'border-red-500' : 'border-[#2a2a3a] focus:border-red-400'
                        } text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-red-600/20 transition-colors`}
                        placeholder="400001"
                        maxLength={6}
                      />
                      {errors.pincode && <p className="text-red-400 text-sm mt-1">{errors.pincode}</p>}
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleShippingNext}
                  className="w-full py-3.5 px-6 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold uppercase tracking-wider mt-2"
                >
                  Continue to Payment
                </motion.button>
              </div>

              {/* Order Summary */}
              <div className="lg:sticky lg:top-24">
                <div className="bg-[#111116] border border-[#2a2a3a] rounded-2xl p-6">
                  <h3 className="font-ufc text-xl text-white mb-4 flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-red-400" />
                    Order Summary
                  </h3>

                  <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                    {cartItems.map((item) => (
                      <div key={item.cartItemId} className="flex gap-3">
                        <div className="w-16 h-16 rounded-lg bg-[#181822] flex items-center justify-center shrink-0">
                          <span className="text-[10px] font-mono text-slate-400">×{item.quantity}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-white truncate">{item.title}</p>
                          <p className="text-[11px] text-slate-400">{item.size} • {item.color}</p>
                        </div>
                        <span className="font-mono text-white shrink-0">{formatINR(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-[#2a2a3a] pt-4 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Subtotal</span>
                      <span className="font-mono text-white">{formatINR(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Shipping</span>
                      <span className="font-mono text-white">
                        {shipping === 0 ? (
                          <span className="text-emerald-400">FREE</span>
                        ) : (
                          formatINR(shipping)
                        )}
                      </span>
                    </div>
                    {subtotal >= 1999 && (
                      <p className="text-[10px] text-emerald-400 font-mono">Free shipping unlocked!</p>
                    )}
                    {subtotal < 1999 && (
                      <p className="text-[10px] text-amber-400 font-mono">Add {formatINR(1999 - subtotal)} for free shipping</p>
                    )}
                    <div className="flex justify-between border-t border-[#2a2a3a] pt-3 text-lg">
                      <span className="font-bold text-white">Total</span>
                      <span className="font-mono font-bold text-red-400">{formatINR(total)}</span>
                    </div>
                  </div>

                  {/* Trust Badges */}
                  <div className="mt-6 pt-6 border-t border-[#2a2a3a] space-y-3">
                    <div className="flex items-center gap-3 text-sm text-slate-400">
                      <Shield className="w-5 h-5 text-green-500 shrink-0" />
                      <span>100% Secure Payment</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-400">
                      <Truck className="w-5 h-5 text-blue-500 shrink-0" />
                      <span>Free Shipping on ₹1999+</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-400">
                      <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                      <span>7-Day Easy Returns</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-400">
                      <Phone className="w-5 h-5 text-purple-500 shrink-0" />
                      <span>COD Available (Select Areas)</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 1 && (
            <motion.div
              key="payment"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
              className="grid lg:grid-cols-2 gap-8"
            >
              {/* Payment Options */}
              <div className="space-y-6">
                <h2 className="font-ufc text-2xl text-white">Payment Method</h2>

                <div className="space-y-3">
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => setShowPaymentModal(true)}
                    className="w-full p-4 rounded-xl bg-[#111116] border border-[#2a2a3a] hover:border-red-400 transition-colors flex items-center gap-4 text-left"
                  >
                    <div className="w-12 h-12 rounded-xl bg-red-600/20 flex items-center justify-center">
                      <CreditCard className="w-6 h-6 text-red-400" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-white">Razorpay (UPI, Card, Net Banking, Wallet)</p>
                      <p className="text-[11px] text-slate-400 font-mono">Instant confirmation • Secure checkout</p>
                    </div>
                    <ArrowLeft className="w-5 h-5 text-slate-400 rotate-180" />
                  </motion.button>

                  <button className="w-full p-4 rounded-xl bg-[#111116] border border-[#2a2a3a] hover:border-amber-400 transition-colors flex items-center gap-4 text-left opacity-50 cursor-not-allowed">
                    <div className="w-12 h-12 rounded-xl bg-amber-600/20 flex items-center justify-center">
                      <Truck className="w-6 h-6 text-amber-400" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-white">Cash on Delivery</p>
                      <p className="text-[11px] text-slate-400 font-mono">Available for select pincodes • +₹50</p>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500">Coming Soon</span>
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-[#0a0a0e] border border-[#2a2a3a]">
                  <p className="text-sm text-slate-400 font-mono flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-500" />
                    Your payment is secured with 256-bit encryption
                  </p>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:sticky lg:top-24">
                <div className="bg-[#111116] border border-[#2a2a3a] rounded-2xl p-6">
                  <h3 className="font-ufc text-xl text-white mb-4">Order Summary</h3>

                  <div className="space-y-3 mb-4">
                    {cartItems.map((item) => (
                      <div key={item.cartItemId} className="flex gap-3">
                        <div className="w-16 h-16 rounded-lg bg-[#181822] flex items-center justify-center shrink-0">
                          <span className="text-[10px] font-mono text-slate-400">×{item.quantity}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-white truncate">{item.title}</p>
                          <p className="text-[11px] text-slate-400">{item.size} • {item.color}</p>
                        </div>
                        <span className="font-mono text-white shrink-0">{formatINR(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-[#2a2a3a] pt-4 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Subtotal</span>
                      <span className="font-mono text-white">{formatINR(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Shipping</span>
                      <span className="font-mono text-white">{shipping === 0 ? 'FREE' : formatINR(shipping)}</span>
                    </div>
                    <div className="flex justify-between border-t border-[#2a2a3a] pt-3 text-lg">
                      <span className="font-bold text-white">Total</span>
                      <span className="font-mono font-bold text-red-400 text-xl">{formatINR(total)}</span>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowPaymentModal(true)}
                    className="w-full mt-6 py-3.5 px-6 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    <CreditCard className="w-5 h-5" />
                    <span>Pay {formatINR(total)}</span>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setCurrentStep(0)}
                    className="w-full mt-3 py-3.5 px-6 rounded-xl bg-transparent border border-[#2a2a3a] hover:border-red-400 text-slate-300 hover:text-white font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    <ArrowLeft className="w-5 h-5" />
                    <span>Back to Shipping</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              key="review"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="max-w-2xl mx-auto text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 15, stiffness: 200 }}
                className="w-24 h-24 mx-auto mb-6 rounded-full bg-emerald-600/20 flex items-center justify-center"
              >
                <CheckCircle className="w-12 h-12 text-emerald-400" />
              </motion.div>

              <h2 className="font-ufc text-3xl text-white mb-2">Order Confirmed!</h2>
              <p className="text-slate-400 mb-8">Your fight gear is being prepared for dispatch</p>

              <div className="bg-[#111116] border border-[#2a2a3a] rounded-2xl p-6 mb-8 text-left">
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-[#2a2a3a]">
                  <span className="text-slate-400 font-mono">Order ID</span>
                  <span className="font-bold text-white font-mono">{paymentResult?.orderId || orderId}</span>
                </div>
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-[#2a2a3a]">
                  <span className="text-slate-400 font-mono">Payment ID</span>
                  <span className="font-bold text-white font-mono text-sm">{paymentResult?.razorpayPaymentId || 'N/A'}</span>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-slate-400 font-mono">Amount Paid</span>
                  <span className="font-bold text-red-400 font-mono text-lg">{formatINR(paymentResult?.amount || total)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 font-mono">Status</span>
                  <span className="font-bold text-emerald-400 font-mono">Confirmed</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => { clearCart(); closeCart(); setCurrentView('home'); }}
                  className="px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold uppercase tracking-wider"
                >
                  Continue Shopping
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => { closeCart(); setCurrentView('shop'); }}
                  className="px-6 py-3.5 rounded-xl bg-transparent border border-[#2a2a3a] hover:border-red-400 text-slate-300 hover:text-white font-bold uppercase tracking-wider"
                >
                  View Orders
                </motion.button>
              </div>

              <p className="text-[11px] text-slate-500 font-mono">
                Order confirmation sent to {formData.email}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Razorpay Modal */}
        <RazorpayCheckout
          isOpen={showPaymentModal}
          onClose={handlePaymentClose}
          onSuccess={handlePaymentSuccess}
          onError={handlePaymentError}
          orderData={{
            orderId,
            totalAmount: total,
            subtotal,
            shipping,
            discount: 0,
            customerName: formData.fullName,
            customerEmail: formData.email,
            customerPhone: formData.phone,
            shippingAddress: `${formData.address}, ${formData.landmark}, ${formData.city}, ${formData.state} - ${formData.pincode}`,
            items: cartItems.map(item => ({
              title: item.title,
              price: item.price,
              qty: item.quantity,
              size: item.size,
              color: item.color,
            })),
          }}
        />
      </div>
    </motion.div>
  );
};