import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { handleLinkClick } from '../utils/links';
import ueberLuveniImg from './ueberluveni.webp';

interface ProjectIntroProps {
  onNavigate: (id: string) => void;
}

export const ProjectIntro: React.FC<ProjectIntroProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <section id="einleitung" className="py-20 sm:py-28 bg-[#FFF9F3] text-[#4a382c]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Blog Article Title & Subheading */}
        <div className="border-b-2 border-[#ffcc00] pb-8 space-y-4">
          {t.intro.tagline && (
            <span className="text-xs font-black uppercase tracking-widest text-[#5c4a38] block">
              {t.intro.tagline}
            </span>
          )}
          <h2 className="font-display text-4xl sm:text-6xl font-black text-[#4a382c] uppercase tracking-tight leading-tight">
            {t.intro.title}
          </h2>
          <p className="text-lg sm:text-xl font-medium text-[#4a382c] leading-relaxed">
            {t.intro.subtitle}
          </p>
        </div>

        {/* Blog Article Body Text */}
        <div className="space-y-6 text-base sm:text-lg text-[#4a382c] leading-relaxed font-sans font-medium">
          {t.intro.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {/* Feature Photograph with Sharp Frame */}
        <div className="border-4 border-[#4a382c] bg-black">
          <img
            src={ueberLuveniImg}
            alt="Celia liegt auf dem Boden und streichelt ein kleines Kitten vor der Balkontür"
            loading="lazy"
            decoding="async"
            className="w-full h-[380px] sm:h-[480px] object-cover object-[65%_center]"
          />
        </div>

        {/* Editorial Callout Box - Warm Dark Box */}
        <div className="p-8 bg-[#4a382c] text-white border-2 border-[#4a382c] space-y-6">
          <h3 className="font-display text-2xl sm:text-3xl font-black text-[#ffcc00]">
            {t.intro.calloutTitle}
          </h3>
          <div className="space-y-4 text-sm sm:text-base text-white/95 leading-relaxed font-sans">
            <div>
              <h4 className="font-display font-bold text-lg text-[#ffcc00]">{t.intro.pillar1Title}</h4>
              <p className="mt-1">{t.intro.pillar1Desc}</p>
            </div>
            <div>
              <h4 className="font-display font-bold text-lg text-[#ffcc00]">{t.intro.pillar2Title}</h4>
              <p className="mt-1">{t.intro.pillar2Desc}</p>
            </div>
            <div>
              <h4 className="font-display font-bold text-lg text-[#ffcc00]">{t.intro.pillar3Title}</h4>
              <p className="mt-1">{t.intro.pillar3Desc}</p>
            </div>
          </div>
          <div className="pt-2">
            <a
              href="/#vermittlung"
              onClick={handleLinkClick(() => onNavigate('vermittlung'))}
              className="bg-[#ffcc00] hover:bg-white text-[#0f0b08] font-black text-xs uppercase px-6 py-3 transition-colors inline-flex items-center gap-2 border border-[#0f0b08]"
            >
              <span>{t.intro.cta}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

