'use client';
import { useEffect, useRef, useState } from 'react';
import { galleries } from '@/data/content';

const SETS = [
  { id: 'all', label: 'All' },
  { id: 'stay', label: 'Stay' },
  { id: 'beach', label: 'Beach Club' },
  { id: 'fit', label: 'Island Fit' },
];

export default function Lightbox({ box, setBox, onClose }) {
  const ref = useRef(null);
  const touch = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (box && !d.open) d.showModal();
    if (!box && d.open) d.close();
  }, [box]);

  const items = box?.mode === 'images' ? galleries[box.set] : [];
  const index = box?.index ?? 0;
  const item = items[index];

  const go = (dir) => {
    if (!items.length) return;
    setLoaded(false);
    setBox({ ...box, index: (index + dir + items.length) % items.length });
  };

  useEffect(() => {
    if (box?.mode !== 'images') return;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={box?.mode === 'video' ? '3 Monkeys Lembongan film' : 'Photo gallery'}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      {box?.mode === 'video' && (
        <div className="lb-video">
          <video src="/media/brand-film.mp4" poster="/media/film-poster.webp" controls autoPlay playsInline />
        </div>
      )}

      {box?.mode === 'images' && item && (
        <div className="lb-body">
          <div className="lb-chips" role="group" aria-label="Choose photos">
            {SETS.map((s) => (
              <button
                key={s.id}
                type="button"
                className="chip"
                aria-pressed={box.set === s.id}
                onClick={() => {
                  setLoaded(false);
                  setBox({ mode: 'images', set: s.id, index: 0 });
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
          <figure
            className="lb-figure"
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touch.current == null) return;
              const dx = e.changedTouches[0].clientX - touch.current;
              if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
              touch.current = null;
            }}
          >
            <img
              key={item.src}
              src={item.src}
              width={item.w}
              height={item.h}
              alt={item.alt}
              className={loaded ? 'is-loaded' : ''}
              onLoad={() => setLoaded(true)}
            />
            <figcaption>
              <span>{item.alt}</span>
              <span className="lb-count">
                {index + 1} of {items.length}
              </span>
            </figcaption>
          </figure>
          <div className="lb-nav">
            <button type="button" className="btn btn-ghost" onClick={() => go(-1)}>
              Previous photo
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => go(1)}>
              Next photo
            </button>
          </div>
        </div>
      )}

      <button type="button" className="lb-close" onClick={onClose} aria-label="Close">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </dialog>
  );
}
