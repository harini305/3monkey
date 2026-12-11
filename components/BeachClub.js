'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { beachClub } from '@/data/content';
import { BookLink, useSite } from './Providers';
import { Words } from './Split';
import { Icon } from './Icons';

const baliDayIndex = () => {
  // Monday = 0 … Sunday = 6, in Bali time (Asia/Makassar)
  const wd = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'Asia/Makassar' }).format(new Date());
  return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(wd);
};

export default function BeachClub() {
  const { openGallery } = useSite();
  const [day, setDay] = useState(4); // Friday until hydrated, then today in Bali
  const [today, setToday] = useState(-1);
  const [photos, setPhotos] = useState([{ key: 0, ...beachClub.week[4].photo }]);
  const chipRefs = useRef([]);
  const card = useRef(null);
  const stage = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    const t = baliDayIndex();
    if (t >= 0) {
      setToday(t);
      setDay(t);
      setPhotos([{ key: 0, ...beachClub.week[t].photo }]);
    }
  }, []);

  const choose = (i, focus = false) => {
    if (i === day) return;
    const fromRight = i > day;
    setDay(i);
    if (focus) chipRefs.current[i]?.focus();
    const p = beachClub.week[i].photo;
    setPhotos((prev) => {
      const last = prev[prev.length - 1];
      if (last.src === p.src) return prev;
      return [last, { key: last.key + 1, ...p, from: fromRight ? '88%' : '12%' }];
    });
  };

  // event card wipe + photo circle reveal
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (card.current) {
      if (reduce) gsap.fromTo(card.current, { opacity: 0.2 }, { opacity: 1, duration: 0.3 });
      else gsap.fromTo(card.current, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.45, ease: 'power3.out' });
    }
  }, [day]);

  useEffect(() => {
    if (photos.length < 2 || !stage.current) return;
    const el = stage.current.querySelector('.bc-photo:last-child');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const img = el.querySelector('img');
    let tw;
    const run = () => {
      tw = reduce
        ? gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.4, onComplete: done })
        : gsap.fromTo(
            el,
            { clipPath: `circle(0% at ${el.dataset.from} 85%)` },
            { clipPath: `circle(150% at ${el.dataset.from} 85%)`, duration: 0.7, ease: 'power3.inOut', onComplete: done }
          );
    };
    const done = () => setPhotos((prev) => [prev[prev.length - 1]]);
    img.decode().then(run, run);
    return () => tw?.kill();
  }, [photos]);

  const ev = beachClub.week[day];

  return (
    <section id="beach-club" className="section beach" aria-labelledby="bc-h">
      <div className="wrap beach-grid">
        <div className="bc-venues" data-reveal>
          <h2 id="bc-h" data-split>
            <Words text={beachClub.heading} />
          </h2>
          <p className="lead">{beachClub.text}</p>
          <ul className="venues">
            {beachClub.venues.map((v) => (
              <li key={v.name}>
                <h3>{v.name}</h3>
                <p className="venue-hours">
                  <Icon name="clock" size={16} /> {v.hours}
                </p>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
          <BookLink topic="Table & events" className="btn btn-dark">
            Book a table
          </BookLink>
        </div>

        <div className="bc-stage-wrap">
          <button type="button" className="bc-stage img-hover" data-reveal-img="circle" ref={stage} onClick={() => openGallery('beach', 0)} aria-label="Open Beach Club photos">
            {photos.map((p) => (
              <span className="bc-photo" key={p.key} data-from={p.from || '50%'}>
                <img src={p.src} width={p.w} height={p.h} alt={p.alt} loading="lazy" />
              </span>
            ))}
          </button>
          {beachClub.insets.map((im, i) => (
            <span key={im.src} className={`bc-inset bc-inset-${i}`} data-reveal-img="pop" data-reveal-delay={0.45 + i * 0.15}>
              <img src={im.src} width={im.w} height={im.h} alt={im.alt} loading="lazy" />
            </span>
          ))}
        </div>

        <div className="bc-week" data-reveal>
          <h3 className="week-title" id="week-h">What’s on this week</h3>
          <div
            className="week-chips"
            role="radiogroup"
            aria-labelledby="week-h"
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                e.preventDefault();
                choose((day + 1) % 7, true);
              }
              if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault();
                choose((day + 6) % 7, true);
              }
            }}
          >
            {beachClub.week.map((w, i) => (
              <button
                key={w.day}
                ref={(el) => (chipRefs.current[i] = el)}
                type="button"
                role="radio"
                aria-checked={i === day}
                aria-label={w.full + (i === today ? ', today' : '')}
                tabIndex={i === day ? 0 : -1}
                className={`day-chip${i === today ? ' is-today' : ''}`}
                onClick={() => choose(i)}
              >
                {w.day}
              </button>
            ))}
          </div>
          <div className="event-card" ref={card} aria-live="polite">
            <h4>{ev.title}</h4>
            <p className="event-day">Every {ev.full}{day === today ? ', that’s today' : ''}</p>
            <ul>
              {ev.lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
          <a href="#island-fit" className="week-workout">
            <strong>Workouts</strong>
            <span>Sunset HIIT class, Mondays and Thursdays at 5pm, 150K</span>
          </a>
        </div>
      </div>
    </section>
  );
}
