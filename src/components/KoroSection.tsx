import React from 'react';
import melKoroImage from './mel_koro2.webp';
import { useLanguage } from '../context/LanguageContext';

export const KoroSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="koro-section"
      className="max-w-4xl mx-auto px-6 py-12 flex flex-col items-center bg-[#FFF9F3] rounded-lg shadow-md text-center"
    >
      <img
        src={melKoroImage}
        alt={t.kittensMessage.title}
        className="w-48 h-48 rounded-full object-cover mb-6 border-4 border-[#ffe26e]"
      />
      <h2 className="text-3xl font-bold text-[#2c231d] mb-4">
        {t.kittensMessage.title}
      </h2>
      <p className="text-lg text-[#4a3b2b] max-w-md">
        {t.kittensMessage.description}
      </p>
    </section>
  );
};
