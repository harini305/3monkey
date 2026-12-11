'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { surf } from '@/data/content';
import { BookLink } from './Providers';
import { Icon } from './Icons';
import { useAmbientVideo } from './useAmbientVideo';
import { Words } from './Split';

const TABS = [
  { id: 'camp', label: 'Surf camp' },
  { id: 'activities', label: 'Activities' },
  { id: 'route', label: 'Getting here' },
];

function Route({ play }) {
  const ref = useRef(null);
  const done = useRef(false);
  useEffect(() => {
    if (!play || done.current || !ref.current) return;
    done.current = true;
    const path = ref.current.querySelector('.route-path');
    const stops = ref.current.querySelectorAll('.route-stop');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const len = path.getTotalLength();
    const tl = gsap.timeline();
    tl.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' });
    tl.fromTo(stops, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.06, ease: 'power3.out' }, 0.15);
    return () => tl.kill();
  }, [play]);

  return (
    <div className="route" ref={ref}>
      <svg className="route-line" viewBox="0 0 800 60" preserveAspectRatio="none" aria-hidden="true">
        <path className="route-path" d="M20 30 C 80 8, 140 52, 200 30 S 320 8, 380 30 S 500 52, 560 30 S 700 8, 780 30" />
      </svg>
      <ol className="route-stops">
        {surf.route.map((s) => (
          <li key={s.title} className="route-stop">
            <span className="route-dot" aria-hidden="true" />
            <strong>{s.title}</strong>
            <span>{s.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Surf() {
  const [tab, setTab] = useState('camp');
  const tabRefs = useRef([]);
  const reduceVideo = useAmbientVideo();

  const onKey = (e) => {
    const i = TABS.findIndex((t) => t.id === tab);
    let n = null;
    if (e.key === 'ArrowRight') n = (i + 1) % TABS.length;
    if (e.key === 'ArrowLeft') n = (i + TABS.length - 1) % TABS.length;
    if (e.key === 'Home') n = 0;
    if (e.key === 'End') n = TABS.length - 1;
    if (n != null) {
      e.preventDefault();
      setTab(TABS[n].id);
      tabRefs.current[n]?.focus();
    }
  };

  const idx = TABS.findIndex((t) => t.id === tab);

  return (
    <section id="surf" className="section surf" aria-labelledby="surf-h">
      <div className="wrap surf-grid">
        <div className="surf-media">
          <div className="surf-video" data-reveal-img="up">
            <video ref={reduceVideo} src={surf.video.src} poster={surf.video.poster} muted loop playsInline preload="none" aria-label="Surfers riding waves off Nusa Lembongan" />
          </div>
          <span className="surf-boat" data-reveal-img="pop" data-reveal-delay="0.6">
            <img src={surf.boat.src} width={surf.boat.w} height={surf.boat.h} alt={surf.boat.alt} loading="lazy" />
          </span>
        </div>

        <div className="surf-body" data-reveal>
          <h2 id="surf-h" data-split>
            <Words text={surf.heading} />
          </h2>
          <div className="tabs" role="tablist" aria-label="Surf and island" onKeyDown={onKey} style={{ '--i': idx }}>
            {TABS.map((t, i) => (
              <button
                key={t.id}
                ref={(el) => (tabRefs.current[i] = el)}
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={tab === t.id}
                aria-controls={`panel-${t.id}`}
                tabIndex={tab === t.id ? 0 : -1}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
            <span className="tab-ink" aria-hidden="true" />
          </div>

          <div className="panels">
            <div role="tabpanel" id="panel-camp" aria-labelledby="tab-camp" className={`panel${tab === 'camp' ? ' is-on' : ''}`} inert={tab !== 'camp' ? true : undefined}>
              <p className="lead">{surf.camp.text}</p>
              <h3 className="panel-sub">Included daily</h3>
              <ul className="ticks">
                {surf.camp.daily.map((d) => (
                  <li key={d}>
                    <Icon name="check" size={18} />
                    {d}
                  </li>
                ))}
              </ul>
              <p className="panel-note">{surf.camp.guiding}</p>
              <BookLink topic="Surf camp" className="btn btn-dark">
                Book a surf stay
              </BookLink>
            </div>

            <div role="tabpanel" id="panel-activities" aria-labelledby="tab-activities" className={`panel${tab === 'activities' ? ' is-on' : ''}`} inert={tab !== 'activities' ? true : undefined}>
              <ul className="price-board">
                {surf.activities.map((a) => (
                  <li key={a.name}>
                    <span>{a.name}</span>
                    <i aria-hidden="true" />
                    <strong>{a.price || 'Ask us'}</strong>
                  </li>
                ))}
              </ul>
              <BookLink topic="Activities" className="btn btn-dark">
                Plan an activity
              </BookLink>
            </div>

            <div role="tabpanel" id="panel-route" aria-labelledby="tab-route" className={`panel${tab === 'route' ? ' is-on' : ''}`} inert={tab !== 'route' ? true : undefined}>
              <p className="lead">We’ll happily book your transfers for you, so you end up at the right place at a competitive rate.</p>
              <Route play={tab === 'route'} />
              <p className="panel-note">{surf.routeNote}</p>
              <BookLink topic="Transfer" className="btn btn-dark">
                Book my transfer
              </BookLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
