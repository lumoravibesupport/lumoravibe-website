import React, { useEffect, useState } from 'react';
import { HERO_TOGGLES } from '../data/siteContent';

export default function Hero() {
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = Math.min(window.scrollY, 600);
      setScrollOffset(y * 0.08);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const guidanceItem =
    HERO_TOGGLES.find((item) => item.id === 'guidance') || HERO_TOGGLES[0];
  const placementItem =
    HERO_TOGGLES.find((item) => item.id === 'placement') ||
    HERO_TOGGLES[1] ||
    HERO_TOGGLES[0];

  const staticBoxes = [guidanceItem, placementItem];

  return (
    <section className="relative overflow-hidden pt-6 pb-20 sm:pt-10 sm:pb-28">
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
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column (6 cols): Headline, Updated Copy & 2 Styled Boxes */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl xl:text-[3.35rem] font-bold tracking-tight leading-[1.08] text-[#1A2A3A]">
                Elevating Commerce.{' '}
                <span className="block text-bronze-gradient">Connecting Globally.</span>
              </h1>

              <div className="space-y-4 text-sm sm:text-base text-[#4A5568] leading-relaxed">
                <p>
                  <strong className="font-semibold text-[#1A2A3A]">LumoraVibe</strong> is a
                  modern, agile, and forward-looking commerce connector. Headquartered in the
                  premier international free-trade hub of Hong Kong, we bridge the gap between
                  emerging, innovative consumer brands and high-value global marketplaces.
                </p>
                <p>
                  Today&apos;s shoppers are global citizens demanding unparalleled experiences,
                  exceptional value, and seamless access to international innovations. Recognizing
                  this rapid evolution in consumer behavior,{' '}
                  <strong className="font-semibold text-[#1A2A3A]">LumoraVibe</strong> provides the
                  strategic guidance, logistical power, and market placement required to make
                  boundaryless trade a reality.
                </p>
              </div>
            </div>

            {/* 2 Static Boxes: Strategic Guidance & Market Placement */}
            <div className="grid sm:grid-cols-2 gap-4 pt-1">
              {staticBoxes.map((box) => (
                <div
                  key={box.id}
                  className="rounded-2xl p-5 sm:p-6 bg-[#EFE7DD] border border-[#B87333]/20 space-y-2.5"
                >
                  <h2 className="text-xl sm:text-2xl font-bold text-[#9A5B2A] tracking-tight leading-snug">
                    {box.label}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed">
                    {box.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (6 cols): Clean Hero Photo Aligned at Top */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-editorial border border-[#B87333]/20 bg-[#F3ECE4]">
              <img
                src="/images/hero-commerce.jpg"
                alt="Global trade partnership handshake illuminated by copper world network lines"
                className="w-full h-[460px] sm:h-[560px] object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
