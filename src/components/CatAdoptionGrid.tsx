import React, { useState, useRef } from 'react';
import { Cat as CatIcon } from 'lucide-react';
import { Cat } from '../types';
import CatImageCarousel from './CatImageCarousel';
import { useLanguage } from '../context/LanguageContext';

interface CatAdoptionGridProps {
  cats: Cat[];
  onSelectCat: (cat: Cat) => void;
  onNavigateContact: (catName: string) => void;
}

export const CatAdoptionGrid: React.FC<CatAdoptionGridProps> = ({
  cats,
  onSelectCat,
  onNavigateContact,
}) => {
  const { t, getCatData } = useLanguage();

  return (
    <section id="vermittlung" className="py-16 sm:py-24 bg-[#FFF9F3] text-[#4a382c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header - Big title "VERMITTLUNG" */}
        <div className="mb-10 border-b-2 border-[#4a382c] pb-6">
          <span className="text-xs font-black uppercase tracking-widest text-[#5c4a38] block">
            {t.catsGrid.tagline}
          </span>
          <h2 className="font-display text-4xl sm:text-6xl font-black text-[#4a382c] uppercase tracking-tight">
            {t.catsGrid.title}
          </h2>
        </div>

        {/* Info Banner about Siam-Mixes in the village */}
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

<div className="text-center">
  <p className="text-lg sm:text-xl font-medium text-[#4a382c]">
Schau dir meine zu vermittelnden Katzen auf <a href="https://instagram.com/lu.veni" className="text-[#ffcc00] underline">Instagram @lu.veni</a> an!
  </p>
  <div className="flex justify-center mt-8 space-x-4">
<img src="src/components/mel_koro2.webp" alt="Koro and Mel" className="w-48 h-48 object-cover rounded-full shadow-lg" />
  </div>
  <p className="mt-4 text-sm text-[#4a382c]">
    Schreib mir gerne eine Nachricht, um mehr Bilder zu erhalten!
  </p>
</div>

      </div>
    </section>
  );
};

