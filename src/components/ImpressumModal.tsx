import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ImpressumModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ImpressumModal: React.FC<ImpressumModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FFF9F3] border-4 border-[#4a382c] shadow-2xl p-6 sm:p-8 text-[#4a382c]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-[#ffcc00] hover:bg-[#ffd633] text-[#4a382c] border-2 border-[#4a382c] font-black transition-transform hover:scale-105 cursor-pointer"
          aria-label="Schließen"
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="font-display text-3xl sm:text-4xl font-black uppercase border-b-2 border-[#ffcc00] pb-3 mb-6 tracking-tight">
          Impressum
        </h2>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed font-sans">
          <section>
            <h3 className="font-display text-base sm:text-lg font-black uppercase text-[#4a382c] mb-2 border-l-4 border-[#ffcc00] pl-3">
              Angaben gemäß § 5
            </h3>
            <p className="font-medium text-[#5c4a38] leading-relaxed">
              <strong>Celia Rodrigues</strong><br />
              Holtenklinker Str. 54<br />
              21029 Hamburg<br />
              Deutschland
            </p>
            <p className="mt-3">
              <strong>E-Mail:</strong>{' '}
              <a href="mailto:ola@luveni.de" className="text-[#a49075] hover:text-[#4a382c] underline font-bold transition-colors">
                ola@luveni.de
              </a>
            </p>
          </section>

          <section className="pt-4 border-t border-[#a49075]/30">
            <h3 className="font-display text-base sm:text-lg font-black uppercase text-[#4a382c] mb-2 border-l-4 border-[#ffcc00] pl-3">
              Verantwortlich für den Inhalt
            </h3>
            <p className="font-medium text-[#5c4a38] leading-relaxed">
              Celia Rodrigues<br />
              Holtenklinker Str. 54<br />
              21029 Hamburg<br />
              Deutschland
            </p>
          </section>

          <section className="pt-4 border-t border-[#a49075]/30">
            <h3 className="font-display text-base sm:text-lg font-black uppercase text-[#4a382c] mb-2 border-l-4 border-[#ffcc00] pl-3">
              Umsatzsteuer
            </h3>
            <p className="text-[#5c4a38] leading-relaxed">
              Es wird keine Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG geführt.
            </p>
          </section>
        </div>

        <div className="mt-8 pt-4 border-t-2 border-[#4a382c] text-right">
          <button
            onClick={onClose}
            className="bg-[#ffcc00] hover:bg-[#ffd633] text-[#4a382c] font-black uppercase text-xs sm:text-sm px-6 py-2.5 border-2 border-[#4a382c] shadow-sm transition-all cursor-pointer"
          >
            Schließen
          </button>
        </div>
      </div>
    </div>
  );
};
