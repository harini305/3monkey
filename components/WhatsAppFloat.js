'use client';
import { useEffect, useState } from 'react';
import { brand } from '@/data/content';
import { Icon } from './Icons';

// Icon-only WhatsApp button: appears after the hero, hides at the footer.
export default function WhatsAppFloat() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let pastHero = false;
    let atFooter = false;
    const hero = document.getElementById('home');
    const footer = document.querySelector('.site-footer');
    const update = () => setShow(pastHero && !atFooter);
    const ho = new IntersectionObserver(([e]) => {
      pastHero = !e.isIntersecting;
      update();
    }, { threshold: 0.35 });
    const fo = new IntersectionObserver(([e]) => {
      atFooter = e.isIntersecting;
      update();
    });
    hero && ho.observe(hero);
    footer && fo.observe(footer);
    return () => {
      ho.disconnect();
      fo.disconnect();
    };
  }, []);
  return (
    <a
      className={`wa-float${show ? ' is-on' : ''}`}
      href={`https://wa.me/${brand.whatsapp}`}
      target="_blank"
      rel="noopener"
      aria-label="Chat with us on WhatsApp"
      tabIndex={show ? 0 : -1}
    >
      <Icon name="whatsapp" size={28} />
    </a>
  );
}
