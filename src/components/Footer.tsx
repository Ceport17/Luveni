import React from 'react';
import { Heart, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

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
                className="h-10 sm:h-12 w-auto object-contain rounded"
              />
            </div>
            <p className="text-sm text-white/80 max-w-sm font-sans leading-relaxed">
              {t.footer.desc}
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display text-sm font-black text-[#ffcc00] uppercase tracking-wider">
              {t.footer.navTitle}
            </h4>
            <ul className="space-y-2 text-xs font-bold uppercase tracking-wider">
              <li>
                <button onClick={() => onNavigate('einleitung')} className="hover:text-[#ffcc00] cursor-pointer">
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('vermittlung')} className="hover:text-[#ffcc00] cursor-pointer">
                  {t.nav.cats}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('spenden')} className="hover:text-[#ffcc00] cursor-pointer">
                  {t.nav.donation}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('instagram')} className="hover:text-[#ffcc00] cursor-pointer">
                  {t.nav.instagram}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('kontakt')} className="hover:text-[#ffcc00] cursor-pointer">
                  {t.nav.contact}
                </button>
              </li>
              <li>
                <button onClick={onOpenImpressum} className="hover:text-[#ffcc00] cursor-pointer">
                  Impressum
                </button>
              </li>
              <li>
                <button onClick={onOpenDatenschutz} className="hover:text-[#ffcc00] cursor-pointer">
                  Datenschutz
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Info */}
          <div className="md:col-span-4 space-y-3 font-sans text-xs text-white/90">
            <h4 className="font-display text-sm font-black text-[#ffcc00] uppercase tracking-wider">
              {t.footer.contactTitle}
            </h4>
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
              <span>© {new Date().getFullYear()} Luveni. {t.footer.rights}</span>
              <span>•</span>
              <button onClick={onOpenImpressum} className="hover:text-[#ffcc00] underline cursor-pointer">
                Impressum
              </button>
              <span>•</span>
              <button onClick={onOpenDatenschutz} className="hover:text-[#ffcc00] underline cursor-pointer">
                Datenschutz
              </button>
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

