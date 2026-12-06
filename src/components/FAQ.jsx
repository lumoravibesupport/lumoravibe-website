import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';
import { Reveal } from '../hooks/useReveal';

export default function FAQ() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-3 mb-12 text-left">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9A5B2A]">
              <HelpCircle className="w-3.5 h-3.5" />
              Clarity Before Launch
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#1A2A3A]">
              Frequently Asked Questions
            </h2>
          </div>
        </Reveal>

        <div className="max-w-4xl space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <Reveal key={item.id} delay={idx * 70}>
                <div
                  className={`rounded-3xl transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'bg-white border border-[#B87333]/40 shadow-editorial'
                      : 'sand-card hover:bg-white/85'
                  }`}
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full text-left px-6 sm:px-8 py-6 flex items-center justify-between gap-4 focus:outline-none"
                  >
                    <span className="text-base sm:text-lg font-bold text-[#1A2A3A] leading-snug">
                      {item.question}
                    </span>
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#1A2A3A] text-[#B87333] rotate-180'
                          : 'bg-[#FAF8F5] text-[#9A5B2A] border border-[#B87333]/20'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`accordion-content ${isOpen ? 'is-open' : ''}`}
                  >
                    <div className="accordion-inner">
                      <div className="px-6 sm:px-8 pb-6 pt-1 text-sm sm:text-base text-[#4A5568] leading-relaxed border-t border-[#B87333]/10">
                        <p className="pt-4">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
