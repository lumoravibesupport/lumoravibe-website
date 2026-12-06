import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  LineChart,
  Megaphone,
  PackageCheck,
  SearchCheck,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { SOLUTIONS_DATA } from '../data/siteContent';
import { Reveal } from '../hooks/useReveal';

const ITEM_ICONS = {
  strategy: LineChart,
  marketing: Megaphone,
  distribution: Share2,
  logistics: Truck,
  sourcing: SearchCheck,
  fulfillment: PackageCheck,
  compliance: ShieldCheck,
};

export default function Solutions({ onNavigateConnect }) {
  const [activeTab, setActiveTab] = useState('brands');
  const current = SOLUTIONS_DATA[activeTab];

  return (
    <section id="solutions" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9A5B2A]">
                Integrated Trade Solutions
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#1A2A3A]">
                Tailored Execution for Both Sides of Commerce
              </h2>
            </div>

            {/* Dual-Mode Tab Switcher */}
            <div
              className="inline-flex p-1.5 rounded-full bg-[#F3ECE4] border border-[#B87333]/20 self-start md:self-auto"
              role="tablist"
              aria-label="Solution modes"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'brands'}
                onClick={() => setActiveTab('brands')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  activeTab === 'brands'
                    ? 'bg-[#1A2A3A] text-[#FAF8F5] shadow-sm'
                    : 'text-[#4A5568] hover:text-[#1A2A3A]'
                }`}
              >
                <Building2 className={`w-4 h-4 ${activeTab === 'brands' ? 'text-[#B87333]' : ''}`} />
                <span>For Brand Partners</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'buyers'}
                onClick={() => setActiveTab('buyers')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  activeTab === 'buyers'
                    ? 'bg-[#1A2A3A] text-[#FAF8F5] shadow-sm'
                    : 'text-[#4A5568] hover:text-[#1A2A3A]'
                }`}
              >
                <ShoppingBag className={`w-4 h-4 ${activeTab === 'buyers' ? 'text-[#B87333]' : ''}`} />
                <span>For Buyers & Channels</span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Active Mode Copper Banner (Deck Pages 5 & 6 homage) */}
        <Reveal delay={80}>
          <div className="rounded-3xl bg-gradient-to-r from-[#9A5B2A] via-[#A96530] to-[#B87333] text-[#FAF8F5] p-7 sm:p-10 shadow-editorial mb-8 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute right-0 top-0 bottom-0 w-1/2 bg-[radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.16),transparent_65%)] pointer-events-none"
            />
            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FAF8F5]/85">
                  {current.eyebrow}
                </p>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
                  {current.headline}
                </h3>
                <p className="text-sm sm:text-base text-[#FAF8F5]/90 leading-relaxed pt-1">
                  {current.intro}
                </p>
              </div>
              <button
                type="button"
                onClick={onNavigateConnect}
                className="self-start lg:self-center inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FAF8F5] text-[#1A2A3A] text-sm font-semibold hover:bg-white transition-all shadow-sm shrink-0 group"
              >
                <span>Partner With Us</span>
                <ArrowRight className="w-4 h-4 text-[#9A5B2A] transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Solutions Grid */}
        <div
          className={`grid gap-6 ${
            current.items.length === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'
          }`}
        >
          {current.items.map((item, idx) => {
            const Icon = ITEM_ICONS[item.id] || LineChart;
            return (
              <div
                key={item.id}
                className="sand-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:bg-white hover:-translate-y-1 hover:shadow-editorial hover:border-[#B87333]/40 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-[#B87333]/20 text-[#9A5B2A] flex items-center justify-center group-hover:bg-[#1A2A3A] group-hover:text-[#B87333] transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/80 border border-[#B87333]/15 text-[11px] font-semibold uppercase tracking-wider text-[#9A5B2A]">
                      {item.tag}
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-[#1A2A3A] mb-3">{item.title}</h4>
                  <p className="text-sm text-[#4A5568] leading-relaxed">{item.description}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#B87333]/15 flex items-center justify-between text-xs font-semibold text-[#9A5B2A]">
                  <span>0{idx + 1}</span>
                  <span className="opacity-75 group-hover:opacity-100 transition-opacity">
                    {activeTab === 'brands' ? 'Brand Expansion' : 'Channel Readiness'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
