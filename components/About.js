'use client';
import { about } from '@/data/content';
import { useSite } from './Providers';
import { Icon } from './Icons';
import ReviewDeck from './ReviewDeck';
import { Words } from './Split';
import { useAmbientVideo } from './useAmbientVideo';

export default function About() {
  const { openGallery, openVideo } = useSite();
  const loop = useAmbientVideo();
  return (
    <section id="about" className="section about" aria-labelledby="about-h">
      <div className="wrap about-grid">
        <div className="about-text" data-reveal>
          <h2 id="about-h" data-split>
            <Words text={about.heading} />
          </h2>
          {about.paras.map((p) => (
            <p key={p.slice(0, 20)} className="lead">
              {p}
            </p>
          ))}
          <ul className="discs" aria-label="The 3 Monkeys family">
            {about.discs.map((d) => (
              <li key={d.label}>
                {d.href ? (
                  <a href={d.href} className={`disc disc-${d.color}`}>
                    <span className="disc-face">
                      <Icon name={d.icon} size={34} />
                    </span>
                    <span className="disc-label">{d.label}</span>
                  </a>
                ) : (
                  <span className={`disc disc-${d.color} is-soon`}>
                    <span className="disc-face">
                      <Icon name={d.icon} size={34} />
                    </span>
                    <span className="disc-label">
                      {d.label}
                      <small>{d.note}</small>
                    </span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="about-collage">
          <button type="button" className="about-photo img-hover" data-reveal-img="up" onClick={() => openGallery('all', 0)} aria-label="Open the photo gallery">
            <img src={about.photo.src} width={about.photo.w} height={about.photo.h} alt={about.photo.alt} loading="lazy" />
            <span className="pill-tag">
              <Icon name="photos" size={18} /> See the gallery
            </span>
          </button>
          <button type="button" className="video-disc" data-reveal-img="pop" data-reveal-delay="0.5" onClick={openVideo} aria-label="Play the 3 Monkeys Lembongan film">
            <video ref={loop} src="/media/about-loop.mp4" poster="/media/about-poster.webp" muted loop playsInline preload="none" aria-hidden="true" />
            <span className="play">
              <Icon name="play" size={26} />
            </span>
          </button>
          <ReviewDeck />
        </div>
      </div>
    </section>
  );
}
