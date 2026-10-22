import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { ProjectIntro } from './components/ProjectIntro';
import { PersonalAboutBanner } from './components/PersonalAboutBanner';
import { AboutMePage } from './components/AboutMePage';
import { CatAdoptionGrid } from './components/CatAdoptionGrid';
import { DonationSection } from './components/DonationSection';
import { InstagramSection } from './components/InstagramSection';
import { AdoptionInfoSection } from './components/AdoptionInfoSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ImpressumModal } from './components/ImpressumModal';
import { DatenschutzModal } from './components/DatenschutzModal';
import { LanguageProvider } from './context/LanguageContext';
import { PAGE_META, PATHS, parsePath, type Overlay, type View } from './routes';

interface AppProps {
  // Beim Vorab-Rendern (Prerender) wird die URL von außen übergeben
  initialPath?: string;
}

export default function App({ initialPath }: AppProps) {
  const start = parsePath(initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/'));
  const [view, setView] = useState<View>(start.view);
  const [overlay, setOverlay] = useState<Overlay>(start.overlay);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Vor/Zurück im Browser
  useEffect(() => {
    const onPop = () => {
      const next = parsePath(window.location.pathname);
      setView(next.view);
      const meta = PAGE_META[window.location.pathname];
      if (meta) document.title = meta.title;
      setOverlay(next.overlay);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = (path: string) => {
    if (window.location.pathname !== path) window.history.pushState(null, '', path);
    const meta = PAGE_META[path];
    if (meta) document.title = meta.title;
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const scrollToSection = (id: string) => {
    const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    if (view !== 'home') {
      setView('home');
      navigate(PATHS.home);
      setTimeout(scroll, 100);
    } else {
      scroll();
    }
  };

  const openAboutMe = () => {
    setView('about-me');
    navigate(PATHS.aboutMe);
    window.scrollTo({ top: 0 });
  };

  const goHome = () => {
    setView('home');
    navigate(PATHS.home);
    window.scrollTo({ top: 0 });
  };

  const openOverlay = (which: Exclude<Overlay, null>) => {
    setOverlay(which);
    navigate(which === 'impressum' ? PATHS.impressum : PATHS.datenschutz);
  };

  const closeOverlay = () => {
    setOverlay(null);
    navigate(view === 'about-me' ? PATHS.aboutMe : PATHS.home);
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#FFF9F3] text-[#2c231d] font-sans selection:bg-[#ffe26e] selection:text-[#2c231d] flex flex-col">
        <Header currentView={view} onNavigate={scrollToSection} onOpenAboutMe={openAboutMe} />

        {view === 'about-me' ? (
          <AboutMePage onBackToHome={goHome} />
        ) : (
          <main id="maincontent" className="flex-1">
            <HeroSlider onNavigate={scrollToSection} />
            <ProjectIntro onNavigate={scrollToSection} />
            <PersonalAboutBanner onOpenAboutMe={openAboutMe} />
            <CatAdoptionGrid onNavigateContact={() => scrollToSection('kontakt')} />
            <DonationSection />
            <InstagramSection />
            <AdoptionInfoSection onNavigateContact={() => scrollToSection('kontakt')} />
            <ContactSection />
          </main>
        )}

        <Footer
          onNavigate={scrollToSection}
          onOpenImpressum={() => openOverlay('impressum')}
          onOpenDatenschutz={() => openOverlay('datenschutz')}
        />

        <ImpressumModal isOpen={overlay === 'impressum'} onClose={closeOverlay} />
        <DatenschutzModal isOpen={overlay === 'datenschutz'} onClose={closeOverlay} />

        <button onClick={scrollToTop} aria-label="Nach oben" className={`scroll-top ${showScrollTop ? '' : 'hide'}`}>
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </LanguageProvider>
  );
}
