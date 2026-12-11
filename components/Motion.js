'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Global reveal system, played once per element as it enters:
//   [data-split]        heading: words rise out of a mask, staggered
//   [data-reveal]       text block: its children fade up in sequence after the heading
//   [data-reveal-img]   media: clip-path wipe (up | right | left | circle) while the photo
//                       inside settles from a zoom, or "pop" for small round insets
// Elements already on screen at load stay as they are. Failsafe: any reveal still unplayed
// while in view is completed 2s after load and after every scroll pause. Reduced motion: none.
const WIPES = {
  up: 'inset(100% 0% 0% 0%)',
  down: 'inset(0% 0% 100% 0%)',
  right: 'inset(0% 100% 0% 0%)',
  left: 'inset(0% 0% 0% 100%)',
  circle: 'circle(0% at 50% 50%)',
};
const OPEN = { circle: 'circle(75% at 50% 50%)' };

export default function Motion() {
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (!location.hash) window.scrollTo(0, 0);
  }, []);

  useGSAP(() => {
    const tweens = [];
    const mm = gsap.matchMedia();
    const onScreen = (el) => el.getBoundingClientRect().top < window.innerHeight * 0.92;
    const st = (el) => ({ trigger: el, start: 'top 86%', once: true });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // hero: title letters rise on load, then the line and buttons
      const chars = document.querySelectorAll('.hero-title .rc');
      if (chars.length && window.scrollY < 10) {
        const tl = gsap.timeline({ delay: 0.15 });
        tl.fromTo(chars, { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, ease: 'power4.out', stagger: 0.05, clearProps: 'transform,opacity' });
        tl.fromTo(
          '.hero-line, .hero-ctas > *',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, clearProps: 'transform,opacity' },
          0.45
        );
        tweens.push({ el: document.querySelector('.hero-title'), tw: tl });
      }

      // headings
      gsap.utils.toArray('[data-split]').forEach((h) => {
        if (onScreen(h)) return;
        const words = h.querySelectorAll('.rw-i');
        tweens.push({
          el: h,
          tw: gsap.fromTo(
            words,
            { yPercent: 115 },
            { yPercent: 0, duration: 0.9, ease: 'power4.out', stagger: 0.045, clearProps: 'transform', scrollTrigger: st(h) }
          ),
        });
      });

      // text blocks: every direct child except the split heading, in order
      gsap.utils.toArray('[data-reveal]').forEach((block) => {
        if (onScreen(block)) return;
        const kids = [...block.children].filter((c) => !c.hasAttribute('data-split'));
        if (!kids.length) return;
        const hasHead = block.querySelector(':scope > [data-split]');
        tweens.push({
          el: block,
          tw: gsap.fromTo(
            kids,
            { opacity: 0, y: 26 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
              stagger: 0.08,
              delay: hasHead ? 0.18 : 0,
              clearProps: 'transform,opacity',
              scrollTrigger: st(block),
            }
          ),
        });
      });

      // media
      gsap.utils.toArray('[data-reveal-img]').forEach((el) => {
        if (onScreen(el)) return;
        const kind = el.dataset.revealImg || 'up';
        const delay = parseFloat(el.dataset.revealDelay || 0);
        if (kind === 'pop') {
          tweens.push({
            el,
            tw: gsap.fromTo(
              el,
              { scale: 0.55, opacity: 0 },
              {
                scale: 1,
                opacity: 1,
                duration: 0.75,
                delay: delay + 0.35,
                ease: 'back.out(1.5)',
                clearProps: 'transform,opacity,transition',
                onStart: () => (el.style.transition = 'none'),
                scrollTrigger: st(el),
              }
            ),
          });
          return;
        }
        const tl = gsap.timeline({ delay, scrollTrigger: st(el) });
        tl.fromTo(
          el,
          { clipPath: WIPES[kind] || WIPES.up },
          { clipPath: OPEN[kind] || 'inset(0% 0% 0% 0%)', duration: 1.15, ease: 'power4.inOut', clearProps: 'clipPath' }
        );
        const inner = el.querySelector(':scope img, :scope video');
        if (inner) {
          const cs = getComputedStyle(inner).transform; // respect a CSS crop scale (e.g. the surf video)
          const rest = cs && cs !== 'none' ? new DOMMatrix(cs).a : 1;
          tl.fromTo(inner, { scale: rest * 1.2 }, { scale: rest, duration: 1.5, ease: 'power3.out', clearProps: 'transform' }, 0);
        }
        tweens.push({ el, tw: tl });
      });
    });

    const finishInView = () => {
      tweens.forEach(({ el, tw }) => {
        if (tw.progress() >= 1 || tw.isActive()) return;
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) tw.progress(1);
      });
    };
    const failsafe = setTimeout(finishInView, 2000);
    let t;
    const onScroll = () => {
      clearTimeout(t);
      t = setTimeout(finishInView, 1300);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(failsafe);
      clearTimeout(t);
      window.removeEventListener('scroll', onScroll);
      mm.revert();
    };
  });

  return null;
}
