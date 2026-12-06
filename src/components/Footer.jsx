import React from 'react';
import { LumoraMark, LumoraWordmark } from './LumoraLogo';

export default function Footer({ onNavigateSection, onOpenEshop }) {
  return (
    <footer className="bg-[#FAF8F5] border-t border-[#B87333]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-[#B87333]/15">
          <div className="space-y-3">
            <div className="inline-flex items-baseline gap-2">
              <LumoraWordmark size="md" />
              <span className="text-lg sm:text-xl font-bold tracking-tight text-[#9A5B2A]">
                International
              </span>
            </div>
            <p className="text-sm font-medium text-[#1A2A3A]">
              Elevating Commerce. Connecting Globally.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-[#4A5568]">
            <button
              type="button"
              onClick={() => onNavigateSection('philosophy')}
              className="hover:text-[#1A2A3A] transition-colors"
            >
              Philosophy
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('ecosystem')}
              className="hover:text-[#1A2A3A] transition-colors"
            >
              Ecosystem
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('solutions')}
              className="hover:text-[#1A2A3A] transition-colors"
            >
              Solutions
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('industries')}
              className="hover:text-[#1A2A3A] transition-colors"
            >
              Industries
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('faq')}
              className="hover:text-[#1A2A3A] transition-colors"
            >
              FAQ
            </button>
            <button
              type="button"
              onClick={onOpenEshop}
              className="text-[#9A5B2A] font-semibold hover:text-[#1A2A3A] transition-colors"
            >
              E-Shop: Coming Soon
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#4A5568]">
          <div className="inline-flex items-center gap-2 font-semibold tracking-[0.08em] text-[#9A5B2A]">
            <LumoraMark className="w-4 h-4" strokeWidth={2.5} />
            <span>ALL RIGHTS RESERVED 2026</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href="mailto:cs@lumora-vibe.com"
              className="hover:text-[#1A2A3A] font-medium transition-colors"
            >
              cs@lumora-vibe.com
            </a>
            <a
              href="https://www.lumora-vibe.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#1A2A3A] font-medium transition-colors"
            >
              www.lumora-vibe.com
            </a>
            <span className="text-[#9A5B2A] font-medium">Response guaranteed.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
