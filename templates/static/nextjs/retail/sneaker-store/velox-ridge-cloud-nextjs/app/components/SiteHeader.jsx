'use client';

import { useEffect, useState } from 'react';

function Mark() {
  return (
    <svg className="wordmark-mark" viewBox="0 0 22 22" width="20" height="20" aria-hidden="true" focusable="false">
      <path d="M2 15.5 L11 6.5 L20 15.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
      <path d="M5.5 18.5 L11 13 L16.5 18.5" fill="none" stroke="var(--volt)" strokeWidth="2.2" strokeLinecap="square" />
    </svg>
  );
}

export default function SiteHeader({ navRef, active }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const goAnatomy = (e) => {
    e.preventDefault();
    if (navRef.current?.goMode) navRef.current.goMode(1);
    else document.getElementById('stage')?.scrollIntoView({ behavior: 'smooth' });
  };
  const go = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`site-head${scrolled ? ' is-scrolled' : ''}`}>
      <div className="site-head-inner">
        <a className="wordmark" href="#top" onClick={goTop} aria-label="Velox Ridge, back to top">
          <Mark />
          <span>Velox Ridge</span>
        </a>
        <nav className="site-nav" aria-label="Sections">
          <a href="#anatomy" onClick={goAnatomy} data-active={active === 'anatomy'}>
            Anatomy
          </a>
          <a href="#colorways" onClick={go('colorways')} data-active={active === 'colorways'}>
            Colorways
          </a>
          <a href="#field-notes" onClick={go('field-notes')} data-active={active === 'field-notes'}>
            Field notes
          </a>
          <a href="#reserve" onClick={go('reserve')} data-active={active === 'reserve'}>
            Reserve
          </a>
        </nav>
        <a className="head-cta" href="#reserve" onClick={go('reserve')}>
          Reserve
        </a>
      </div>
    </header>
  );
}
