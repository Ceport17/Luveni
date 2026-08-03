import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import hero1 from './hero1.webp';
import hero2 from './hero2.webp';
import hero3 from './hero3.webp';

interface HeroSliderProps {
  slides?: any;
  onNavigate: (id: string) => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onNavigate }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { t } = useLanguage();

    const heroImages = [
      {
        id: 1,
        // Use smaller responsive images where possible (imported webp already optimized)
        imageUrl: hero1,
        caption: t.hero.slide1,
        objectPosition: 'object-[85%_center] md:object-center',
      },
      {
        id: 2,
        imageUrl: hero2,
        caption: t.hero.slide2,
        objectPosition: 'object-[65%_center] md:object-center',
      },
      {
        id: 3,
        imageUrl: hero3,
        caption: t.hero.slide3,
        objectPosition: 'object-right md:object-center',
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
    <section id="hero" className="relative w-full overflow-hidden bg-[#4a382c] pt-16">
      {/* Slider Viewport */}
      <div className="relative w-full h-[75vh] min-h-[480px] max-h-[800px] overflow-hidden">
        {/* Track with horizontal slide translation */}
        <div
          className="flex w-full h-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {heroImages.map((slide) => (
            <div key={slide.id} className="w-full h-full flex-shrink-0 relative">
              <img
                src={slide.imageUrl}
                alt={slide.caption}
                loading={slide.id === 1 ? 'eager' : 'lazy'}
                decoding="async"
                className={`w-full h-full object-cover select-none ${slide.objectPosition}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              {/* Minimal 1-Sentence Caption at Bottom Left */}
              <div className="absolute bottom-8 left-6 sm:left-12 right-6 max-w-4xl">
                <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-black text-[#ffcc00] tracking-tight leading-tight drop-shadow-md">
                  {slide.caption}
                </h1>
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
              className={`h-2 transition-all cursor-pointer ${
                idx === currentIndex ? 'w-8 bg-[#ffcc00]' : 'w-3 bg-white/60 hover:bg-white'
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Full-Width Banner Bar below slider */}
      <div className="w-full bg-[#4a382c] px-4 py-4 sm:py-5 border-t-2 border-white/20">
        <button
          onClick={() => onNavigate('vermittlung')}
          className="w-full max-w-7xl mx-auto bg-[#ffcc00] hover:bg-[#ffd633] text-[#0f0b08] font-black text-base sm:text-2xl py-4 sm:py-5 px-6 sm:px-8 transition-all shadow-lg flex items-center justify-between tracking-tight cursor-pointer border-2 border-[#120e0b] group"
        >
          <span className="text-left font-display text-[#0f0b08] font-black leading-snug">
            {t.hero.cta}
          </span>
          <ArrowRight className="w-6 h-6 sm:w-8 sm:h-8 group-hover:translate-x-2 transition-transform flex-shrink-0 ml-4 text-[#0f0b08]" />
        </button>
      </div>
    </section>
  );
};

