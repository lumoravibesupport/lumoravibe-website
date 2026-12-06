import React, { useState } from 'react';
import { ArrowUpRight, Compass, Sparkles, Sun, Zap } from 'lucide-react';
import { PHILOSOPHY_PILLARS } from '../data/siteContent';
import { Reveal } from '../hooks/useReveal';
import { LumoraWordmark } from './LumoraLogo';

export default function Philosophy() {
  const [activePillar, setActivePillar] = useState('lumora');

  return (
    <section id="philosophy" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9A5B2A]">
              <Sparkles className="w-3.5 h-3.5" />
              Our Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#1A2A3A]">
              Illuminating Trade. Engineered for Speed.
            </h2>
            <p className="text-base sm:text-lg text-[#4A5568] leading-relaxed">
              Our identity defines our commitment: illuminating international trade corridors while
              maintaining the speed, adaptability, and collaborative power required in modern global
              retail.
            </p>
          </div>
        </Reveal>

        {/* Centerpiece Copper Ring Wordmark (Deck Page 3 homage) */}
        <Reveal delay={100}>
          <div className="my-12 sm:my-16 flex justify-center">
            <div className="relative group flex items-center justify-center">
              <div
                aria-hidden="true"
                className={`absolute -inset-6 rounded-full blur-2xl transition-opacity duration-500 ${
                  activePillar === 'lumora'
                    ? 'bg-[#B87333]/25 opacity-90'
                    : 'bg-[#1A2A3A]/15 opacity-80'
                }`}
              />
              <div
                className={`relative w-56 h-56 sm:w-72 sm:h-72 rounded-full flex flex-col items-center justify-center bg-[#FAF8F5]/90 backdrop-blur-md border-[3px] transition-all duration-500 shadow-editorial ${
                  activePillar === 'lumora'
                    ? 'border-[#B87333] shadow-bronze-glow'
                    : 'border-[#9A5B2A]'
                }`}
              >
                <div className="absolute inset-2.5 rounded-full border border-[#B87333]/25 pointer-events-none" />
                <LumoraWordmark size="lg" />
                <span className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4A5568]">
                  {activePillar === 'lumora' ? 'LUMORA · The Light' : 'VIBE · The Ecosystem'}
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Interactive 2-Card Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {PHILOSOPHY_PILLARS.map((pillar, index) => {
            const isSelected = activePillar === pillar.id;
            const Icon = pillar.id === 'lumora' ? Sun : Zap;

            return (
              <Reveal key={pillar.id} delay={index * 100}>
                <button
                  type="button"
                  onClick={() => setActivePillar(pillar.id)}
                  onMouseEnter={() => setActivePillar(pillar.id)}
                  className={`w-full h-full text-left rounded-3xl p-7 sm:p-9 transition-all duration-300 relative overflow-hidden group ${
                    isSelected
                      ? 'bg-white shadow-editorial border border-[#B87333]/45 ring-1 ring-[#B87333]/20 -translate-y-1'
                      : 'sand-card hover:bg-white/90 hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-300 ${
                          isSelected
                            ? 'bg-[#1A2A3A] text-[#B87333]'
                            : 'bg-[#FAF8F5] text-[#9A5B2A] border border-[#B87333]/20'
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A5B2A]">
                          {pillar.code}
                        </p>
                        <h3 className="text-xl sm:text-2xl font-bold text-[#1A2A3A]">
                          {pillar.code} · {pillar.subtitle}
                        </h3>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`w-5 h-5 transition-transform duration-300 ${
                        isSelected
                          ? 'text-[#B87333] translate-x-0.5 -translate-y-0.5'
                          : 'text-[#4A5568]/50'
                      }`}
                    />
                  </div>

                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed mb-6">
                    {pillar.summary}
                  </p>

                  <div className="pt-5 border-t border-[#B87333]/15 space-y-2.5">
                    {pillar.focusPoints.map((point) => (
                      <div key={point} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#1A2A3A]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B87333] shrink-0" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Boundaryless Commerce Banner */}
        <Reveal delay={180}>
          <div className="mt-8 rounded-3xl bg-[#1A2A3A] text-[#FAF8F5] p-6 sm:p-8 lg:px-10 shadow-editorial relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#B87333]/20 blur-2xl"
            />
            <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5 max-w-4xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#B87333]">
                  <Compass className="w-4 h-4" />
                  <span>Boundaryless Commerce</span>
                </div>
                <p className="text-sm sm:text-base text-[#FAF8F5]/90 leading-relaxed">
                  By combining institutional trade insight with modern digital agility, we create
                  transparent, resilient distribution paths for ambitious consumer brands.
                </p>
              </div>
              <span className="inline-flex items-center self-start md:self-center px-4 py-2 rounded-full bg-white/10 border border-[#B87333]/35 text-xs font-semibold tracking-wide text-[#FAF8F5] shrink-0">
                Insight + Agility
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
