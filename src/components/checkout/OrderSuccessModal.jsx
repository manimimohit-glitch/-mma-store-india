import React from 'react';
import { useUI } from '../../context/UIContext';
import { CheckCircle2, MessageCircle, ShoppingBag, Truck, ShieldCheck, Printer, ArrowRight } from 'lucide-react';
import { formatINR, generateWhatsAppLink } from '../../utils/formatters';

export const OrderSuccessModal = () => {
  const { orderSuccessData, setOrderSuccessData, navigateToView } = useUI();

  if (!orderSuccessData) return null;

  const { orderId, date, items, totalAmount, customer, shippingFee, discountAmount } = orderSuccessData;

  const handleWhatsAppSend = () => {
    const link = generateWhatsAppLink({
      type: 'order',
      items,
      total: totalAmount,
      customer: {
        ...customer,
        orderId,
      }
    });
    window.open(link, '_blank');
  };

  const handleClose = () => {
    setOrderSuccessData(null);
    navigateToView('home');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-xl bg-[#0c0c16] border border-combat-700 rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 text-slate-100 p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Success Badge */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/40 shadow-lg">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wide">
            ORDER CONFIRMED!
          </h2>
          <p className="text-xs text-combat-400 font-mono">
            Invoice ID: <span className="text-gold-metallic font-bold">{orderId}</span> • {date}
          </p>
        </div>

        {/* Dispatch Promise Card */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-combat-900 to-combat-900 border border-emerald-500/40 text-xs space-y-1.5 font-mono">
          <div className="flex items-center gap-2 text-emerald-400 font-bold">
            <Truck className="w-4 h-4" />
            <span>Fulfillment Dispatched in 24 Hours!</span>
          </div>
          <p className="text-combat-300 text-[11px]">
            Delivery to <strong className="text-white">{customer.name}</strong>, {customer.address}, {customer.city} ({customer.pincode}) via Bluedart / Delhivery Express.
          </p>
        </div>

        {/* Order Items Summary */}
        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          <div className="text-[11px] font-mono font-bold uppercase text-combat-400">
            Purchased Gear ({items.length} items):
          </div>
          <div className="space-y-1.5">
            {items.map((item, idx) => (
              <div
                key={idx}
                className="p-2.5 bg-combat-850 rounded-xl border border-combat-750 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2 truncate">
                  <span className="font-bold text-white truncate">{item.title}</span>
                  <span className="text-[10px] font-mono bg-combat-750 px-1.5 py-0.5 rounded text-combat-300">
                    {item.selectedSize}
                  </span>
                  <span className="text-[10px] font-mono text-combat-400">
                    x{item.quantity}
                  </span>
                </div>
                <span className="font-mono font-bold text-white shrink-0 ml-2">
                  {formatINR(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Totals */}
        <div className="p-4 bg-combat-900 rounded-xl border border-combat-800 space-y-1 text-xs font-mono">
          <div className="flex justify-between text-combat-400">
            <span>Payment Mode:</span>
            <span className="text-white uppercase font-bold">{customer.paymentMethod}</span>
          </div>
          <div className="flex justify-between text-combat-400">
            <span>Shipping:</span>
            <span className="text-emerald-400 font-bold">FREE Express</span>
          </div>
          <div className="flex justify-between text-sm font-bold text-white pt-1.5 border-t border-combat-800">
            <span>Grand Total Paid:</span>
            <span className="text-red-400 text-base">{formatINR(totalAmount)}</span>
          </div>
        </div>

        {/* Action Triggers */}
        <div className="space-y-2.5 pt-1">
          <button
            onClick={handleWhatsAppSend}
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors border border-emerald-500/50 shadow-lg"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Send Order Confirmation on WhatsApp</span>
          </button>

          <button
            onClick={handleClose}
            className="w-full py-3 bg-combat-800 hover:bg-combat-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors"
          >
            Return to Store
          </button>
        </div>

      </div>
    </div>
  );
};
