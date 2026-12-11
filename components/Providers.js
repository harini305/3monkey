'use client';
import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import Lightbox from './Lightbox';

const SiteCtx = createContext(null);

export function useSite() {
  return useContext(SiteCtx);
}

export default function Providers({ children }) {
  const [topic, setTopic] = useState('Studio room');
  const [contactTab, setContactTab] = useState('form');
  const [box, setBox] = useState(null); // { mode: 'images'|'video', set, index }

  const openGallery = useCallback((set, index = 0) => setBox({ mode: 'images', set, index }), []);
  const openVideo = useCallback(() => setBox({ mode: 'video' }), []);
  const closeBox = useCallback(() => setBox(null), []);
  const book = useCallback((t) => {
    if (t) setTopic(t);
    setContactTab('form');
  }, []);

  const value = useMemo(
    () => ({ topic, setTopic, contactTab, setContactTab, book, openGallery, openVideo }),
    [topic, contactTab, book, openGallery, openVideo]
  );

  return (
    <SiteCtx.Provider value={value}>
      {children}
      <Lightbox box={box} setBox={setBox} onClose={closeBox} />
    </SiteCtx.Provider>
  );
}

// An in-page link to the contact form that pre-fills its topic.
export function BookLink({ topic, className = 'btn', children, onClick, ...rest }) {
  const { book } = useSite();
  return (
    <a
      href="#contact"
      className={className}
      onClick={(e) => {
        book(topic);
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
