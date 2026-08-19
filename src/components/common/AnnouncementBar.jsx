import React from 'react';
import { Truck, ShieldCheck, MessageCircle, Phone } from 'lucide-react';

export const AnnouncementBar = () => {
  return (
    <div className="bg-[#111116] border-b border-[#22222a] text-slate-300 text-xs py-2 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        
        {/* Left Message */}
        <div className="flex items-center gap-2 font-medium text-[11px] sm:text-xs">
          <Truck className="w-3.5 h-3.5 text-red-500 shrink-0" />
          <span>
            <strong className="text-white">FREE Express Shipping</strong> on all orders above ₹999 across India
          </span>
        </div>

        {/* Right Info */}
        <div className="hidden md:flex items-center gap-5 text-[11px] text-slate-400 font-mono">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            Dispatched from Meerut, UP (2-4 Days Delivery)
          </span>
          <span className="text-slate-600">•</span>
          <a
            href="tel:+918112298158"
            className="hover:text-white transition-colors flex items-center gap-1 text-slate-300"
          >
            <Phone className="w-3 h-3 text-red-500" />
            <span>+91 8112298158</span>
          </a>
          <span className="text-slate-600">•</span>
          <a
            href="https://wa.me/918112298158"
            target="_blank"
            rel="noreferrer"
            className="hover:text-emerald-400 transition-colors flex items-center gap-1 text-emerald-400 font-semibold"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp Support</span>
          </a>
        </div>

      </div>
    </div>
  );
};
