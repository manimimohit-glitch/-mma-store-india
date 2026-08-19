import React, { useState } from 'react';
import { Building2, ShieldCheck, Sparkles, MessageCircle, Send, CheckCircle2, Flame, Award, Truck } from 'lucide-react';
import { formatINR, generateWhatsAppLink } from '../../utils/formatters';

export const GymBulkPortal = () => {
  const [gymName, setGymName] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [quantity, setQuantity] = useState('30');
  const [gearTypes, setGearTypes] = useState('Custom Rashguards + Fight Shorts');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Volume price calculator
  const qtyNum = parseInt(quantity, 10) || 10;
  let discountTier = 15;
  if (qtyNum >= 50) discountTier = 35;
  else if (qtyNum >= 25) discountTier = 25;

  const basePricePerUnit = 1600;
  const discountedPricePerUnit = Math.round(basePricePerUnit * (1 - discountTier / 100));
  const estimatedTotal = discountedPricePerUnit * qtyNum;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsAppSend = () => {
    const link = generateWhatsAppLink({
      type: 'gym_bulk',
      customer: {
        gymName,
        name: contactName,
        phone,
        city,
        state,
        quantity: `${quantity} Pieces`,
        gearTypes,
        notes,
      }
    });
    window.open(link, '_blank');
  };

  return (
    <div className="py-12 bg-[#060608] min-h-screen text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-champ/15 border border-gold-champ/30 text-gold-metallic text-xs font-mono font-bold uppercase">
            <Building2 className="w-4 h-4" />
            <span>ACADEMY & GYM PARTNERSHIP</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            CUSTOM TEAMWEAR & BULK PORTAL
          </h1>
          <p className="text-xs sm:text-sm text-combat-400">
            Outfit your entire combat team, fight promotion, or BJJ academy with customized sublimated rashguards, fight shorts, and walkout podium wear.
          </p>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 bg-[#0e0e16] border border-combat-700/80 rounded-2xl space-y-2">
            <div className="p-3 bg-red-combat/20 text-red-combat rounded-xl w-fit">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold uppercase text-white">Free Custom 3D Design</h3>
            <p className="text-xs text-combat-400">
              Our professional design studio creates free 3D mockups incorporating your gym logo, sponsor badges, and team colors.
            </p>
          </div>

          <div className="p-6 bg-[#0e0e16] border border-combat-700/80 rounded-2xl space-y-2">
            <div className="p-3 bg-gold-champ/20 text-gold-metallic rounded-xl w-fit">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold uppercase text-white">Up to 35% Wholesale Margin</h3>
            <p className="text-xs text-combat-400">
              Direct factory pricing from Meerut/Delhi manufacturing facilities. Resell to your academy members at healthy profit margins.
            </p>
          </div>

          <div className="p-6 bg-[#0e0e16] border border-combat-700/80 rounded-2xl space-y-2">
            <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl w-fit">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold uppercase text-white">7-10 Days Fast Dispatch</h3>
            <p className="text-xs text-combat-400">
              Rapid manufacturing turnarounds with insured air express shipping to all 28 Indian states & union territories.
            </p>
          </div>
        </div>

        {/* 2-Column Section: Inquiry Form & Live Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Inquiry Form */}
          <div className="lg:col-span-7 bg-[#0c0c14] border border-combat-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold uppercase text-white">
                Request Gym Quotation & Free Mockup
              </h2>
              <p className="text-xs text-combat-400">
                Fill in your academy details and our teamwear lead will respond within 2 hours.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 bg-emerald-950/40 border border-emerald-500/50 rounded-2xl text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="text-lg font-bold text-white uppercase">Inquiry Received!</h3>
                <p className="text-xs text-combat-300">
                  Thank you, Coach {contactName || ''}! Our production team will contact you at {phone} with sample digital mockups.
                </p>
                <button
                  onClick={handleWhatsAppSend}
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 mx-auto transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Open WhatsApp Fast-Track</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-mono text-combat-300 block mb-1 font-semibold">
                      Gym / Academy Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={gymName}
                      onChange={(e) => setGymName(e.target.value)}
                      placeholder="e.g. Kraken BJJ Academy"
                      className="w-full bg-combat-850 border border-combat-700 px-3.5 py-2.5 rounded-xl text-white focus:outline-none focus:border-red-combat"
                    />
                  </div>

                  <div>
                    <label className="font-mono text-combat-300 block mb-1 font-semibold">
                      Coach / Head Contact Person *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="e.g. Coach Vikram Singh"
                      className="w-full bg-combat-850 border border-combat-700 px-3.5 py-2.5 rounded-xl text-white focus:outline-none focus:border-red-combat"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="font-mono text-combat-300 block mb-1 font-semibold">
                      WhatsApp / Mobile *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 9876543210"
                      className="w-full bg-combat-850 border border-combat-700 px-3.5 py-2.5 rounded-xl text-white focus:outline-none focus:border-red-combat"
                    />
                  </div>

                  <div>
                    <label className="font-mono text-combat-300 block mb-1 font-semibold">
                      City
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Bangalore"
                      className="w-full bg-combat-850 border border-combat-700 px-3.5 py-2.5 rounded-xl text-white focus:outline-none focus:border-red-combat"
                    />
                  </div>

                  <div>
                    <label className="font-mono text-combat-300 block mb-1 font-semibold">
                      State
                    </label>
                    <input
                      type="text"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="e.g. Karnataka"
                      className="w-full bg-combat-850 border border-combat-700 px-3.5 py-2.5 rounded-xl text-white focus:outline-none focus:border-red-combat"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-mono text-combat-300 block mb-1 font-semibold">
                      Estimated Order Quantity *
                    </label>
                    <select
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full bg-combat-850 border border-combat-700 px-3.5 py-2.5 rounded-xl text-white focus:outline-none focus:border-red-combat cursor-pointer"
                    >
                      <option value="15">10 - 24 Pieces (15% Wholesale Discount)</option>
                      <option value="35">25 - 49 Pieces (25% Wholesale Discount)</option>
                      <option value="75">50 - 100+ Pieces (35% Bulk Discount + Free Artwork)</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-mono text-combat-300 block mb-1 font-semibold">
                      Required Gear Types
                    </label>
                    <input
                      type="text"
                      value={gearTypes}
                      onChange={(e) => setGearTypes(e.target.value)}
                      placeholder="e.g. Long Sleeve Rashguards, Shorts"
                      className="w-full bg-combat-850 border border-combat-700 px-3.5 py-2.5 rounded-xl text-white focus:outline-none focus:border-red-combat"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-mono text-combat-300 block mb-1 font-semibold">
                    Specific Logo / Color / Tournament Requirements:
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell us about your team colors, BJJ belt ranks required, or specific date needed..."
                    className="w-full bg-combat-850 border border-combat-700 p-3 rounded-xl text-white focus:outline-none focus:border-red-combat"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3.5 bg-gradient-to-r from-red-combat to-red-dark hover:from-red-neon hover:to-red-combat text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-neon-red flex items-center justify-center gap-2 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Gym Quotation Request</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppSend}
                    className="py-3.5 px-5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Direct WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Live Tier Pricing Calculator */}
          <div className="lg:col-span-5 bg-[#0e0e16] border border-combat-700/80 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-combat-800">
              <span className="text-xs font-mono font-bold uppercase text-gold-metallic">
                Instant Tier Pricing Estimator
              </span>
              <span className="text-[10px] font-mono bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30">
                {discountTier}% Tier Active
              </span>
            </div>

            {/* Breakdown */}
            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between text-combat-400">
                <span>Standard Retail Price / Unit:</span>
                <span className="text-white line-through">{formatINR(basePricePerUnit)}</span>
              </div>
              <div className="flex justify-between text-emerald-400">
                <span>Wholesale Gym Discount:</span>
                <span>-{discountTier}%</span>
              </div>
              <div className="flex justify-between text-white font-bold text-sm pt-2 border-t border-combat-800">
                <span>Discounted Unit Rate:</span>
                <span className="text-gold-metallic">{formatINR(discountedPricePerUnit)} / pc</span>
              </div>
              <div className="flex justify-between text-combat-400">
                <span>Total Quantity Selected:</span>
                <span className="text-white font-bold">{qtyNum} Units</span>
              </div>
              <div className="flex justify-between text-base font-black text-white pt-3 border-t border-combat-800">
                <span className="uppercase">Estimated Investment:</span>
                <span className="text-red-400">{formatINR(estimatedTotal)}</span>
              </div>
            </div>

            {/* Perks included */}
            <div className="p-4 bg-combat-900 rounded-2xl border border-combat-800 space-y-2 text-xs text-combat-300">
              <div className="font-bold text-white uppercase text-[11px] font-mono text-gold-metallic">
                All Bulk Gym Orders Include:
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Free Vector Digitization of Gym Logo</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Custom Individual Athlete Name Printing</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Mix & Match Sizes (S to 3XL) with zero penalty</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Free Air-Express Delivery Across India</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
