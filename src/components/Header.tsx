import React, { useState, useEffect } from 'react';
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
  const { language, setLanguage, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FFF9F3] border-b-2 border-[#a49075] py-3 text-[#4a382c] shadow-sm'
          : 'bg-[#0f0b08] text-white py-4 border-b border-white/20'
      }`}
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
        >
          <img
            src="/logo.png"
            alt="Luveni Logo"
            className="h-9 sm:h-11 w-auto object-contain rounded"
          />
        </a>

        {/* Navigation Links - Spacious Editorial */}
        <nav className="hidden md:flex items-center gap-8 xl:gap-10 text-xs xl:text-sm font-bold tracking-wider uppercase ml-4">
          {navLinks.map((link) => {
            const isActiveAboutMe = link.isAboutMe && currentView === 'about-me';
            return (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.href, link.isAboutMe)}
                className={`transition-colors cursor-pointer whitespace-nowrap ${
                  isActiveAboutMe
                    ? 'text-[#ffcc00] font-black underline underline-offset-4 decoration-2'
                    : 'hover:text-[#ffcc00]'
                }`}
              >
                {link.name}
              </button>
            );
          })}
        </nav>

        {/* Right Action Group: Translation Flag Button on Desktop only */}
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

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-current cursor-pointer"
            aria-label="Menü"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FFF9F3] text-[#4a382c] border-b-2 border-[#a49075] px-6 py-6 font-bold uppercase tracking-wider space-y-4 text-center">
          {/* Language Switcher row in mobile menu */}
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
          {navLinks.map((link) => {
            const isActiveAboutMe = link.isAboutMe && currentView === 'about-me';
            return (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.href, link.isAboutMe)}
                className={`block w-full text-center py-2 border-b border-[#a49075]/20 transition-colors cursor-pointer ${
                  isActiveAboutMe
                    ? 'text-[#ffcc00] font-black'
                    : 'hover:text-[#a49075]'
                }`}
              >
                {link.name}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};

