import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface HeaderProps {
  onNavigate: (id: string) => void;
  onOpenAboutMe?: () => void;
  currentView?: 'home' | 'about-me';
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, onOpenAboutMe, currentView = 'home' }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const burgerRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const { language, setLanguage, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 30);

      // hide on scroll down, show on scroll up (desktop only)
      if (currentY > lastScrollY.current && currentY > 100) {
        // scrolling down
        setHidden(true);
      } else {
        // scrolling up
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // animate mobile PT button on mount (reliable even if main.tsx load timing differs)
  useEffect(() => {
    try {
      const btn = document.querySelector<HTMLElement>('[data-pt-button]');
      if (btn) {
        btn.classList.add('animate-highlight');
        setTimeout(() => btn.classList.add('pulse'), 900);
        setTimeout(() => btn.classList.remove('animate-highlight'), 2200);
      }
    } catch (e) {
      // ignore
    }
  }, []);

  // manage focus and accessibility when mobile menu opens
  useEffect(() => {
    const panel = panelRef.current;
    const burger = burgerRef.current;

    const prevActive = document.activeElement as HTMLElement | null;

    const setAriaHiddenForMain = (hide: boolean) => {
      const main = document.querySelector('main');
      if (main) main.setAttribute('aria-hidden', hide ? 'true' : 'false');
    };

    if (mobileMenuOpen) {
      // prevent background scroll
      document.body.style.overflow = 'hidden';
      setAriaHiddenForMain(true);

      // focus first focusable element in panel
      if (panel) {
        const focusable = panel.querySelector<HTMLElement>(
          'button, a, input, [tabindex]:not([tabindex="-1"])'
        );
        (focusable || panel).focus();
      }

      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setMobileMenuOpen(false);
          burger?.focus();
        } else if (e.key === 'Tab' && panel) {
          // simple focus trap
          const focusables = Array.from(
            panel.querySelectorAll<HTMLElement>('a, button, input, [tabindex]:not([tabindex="-1"])')
          ).filter((el) => !el.hasAttribute('disabled'));
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener('keydown', onKey);
      return () => {
        window.removeEventListener('keydown', onKey);
        document.body.style.overflow = '';
        setAriaHiddenForMain(false);
        if (prevActive) prevActive.focus();
      };
    } else {
      // ensure cleanup if closed
      document.body.style.overflow = '';
      setAriaHiddenForMain(false);
    }
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: t.nav.donation, href: '#spenden', isAboutMe: false },
    { name: t.nav.cats, href: '#vermittlung', isAboutMe: false },
    { name: t.nav.instagram, href: '#instagram', isAboutMe: false },
    { name: t.nav.aboutMe || (language === 'pt' ? 'Sobre mim' : 'Über mich'), href: '#about-me', isAboutMe: true },
    { name: t.nav.contact, href: '#kontakt', isAboutMe: false },
  ];

  const handleLinkClick = (href: string, isAboutMe?: boolean) => {
    setMobileMenuOpen(false);
    if (isAboutMe) {
      onOpenAboutMe?.();
    } else {
      const targetId = href.replace('#', '');
      onNavigate(targetId);
    }
  };

  return (
    <>
    <header
      role="banner"
      className={`relative md:fixed top-0 left-0 right-0 z-50 transition-all duration-300 transform ${hidden ? '-translate-y-full' : 'translate-y-0'} bg-transparent` +
        (isScrolled
          ? ' md:bg-[#FFF9F3] md:border-b-2 md:border-[#a49075] md:py-3 md:text-[#4a382c] md:shadow-sm'
          : ' md:bg-[#0f0b08] md:text-white md:py-4 md:border-b md:border-white/20')
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
        {/* Brand Logo - Sharp & Bold */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#hero');
          }}
          className="flex items-center gap-3 group shrink-0"
          aria-label="Luveni Startseite"
        >
          <img
            src="/logo.png"
            alt="Luveni Logo"
            className="h-11 sm:h-14 w-auto object-contain rounded"
          />
        </a>

        {/* Navigation Links - Spacious Editorial */}
        <nav role="navigation" aria-label="Hauptnavigation" className="hidden md:flex items-center gap-8 xl:gap-10 text-xs xl:text-sm font-bold tracking-wider uppercase ml-4">
          <ul className="flex items-center gap-8 xl:gap-10">
            {navLinks.map((link) => {
              const isActiveAboutMe = link.isAboutMe && currentView === 'about-me';
              return (
                <li key={link.name}>
                  <button
                    onClick={() => handleLinkClick(link.href, link.isAboutMe)}
                    className={`transition-colors cursor-pointer whitespace-nowrap ${
                      isActiveAboutMe
                        ? 'text-[#ffcc00] font-black underline underline-offset-4 decoration-2'
                        : 'hover:text-[#ffcc00]'
                    }`}
                  >
                    {link.name}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile center area: translation button centered on the full top bar */}
        <div className="md:hidden absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <button
            onClick={() => setLanguage(language === 'pt' ? 'de' : 'pt')}
            aria-label="Sprache wechseln"
            data-pt-button
            className="pt-button inline-flex items-center justify-center w-10 h-10 rounded bg-white/95 text-[#0f0b08] shadow-sm border border-[#4a382c]"
            title={t.translateBtn}
          >
            <span className="text-sm font-extrabold">{language === 'pt' ? 'DE' : 'PT'}</span>
          </button>
        </div>

        {/* Right Action Group: Translation Flag Button on Desktop and burger on mobile */}
        <div className="flex items-center gap-4 ml-auto">
          {/* Translate Button on Desktop */}
          <button
            onClick={toggleLanguage}
            className="hidden md:flex bg-white/95 hover:bg-white text-[#0f0b08] font-extrabold text-xs uppercase px-3.5 py-2 transition-all cursor-pointer border border-[#4a382c] shadow-sm items-center gap-2 shrink-0 group"
            title={t.translateBtn}
          >
            <span className="text-base leading-none">{t.translateFlag}</span>
            <span className="font-sans text-xs tracking-tight group-hover:underline">
              {t.translateBtn}
            </span>
          </button>

          {/* Mobile Menu Button placeholder on mobile (actual floating button & overlay rendered below) */}
          <div className="md:hidden" />
        </div>
      </div>
    </header>

    {/* Floating mobile burger button */}
    <div className="md:hidden">
      <button
        ref={burgerRef}
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Menü"
        aria-expanded={mobileMenuOpen}
        aria-controls="mobile-menu"
        className="fixed top-4 right-4 w-12 h-12 rounded-full bg-white/95 text-[#0f0b08] shadow-lg z-[60] flex items-center justify-center transition-transform"
      >
        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Overlay Menu */}
      <div
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-0 z-50 ${mobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
      >
        <div
          onClick={() => setMobileMenuOpen(false)}
          className={`absolute inset-0 bg-black transition-opacity duration-300 ${
            mobileMenuOpen ? 'opacity-40' : 'opacity-0'
          }`}
        />
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal={true}
          aria-label="Hauptmenü"
          tabIndex={-1}
          className={`absolute top-16 right-4 left-4 mx-auto bg-[#FFF9F3] text-[#4a382c] rounded-lg shadow-2xl transform transition-all duration-350 p-6 font-bold uppercase tracking-wider space-y-4 ${
            mobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="pb-3 border-b border-[#a49075]/30 flex items-center justify-center gap-3">
            <span className="text-xs text-[#5c4a38]">Sprache / Idioma:</span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setLanguage('de')}
                className={`px-2.5 py-1 text-xs font-black border transition-colors cursor-pointer ${
                  language === 'de'
                    ? 'bg-[#ffcc00] text-[#4a382c] border-[#4a382c]'
                    : 'bg-transparent text-[#4a382c]/70 border-[#a49075]/50 hover:border-[#4a382c]'
                }`}
              >
                DE
              </button>
              <button
                onClick={() => setLanguage('pt')}
                className={`px-2.5 py-1 text-xs font-black border transition-colors cursor-pointer ${
                  language === 'pt'
                    ? 'bg-[#ffcc00] text-[#4a382c] border-[#4a382c]'
                    : 'bg-transparent text-[#4a382c]/70 border-[#a49075]/50 hover:border-[#4a382c]'
                }`}
              >
                PT
              </button>
            </div>
          </div>

          <nav role="navigation" aria-label="Mobilmenü">
            <ul>
              {navLinks.map((link) => {
                const isActiveAboutMe = link.isAboutMe && currentView === 'about-me';
                return (
                  <li key={link.name}>
                    <button
                      onClick={() => handleLinkClick(link.href, link.isAboutMe)}
                      className={`block w-full text-center py-3 border-b border-[#a49075]/20 transition-colors cursor-pointer ${
                        isActiveAboutMe ? 'text-[#ffcc00] font-black' : 'hover:text-[#a49075]'
                      }`}
                    >
                      {link.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </div>
    </>
  );
};




