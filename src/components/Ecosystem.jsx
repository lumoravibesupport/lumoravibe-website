import React, { useState } from 'react';
import { Handshake, Laptop, Network, Ship, Store } from 'lucide-react';
import { ECOSYSTEM_PARTNERS } from '../data/siteContent';
import { Reveal } from '../hooks/useReveal';

const PARTNER_ICONS = {
  brokers: Store,
  logistics: Ship,
  dealers: Handshake,
  omni: Laptop,
};

export default function Ecosystem() {
  const [selectedId, setSelectedId] = useState('all');

  const activePartner = ECOSYSTEM_PARTNERS.find((p) => p.id === selectedId);

  return (
    <section id="ecosystem" className="py-20 sm:py-28 bg-[#F3ECE4]/55 border-y border-[#B87333]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9A5B2A]">
                <Network className="w-3.5 h-3.5" />
                An Agile Global Partner Ecosystem
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#1A2A3A]">
                Agile. Scalable. Partner-led.
              </h2>
              <p className="text-base sm:text-lg text-[#4A5568] leading-relaxed">
                Instead of heavy internal infrastructure that slows expansion and raises capital costs,
                we deploy a handpicked ecosystem of global specialists: maximum agility and infinite
                scaling for our partners.
              </p>
            </div>

            {/* Interactive Pill Switcher */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter Partner Ecosystem"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedId === 'all'}
                onClick={() => setSelectedId('all')}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  selectedId === 'all'
                    ? 'bg-[#1A2A3A] text-[#FAF8F5] shadow-sm'
                    : 'bg-white/80 text-[#4A5568] border border-[#B87333]/20 hover:text-[#1A2A3A]'
                }`}
              >
                All Pillars
              </button>
              {ECOSYSTEM_PARTNERS.map((partner) => {
                const isSelected = selectedId === partner.id;
                return (
                  <button
                    key={partner.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(partner.id)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                      isSelected
                        ? 'bg-[#9A5B2A] text-[#FAF8F5] shadow-bronze-glow'
                        : 'bg-white/80 text-[#4A5568] border border-[#B87333]/20 hover:text-[#1A2A3A] hover:border-[#B87333]/45'
                    }`}
                  >
                    {partner.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* 4 Partner Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ECOSYSTEM_PARTNERS.map((partner, index) => {
            const Icon = PARTNER_ICONS[partner.id] || Store;
            const isHighlighted = selectedId === 'all' || selectedId === partner.id;
            const isFocused = selectedId === partner.id;

            return (
              <Reveal key={partner.id} delay={index * 70}>
                <button
                  type="button"
                  onClick={() => setSelectedId(isFocused ? 'all' : partner.id)}
                  className={`w-full h-full text-left rounded-3xl p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between group ${
                    isFocused
                      ? 'bg-white border-2 border-[#B87333] shadow-editorial -translate-y-1.5'
                      : isHighlighted
                        ? 'bg-white/90 border border-[#B87333]/20 hover:border-[#B87333]/50 hover:-translate-y-1 hover:shadow-editorial'
                        : 'bg-white/45 border border-[#B87333]/10 opacity-55 hover:opacity-90'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-300 ${
                          isFocused
                            ? 'bg-[#1A2A3A] text-[#B87333]'
                            : 'bg-[#F3ECE4] text-[#9A5B2A] group-hover:bg-[#1A2A3A] group-hover:text-[#B87333]'
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-[#B87333]/70">0{index + 1}</span>
                    </div>

                    <h3 className="text-lg font-bold text-[#1A2A3A] mb-3 leading-snug">
                      {partner.title}
                    </h3>
                    <p className="text-sm text-[#4A5568] leading-relaxed">{partner.description}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#B87333]/15">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#9A5B2A]">
                      {partner.scope}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Interactive Partner Spotlight Bar */}
        {activePartner && (
          <div className="mt-8 glass-panel rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#B87333]/30">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A5B2A]">
                Partner Spotlight · {activePartner.title}
              </p>
              <p className="text-sm sm:text-base text-[#1A2A3A] font-medium">{activePartner.detail}</p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedId('all')}
              className="self-start sm:self-center px-4 py-2 rounded-full text-xs font-semibold bg-[#F3ECE4] text-[#1A2A3A] hover:bg-[#EAE0D5] transition-colors shrink-0"
            >
              Show All 4 Pillars
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
