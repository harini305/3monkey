'use client';
import { useId, useState } from 'react';
import { brand, faqs, topics } from '@/data/content';
import { useSite } from './Providers';
import { Words } from './Split';
import { Icon } from './Icons';

function Faq() {
  const [open, setOpen] = useState(0);
  const id = useId();
  return (
    <div className="faq">
      {faqs.map((f, i) => (
        <div key={f.q} className={`faq-item${open === i ? ' is-open' : ''}`}>
          <h3>
            <button type="button" aria-expanded={open === i} aria-controls={`${id}-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
              {f.q}
              <span className="faq-sign" aria-hidden="true" />
            </button>
          </h3>
          <div className="faq-a" id={`${id}-${i}`} role="region">
            <div>
              <p>{f.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function EnquiryForm() {
  const { topic, setTopic } = useSite();
  const [error, setError] = useState('');

  const compose = (form) => {
    const d = Object.fromEntries(new FormData(form));
    const lines = [
      `Hi 3 Monkeys, I'd like to ask about: ${d.topic}`,
      d.checkin || d.checkout ? `Dates: ${d.checkin || '?'} to ${d.checkout || '?'}` : '',
      d.guests ? `Guests: ${d.guests}` : '',
      d.message ? `\n${d.message}` : '',
      `\n${d.name}${d.reply ? ` (${d.reply})` : ''}`,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const send = (e, via) => {
    const form = e.currentTarget.form;
    if (!form.reportValidity()) return;
    const ci = form.checkin.value;
    const co = form.checkout.value;
    if (ci && co && co <= ci) {
      setError('Check-out needs to be after check-in.');
      form.checkout.focus();
      return;
    }
    setError('');
    const text = compose(form);
    if (via === 'wa') window.open(`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    else window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent('Enquiry: ' + form.topic.value)}&body=${encodeURIComponent(text)}`;
  };

  return (
    <form className="enquiry" onSubmit={(e) => e.preventDefault()} noValidate={false}>
      <div className="field">
        <label htmlFor="f-name">Your name</label>
        <input id="f-name" name="name" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="f-reply">Email or WhatsApp</label>
        <input id="f-reply" name="reply" autoComplete="email" spellCheck={false} autoCapitalize="none" />
      </div>
      <div className="field">
        <label htmlFor="f-topic">I’m asking about</label>
        <select id="f-topic" name="topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="f-in">Check-in</label>
        <input id="f-in" name="checkin" type="date" />
      </div>
      <div className="field">
        <label htmlFor="f-out">Check-out</label>
        <input id="f-out" name="checkout" type="date" />
      </div>
      <div className="field">
        <label htmlFor="f-guests">Guests</label>
        <input id="f-guests" name="guests" type="number" min="1" max="30" inputMode="numeric" />
      </div>
      <div className="field field-wide">
        <label htmlFor="f-msg">Message</label>
        <textarea id="f-msg" name="message" rows="3" />
      </div>
      <p className="form-error" role="alert">{error}</p>
      <div className="form-actions field-wide">
        <button type="submit" className="btn btn-dark" onClick={(e) => send(e, 'wa')}>
          <Icon name="whatsapp" size={20} /> Send on WhatsApp
        </button>
        <button type="submit" className="btn btn-outline-dark" onClick={(e) => send(e, 'mail')}>
          <Icon name="mail" size={20} /> Send by email
        </button>
      </div>
      <p className="form-note field-wide">Your message opens in WhatsApp or your email app, ready to send to our team.</p>
    </form>
  );
}

export default function Contact() {
  const { contactTab, setContactTab } = useSite();
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-h">
      <div className="wrap contact-grid">
        <aside className="contact-panel" data-reveal>
          <h2 id="contact-h" data-split>
            <Words text="We look forward to having you." />
          </h2>
          <p className="lead">Get in touch with our team today. We’re happy to help with bookings or any questions you might have.</p>
          <div className="contact-card">
            <ul className="contact-rows">
              <li>
                <Icon name="whatsapp" size={20} />
                <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noopener">WhatsApp {brand.phone}</a>
              </li>
              <li>
                <Icon name="mail" size={20} />
                <a href={`mailto:${brand.email}`}>{brand.email}</a>
              </li>
              <li>
                <Icon name="pin" size={20} />
                <span>{brand.addressShort}</span>
              </li>
              <li>
                <Icon name="clock" size={20} />
                <span>Sunset Bar and Cafe 7:30am to late. Rooftop Gym 6:30am to 9:30pm.</span>
              </li>
            </ul>
            <div className="contact-map">
              <iframe src={brand.map} title="Map to 3 Monkeys Lembongan, Jungutbatu" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </aside>

        <div className="contact-main" data-reveal>
          <div className="segmented" role="tablist" aria-label="Contact options">
            {[
              ['form', 'Book or enquire'],
              ['faq', 'FAQs'],
            ].map(([id, label]) => (
              <button
                key={id}
                role="tab"
                id={`ct-${id}`}
                aria-selected={contactTab === id}
                aria-controls={`cp-${id}`}
                tabIndex={contactTab === id ? 0 : -1}
                onClick={() => setContactTab(id)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                    const n = contactTab === 'form' ? 'faq' : 'form';
                    setContactTab(n);
                    document.getElementById(`ct-${n}`)?.focus();
                  }
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="contact-panels">
            <div role="tabpanel" id="cp-form" aria-labelledby="ct-form" className={`cpanel${contactTab === 'form' ? ' is-on' : ''}`} inert={contactTab !== 'form' ? true : undefined}>
              <EnquiryForm />
            </div>
            <div role="tabpanel" id="cp-faq" aria-labelledby="ct-faq" className={`cpanel${contactTab === 'faq' ? ' is-on' : ''}`} inert={contactTab !== 'faq' ? true : undefined}>
              <Faq />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
