import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Coffee,
  HeartHandshake,
  Home,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';
import { INDUSTRIES } from '../data/siteContent';
import { Reveal } from '../hooks/useReveal';

const INDUSTRY_ICONS = {
  'consumer-goods': ShoppingBag,
  'food-beverage': Coffee,
  'lifestyle-home': Home,
  'electronics-tech': Smartphone,
  'health-wellness': HeartHandshake,
};

const DESCRIPTION_OVERRIDE = {
  'lifestyle-home':
    'Practical household small utilities designed to enhance everyday living styles, identifying brands that fulfill real household needs across retail and cross-border channels.',
  'health-wellness':
    'Skincare, personal care, and modern wellness formulations positioned for high-trust international retail and D2C growth.',
};

const CAPABILITIES_OVERRIDE = {
  'health-wellness': [
    'High-trust pharmacy, beauty retail & digital storefronts',
    'Creator-led localized brand storytelling',
    'International import and export',
  ],
};

const COMPLIANCE_TEXT = {
  'consumer-goods':
    'Pre-Export Compliance: Partner for Packaging adaptation, Barcode & Labelling & Regulation Advice.',
  'food-beverage':
    'Pre-Export Compliance: Partner for Packaging adaptation, Barcode & Labelling & Regulation Advice.',
  'lifestyle-home':
    'Pre-Export Compliance Reminders: Material safety standards, eco-labeling verification, and retail-ready bilingual tags.',
  'electronics-tech':
    'Pre-Export Compliance Reminders:  Electrical safety certifications and battery transport protocols.',
  'health-wellness':
    'Pre-Export Compliance Reminder:  Ingredient Compliance, cosmetic/supplement registration, and bilingual claims review.',
};

export default function Industries({ onNavigateConnect }) {
  const [selectedId, setSelectedId] = useState(INDUSTRIES[0].id);

  const selectedIndustry = INDUSTRIES.find((ind) => ind.id === selectedId) || INDUSTRIES[0];
  const SelectedIcon = INDUSTRY_ICONS[selectedIndustry.id] || ShoppingBag;

  const getTitle = (ind) => {
    if (ind.id === 'lifestyle-home') return 'Lifestyle and Household';
    if (ind.id === 'health-wellness') return 'Health and Wellness';
    return ind.title;
  };

  const getSummary = (ind) => DESCRIPTION_OVERRIDE[ind.id] || ind.summary;

  const getCapabilities = (ind) => CAPABILITIES_OVERRIDE[ind.id] || ind.capabilities;

  return (
    <section id="industries" className="py-20 sm:py-28 bg-[#F3ECE4]/55 border-y border-[#B87333]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9A5B2A]">
                Sector Focus
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#1A2A3A]">
                Core Industries We Serve
              </h2>
              <p className="text-base sm:text-lg text-[#4A5568] leading-relaxed">
                Explore how LumoraVibe supports channel strategy, fulfillment, and paid compliance
                reminders or specialist introductions across five consumer categories.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Industry categories">
              {INDUSTRIES.map((ind) => {
                const active = ind.id === selectedId;
                return (
                  <button
                    key={ind.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedId(ind.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                      active
                        ? 'bg-[#1A2A3A] text-[#FAF8F5] shadow-sm'
                        : 'bg-white/80 text-[#4A5568] border border-[#B87333]/20 hover:text-[#1A2A3A]'
                    }`}
                  >
                    {ind.shortName}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-3.5">
            {INDUSTRIES.map((ind, idx) => {
              const Icon = INDUSTRY_ICONS[ind.id] || ShoppingBag;
              const isSelected = ind.id === selectedId;

              return (
                <Reveal key={ind.id} delay={idx * 55}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(ind.id)}
                    className={`w-full text-left rounded-2xl p-4 sm:p-5 flex items-center gap-4 transition-all duration-300 group ${
                      isSelected
                        ? 'bg-white border-2 border-[#B87333] shadow-editorial translate-x-1'
                        : 'bg-[#FAF8F5]/85 border border-[#B87333]/15 hover:bg-white hover:border-[#B87333]/40'
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                        isSelected
                          ? 'bg-[#1A2A3A] text-[#B87333]'
                          : 'bg-[#F3ECE4] text-[#9A5B2A] group-hover:bg-[#1A2A3A] group-hover:text-[#B87333]'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-base sm:text-lg font-bold text-[#1A2A3A] truncate">
                        {getTitle(ind)}
                      </h3>
                      <p className="text-xs text-[#4A5568] mt-0.5 line-clamp-1">{getSummary(ind)}</p>
                    </div>

                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                        isSelected
                          ? 'text-[#B87333] translate-x-0.5'
                          : 'text-[#4A5568]/40 group-hover:translate-x-0.5'
                      }`}
                    />
                  </button>
                </Reveal>
              );
            })}
          </div>

          <div className="lg:col-span-6">
            <div className="glass-panel rounded-3xl p-7 sm:p-9 shadow-editorial border border-[#B87333]/25 space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#1A2A3A] text-[#B87333] flex items-center justify-center shrink-0">
                    <SelectedIcon className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A5B2A]">
                      Category Brief
                    </p>
                    <h3 className="text-2xl font-bold text-[#1A2A3A]">{getTitle(selectedIndustry)}</h3>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                {getSummary(selectedIndustry)}
              </p>

              <div className="space-y-3 pt-2">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1A2A3A]">
                  Commercial & Distribution Pathways
                </p>
                <ul className="space-y-2.5">
                  {getCapabilities(selectedIndustry).map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-[#1A2A3A]">
                      <CheckCircle2 className="w-4 h-4 text-[#B87333] shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#F3ECE4] border border-[#B87333]/20 p-4 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#9A5B2A] shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#9A5B2A]">
                    Compliance Reminders & Specialist Sourcing (Support Only)
                  </p>
                  <p className="text-xs sm:text-sm text-[#1A2A3A]">
                    {COMPLIANCE_TEXT[selectedIndustry.id] || selectedIndustry.complianceNote}
                  </p>
                  <p className="text-xs text-[#4A5568] leading-relaxed">
                    We do not own or lead compliance; if paid for support, we help remind and
                    connect relevant specialists while the brand or importer retains compliance
                    responsibility.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={onNavigateConnect}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#9A5B2A] hover:text-[#1A2A3A] transition-colors group"
                >
                  <span>Inquire about {selectedIndustry.shortName} placement</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
