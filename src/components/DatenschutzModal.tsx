import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface DatenschutzModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DatenschutzModal: React.FC<DatenschutzModalProps> = ({ isOpen, onClose }) => {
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
          Datenschutzerklärung
        </h2>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed font-sans">
          {/* Section 1 */}
          <section>
            <h3 className="font-display text-base sm:text-lg font-black uppercase text-[#4a382c] mb-2 border-l-4 border-[#ffcc00] pl-3">
              1. Allgemeine Hinweise
            </h3>
            <p className="font-medium text-[#5c4a38] leading-relaxed mb-3">
              Der Schutz Deiner persönlichen Daten ist mir wichtig. Personenbezogene Daten werden auf dieser Website nur im notwendigen Umfang verarbeitet.
            </p>
            <p className="font-medium text-[#5c4a38] leading-relaxed">
              Verantwortlich für die Datenverarbeitung auf dieser Website ist:
            </p>
            <p className="font-medium text-[#5c4a38] leading-relaxed mt-2">
              <strong>Celia Rodrigues</strong><br />
              Holtenklinker Str. 54<br />
              21029 Hamburg<br />
              E-Mail:{' '}
              <a href="mailto:ola@luveni.de" className="text-[#a49075] hover:text-[#4a382c] underline font-bold transition-colors">
                ola@luveni.de
              </a>
            </p>
          </section>

          {/* Section 2 */}
          <section className="pt-4 border-t border-[#a49075]/30">
            <h3 className="font-display text-base sm:text-lg font-black uppercase text-[#4a382c] mb-2 border-l-4 border-[#ffcc00] pl-3">
              2. Hosting
            </h3>
            <p className="font-medium text-[#5c4a38] leading-relaxed mb-2">
              Diese Website wird bei folgendem Anbieter gehostet:
            </p>
            <p className="font-medium text-[#5c4a38] leading-relaxed mb-2">
              <strong>netcup GmbH</strong><br />
              Emmy-Noether-Straße 10<br />
              76131 Karlsruhe
            </p>
            <p className="text-[#5c4a38] leading-relaxed mb-2">
              Zum Zweck des sicheren Betriebs der Website verarbeitet der Hosting-Anbieter technische Daten wie IP-Adressen oder Server-Logfiles.
            </p>
            <p className="text-[#5c4a38] leading-relaxed">
              Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.
            </p>
          </section>

          {/* Section 3 */}
          <section className="pt-4 border-t border-[#a49075]/30">
            <h3 className="font-display text-base sm:text-lg font-black uppercase text-[#4a382c] mb-2 border-l-4 border-[#ffcc00] pl-3">
              3. Kontaktformular
            </h3>
            <p className="text-[#5c4a38] leading-relaxed mb-2">
              Wenn Du mich über das Kontaktformular kontaktierst, werden Deine Angaben zur Bearbeitung Deiner Anfrage verarbeitet.
            </p>
            <p className="text-[#5c4a38] leading-relaxed">
              Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO sowie Art. 6 Abs. 1 lit. f DSGVO.
            </p>
          </section>

          {/* Section 4 */}
          <section className="pt-4 border-t border-[#a49075]/30">
            <h3 className="font-display text-base sm:text-lg font-black uppercase text-[#4a382c] mb-2 border-l-4 border-[#ffcc00] pl-3">
              4. Formspree
            </h3>
            <p className="text-[#5c4a38] leading-relaxed mb-2">
              Für das Kontaktformular nutze ich den Dienst Formspree.
            </p>
            <p className="font-medium text-[#5c4a38] leading-relaxed mb-2">
              <strong>Anbieter:</strong><br />
              Formspree Inc.<br />
              2261 Market Street #5039<br />
              San Francisco, CA 94114<br />
              USA
            </p>
            <p className="text-[#5c4a38] leading-relaxed mb-2">
              Die von Dir eingegebenen Daten werden zur Bearbeitung Deiner Anfrage an Formspree übertragen und dort verarbeitet.
            </p>
            <p className="text-[#5c4a38] leading-relaxed">
              Weitere Informationen:{' '}
              <a 
                href="https://formspree.io/legal/privacy-policy/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-[#a49075] hover:text-[#4a382c] underline font-bold transition-colors"
              >
                https://formspree.io/legal/privacy-policy/
              </a>
            </p>
          </section>

          {/* Section 5 */}
          <section className="pt-4 border-t border-[#a49075]/30">
            <h3 className="font-display text-base sm:text-lg font-black uppercase text-[#4a382c] mb-2 border-l-4 border-[#ffcc00] pl-3">
              5. Cloudflare Turnstile
            </h3>
            <p className="text-[#5c4a38] leading-relaxed mb-2">
              Zum Schutz vor Spam verwende ich Cloudflare Turnstile.
            </p>
            <p className="font-medium text-[#5c4a38] leading-relaxed mb-2">
              <strong>Anbieter:</strong><br />
              Cloudflare Inc.<br />
              101 Townsend St.<br />
              San Francisco, CA 94107<br />
              USA
            </p>
            <p className="text-[#5c4a38] leading-relaxed mb-2">
              Turnstile dient dazu zu prüfen, ob Eingaben durch einen Menschen erfolgen. Dabei können technische Daten wie die IP-Adresse verarbeitet werden.
            </p>
            <p className="text-[#5c4a38] leading-relaxed mb-2">
              Die Nutzung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.
            </p>
            <p className="text-[#5c4a38] leading-relaxed">
              Weitere Informationen:{' '}
              <a 
                href="https://www.cloudflare.com/privacypolicy/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-[#a49075] hover:text-[#4a382c] underline font-bold transition-colors"
              >
                https://www.cloudflare.com/privacypolicy/
              </a>
            </p>
          </section>

          {/* Section 6 */}
          <section className="pt-4 border-t border-[#a49075]/30">
            <h3 className="font-display text-base sm:text-lg font-black uppercase text-[#4a382c] mb-2 border-l-4 border-[#ffcc00] pl-3">
              6. Lokale Schriftarten
            </h3>
            <p className="text-[#5c4a38] leading-relaxed">
              Diese Website verwendet lokal eingebundene Schriftarten. Dabei findet keine Verbindung zu externen Schriftanbieter-Diensten wie Google Fonts statt.
            </p>
          </section>

          {/* Section 7 */}
          <section className="pt-4 border-t border-[#a49075]/30">
            <h3 className="font-display text-base sm:text-lg font-black uppercase text-[#4a382c] mb-2 border-l-4 border-[#ffcc00] pl-3">
              7. Deine Rechte
            </h3>
            <p className="text-[#5c4a38] leading-relaxed mb-2">
              Du hast jederzeit das Recht auf:
            </p>
            <ul className="list-disc list-inside space-y-1 text-[#5c4a38] pl-2 mb-3">
              <li>Auskunft über Deine gespeicherten Daten</li>
              <li>Berichtigung oder Löschung</li>
              <li>Einschränkung der Verarbeitung</li>
              <li>Widerruf erteilter Einwilligungen</li>
              <li>Beschwerde bei einer Datenschutzaufsichtsbehörde</li>
            </ul>
            <p className="text-[#5c4a38] leading-relaxed">
              Bei Fragen zum Datenschutz kannst Du Dich jederzeit an mich wenden.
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
