import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { handleLinkClick } from '../utils/links';
import hero1 from './hero1.webp';
import hero1Small from './hero1-1280.webp';
import hero1Mobile from './hero1-mobil.webp';
import hero2 from './hero2.webp';
import hero2Small from './hero2-1280.webp';
import hero2Mobile from './hero2-mobil.webp';
import hero3 from './hero3.webp';
import hero3Small from './hero3-1280.webp';
import hero3Mobile from './hero3-mobil.webp';

interface HeroSliderProps {
  onNavigate: (id: string) => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onNavigate }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { t } = useLanguage();

  // Handy: eigener Hochformat-Ausschnitt (720×1080), ab Tablet das Querformat in zwei Größen
  const heroImages = [
      {
        id: 1,
        imageUrl: hero1,
        srcSet: `${hero1Small} 1280w, ${hero1} 1920w`,
        mobile: hero1Mobile,
        caption: t.hero.slide1,
        alt: t.hero.alt1,
      },
      {
        id: 2,
        imageUrl: hero2,
        srcSet: `${hero2Small} 1280w, ${hero2} 1920w`,
        mobile: hero2Mobile,
        caption: t.hero.slide2,
        alt: t.hero.alt2,
      },
      {
        id: 3,
        imageUrl: hero3,
        srcSet: `${hero3Small} 1280w, ${hero3} 1920w`,
        mobile: hero3Mobile,
        caption: t.hero.slide3,
        alt: t.hero.alt3,
      },
    ];

  // Auto-slide to the left every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  return (
    <section id="hero" className="relative w-full overflow-hidden bg-[#4a382c] md:pt-16">
      {/* Slider Viewport */}
      <div className="relative w-full h-[75vh] min-h-[480px] max-h-[800px] overflow-hidden">
        {/* Track with horizontal slide translation */}
        <div
          className="flex w-full h-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {heroImages.map((slide) => (
            <div key={slide.id} className="w-full h-full flex-shrink-0 relative">
              <picture>
                <source media="(max-width: 767px)" srcSet={slide.mobile} width={720} height={1080} />
                <img
                src={slide.imageUrl}
                srcSet={slide.srcSet}
                sizes="100vw"
                width={1920}
                height={1080}
                alt={slide.alt}
                loading={slide.id === 1 ? 'eager' : 'lazy'}
                fetchPriority={slide.id === 1 ? 'high' : 'auto'}
                decoding={slide.id === 1 ? 'sync' : 'async'}
                className="w-full h-full object-cover object-center select-none"
                />
              </picture>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              {/* Minimal 1-Sentence Caption at Bottom Left */}
              <div className="absolute bottom-8 left-6 sm:left-12 right-6 max-w-4xl">
                {/* Nur die erste Bildunterschrift ist die Hauptüberschrift der Seite */}
                {slide.id === 1 ? (
                  <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-black text-[#ffcc00] tracking-tight leading-tight drop-shadow-md">
                    {slide.caption}
                  </h1>
                ) : (
                  <p className="font-display text-3xl sm:text-5xl lg:text-6xl font-black text-[#ffcc00] tracking-tight leading-tight drop-shadow-md">
                    {slide.caption}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Square Slide Indicators */}
        <div className="absolute top-6 right-6 z-20 flex items-center gap-2">
          {heroImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className="group py-3 px-1 cursor-pointer"
              aria-label={`Bild ${idx + 1}`}
              aria-current={idx === currentIndex}
            >
              <span
                className={`block h-2 transition-all ${
                  idx === currentIndex ? 'w-8 bg-[#ffcc00]' : 'w-3 bg-white/60 group-hover:bg-white'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Full-Width Banner Bar below slider */}
      <div className="w-full bg-[#4a382c] px-4 py-4 sm:py-5 border-t-2 border-white/20">
        <a
          href="/#vermittlung"
          onClick={handleLinkClick(() => onNavigate('vermittlung'))}
          className="w-full max-w-7xl mx-auto bg-[#ffcc00] hover:bg-[#ffd633] text-[#0f0b08] font-black text-base sm:text-2xl py-4 sm:py-5 px-6 sm:px-8 transition-all shadow-lg flex items-center justify-between tracking-tight cursor-pointer border-2 border-[#120e0b] group"
        >
          <span className="text-left font-display text-[#0f0b08] font-black leading-snug">
            {t.hero.cta}
          </span>
          <ArrowRight className="w-6 h-6 sm:w-8 sm:h-8 group-hover:translate-x-2 transition-transform flex-shrink-0 ml-4 text-[#0f0b08]" />
        </a>
      </div>
    </section>
  );
};

