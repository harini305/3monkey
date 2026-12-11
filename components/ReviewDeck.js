'use client';
import { useRef, useState } from 'react';
import { reviews } from '@/data/content';
import { Icon } from './Icons';

// A deck of real Google reviews: drag, tap "Next review" or use the arrow keys
// to send the top card to the back.
export default function ReviewDeck() {
  const n = reviews.items.length;
  const [order, setOrder] = useState(reviews.items.map((_, i) => i));
  const [out, setOut] = useState(null); // index of the card flying out
  const [drag, setDrag] = useState(0);
  const start = useRef(null);
  const busy = useRef(false);

  const next = (dir = 1) => {
    if (busy.current) return;
    busy.current = true;
    setOut({ i: order[0], dir });
    setDrag(0);
    setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      setOut(null);
      busy.current = false;
    }, 280);
  };

  const onDown = (e) => {
    if (busy.current) return;
    start.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e) => {
    if (start.current == null) return;
    setDrag(e.clientX - start.current);
  };
  const onUp = () => {
    if (start.current == null) return;
    const dx = drag;
    start.current = null;
    if (Math.abs(dx) > 70) next(dx > 0 ? 1 : -1);
    else setDrag(0);
  };

  return (
    <div
      className="deck"
      data-reveal-img="right"
      data-reveal-delay="0.35"
      role="region"
      aria-roledescription="review deck"
      aria-label={`Guest reviews, ${reviews.count}`}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          next(e.key === 'ArrowRight' ? 1 : -1);
        }
      }}
    >
      <div className="deck-head">
        <span className="deck-stars" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((s) => (
            <Icon key={s} name="star" size={16} />
          ))}
        </span>
        <span>{reviews.count}</span>
        <button type="button" className="deck-next" onClick={() => next(1)}>
          Next review
        </button>
      </div>
      <div className="deck-stack">
        {order.map((idx, depth) => {
          const r = reviews.items[idx];
          const isTop = depth === 0;
          const flying = out && out.i === idx;
          let transform = `translateY(${Math.min(depth, 2) * 10}px) scale(${1 - Math.min(depth, 2) * 0.04})`;
          if (isTop && drag) transform = `translateX(${drag}px) rotate(${drag / 30}deg)`;
          if (flying) transform = `translateX(${out.dir * 115}%) rotate(${out.dir * 9}deg)`;
          return (
            <figure
              key={idx}
              className={`deck-card${isTop ? ' is-top' : ''}${drag && isTop ? ' is-drag' : ''}`}
              style={{ transform, zIndex: n - depth, opacity: flying ? 0 : depth > 2 ? 0 : 1 }}
              aria-hidden={!isTop}
              onPointerDown={isTop ? onDown : undefined}
              onPointerMove={isTop ? onMove : undefined}
              onPointerUp={isTop ? onUp : undefined}
              onPointerCancel={isTop ? onUp : undefined}
            >
              <blockquote>“{r.text}”</blockquote>
              <figcaption>
                <strong>{r.name}</strong>
                <span>Google review, {r.date}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
