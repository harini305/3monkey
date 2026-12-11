'use client';
import { useState } from 'react';
import { stay } from '@/data/content';
import { BookLink, useSite } from './Providers';
import { Icon } from './Icons';
import { Words } from './Split';

function FlipCard({ c, i }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <article
      className={`flip${flipped ? ' is-flipped' : ''}`}
      onMouseLeave={() => setFlipped(false)}
      aria-label={c.name}
      data-reveal-img={['up', 'down', 'up'][i]}
      data-reveal-delay={i * 0.14}
    >
      <div className="flip-inner">
        <div className="flip-face flip-front" aria-hidden={flipped}>
          <img src={c.image.src} width={c.image.w} height={c.image.h} alt={c.image.alt} loading="lazy" />
          <div className="flip-cap">
            <h3>{c.name}</h3>
            <p>{c.fact}</p>
          </div>
          <button type="button" className="flip-toggle" onClick={() => setFlipped(true)} aria-label={`Show details for ${c.name}`}>
            <span className="flip-hint">Details</span>
          </button>
        </div>
        <div className="flip-face flip-back" aria-hidden={!flipped}>
          <h3>{c.name}</h3>
          {c.rates && (
            <ul className="rates">
              {c.rates.map((r) => (
                <li key={r.label}>
                  <span>{r.label}</span>
                  <strong>{r.price}</strong>
                </li>
              ))}
            </ul>
          )}
          <p>{c.body}</p>
          <ul className="ticks">
            {c.list.map((l) => (
              <li key={l}>
                <Icon name="check" size={18} />
                {l}
              </li>
            ))}
          </ul>
          {c.peek && (
            <div className="flip-peek">
              <img src={c.peek.src} width={c.peek.w} height={c.peek.h} alt={c.peek.alt} loading="lazy" />
            </div>
          )}
          <div className="flip-actions">
            <BookLink topic={c.topic} className="btn btn-lilac" tabIndex={flipped ? 0 : -1}>
              {c.cta}
            </BookLink>
            <button type="button" className="flip-back-btn" onClick={() => setFlipped(false)} tabIndex={flipped ? 0 : -1}>
              Show photo
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Stay() {
  const { openGallery } = useSite();
  return (
    <section id="stay" className="section stay" aria-labelledby="stay-h">
      <div className="wrap stay-wrap">
        <div className="stay-head" data-reveal>
          <h2 id="stay-h" data-split>
            <Words text={stay.heading} />
          </h2>
          <div className="stay-intro">
            <p>{stay.intro}</p>
            <button type="button" className="btn btn-outline-light" onClick={() => openGallery('stay', 0)}>
              <Icon name="photos" size={18} /> Room photos
            </button>
          </div>
        </div>
        <div className="stay-cards">
          {stay.cards.map((c, i) => (
            <FlipCard key={c.id} c={c} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
