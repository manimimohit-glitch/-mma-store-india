import React, { useState } from 'react';
import { useUI } from '../../context/UIContext';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  Send,
  CheckCircle,
  HelpCircle
} from 'lucide-react';

export const Footer = () => {
  const { navigateToCategory, navigateToView, setIsSizeCalcOpen } = useUI();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-[#09090d] text-slate-300 border-t border-[#1c1c24] relative overflow-hidden pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top 4 Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-12 border-b border-[#1c1c26]">
          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-[#111118] border border-[#1e1e28]">
            <div className="p-3 bg-red-600/10 text-red-500 rounded-lg shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Pan-India Express</h4>
              <p className="text-xs text-slate-400 mt-0.5">Free shipping over ₹999 across India.</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-[#111118] border border-[#1e1e28]">
            <div className="p-3 bg-amber-500/10 text-amber-400 rounded-lg shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Combat-Tested</h4>
              <p className="text-xs text-slate-400 mt-0.5">100% authentic sublimation quality.</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-[#111118] border border-[#1e1e28]">
            <div className="p-3 bg-blue-500/10 text-blue-400 rounded-lg shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">7-Day Size Exchange</h4>
              <p className="text-xs text-slate-400 mt-0.5">Hassle-free doorstep exchanges.</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-[#111118] border border-[#1e1e28]">
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-lg shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">WhatsApp Helpdesk</h4>
              <p className="text-xs text-slate-400 mt-0.5">Instant athlete support in minutes.</p>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <img
              src="/logo.png"
              alt="MMA Store India"
              className="h-12 w-auto object-contain"
              onError={(e) => {
                e.currentTarget.src = "/logo-header.png";
              }}
            />
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              India's premier fightwear brand manufacturing tournament-grade rashguards, 4-way stretch fight shorts, and customized team apparel for MMA fighters, BJJ academies, and combat athletes.
            </p>

            <div className="space-y-2 text-xs text-slate-300 pt-2 font-mono">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-red-500 shrink-0" />
                <span>Meerut, Uttar Pradesh, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="tel:+918112298158" className="hover:text-white transition-colors">
                  +91 8112298158
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="mailto:scarmmaindia@gmail.com" className="hover:text-white transition-colors">
                  scarmmaindia@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider border-b border-[#1f1f2a] pb-2">
              Categories
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => navigateToCategory('fighter-collection')}
                  className="hover:text-white transition-colors text-left"
                >
                  Fighter Collection
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateToCategory('rashguards')}
                  className="hover:text-white transition-colors text-left"
                >
                  Training Rashguards
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateToCategory('mma-shorts')}
                  className="hover:text-white transition-colors text-left"
                >
                  MMA & Fight Shorts
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateToCategory('fight-night-kits')}
                  className="hover:text-white transition-colors text-left"
                >
                  Walkout Jackets & Sets
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateToCategory('training-apparel')}
                  className="hover:text-white transition-colors text-left"
                >
                  Heavyweight Combat Tees
                </button>
              </li>
            </ul>
          </div>

          {/* Portals */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider border-b border-[#1f1f2a] pb-2">
              Athletes & Gyms
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => navigateToView('octagon-studio')}
                  className="text-red-400 font-semibold hover:text-red-300 flex items-center gap-1 text-left"
                >
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  Custom Gear Studio
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateToView('gym-bulk')}
                  className="hover:text-white transition-colors text-left"
                >
                  Gym & Teamwear Orders
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsSizeCalcOpen(true)}
                  className="hover:text-white transition-colors text-left"
                >
                  Size Fit Calculator
                </button>
              </li>
              <li>
                <a
                  href="https://wa.me/918112298158"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-emerald-400 transition-colors text-left flex items-center gap-1"
                >
                  <MessageCircle className="w-3 h-3 text-emerald-400" />
                  WhatsApp Direct Support
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider border-b border-[#1f1f2a] pb-2">
              Newsletter
            </h4>
            <p className="text-xs text-slate-400">
              Get drop notifications, fight night deals & sizing assistance.
            </p>

            {subscribed ? (
              <div className="p-3 bg-emerald-950/40 border border-emerald-500/40 rounded-lg text-emerald-400 text-xs flex items-center gap-2">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>Thank you! You are subscribed.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Your email address..."
                    className="w-full bg-[#15151e] border border-[#262634] text-xs text-white px-3 py-2.5 rounded-lg placeholder-slate-500 focus:outline-none focus:border-red-500"
                  />
                  <button
                    type="submit"
                    className="absolute right-1 top-1 bottom-1 px-3 bg-red-600 hover:bg-red-500 text-white rounded-md text-xs font-bold transition-colors"
                  >
                    <Send className="w-3 h-3" />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#1c1c26] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <p>© 2026 MMA Store India (Scar MMA India). All Rights Reserved.</p>

          <div className="flex items-center gap-3">
            <span className="text-slate-400 font-semibold">Payment Methods:</span>
            <span className="bg-[#14141c] px-2 py-0.5 rounded border border-[#222230] text-emerald-400">UPI / QR</span>
            <span className="bg-[#14141c] px-2 py-0.5 rounded border border-[#222230] text-slate-300">GPay</span>
            <span className="bg-[#14141c] px-2 py-0.5 rounded border border-[#222230] text-slate-300">PhonePe</span>
            <span className="bg-[#14141c] px-2 py-0.5 rounded border border-[#222230] text-slate-300">Cards</span>
            <span className="bg-[#14141c] px-2 py-0.5 rounded border border-[#222230] text-amber-400">COD</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
