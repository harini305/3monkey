'use client';
import { useEffect, useState } from 'react';
import { nav } from '@/data/content';
import { BookLink } from './Providers';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [hidden, setHidden] = useState(false);

  // Active link follows the section in view; header hides once the footer shows.
  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    const secs = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    secs.forEach((s) => io.observe(s));
    const footer = document.querySelector('.site-footer');
    const fo = new IntersectionObserver(([e]) => setHidden(e.isIntersecting), { threshold: 0 });
    if (footer) fo.observe(footer);
    return () => {
      io.disconnect();
      fo.disconnect();
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`site-header${hidden && !open ? ' is-hidden' : ''}${open ? ' is-open' : ''}`}>
      <div className="header-pill">
        <a href="#home" className="logo" aria-label="3 Monkeys Lembongan, back to top" onClick={() => setOpen(false)}>
          <img src="/images/logo-3monkeys.png" width="600" height="278" alt="3 Monkeys Lembongan" />
        </a>
        <nav className="main-nav" aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href} aria-current={active === n.href.slice(1) ? 'true' : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
        <BookLink topic="Studio room" className="btn btn-dark header-cta">
          Book now
        </BookLink>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav aria-label="Mobile">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
        </nav>
        <BookLink topic="Studio room" className="btn btn-aqua" onClick={() => setOpen(false)}>
          Book now
        </BookLink>
      </div>
    </header>
  );
}
