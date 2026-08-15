import React, { useState, useRef, useEffect } from 'react';

interface Props {
  images: (string | undefined)[];
  altPrefix?: string;
  onImageClick?: (src: string) => void;
}

export const CatImageCarousel: React.FC<Props> = ({ images, altPrefix, onImageClick }) => {
  const filtered = images.filter(Boolean) as string[];
  const [idx, setIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setIdx(0);
  }, [images.join('|')]);

  if (filtered.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center p-5 text-center">
        <div className="w-12 h-12 rounded-full bg-[#ffcc00]/20 text-[#ffcc00] flex items-center justify-center mb-3">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 4h16v12H4z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <p className="text-xs font-display font-bold text-[#ffcc00] uppercase">Bild folgt</p>
      </div>
    );
  }

  const prev = () => setIdx((i) => (i - 1 + filtered.length) % filtered.length);
  const next = () => setIdx((i) => (i + 1) % filtered.length);

  // basic swipe handling
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let startX: number | null = null;
    const onStart = (e: TouchEvent) => { startX = e.touches[0].clientX; };
    const onMove = (e: TouchEvent) => {
      if (startX == null) return;
      const dx = e.touches[0].clientX - startX;
      if (Math.abs(dx) > 50) {
        if (dx > 0) prev(); else next();
        startX = null;
      }
    };
    const onEnd = () => { startX = null; };
    el.addEventListener('touchstart', onStart);
    el.addEventListener('touchmove', onMove);
    el.addEventListener('touchend', onEnd);
    return () => {
      el.removeEventListener('touchstart', onStart);
      el.removeEventListener('touchmove', onMove);
      el.removeEventListener('touchend', onEnd);
    };
  }, [containerRef, filtered.length]);

  return (
    <div ref={containerRef} className="w-full h-full relative bg-black/5 flex items-center">
      <img
        src={filtered[idx]}
        alt={`${altPrefix || 'Katze'} ${idx + 1}`}
        className="w-full h-full object-cover cursor-zoom-in"
        onClick={() => onImageClick && onImageClick(filtered[idx])}
      />

      {filtered.length > 1 && (
        <>
          <button onClick={prev} aria-label="Vorheriges Bild" className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 text-white rounded-full p-2">
            ‹
          </button>
          <button onClick={next} aria-label="Nächstes Bild" className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 text-white rounded-full p-2">
            ›
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
            {filtered.map((_, i) => (
              <button key={i} onClick={() => setIdx(i)} className={`w-2 h-2 rounded-full ${i === idx ? 'bg-white' : 'bg-white/40'}`} aria-label={`Bild ${i + 1}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default CatImageCarousel;
