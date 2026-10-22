import React from 'react';
import { ArrowRight, Instagram } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { handleLinkClick } from '../utils/links';
import adoptionImage from './vermittlung.webp';

interface CatAdoptionGridProps {
  onNavigateContact: () => void;
}

export const CatAdoptionGrid: React.FC<CatAdoptionGridProps> = ({ onNavigateContact }) => {
  const { t } = useLanguage();

  return (
    <section id="vermittlung" className="py-16 sm:py-24 bg-[#FFF9F3] text-[#4a382c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Überschrift */}
        <div className="mb-10 border-b-2 border-[#4a382c] pb-6">
          <span className="text-xs font-black uppercase tracking-widest text-[#5c4a38] block">
            {t.catsGrid.tagline}
          </span>
          <h2 className="font-display text-4xl sm:text-6xl font-black text-[#4a382c] uppercase tracking-tight">
            {t.catsGrid.title}
          </h2>
        </div>

        {/* Hinweis zu den Siam-Mixen im Dorf */}
        <div className="bg-[#f7eedf] border-2 border-[#4a382c] p-6 sm:p-8 mb-10 text-[#4a382c] shadow-sm">
          <div className="space-y-2">
            <h3 className="font-display text-lg sm:text-xl font-black uppercase text-[#4a382c] tracking-tight">
              {t.catsGrid.siamNoticeTitle}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#4a382c]/90 font-sans">
              {t.catsGrid.siamNoticeDesc}
            </p>
          </div>
        </div>

        {/* Vermittlung über Instagram: Foto links, Text rechts */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-2 border-[#4a382c] bg-[#4a382c] shadow-md">
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[440px] border-b-2 md:border-b-0 md:border-r-2 border-[#4a382c]">
            <img
              src={adoptionImage}
              alt={t.catsGrid.imageAlt}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-[50%_15%] md:object-[50%_35%]"
            />
          </div>

          <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-center gap-6 text-white">
            <span className="text-xs font-black uppercase tracking-widest text-[#ffcc00]">
              {t.catsGrid.instaLabel}
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-black text-[#ffcc00] tracking-tight leading-tight">
              {t.catsGrid.instaTitle}
            </h3>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed font-sans">
              {t.catsGrid.instaText}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
              <a
                href="https://www.instagram.com/lu.veni/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#ffcc00] hover:bg-white text-[#0f0b08] font-black text-xs uppercase tracking-wider px-6 py-3.5 transition-colors inline-flex items-center justify-center gap-2 border border-[#0f0b08]"
              >
                <Instagram className="w-4 h-4" />
                <span>{t.catsGrid.instaBtn}</span>
              </a>
              <a
                href="/#kontakt"
                onClick={handleLinkClick(onNavigateContact)}
                className="bg-transparent hover:bg-white/10 text-white font-black text-xs uppercase tracking-wider px-6 py-3.5 transition-colors inline-flex items-center justify-center gap-2 border border-white/60"
              >
                <span>{t.catsGrid.contactBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
