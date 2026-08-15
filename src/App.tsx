import React, { useEffect, useState, Suspense, lazy } from 'react';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { ProjectIntro } from './components/ProjectIntro';
import { PersonalAboutBanner } from './components/PersonalAboutBanner';
import { AboutMePage } from './components/AboutMePage';
import { CatAdoptionGrid } from './components/CatAdoptionGrid';
import { CatDetailModal } from './components/CatDetailModal';
import CatGalleryModal from './components/CatGalleryModal';
// Lazy-load non-critical sections to reduce initial JS bundle and network activity
const DonationSection = lazy(() => import('./components/DonationSection').then(m => ({ default: m.DonationSection })));
const InstagramSection = lazy(() => import('./components/InstagramSection').then(m => ({ default: m.InstagramSection })));
import { AdoptionInfoSection } from './components/AdoptionInfoSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ImpressumModal } from './components/ImpressumModal';
import { DatenschutzModal } from './components/DatenschutzModal';
import { LanguageProvider } from './context/LanguageContext';
import { ArrowUp } from 'lucide-react';

import { HERO_SLIDES, CATS, ADOPTION_INFO_ITEMS } from './data/mockData';
import { Cat } from './types';

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const [currentView, setCurrentView] = useState<'home' | 'about-me'>('home');
  const [selectedCat, setSelectedCat] = useState<Cat | null>(null);
  const [selectedCatInterest, setSelectedCatInterest] = useState<string>('Allgemeine Anfrage');
  const [impressumOpen, setImpressumOpen] = useState<boolean>(false);
  const [datenschutzOpen, setDatenschutzOpen] = useState<boolean>(false);

  const scrollToSection = (id: string) => {
    if (currentView !== 'home') {
      setCurrentView('home');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleSelectContactForCat = (catName: string) => {
    setSelectedCatInterest(`Adoption: ${catName}`);
    scrollToSection('kontakt');
  };

  return (
    <LanguageProvider>
      {/* Hidden accessible site tree for screen readers / AI agents */}
      <nav aria-label="Seitenstruktur" role="navigation" className="sr-only">
        <ul role="tree" aria-label="Seitenstruktur">
          <li role="treeitem"><a href="#hero">Hero</a></li>
          <li role="treeitem"><a href="#einleitung">Einleitung</a></li>
          <li role="treeitem" aria-expanded="true">
            <span>Vermittlung</span>
            <ul role="group">
              <li role="treeitem"><a href="#vermittlung">Katzenvermittlung</a></li>
            </ul>
          </li>
          <li role="treeitem"><a href="#spenden">Spenden</a></li>
          <li role="treeitem"><a href="#instagram">Instagram</a></li>
          <li role="treeitem"><a href="#kontakt">Kontakt</a></li>
          <li role="treeitem"><a href="#about-me">Über mich</a></li>
        </ul>
      </nav>

      <div className="min-h-screen bg-[#FFF9F3] text-[#2c231d] font-sans selection:bg-[#ffe26e] selection:text-[#2c231d] flex flex-col">
        {/* Fixed Sticky Header */}
        <Header
          currentView={currentView}
          onNavigate={scrollToSection}
          onOpenAboutMe={() => {
            setCurrentView('about-me');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

        {/* Dynamic View Content */}
        {currentView === 'about-me' ? (
          <AboutMePage
            onBackToHome={() => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigateToContact={() => scrollToSection('kontakt')}
          />
        ) : (
          <main id="maincontent" role="main" className="flex-1">
            {/* 1. Hero Slider */}
            <HeroSlider slides={HERO_SLIDES} onNavigate={scrollToSection} />

            {/* 2. Einleitung zum Projekt */}
            <ProjectIntro onNavigate={scrollToSection} />

            {/* Subtle Banner leading to dedicated subpage */}
            <PersonalAboutBanner
              onOpenAboutMe={() => {
                setCurrentView('about-me');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* 3. Katzenvermittlung (Kartenraster) */}
            <CatAdoptionGrid
cats={CATS}
              onSelectCat={(cat) => setSelectedCat(cat)}
              onNavigateContact={handleSelectContactForCat}
            />

            {/* 4. GoFundMe Spendenaktion (Kastrations-Finanzierung) - lazy loaded */}
            <Suspense fallback={<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">Lade Spenden-Bereich…</div>}>
              <DonationSection />
            </Suspense>

            {/* 4. Instagram-Bereich - lazy loaded */}
            <Suspense fallback={<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">Lade Instagram-Bereich…</div>}>
              <InstagramSection />
            </Suspense>

            {/* 5. Vermittlungsinformationen */}
            <AdoptionInfoSection
              items={ADOPTION_INFO_ITEMS}
              onNavigateContact={() => scrollToSection('kontakt')}
            />

            {/* 6. Kontakt und Anfragen */}
            <ContactSection initialCatInterest={selectedCatInterest} />
          </main>
        )}

        {/* Footer */}
        <Footer 
          onNavigate={scrollToSection} 
          onOpenImpressum={() => setImpressumOpen(true)}
          onOpenDatenschutz={() => setDatenschutzOpen(true)}
        />

        {/* Detail Modal for Selected Cat */}
        <CatDetailModal
          cat={selectedCat}
          onClose={() => setSelectedCat(null)}
          onSelectContact={handleSelectContactForCat}
        />
        {/* Global gallery modal (opens when an image in a card is clicked) */}
        <CatGalleryModal />

        {/* Impressum Legal Notice Overlay */}
        <ImpressumModal
          isOpen={impressumOpen}
          onClose={() => setImpressumOpen(false)}
        />

        {/* Datenschutz Privacy Policy Overlay */}
        <DatenschutzModal
          isOpen={datenschutzOpen}
          onClose={() => setDatenschutzOpen(false)}
        />
        {/* Scroll-to-top button */}
        <button
          onClick={scrollToTop}
          aria-label="Nach oben"
          className={`scroll-top ${showScrollTop ? '' : 'hide'}`}
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </LanguageProvider>
  );
}





