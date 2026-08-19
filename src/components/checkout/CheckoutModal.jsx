import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import {
  X,
  ShieldCheck,
  Truck,
  CreditCard,
  QrCode,
  Banknote,
  CheckCircle2,
  Lock,
  ArrowRight,
  ArrowLeft,
  MapPin,
  Sparkles
} from 'lucide-react';
import { formatINR } from '../../utils/formatters';
import confetti from 'canvas-confetti';

const INDIAN_STATES = [
  "Andhra Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh", "Delhi NCR",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu & Kashmir", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
  "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
];

export const CheckoutModal = () => {
  const { cartItems, subtotal, discountAmount, shippingFee, totalAmount, clearCart } = useCart();
  const { isCheckoutOpen, setIsCheckoutOpen, setOrderSuccessData } = useUI();

  const [step, setStep] = useState(1); // 1: Address, 2: Payment, 3: Processing
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: 'Delhi NCR',
    pincode: '',
    paymentMethod: 'upi', // 'upi', 'cod', 'card'
  });

  const [isProcessing, setIsProcessing] = useState(false);

  if (!isCheckoutOpen) return null;

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (step === 1) {
      if (!formData.name || !formData.phone || !formData.address || !formData.pincode) {
        alert("Please fill in all required delivery details.");
        return;
      }
      setStep(2);
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate order placement delay
    setTimeout(() => {
      setIsProcessing(false);
      const orderId = `MMA-IND-${Math.floor(100000 + Math.random() * 900000)}`;
      const orderData = {
        orderId,
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        items: [...cartItems],
        totalAmount,
        subtotal,
        discountAmount,
        shippingFee,
        customer: { ...formData },
      };

      // Trigger Confetti
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // fallback safe
      }

      clearCart();
      setIsCheckoutOpen(false);
      setOrderSuccessData(orderData);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl bg-[#0c0c16] border border-combat-700 rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 bg-[#10101c] border-b border-combat-700/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-red-combat/20 text-red-combat rounded-lg border border-red-500/30">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold uppercase text-white tracking-wider">
                Secure Indian Checkout
              </h2>
              <p className="text-[11px] font-mono text-combat-400">
                Step {step} of 2 • 256-Bit Encrypted
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsCheckoutOpen(false)}
            className="p-2 text-combat-400 hover:text-white bg-combat-850 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="grid grid-cols-2 bg-combat-900 border-b border-combat-800 text-xs font-mono">
          <div
            className={`py-2.5 text-center font-bold transition-colors ${
              step === 1 ? 'text-red-combat border-b-2 border-red-combat bg-red-combat/5' : 'text-combat-400'
            }`}
          >
            1. Delivery Address & Phone
          </div>
          <div
            className={`py-2.5 text-center font-bold transition-colors ${
              step === 2 ? 'text-red-combat border-b-2 border-red-combat bg-red-combat/5' : 'text-combat-400'
            }`}
          >
            2. Payment & Confirmation
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {step === 1 ? (
            <form id="address-form" onSubmit={handleNextStep} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-mono text-combat-300 block mb-1 font-semibold">
                    Full Name / Athlete Name *
                  </label>
                  <input
                    type="text"
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Vikram Rajput"
                    className="w-full bg-combat-850 border border-combat-700 px-3.5 py-2.5 rounded-xl text-white focus:outline-none focus:border-red-combat"
                  />
                </div>

                <div>
                  <label className="font-mono text-combat-300 block mb-1 font-semibold">
                    Mobile Number (For WhatsApp Updates) *
                  </label>
                  <input
                    type="tel"
                    required
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="e.g. 9811223344"
                    className="w-full bg-combat-850 border border-combat-700 px-3.5 py-2.5 rounded-xl text-white focus:outline-none focus:border-red-combat"
                  />
                </div>
              </div>

              <div>
                <label className="font-mono text-combat-300 block mb-1 font-semibold">
                  Email Address (For Invoice)
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="e.g. warrior@gmail.com"
                  className="w-full bg-combat-850 border border-combat-700 px-3.5 py-2.5 rounded-xl text-white focus:outline-none focus:border-red-combat"
                />
              </div>

              <div>
                <label className="font-mono text-combat-300 block mb-1 font-semibold">
                  Delivery Address (Flat / House No, Street, Landmark) *
                </label>
                <textarea
                  rows={2}
                  required
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="e.g. Flat 402, Octagon Heights, Bandra West"
                  className="w-full bg-combat-850 border border-combat-700 p-3 rounded-xl text-white focus:outline-none focus:border-red-combat"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="font-mono text-combat-300 block mb-1 font-semibold">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="e.g. Mumbai"
                    className="w-full bg-combat-850 border border-combat-700 px-3.5 py-2.5 rounded-xl text-white focus:outline-none focus:border-red-combat"
                  />
                </div>

                <div>
                  <label className="font-mono text-combat-300 block mb-1 font-semibold">
                    State *
                  </label>
                  <select
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="w-full bg-combat-850 border border-combat-700 px-3.5 py-2.5 rounded-xl text-white focus:outline-none focus:border-red-combat cursor-pointer"
                  >
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s} className="bg-combat-900">
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-mono text-combat-300 block mb-1 font-semibold">
                    6-Digit Pincode *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    placeholder="e.g. 400050"
                    className="w-full bg-combat-850 border border-combat-700 px-3.5 py-2.5 rounded-xl text-white font-mono focus:outline-none focus:border-red-combat"
                  />
                </div>
              </div>

              {/* Order Summary Mini Box */}
              <div className="p-4 bg-combat-900 rounded-2xl border border-combat-800 space-y-2 font-mono text-xs">
                <div className="flex justify-between text-combat-300">
                  <span>Cart Items ({cartItems.length}):</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount applied:</span>
                    <span>-{formatINR(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-combat-300">
                  <span>Pan-India Shipping:</span>
                  <span className={shippingFee === 0 ? "text-emerald-400 font-bold" : ""}>
                    {shippingFee === 0 ? "FREE" : formatINR(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-combat-800">
                  <span>Total Payable:</span>
                  <span className="text-red-400">{formatINR(totalAmount)}</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-red-combat to-red-dark hover:from-red-neon hover:to-red-combat text-white font-bold text-sm uppercase tracking-wider rounded-xl shadow-neon-red flex items-center justify-center gap-2 transition-all"
                >
                  <span>Proceed to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handlePlaceOrder} className="space-y-5 text-xs">
              {/* Delivery Review */}
              <div className="p-3.5 bg-combat-900 rounded-xl border border-combat-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-combat-300 truncate">
                  <MapPin className="w-4 h-4 text-red-combat shrink-0" />
                  <span className="truncate">
                    Deliver to: <strong className="text-white">{formData.name}</strong> ({formData.city}, {formData.pincode})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs text-red-400 hover:text-red-300 font-mono underline shrink-0 ml-2"
                >
                  Edit
                </button>
              </div>

              {/* Payment Methods */}
              <div className="space-y-3">
                <label className="text-xs font-mono font-bold uppercase text-combat-300 block">
                  Select Indian Payment Method:
                </label>

                {/* UPI Option */}
                <div
                  onClick={() => setFormData({ ...formData, paymentMethod: 'upi' })}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    formData.paymentMethod === 'upi'
                      ? 'border-emerald-500 bg-emerald-950/20 shadow-lg'
                      : 'border-combat-750 bg-combat-850 hover:bg-combat-750'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-emerald-500/20 text-emerald-400 rounded-xl">
                        <QrCode className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-white text-sm">
                          Instant UPI / QR Code (Zero Extra Fee)
                        </div>
                        <div className="text-[11px] text-combat-400">
                          Google Pay, PhonePe, Paytm, BHIM, Cred & any UPI App
                        </div>
                      </div>
                    </div>
                    <input
                      type="radio"
                      checked={formData.paymentMethod === 'upi'}
                      onChange={() => {}}
                      className="accent-emerald-500 w-4 h-4"
                    />
                  </div>

                  {formData.paymentMethod === 'upi' && (
                    <div className="mt-4 pt-3 border-t border-combat-800 flex items-center justify-between text-[11px] font-mono text-emerald-400">
                      <span>⚡ QR Code will be generated for instant 1-scan payment</span>
                      <span className="bg-emerald-900/60 px-2 py-0.5 rounded">Fastest Dispatch</span>
                    </div>
                  )}
                </div>

                {/* COD Option */}
                <div
                  onClick={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    formData.paymentMethod === 'cod'
                      ? 'border-gold-champ bg-amber-950/20 shadow-lg'
                      : 'border-combat-750 bg-combat-850 hover:bg-combat-750'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-amber-500/20 text-gold-metallic rounded-xl">
                        <Banknote className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-white text-sm">
                          Cash on Delivery (COD)
                        </div>
                        <div className="text-[11px] text-combat-400">
                          Pay cash to the delivery agent at your doorstep
                        </div>
                      </div>
                    </div>
                    <input
                      type="radio"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={() => {}}
                      className="accent-gold-champ w-4 h-4"
                    />
                  </div>
                </div>

                {/* Cards / Netbanking */}
                <div
                  onClick={() => setFormData({ ...formData, paymentMethod: 'card' })}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    formData.paymentMethod === 'card'
                      ? 'border-cyan-neon bg-cyan-950/20 shadow-lg'
                      : 'border-combat-750 bg-combat-850 hover:bg-combat-750'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-cyan-500/20 text-cyan-neon rounded-xl">
                        <CreditCard className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-white text-sm">
                          Debit / Credit Card & Netbanking
                        </div>
                        <div className="text-[11px] text-combat-400">
                          Visa, MasterCard, RuPay & All Major Indian Banks
                        </div>
                      </div>
                    </div>
                    <input
                      type="radio"
                      checked={formData.paymentMethod === 'card'}
                      onChange={() => {}}
                      className="accent-cyan-neon w-4 h-4"
                    />
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="pt-3 flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="py-3.5 px-4 bg-combat-800 text-combat-300 hover:text-white rounded-xl font-bold flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="flex-1 py-4 bg-gradient-to-r from-red-combat via-red-neon to-red-dark hover:from-red-neon hover:to-red-combat text-white font-bold text-sm uppercase tracking-wider rounded-xl shadow-neon-red flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Locking In Order...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-5 h-5" />
                      <span>Confirm & Place Order ({formatINR(totalAmount)})</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};
