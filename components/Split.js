import { Fragment } from 'react';

// Server-rendered word split for masked heading reveals (no DOM mutation after hydration).
export function Words({ text }) {
  const words = text.split(' ');
  return words.map((w, i) => (
    <Fragment key={i}>
      <span className="rw">
        <span className="rw-i">{w}</span>
      </span>
      {i < words.length - 1 ? ' ' : null}
    </Fragment>
  ));
}

// Letter split for the hero title; screen readers get the plain text instead.
export function Chars({ text }) {
  return (
    <span className="rc-wrap" aria-hidden="true">
      {[...text].map((c, i) => (
        <span className="rc" key={i}>
          {c === ' ' ? ' ' : c}
        </span>
      ))}
    </span>
  );
}
