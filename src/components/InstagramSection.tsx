import React from 'react';
import { Instagram, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import ueberLuveniImg from './ueberluveni.webp';

export const InstagramSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="instagram" className="py-16 sm:py-24 bg-[#4a382c] text-white border-y-2 border-[#4a382c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="mb-12 border-b border-white/20 pb-6">
          <span className="text-xs font-black uppercase tracking-widest text-[#ffcc00] block">
            @LU.VENI
          </span>
          <h2 className="font-display text-4xl sm:text-6xl font-black text-[#ffcc00] tracking-tight">
            {t.instagram.title}
          </h2>
          <p className="text-sm sm:text-base text-white/90 mt-3 max-w-2xl font-sans leading-relaxed">
            {t.instagram.subtitle || 'Aktuelle Impressionen und emotionale Rettungsgeschichten direkt aus Portugal.'}
          </p>
        </div>

        {/* Static Profile & Bio Card (no API / embedded posts) */}
        <div className="mb-12 bg-[#36281e] border-2 border-[#ffcc00]/50 p-6 sm:p-10 shadow-2xl space-y-6">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            
            {/* Profile Avatar */}
            <div className="shrink-0">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 border-[#ffcc00] overflow-hidden p-1 bg-[#4a382c] shadow-xl">
                <img
                  src={ueberLuveniImg}
                  alt="lu.veni Instagram Profilbild"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[65%_center] rounded-full"
                />
              </div>
            </div>

            {/* Profile Info & Bio */}
            <div className="flex-1 text-center md:text-left space-y-4">
              <div className="space-y-1">
                <h3 className="font-display text-3xl sm:text-4xl font-black text-white tracking-tight">
                  lu.veni
                </h3>
                <p className="text-base sm:text-lg font-bold text-[#ffcc00]">
                  {t.instagram.bioTitle || 'LUVENI 😸 🤎'}
                </p>
              </div>

              {/* Bio Bullet Points */}
              <div className="space-y-2 text-sm sm:text-base text-white/90 font-medium pt-1 text-left">
                <p className="flex items-start justify-start gap-2 text-left">
                  <span className="text-[#ffcc00] shrink-0 select-none">◆</span>
                  <span>{t.instagram.bioPoint1 || 'privat organisiertes Katzenprojekt'}</span>
                </p>
                <p className="flex items-start justify-start gap-2 text-left">
                  <span className="text-[#ffcc00] shrink-0 select-none">◆</span>
                  <span>{t.instagram.bioPoint2 || 'in einem Dorf Nähe Guimarães 🇵🇹'}</span>
                </p>
                <p className="flex items-start justify-start gap-2 text-left">
                  <span className="text-[#ffcc00] shrink-0 select-none">◆</span>
                  <span>{t.instagram.bioPoint3 || 'positive Vibes only 💛'}</span>
                </p>
              </div>

              {/* Notice text */}
              <div className="pt-3 border-t border-white/15 text-sm text-white/80 leading-relaxed font-sans max-w-2xl">
                {t.instagram.startingNoticeText || 'Dieser Bereich wird sich ganz bald mit meinen Instagram-Beiträgen füllen. Folge mir gerne auf Instagram, damit du von Anfang an dabei bist.'}
              </div>
            </div>
          </div>
        </div>

        {/* Follow Button */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://www.instagram.com/lu.veni/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#ffcc00] hover:bg-white text-[#0f0b08] font-black text-xs uppercase px-6 py-3.5 transition-colors inline-flex items-center gap-2 cursor-pointer border border-[#0f0b08]"
          >
            <Instagram className="w-4 h-4" />
            <span>{t.instagram.followBtn}</span>
          </a>
        </div>

      </div>
    </section>
  );
};



