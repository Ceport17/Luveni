import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { ProjectIntro } from './components/ProjectIntro';
import { PersonalAboutBanner } from './components/PersonalAboutBanner';
import { AboutMePage } from './components/AboutMePage';
import { CatAdoptionGrid } from './components/CatAdoptionGrid';
import { DonationSection } from './components/DonationSection';
import { CatDetailModal } from './components/CatDetailModal';
import { InstagramSection } from './components/InstagramSection';
import { AdoptionInfoSection } from './components/AdoptionInfoSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ImpressumModal } from './components/ImpressumModal';
import { DatenschutzModal } from './components/DatenschutzModal';
import { LanguageProvider } from './context/LanguageContext';

import { HERO_SLIDES, CATS_DATA, ADOPTION_INFO_ITEMS } from './data/mockData';
import { Cat } from './types';

export default function App() {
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
          <main className="flex-1">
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
              cats={CATS_DATA}
              onSelectCat={(cat) => setSelectedCat(cat)}
              onNavigateContact={handleSelectContactForCat}
            />

            {/* 4. GoFundMe Spendenaktion (Kastrations-Finanzierung) */}
            <DonationSection />

            {/* 4. Instagram-Bereich */}
            <InstagramSection />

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
      </div>
    </LanguageProvider>
  );
}



