import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { handleLinkClick } from '../utils/links';
import { PATHS } from '../routes';

interface PersonalAboutBannerProps {
  onOpenAboutMe: () => void;
}

export const PersonalAboutBanner: React.FC<PersonalAboutBannerProps> = ({ onOpenAboutMe }) => {
  const { t } = useLanguage();

  return (
    <section className="my-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <a
        href={PATHS.aboutMe}
        onClick={handleLinkClick(onOpenAboutMe)}
        className="w-full bg-[#ffcc00] hover:bg-[#ebd052] text-[#0f0b08] py-4 sm:py-5 px-6 sm:px-8 border-2 border-[#0f0b08] flex items-center justify-between gap-4 transition-all group shadow-sm"
      >
        <span className="font-display font-bold text-base sm:text-xl text-[#0f0b08] text-left">
          {t.aboutMe?.bannerText || 'Du möchtest mehr über mich persönlich erfahren?'}
        </span>

        <ArrowRight className="w-6 h-6 sm:w-7 sm:h-7 text-[#0f0b08] shrink-0 group-hover:translate-x-1 transition-transform" />
      </a>
    </section>
  );
};


