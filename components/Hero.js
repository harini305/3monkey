'use client';
import { Chars } from './Split';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { hero } from '@/data/content';
import { BookLink } from './Providers';

// "Three-heads reveal": the incoming photo opens through three separate circles
// (the logo's three monkey heads) that grow one after another and merge.
// Arrangement per incoming slide: [x%, y%] in reveal order.
const HEADS = {
  1: [[20, 38], [50, 30], [80, 38]], // the logo row, left to right
  2: [[50, 80], [26, 30], [74, 30]], // triangle, opening from the bottom point
  0: [[50, 52], [80, 24], [20, 78]], // descending diagonal, centre head first
};
const HOLD = 6.5;
const DUR = 1.8;
const STAGGER = 0.14;

const srcSet = (s) => `${s.src.replace('.webp', '-960.webp')} 960w, ${s.src} ${s.w}w`;

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    (ctx, contextSafe) => {
      const slides = gsap.utils.toArray('.hero-slide', root.current);
      const zoom = root.current.querySelector('.hero-zoom');
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let current = 0;
      let busy = false;
      let visible = true;
      let call;
      let activeTl;

      gsap.set(slides, { opacity: 0, zIndex: 0 });
      gsap.set(slides[0], { opacity: 1, zIndex: 2 });

      if (!reduce) {
        gsap.to(zoom, { scale: 1.035, duration: 9, ease: 'sine.inOut', yoyo: true, repeat: -1, force3D: true });
      }

      // slides after the first load only once the page has finished loading
      const lateLoad = () =>
        slides.slice(1).forEach((sl) => {
          const im = sl.querySelector('img');
          if (!im.getAttribute('src')) {
            im.srcset = im.dataset.srcset;
            im.src = im.dataset.src;
          }
        });
      if (document.readyState === 'complete') lateLoad();
      else window.addEventListener('load', lateLoad, { once: true });

      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.2 });
      io.observe(root.current);

      const setMask = (el, pts, radii) => {
        const m = pts
          .map(([x, y], i) => `radial-gradient(circle at ${x}% ${y}%, #000 ${radii[i]}px, transparent ${radii[i] + 1.5}px)`)
          .join(',');
        el.style.webkitMaskImage = m;
        el.style.maskImage = m;
      };
      const clearMask = (el) => {
        el.style.webkitMaskImage = '';
        el.style.maskImage = '';
      };

      const finish = (prev, next) => {
        clearMask(slides[next]);
        gsap.set(slides[next], { zIndex: 2 });
        gsap.set(slides[prev], { opacity: 0, zIndex: 0 });
        current = next;
        busy = false;
        schedule();
      };

      const change = contextSafe(async () => {
        if (busy) return;
        if (!visible || document.hidden) return schedule();
        busy = true;
        const prev = current;
        const next = (current + 1) % slides.length;
        const el = slides[next];
        const img = el.querySelector('img');
        lateLoad();
        try {
          await img.decode();
        } catch (e) {}

        if (reduce) {
          gsap.set(el, { zIndex: 3 });
          activeTl = gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'sine.inOut', onComplete: () => finish(prev, next) });
          return;
        }

        const { width, height } = root.current.getBoundingClientRect();
        const pts = HEADS[next] || HEADS[1];
        const targets = pts.map(([x, y]) => {
          const px = (x / 100) * width;
          const py = (y / 100) * height;
          return Math.hypot(Math.max(px, width - px), Math.max(py, height - py)) + 4;
        });
        const radii = [0, 0, 0];
        setMask(el, pts, radii);
        gsap.set(el, { opacity: 1, zIndex: 3 });
        const tl = gsap.timeline({ onComplete: () => finish(prev, next) });
        activeTl = tl;
        targets.forEach((t, i) => {
          const o = { r: 0 };
          tl.to(
            o,
            {
              r: t,
              duration: DUR,
              ease: 'power3.inOut',
              onUpdate: () => {
                radii[i] = o.r;
                setMask(el, pts, radii);
              },
            },
            i * STAGGER
          );
        });
      });

      function schedule() {
        call?.kill();
        call = gsap.delayedCall(HOLD, change);
      }
      schedule();

      return () => {
        window.removeEventListener('load', lateLoad);
        io.disconnect();
        call?.kill();
        activeTl?.kill();
      };
    },
    { scope: root }
  );

  return (
    <section id="home" className="hero" ref={root} aria-label="3 Monkeys Lembongan">
      <div className="hero-frame">
        <div className="hero-zoom">
          {hero.slides.map((s, i) => (
            <div className="hero-slide" key={s.src} style={{ opacity: i === 0 ? 1 : 0 }}>
              <img
                src={i === 0 ? s.src : undefined}
                srcSet={i === 0 ? srcSet(s) : undefined}
                data-src={i === 0 ? undefined : s.src}
                data-srcset={i === 0 ? undefined : srcSet(s)}
                sizes="100vw"
                width={s.w}
                height={s.h}
                alt={s.alt}
                style={{ objectPosition: s.pos }}
                fetchPriority={i === 0 ? 'high' : 'auto'}
                decoding="async"
              />
            </div>
          ))}
        </div>
        <div className="hero-scrim" aria-hidden="true" />
      </div>
      <div className="hero-bottom">
        <div className="hero-row">
          <p className="hero-line">{hero.line}</p>
          <div className="hero-ctas">
            <BookLink topic="Studio room" className="btn btn-aqua">
              Book now
            </BookLink>
            <a href="#beach-club" className="btn btn-outline-light">
              What’s on
            </a>
          </div>
        </div>
        <h1 className="hero-title">
          <span className="sr-only">3 Monkeys Lembongan</span>
          <Chars text="3 Monkeys" />
        </h1>
      </div>
    </section>
  );
}
