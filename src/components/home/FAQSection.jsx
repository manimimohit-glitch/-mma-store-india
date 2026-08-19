import React, { useState } from 'react';
import { FAQS } from '../../data/faqs';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="py-16 bg-[#0a0a0d] border-b border-[#1c1c24]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12 space-y-2">
          <div className="text-xs font-mono font-bold uppercase text-red-500 tracking-widest flex items-center justify-center gap-1.5">
            <HelpCircle className="w-4 h-4" />
            <span>SUPPORT & FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-tight">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Everything you need to know about sizing, delivery across India, custom gym orders, and gear care.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isOpen
                    ? 'bg-[#121218] border-[#38384a] shadow-md'
                    : 'bg-[#0e0e14] border-[#1e1e28] hover:border-[#2a2a3a]'
                }`}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-red-500 font-bold">
                      0{idx + 1}.
                    </span>
                    <span className="text-sm sm:text-base font-bold text-white uppercase tracking-wide">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-red-500' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-[#1a1a24] animate-in fade-in duration-150">
                    <p>{faq.answer}</p>
                    <span className="inline-block mt-3 text-[10px] font-mono text-slate-400 bg-[#161620] px-2.5 py-1 rounded">
                      Category: {faq.category}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Support Banner */}
        <div className="mt-10 p-6 rounded-2xl bg-[#121218] border border-[#20202c] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white uppercase">Have a sizing or custom gear query?</h4>
            <p className="text-xs text-slate-400 mt-0.5">Chat directly with our fighter support crew on WhatsApp (+91 8112298158).</p>
          </div>
          <a
            href="https://wa.me/918112298158?text=Hi%20MMA%20Store%20India%2C%20I%20have%20a%20question%20about%20your%20gear!"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center gap-2 transition-colors shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
