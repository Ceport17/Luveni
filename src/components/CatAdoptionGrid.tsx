import React from 'react';
import { Cat as CatIcon } from 'lucide-react';
import { Cat } from '../types';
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

        {/* 1:1 Cards Grid Layout (Warm Dunkelbeige / Braun Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {cats.map((rawCat) => {
            const cat = getCatData(rawCat);
            return (
              <div
                key={cat.id}
                className="bg-[#4a382c] p-5 text-white shadow-md border-2 border-[#4a382c] flex flex-col justify-between group"
              >
                {/* Top Image Box Placeholder */}
                <div className="relative aspect-[4/3] bg-[#382a20] mb-5 border border-white/20 p-5 flex flex-col items-center justify-center text-center group-hover:border-[#ffcc00] transition-colors">
                  <div className="w-12 h-12 rounded-full bg-[#ffcc00]/20 text-[#ffcc00] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <CatIcon className="w-6 h-6" />
                  </div>
                  <p className="font-display font-bold text-xs sm:text-sm text-[#ffcc00] uppercase tracking-wide leading-snug">
                    {t.catsGrid.photoPlaceholder}
                  </p>
                </div>

                {/* Name & Short Description */}
                <div className="space-y-2 flex-1">
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#ffcc00] uppercase tracking-tight leading-snug">
                    {cat.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/85 leading-relaxed font-sans font-medium">
                    {cat.shortDescription || cat.story}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

