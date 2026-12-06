import React, { useCallback, useState } from 'react';
import ConnectSection from './components/ConnectSection';
import Ecosystem from './components/Ecosystem';
import EshopView from './components/EshopView';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Industries from './components/Industries';
import Navbar from './components/Navbar';
import Philosophy from './components/Philosophy';
import Solutions from './components/Solutions';

export default function App() {
  const [viewMode, setViewMode] = useState('overview'); // 'overview' | 'eshop'

  const handleChangeView = useCallback((nextView) => {
    setViewMode(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId) => {
      const scrollToTarget = () => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };

      if (viewMode !== 'overview') {
        setViewMode('overview');
        setTimeout(scrollToTarget, 80);
      } else {
        scrollToTarget();
      }
    },
    [viewMode]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1A2A3A]">
      <Navbar
        viewMode={viewMode}
        onChangeView={handleChangeView}
        onNavigateSection={handleNavigateSection}
      />

      {viewMode === 'eshop' ? (
        <EshopView onBackToOverview={() => handleChangeView('overview')} />
      ) : (
        <main className="flex-1">
          <Hero
            onExploreSolutions={() => handleNavigateSection('solutions')}
            onOpenEshop={() => handleChangeView('eshop')}
          />
          <Philosophy />
          <Ecosystem />
          <Solutions onNavigateConnect={() => handleNavigateSection('connect')} />
          <Industries onNavigateConnect={() => handleNavigateSection('connect')} />
          <FAQ />
          <ConnectSection />
        </main>
      )}

      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenEshop={() => handleChangeView('eshop')}
      />
    </div>
  );
}
