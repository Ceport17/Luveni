import React, { useEffect } from 'react';
import { Linkedin, ExternalLink, Home } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import uebermichImg from './uebermich.webp';
import veniluxImg from './venilux.webp';

interface AboutMePageProps {
  onBackToHome: () => void;
  onNavigateToContact?: () => void;
}

export const AboutMePage: React.FC<AboutMePageProps> = ({ onBackToHome }) => {
  const { t } = useLanguage();

  // Scroll to top when opening page
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-[#FFF9F3] text-[#4a382c] font-sans pb-24">
      
      {/* Main Content Area structured exactly like "Über LUVENI" */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 space-y-10">

        {/* Title & Subtitle Section with Yellow Line (matching ProjectIntro) */}
        <div className="border-b-2 border-[#ffcc00] pb-8 space-y-4">
          <h1 className="font-display text-4xl sm:text-6xl font-black text-[#4a382c] uppercase tracking-tight leading-tight">
            {t.aboutMe?.title || 'ÜBER MICH'}
          </h1>
          <p className="text-lg sm:text-xl font-medium text-[#4a382c] leading-relaxed">
            {t.aboutMe?.subtitle || 'Eigentlich bin ich AI Managerin'}
          </p>
        </div>

        {/* Paragraphs of Text */}
        <div className="space-y-6 text-base sm:text-lg text-[#4a382c] leading-relaxed font-sans font-medium">
          {/* Personal portrait placed directly above the first paragraph */}
          <div className="border-4 border-[#4a382c] bg-black overflow-hidden">
            <img
              src={uebermichImg}
              alt="Celia Rodrigues"
              className="w-full h-[360px] sm:h-[460px] md:h-[520px] object-cover [object-position:40%_40%]"
            />
          </div>

          {t.aboutMe?.p1 && <p className="pt-4">{t.aboutMe.p1}</p>}
          {t.aboutMe?.p2 && <p>{t.aboutMe.p2}</p>}
          {t.aboutMe?.p3 && <p>{t.aboutMe.p3}</p>}
          {t.aboutMe?.p4 && <p>{t.aboutMe.p4}</p>}
          {t.aboutMe?.p5 && <p>{t.aboutMe.p5}</p>}
          {t.aboutMe?.p6 && <p>{t.aboutMe.p6}</p>}

          {/* Veni & Lux image above paragraph (larger) */}
          <div className="space-y-6">
            <div className="border-4 border-[#4a382c] bg-black overflow-hidden max-w-3xl mx-auto mb-8">
              <img
                src={veniluxImg}
                alt="Veni und Lux"
                className="w-full h-[320px] sm:h-[420px] md:h-[520px] object-cover [object-position:50%_30%]"
              />
            </div>

            <div>
              <p>
                Hier seht ihr Veni und Lux. Veni (Siam) ist die Katze aus Portugal. Einige Monate danach zog Lux aus dem
                Tierheim Geesthacht bei uns ein. Seitdem sind die beiden unzertrennlich und ein perfect Match... sie spielen,
                kuscheln und ergänzen sich einfach richtig gut.
              </p>
            </div>
          </div>
        </div>

        {/* Feature Photograph with Sharp Frame (matching Über LUVENI) */}
        <div className="border-4 border-[#4a382c] bg-black overflow-hidden">
          <img
            src={uebermichImg}
            alt="Celia Rodrigues - LUVENI"
            className="w-full h-[450px] sm:h-[580px] object-cover [object-position:40%_40%] scale-[1.15] sm:scale-100 transition-transform"
          />
        </div>

        {/* LinkedIn Section at the end of text */}
        <div className="pt-8 border-t-2 border-[#ffcc00]/40 space-y-4">
          <p className="text-base sm:text-lg text-[#4a382c] font-medium leading-relaxed">
            {t.aboutMe?.linkedInText || 'Auf LinkedIn siehst du, was ich beruflich schon alles gemacht habe. Dort schreibe ich darüber, wie KI dabei hilft, eigene kleine Projekte mit wenig Budget aufzubauen.'}
          </p>

          <div>
            <a
              href={t.aboutMe?.linkedInUrl || 'https://www.linkedin.com/in/c%C3%A9lia-rodrigues-32847b214/'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#0077b5] hover:bg-[#005885] text-white font-bold text-sm sm:text-base px-6 py-3.5 border-2 border-[#0f0b08] shadow-md transition-all cursor-pointer hover:scale-105 active:scale-95"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-6 h-6 text-white shrink-0" />
              <span>LinkedIn</span>
              <ExternalLink className="w-4 h-4 ml-1 opacity-90 shrink-0" />
            </a>
          </div>
        </div>

        {/* Return Button */}
        <div className="pt-8 flex justify-start">
          <button
            onClick={onBackToHome}
            className="bg-[#36281e] hover:bg-[#281d15] text-white font-black text-xs uppercase px-6 py-3.5 transition-colors cursor-pointer inline-flex items-center gap-2 border border-white/20"
          >
            <Home className="w-4 h-4" />
            <span>{t.aboutMe?.backHome || 'Zurück zur Startseite'}</span>
          </button>
        </div>

      </main>
    </div>
  );
};
