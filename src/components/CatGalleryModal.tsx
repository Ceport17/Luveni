import React, { useEffect, useState } from 'react';

interface GalleryState {
  open: boolean;
  images: string[];
  idx: number;
  name?: string;
  fullDescription?: string;
  age?: string;
}

export const CatGalleryModal: React.FC = () => {
  const [state, setState] = useState<GalleryState>({ open: false, images: [], idx: 0 });

  useEffect(() => {
    const handler = (e: any) => {
      const d = e.detail || {};
      setState({ open: true, images: d.images || [], idx: 0, name: d.name, fullDescription: d.fullDescription, age: d.age });
    };
    window.addEventListener('openCatGallery', handler as EventListener);
    return () => window.removeEventListener('openCatGallery', handler as EventListener);
  }, []);

  useEffect(() => {
    if (!state.open) return;
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') setState((s) => ({ ...s, open: false }));
      if (ev.key === 'ArrowLeft') setState((s) => ({ ...s, idx: s.images.length ? (s.idx - 1 + s.images.length) % s.images.length : 0 }));
      if (ev.key === 'ArrowRight') setState((s) => ({ ...s, idx: s.images.length ? (s.idx + 1) % s.images.length : 0 }));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state.open, state.images.length, state.idx]);

  if (!state.open) return null;

  const prev = () => setState((s) => ({ ...s, idx: (s.idx - 1 + s.images.length) % s.images.length }));
  const next = () => setState((s) => ({ ...s, idx: (s.idx + 1) % s.images.length }));

  return (
    <div className="fixed inset-0 z-60 bg-black/80 flex items-center justify-center p-4" onClick={() => setState((s) => ({ ...s, open: false }))}>
      <div className="max-w-2xl w-full bg-transparent p-0" onClick={(e) => e.stopPropagation()}>
        <div className="relative flex justify-center">
          {/* Images are portrait 1080x1350: show taller container */}
          <div className="relative">
            <img src={state.images[state.idx]} alt={`${state.name || 'Katze'} ${state.idx + 1}`} className="w-full max-w-[420px] h-[525px] object-cover rounded shadow-lg" />
            <button onClick={() => setState((s) => ({ ...s, open: false }))} aria-label="Schließen" className="absolute -top-2 -right-2 bg-black/60 text-white rounded-full p-2">schließen</button>
          </div>
          {state.images.length > 1 && (
            <>
              <button onClick={prev} aria-label="Vorheriges" className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 text-white rounded-full p-2">‹</button>
              <button onClick={next} aria-label="Nächstes" className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 text-white rounded-full p-2">›</button>
            </>
          )}
        </div>

        {/* Text remains below the preview in the normal card; gallery only shows image and small footer info */}
        <div className="mt-3 text-center text-sm text-[#fff]">
          {state.age && <span className="block">Geboren: {state.age}</span>}
        </div>

        <div className="mt-4 flex justify-center gap-2">
          {state.images.map((_, i) => (
            <button key={i} onClick={() => setState((s) => ({ ...s, idx: i }))} className={`w-2 h-2 rounded-full ${i === state.idx ? 'bg-[#4a382c]' : 'bg-[#a49075]/60'}`} />
          ))}
        </div>

        
      </div>
    </div>
  );
};

export default CatGalleryModal;
