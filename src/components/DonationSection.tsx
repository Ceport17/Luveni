import React from 'react';
import { Heart, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const DonationSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="spenden" className="py-16 sm:py-24 bg-[#f7eedf] text-[#4a382c]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-8 border-b-2 border-[#4a382c] pb-6">
          <h2 className="font-display text-2xl sm:text-4xl font-black text-[#4a382c] tracking-tight leading-snug">
            {t.donation.title}
          </h2>
        </div>

        {/* Single Warm Yellow Card */}
        <div className="bg-[#ffcc00] border-2 border-[#4a382c] p-8 sm:p-12 text-[#0f0b08] shadow-sm space-y-6">
          
          {/* Badge Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#4a382c] text-[#ffcc00] text-xs font-bold uppercase tracking-wider border border-[#0f0b08]">
            <Heart className="w-3.5 h-3.5 fill-[#ffcc00]" />
            <span>GoFundMe Kampagne</span>
          </div>

          {/* Main Story Paragraphs */}
          <div className="space-y-4 text-base sm:text-lg leading-relaxed font-sans text-[#0f0b08] font-medium">
            <p className="font-semibold text-lg sm:text-xl">
              {t.donation.intro}
            </p>
            <p className="text-sm sm:text-base opacity-95">
              {t.donation.detailsText1}
            </p>
            <p className="text-sm sm:text-base opacity-95">
              {t.donation.detailsText2}
            </p>
          </div>

          {/* Gratitude & GoFundMe Direct Link */}
          <div className="pt-6 border-t-2 border-[#4a382c]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <p className="font-display font-black text-lg sm:text-xl text-[#4a382c]">
              {t.donation.gratitude}
            </p>

             <a
               href="https://gofund.me/19596bbaa"
               target="_blank"
               rel="noopener noreferrer noopener noreferrer"
               className="bg-[#4a382c] hover:bg-[#382a20] text-[#ffcc00] font-black text-sm sm:text-base py-3.5 px-7 uppercase tracking-wider transition-all inline-flex items-center gap-2 border-2 border-[#0f0b08] shadow-md hover:scale-[1.02] shrink-0"
               aria-label="Weiterleitung zu GoFundMe"
             >
               <span>{t.donation.btnText}</span>
               <ExternalLink className="w-4 h-4 text-[#ffcc00]" />
             </a>
          </div>

        </div>

      </div>
    </section>
  );
};
