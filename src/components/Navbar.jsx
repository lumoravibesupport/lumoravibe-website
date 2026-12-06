import React, { useEffect, useState } from 'react';
import { ArrowLeft, Menu, Sparkles, X } from 'lucide-react';
import { LumoraWordmark } from './LumoraLogo';

const NAV_LINKS = [
  { id: 'philosophy', label: 'Philosophy' },
  { id: 'ecosystem', label: 'Ecosystem' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'industries', label: 'Industries' },
  { id: 'faq', label: 'FAQ' },
  { id: 'connect', label: 'Connect' },
];

export default function Navbar({ viewMode, onChangeView, onNavigateSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (sectionId) => {
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F5]/90 backdrop-blur-xl border-b border-[#B87333]/20 shadow-[0_8px_30px_-12px_rgba(26,42,58,0.08)]'
          : 'bg-[#FAF8F5]/70 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            if (viewMode !== 'overview') {
              onChangeView('overview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label="LumoraVibe Home"
        >
          <LumoraWordmark size="md" className="transition-transform duration-300 group-hover:scale-[1.02]" />
        </button>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="px-3.5 py-2 rounded-full text-sm font-medium text-[#4A5568] hover:text-[#1A2A3A] hover:bg-[#F3ECE4]/80 transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* E-Shop Toggle + Mobile Button */}
        <div className="flex items-center gap-3">
          {viewMode === 'eshop' ? (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onChangeView('overview');
              }}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-sm font-semibold bg-[#1A2A3A] text-[#FAF8F5] hover:bg-[#24384C] shadow-editorial transition-all duration-300"
            >
              <ArrowLeft className="w-4 h-4 text-[#B87333]" />
              <span>Back to Overview</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onChangeView('eshop');
              }}
              className="glow-border relative inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-sm font-semibold bg-white/85 text-[#1A2A3A] hover:bg-[#F3ECE4] shadow-bronze-glow transition-all duration-300 group"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B87333] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#9A5B2A]" />
              </span>
              <span>E-Shop: Coming Soon</span>
              <Sparkles className="w-3.5 h-3.5 text-[#B87333] transition-transform duration-300 group-hover:rotate-12" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2.5 rounded-xl border border-[#B87333]/20 bg-white/75 text-[#1A2A3A] hover:bg-[#F3ECE4] transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#B87333]/15 bg-[#FAF8F5]/95 backdrop-blur-xl px-4 py-4 space-y-1">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-[#1A2A3A] hover:bg-[#F3ECE4] transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
