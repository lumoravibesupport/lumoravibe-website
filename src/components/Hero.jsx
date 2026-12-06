import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Globe2,
  Layers,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { HERO_TOGGLES } from '../data/siteContent';

export default function Hero({ onExploreSolutions, onOpenEshop }) {
  const [activePill, setActivePill] = useState('guidance');
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = Math.min(window.scrollY, 600);
      setScrollOffset(y * 0.08);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const currentMode = HERO_TOGGLES.find((item) => item.id === activePill) || HERO_TOGGLES[0];

  return (
    <section className="relative overflow-hidden pt-10 pb-20 sm:pt-14 sm:pb-28">
      {/* Floating ambient orbs with subtle scroll parallax */}
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${scrollOffset}px, 0)` }}
        className="pointer-events-none absolute -top-24 -right-20 w-[440px] h-[440px] rounded-full bg-gradient-to-br from-[#B87333]/20 via-[#9A5B2A]/10 to-transparent blur-3xl animate-float-slow"
      />
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${-scrollOffset * 0.7}px, 0)` }}
        className="pointer-events-none absolute top-40 -left-24 w-[380px] h-[380px] rounded-full bg-gradient-to-tr from-[#1A2A3A]/10 via-[#B87333]/10 to-transparent blur-3xl animate-float-delayed"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline + Interactive 2-Pill Toggle */}
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F3ECE4] border border-[#B87333]/25 text-xs font-semibold uppercase tracking-[0.14em] text-[#9A5B2A]">
              <MapPin className="w-3.5 h-3.5" />
              <span>Hong Kong Free-Trade Hub · Global Gateway</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl xl:text-[3.6rem] font-bold tracking-tight leading-[1.08] text-[#1A2A3A]">
                Elevating Commerce.{' '}
                <span className="block text-bronze-gradient">Connecting Globally.</span>
              </h1>
              <p className="text-base sm:text-lg text-[#4A5568] leading-relaxed max-w-xl">
                Headquartered in the premier international free-trade hub of Hong Kong,{' '}
                <strong className="font-semibold text-[#1A2A3A]">LumoraVibe</strong> bridges emerging,
                innovative consumer brands with high-value global marketplaces—delivering strategic
                guidance, logistical power, and boundaryless market placement.
              </p>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreSolutions}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#1A2A3A] text-[#FAF8F5] text-sm font-semibold hover:bg-[#253A50] shadow-editorial transition-all duration-300 group"
              >
                <span>Explore Solutions</span>
                <ArrowRight className="w-4 h-4 text-[#B87333] transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onOpenEshop}
                className="glow-border inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/80 text-[#1A2A3A] text-sm font-semibold hover:bg-[#F3ECE4] transition-all duration-300"
              >
                <Sparkles className="w-4 h-4 text-[#B87333]" />
                <span>Q1 2027 E-Shop Preview</span>
              </button>
            </div>

            {/* Interactive 2-Pill Toggle right in Hero */}
            <div className="glass-panel rounded-2xl p-5 sm:p-6 shadow-glass space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                  className="inline-flex p-1 rounded-full bg-[#F3ECE4] border border-[#B87333]/15"
                  role="tablist"
                  aria-label="Core Strategic Pillars"
                >
                  {HERO_TOGGLES.map((pill) => {
                    const isActive = pill.id === activePill;
                    const Icon = pill.id === 'guidance' ? Compass : Layers;
                    return (
                      <button
                        key={pill.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActivePill(pill.id)}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                          isActive
                            ? 'bg-[#1A2A3A] text-[#FAF8F5] shadow-sm'
                            : 'text-[#4A5568] hover:text-[#1A2A3A]'
                        }`}
                      >
                        <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#B87333]' : 'text-[#9A5B2A]'}`} />
                        <span>{pill.label}</span>
                      </button>
                    );
                  })}
                </div>

                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9A5B2A]">
                  {currentMode.metricValue}
                </span>
              </div>

              <div className="space-y-3 pt-1">
                <p className="text-sm sm:text-[15px] text-[#1A2A3A] leading-relaxed font-medium">
                  {currentMode.summary}
                </p>
                <ul className="grid sm:grid-cols-1 gap-2">
                  {currentMode.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4A5568]">
                      <CheckCircle2 className="w-4 h-4 text-[#B87333] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Imagery + HK Terminal Card */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-editorial border border-[#B87333]/20 bg-[#F3ECE4]">
              <img
                src="/images/hero-commerce.jpg"
                alt="Global trade partnership handshake illuminated by copper world network lines"
                className="w-full h-[360px] sm:h-[450px] object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A2A3A]/75 via-[#1A2A3A]/15 to-transparent" />

              {/* Bottom Glass Caption */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 glass-panel rounded-2xl p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#1A2A3A] text-[#FAF8F5] flex items-center justify-center shrink-0">
                    <Globe2 className="w-5 h-5 text-[#B87333]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9A5B2A]">
                      Executive Summary
                    </p>
                    <p className="text-sm font-semibold text-[#1A2A3A]">
                      Boundaryless Trade · Global Brand Acceleration
                    </p>
                  </div>
                </div>
                <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-[#F3ECE4] text-[11px] font-semibold text-[#9A5B2A] border border-[#B87333]/20 shrink-0">
                  Nov 2026 Deck
                </span>
              </div>
            </div>

            {/* Floating HK Gateway Thumbnail Card */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-8 sm:-left-6 sm:w-72 glass-panel rounded-2xl p-3 shadow-editorial border border-[#B87333]/25 flex items-center gap-3">
              <img
                src="/images/hk-gateway.jpg"
                alt="Hong Kong Victoria Harbour terminal facilities"
                className="w-20 h-16 rounded-xl object-cover shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9A5B2A]">
                  Hong Kong Port
                </p>
                <p className="text-xs font-medium text-[#1A2A3A] leading-snug">
                  Frictionless logistics & zero-tariff gateway on most goods.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
