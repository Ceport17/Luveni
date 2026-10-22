import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { handleLinkClick } from '../utils/links';

interface AdoptionInfoSectionProps {
  onNavigateContact: () => void;
}

export const AdoptionInfoSection: React.FC<AdoptionInfoSectionProps> = ({ onNavigateContact }) => {
  const { t } = useLanguage();

  return (
    <section id="informationen" className="py-20 sm:py-28 bg-[#FFF9F3] text-[#4a382c]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Callout Box - Yellow Background with High Contrast Dark Text */}
        <div className="p-8 sm:p-10 bg-[#ffcc00] text-[#0f0b08] border-2 border-[#120e0b] space-y-6 shadow-md">
          <h3 className="font-display text-2xl sm:text-3xl font-black text-[#0f0b08] tracking-tight">
            {t.adoptionInfo.calloutTitle}
          </h3>
          <div className="space-y-4 text-base sm:text-lg text-[#120e0b] leading-relaxed font-sans font-semibold">
            {t.adoptionInfo.calloutDesc.split('\n\n').map((para: string, idx: number) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
          <div>
            <a
              href="/#kontakt"
              onClick={handleLinkClick(onNavigateContact)}
              className="bg-[#120e0b] hover:bg-[#281c14] text-[#ffcc00] font-black text-xs uppercase px-6 py-3.5 transition-colors inline-flex items-center gap-2 border border-[#120e0b] shadow"
            >
              <span>{t.adoptionInfo.calloutBtn}</span>
              <ArrowRight className="w-4 h-4 text-[#ffcc00]" />
            </a>
          </div>
        </div>

        {/* Editorial Header */}
        <div className="border-b-2 border-[#ffcc00] pb-6 space-y-2">
          <h2 className="font-display text-3xl sm:text-5xl font-black text-[#4a382c] uppercase tracking-tight leading-tight">
            {t.adoptionInfo.mainTitle}
          </h2>
          <p className="text-base sm:text-xl font-medium text-[#5c4a38] italic">
            {t.adoptionInfo.subtext}
          </p>
        </div>

        {/* Blog Style Main Article */}
        <div className="space-y-10 text-base sm:text-lg text-[#4a382c] font-sans leading-relaxed">
          {t.adoptionInfo.steps.map((step, idx) => (
            <article key={idx} className="space-y-3">
              <h3 className="font-display text-2xl font-black text-[#4a382c] tracking-tight">
                {step.title}
              </h3>
              <div className="space-y-3">
                {step.desc.split('\n\n').map((para: string, pIdx: number) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

