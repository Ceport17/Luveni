import React from 'react';
import { X, Heart, MapPin, Calendar, ArrowRight, Cat as CatIcon } from 'lucide-react';
import { Cat } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface CatDetailModalProps {
  cat: Cat | null;
  onClose: () => void;
  onSelectContact?: (catName: string) => void;
  onAdopt?: (catName: string) => void;
}

export const CatDetailModal: React.FC<CatDetailModalProps> = ({
  cat: rawCat,
  onClose,
  onSelectContact,
  onAdopt,
}) => {
  const { t, getCatData } = useLanguage();

  if (!rawCat) return null;
  const cat = getCatData(rawCat);

  const handleInquire = () => {
    onClose();
    if (onSelectContact) {
      onSelectContact(cat.name);
    } else if (onAdopt) {
      onAdopt(cat.name);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#FFF9F3] text-[#4a382c] border-2 border-[#4a382c] max-w-2xl w-full p-6 sm:p-8 space-y-6 relative shadow-2xl my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-[#4a382c] text-white p-2 hover:bg-[#a49075] transition-colors cursor-pointer"
          aria-label={t.modal.close}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Content */}
        <div className="space-y-6">
          
          {/* Main Photo Placeholder */}
          <div className="aspect-[4/3] bg-[#382a20] border-2 border-[#4a382c] overflow-hidden relative flex flex-col items-center justify-center p-6 sm:p-8 text-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#ffcc00]/20 text-[#ffcc00] flex items-center justify-center mb-3 sm:mb-4">
              <CatIcon className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>
            <p className="font-display font-bold text-sm sm:text-base text-[#ffcc00] uppercase tracking-wide leading-snug max-w-md">
              {t.catsGrid.photoPlaceholder}
            </p>
          </div>

          {/* Title & Key Data */}
          <div className="border-b-2 border-[#a49075] pb-4 space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-black text-[#4a382c] uppercase tracking-tight">
              {cat.name}
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase text-[#5c4a38]">
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4 text-[#a49075]" /> {t.modal.ageLabel} {cat.age}</span>
              <span>•</span>
              <span>{t.modal.genderLabel} {cat.gender}</span>
              <span>•</span>
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4 text-[#a49075]" /> {cat.location}</span>
            </div>
          </div>

          {/* Medical Info */}
          <div className="p-3 bg-[#4a382c] text-white border-2 border-[#4a382c] text-xs font-bold uppercase font-sans">
            <span className="text-[#ffcc00] font-black mr-2">Gesundheitsstatus:</span>
            <span>{cat.health}</span>
          </div>

          {/* Full Description */}
          <div className="space-y-3 font-sans text-sm sm:text-base text-[#4a382c] leading-relaxed">
            <h3 className="font-display text-lg font-black uppercase text-[#4a382c]">
              {t.modal.charTitle}
            </h3>
            <p>{cat.fullDescription}</p>
          </div>

          {/* Personality tags */}
          {cat.tags && cat.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {cat.tags.map((tag) => (
                <span key={tag} className="bg-[#4a382c] text-white text-xs font-bold uppercase px-3 py-1">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-4 border-t-2 border-[#a49075] flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={onClose}
              className="bg-gray-200 hover:bg-gray-300 text-[#4a382c] font-black text-xs uppercase px-5 py-3 transition-colors cursor-pointer"
            >
              {t.modal.close}
            </button>
            <button
              onClick={handleInquire}
              className="bg-[#ffcc00] hover:bg-[#ffd633] text-[#0f0b08] font-black text-xs uppercase px-6 py-3.5 transition-colors cursor-pointer inline-flex items-center gap-2 border border-[#0f0b08]"
            >
              <Heart className="w-4 h-4 fill-current" />
              <span>{cat.name} {t.modal.inquire}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

