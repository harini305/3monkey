'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { islandFit } from '@/data/content';
import { BookLink, useSite } from './Providers';
import { Words } from './Split';

export default function IslandFit() {
  const { openGallery } = useSite();
  const [active, setActive] = useState(0);
  const [layers, setLayers] = useState([{ key: 0, i: 0 }]);
  const stage = useRef(null);
  const rows = useRef([]);

  const select = (i) => {
    if (i === active) return;
    setActive(i);
    setLayers((prev) => {
      const last = prev[prev.length - 1];
      return [last, { key: last.key + 1, i }];
    });
  };

  // The new photo opens through a growing circle that starts level with the chosen row.
  useEffect(() => {
    if (layers.length < 2 || !stage.current) return;
    const el = stage.current.querySelector('.fit-layer:last-child');
    const row = rows.current[layers[1].i];
    const s = stage.current.getBoundingClientRect();
    const r = row ? row.getBoundingClientRect() : s;
    const y = Math.min(100, Math.max(0, ((r.top + r.height / 2 - s.top) / s.height) * 100));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const done = () => setLayers((prev) => [prev[prev.length - 1]]);
    let tw;
    const run = () => {
      tw = reduce
        ? gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.35, onComplete: done })
        : gsap.fromTo(
            el,
            { clipPath: `circle(0% at 0% ${y}%)` },
            { clipPath: `circle(145% at 0% ${y}%)`, duration: 0.6, ease: 'power3.out', onComplete: done }
          );
    };
    const imgs = [...el.querySelectorAll('img')];
    Promise.all(imgs.map((im) => im.decode().catch(() => {}))).then(run);
    return () => tw?.kill();
  }, [layers]);

  return (
    <section id="island-fit" className="section fit" aria-labelledby="fit-h">
      <div className="wrap fit-grid">
        <div className="fit-text" data-reveal>
          <h2 id="fit-h" data-split>
            <Words text={islandFit.heading} />
          </h2>
          <p className="lead">{islandFit.text}</p>
          <ul className="fit-list">
            {islandFit.items.map((it, i) => (
              <li key={it.id} ref={(el) => (rows.current[i] = el)} className={i === active ? 'is-active' : ''}>
                <button
                  type="button"
                  aria-expanded={i === active}
                  aria-controls={`fit-d-${it.id}`}
                  onClick={() => select(i)}
                  onMouseEnter={() => window.matchMedia('(hover: hover)').matches && select(i)}
                  onFocus={() => select(i)}
                >
                  {it.name}
                </button>
                <div className="fit-detail" id={`fit-d-${it.id}`}>
                  <p>{it.detail}</p>
                </div>
              </li>
            ))}
          </ul>
          <BookLink topic="Island Fit" className="btn btn-cream">
            Book a class
          </BookLink>
        </div>
        <button type="button" className="fit-stage" data-reveal-img="left" ref={stage} onClick={() => openGallery('fit', 0)} aria-label="Open Island Fit photos">
          {layers.map((l) => {
            const it = islandFit.items[l.i];
            return (
              <span className={`fit-layer${it.images.length > 1 ? ' is-pair' : ''}`} key={l.key}>
                {it.images.map((im) => (
                  <img key={im.src} src={im.src} width={im.w} height={im.h} alt={im.alt} loading="lazy" />
                ))}
              </span>
            );
          })}
        </button>
      </div>
    </section>
  );
}
