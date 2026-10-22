import React from 'react';
import { Heart, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { handleLinkClick } from '../utils/links';
import { PATHS } from '../routes';

interface FooterProps {
  onNavigate: (id: string) => void;
  onOpenImpressum: () => void;
  onOpenDatenschutz: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenImpressum, onOpenDatenschutz }) => {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#4a382c] text-white py-16 border-t-4 border-[#ffcc00]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/20">
          {/* Col 1: Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Luveni Logo"
                width={168}
                height={84}
                className="h-12 sm:h-16 w-auto object-contain rounded"
              />
            </div>
            <p className="text-sm text-white/80 max-w-sm font-sans leading-relaxed">
              {t.footer.desc}
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-black text-[#ffcc00] uppercase tracking-wider">
              {t.footer.navTitle}
            </h2>
            <ul className="space-y-2 text-xs font-bold uppercase tracking-wider">
              <li>
                <a href="/#einleitung" onClick={handleLinkClick(() => onNavigate('einleitung'))} className="normal-case hover:text-[#ffcc00]">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="/#vermittlung" onClick={handleLinkClick(() => onNavigate('vermittlung'))} className="normal-case hover:text-[#ffcc00]">
                  {t.nav.cats}
                </a>
              </li>
              <li>
                <a href="/#spenden" onClick={handleLinkClick(() => onNavigate('spenden'))} className="normal-case hover:text-[#ffcc00]">
                  {t.nav.donation}
                </a>
              </li>
              <li>
                <a href="/#instagram" onClick={handleLinkClick(() => onNavigate('instagram'))} className="normal-case hover:text-[#ffcc00]">
                  {t.nav.instagram}
                </a>
              </li>
              <li>
                <a href="/#kontakt" onClick={handleLinkClick(() => onNavigate('kontakt'))} className="normal-case hover:text-[#ffcc00]">
                  {t.nav.contact}
                </a>
              </li>
              <li>
                <a href={PATHS.impressum} onClick={handleLinkClick(onOpenImpressum)} className="normal-case hover:text-[#ffcc00]">
                  Impressum
                </a>
              </li>
              <li>
                <a href={PATHS.datenschutz} onClick={handleLinkClick(onOpenDatenschutz)} className="normal-case hover:text-[#ffcc00]">
                  Datenschutz
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Info */}
          <div className="md:col-span-4 space-y-3 font-sans text-xs text-white/90">
            <h2 className="font-display text-sm font-black text-[#ffcc00] uppercase tracking-wider">
              {t.footer.contactTitle}
            </h2>
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#ffcc00] flex-shrink-0" />
              <span>{t.footer.location}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#ffcc00] flex-shrink-0" />
              <a href="mailto:ola@luveni.de" className="hover:text-[#ffcc00] transition-colors">
                ola@luveni.de
              </a>
            </p>
            <p className="pt-2 text-[10px] uppercase text-white/60 flex items-center gap-2 flex-wrap">
              <span suppressHydrationWarning>© {new Date().getFullYear()} Luveni. {t.footer.rights}</span>
              <span>•</span>
              <a href={PATHS.impressum} onClick={handleLinkClick(onOpenImpressum)} className="normal-case hover:text-[#ffcc00] underline">
                  Impressum
                </a>
              <span>•</span>
              <a href={PATHS.datenschutz} onClick={handleLinkClick(onOpenDatenschutz)} className="normal-case hover:text-[#ffcc00] underline">
                  Datenschutz
                </a>
            </p>
          </div>
        </div>

        <div className="text-center text-xs text-[#ffcc00] uppercase font-black tracking-widest flex items-center justify-center gap-1.5 flex-wrap">
          <span>MADE WITH</span>
          <Heart className="w-4 h-4 text-[#ffcc00] fill-[#ffcc00] inline-block shrink-0" />
          <span>FOR PORTUGAL’S STREET CATS</span>
        </div>

      </div>
    </footer>
  );
};

