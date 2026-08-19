import React, { useEffect, useRef, useState } from 'react';
import { X, Loader2, CreditCard, Shield, Truck, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatINR } from '../../utils/formatters';

const RAZORPAY_KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_XXXXXXXXXXXX';

export const RazorpayCheckout = ({
  orderData,
  onSuccess,
  onClose,
  onError,
  isOpen,
}) => {
  const [loading, setLoading] = useState(false);
  const [paymentError, setPaymentError] = useState(null);
  const scriptLoaded = useRef(false);

  // Load Razorpay script
  useEffect(() => {
    if (scriptLoaded.current) return;

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => {
      scriptLoaded.current = true;
    };
    script.onerror = () => {
      setPaymentError('Failed to load payment gateway. Please refresh and try again.');
    };
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const handlePayment = async () => {
    if (!window.Razorpay) {
      setPaymentError('Payment gateway not loaded. Please refresh and try again.');
      return;
    }

    setLoading(true);
    setPaymentError(null);

    try {
      // Create order on backend
      const response = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: orderData.totalAmount,
          currency: 'INR',
          receipt: orderData.orderId,
          notes: {
            customer_name: orderData.customerName,
            customer_email: orderData.customerEmail,
            customer_phone: orderData.customerPhone,
            shipping_address: orderData.shippingAddress,
            items: JSON.stringify(orderData.items),
          },
        }),
      });

      const order = await response.json();

      if (!response.ok || order.error) {
        throw new Error(order.error || 'Failed to create payment order');
      }

      // Open Razorpay checkout
      const options = {
        key: RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: 'MMA Store India',
        description: `Order #${orderData.orderId}`,
        order_id: order.id,
        handler: async function (response) {
          // Payment successful - verify on backend
          try {
            const verifyResponse = await fetch('/api/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const result = await verifyResponse.json();

            if (verifyResponse.ok) {
              onSuccess({
                orderId: orderData.orderId,
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                amount: order.amount / 100,
              });
            } else {
              throw new Error(result.error || 'Payment verification failed');
            }
          } catch (error) {
            setPaymentError(error.message);
            onError(error.message);
          }
        },
        prefill: {
          name: orderData.customerName,
          email: orderData.customerEmail,
          contact: orderData.customerPhone,
        },
        notes: {
          order_id: orderData.orderId,
        },
        theme: {
          color: '#ff2036',
          backdrop_color: '#060608',
        },
        modal: {
          ondismiss: function () {
            onClose();
          },
          escape: true,
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      setPaymentError(error.message);
      onError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-md bg-[#111116] border border-[#2a2a3a] rounded-2xl overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-[#2a2a3a] bg-[#0a0a0e]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-600/20 flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg font-ufc">Secure Checkout</h3>
                <p className="text-[11px] text-slate-400 font-mono">Razorpay Protected</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="p-2 rounded-xl bg-[#181822] text-slate-400 hover:text-white hover:bg-[#222230] transition-colors"
            >
              <X className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Order Summary */}
          <div className="p-4 space-y-3 max-h-[60vh] overflow-y-auto">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Order ID</span>
              <span className="font-mono font-bold text-white">{orderData.orderId}</span>
            </div>

            <div className="border-t border-[#2a2a3a] pt-3 space-y-2">
              {orderData.items.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-[#181822] flex items-center justify-center shrink-0">
                    <span className="text-[10px] font-mono text-slate-400">×{item.qty}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{item.title}</p>
                    <p className="text-[11px] text-slate-400">{item.size} • {item.color}</p>
                  </div>
                  <span className="font-mono text-white">{formatINR(item.price * item.qty)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-[#2a2a3a] pt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Subtotal</span>
                <span className="font-mono text-white">{formatINR(orderData.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Shipping</span>
                <span className="font-mono text-white">{formatINR(orderData.shipping)}</span>
              </div>
              {orderData.discount > 0 && (
                <div className="flex justify-between text-amber-400">
                  <span className="text-slate-400">Discount</span>
                  <span className="font-mono">-{formatINR(orderData.discount)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#2a2a3a] pt-2 text-base">
                <span className="font-bold text-white">Total</span>
                <span className="font-mono font-bold text-red-400 text-lg">{formatINR(orderData.totalAmount)}</span>
              </div>
            </div>

            {/* Security badges */}
            <div className="flex items-center justify-center gap-4 pt-2 border-t border-[#2a2a3a]">
              <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                <Shield className="w-3.5 h-3.5 text-green-500" />
                <span>100% Secure</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                <Truck className="w-3.5 h-3.5 text-blue-500" />
                <span>Free Shipping ₹1999+</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                <span>Easy Returns</span>
              </div>
            </div>
          </div>

          {/* Error Message */}
          <AnimatePresence>
            {paymentError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mx-4 mb-3 p-3 rounded-xl bg-red-600/20 border border-red-500/30 text-red-400 text-sm flex items-center gap-2"
              >
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{paymentError}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Pay Button */}
          <div className="p-4 border-t border-[#2a2a3a] bg-[#0a0a0e]">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handlePayment}
              disabled={loading || !scriptLoaded.current}
              className="w-full py-3.5 px-6 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-base uppercase tracking-wider flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-red-600/30"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <CreditCard className="w-5 h-5" />
                  <span>Pay {formatINR(orderData.totalAmount)}</span>
                </>
              )}
            </motion.button>
            <p className="text-center text-[11px] text-slate-500 mt-3 font-mono">
              {scriptLoaded.current ? 'Secured by Razorpay' : 'Loading payment gateway...'}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};