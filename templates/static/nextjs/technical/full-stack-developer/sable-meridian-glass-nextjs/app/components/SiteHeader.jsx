'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'systems', label: 'Systems' },
  { id: 'studio', label: 'Studio' },
  { id: 'contact', label: 'Contact' },
];

export default function SiteHeader() {
  const [active, setActive] = useState('');
  const progressRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      if (headerRef.current) {
        headerRef.current.dataset.scrolled = window.scrollY > 24 ? 'true' : 'false';
      }

      const band = window.innerHeight * 0.42;
      let next = '';
      for (const link of LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= band && rect.bottom > band) {
          next = link.id;
          break;
        }
      }
      setActive((prev) => (prev === next ? prev : next));
    };

    // Scroll events already arrive at most once per frame; computing the spy
    // band synchronously keeps the active link in step with the scrollbar.
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <header className="site-header" ref={headerRef} data-scrolled="false">
      <div className="header-inner">
        <a className="brand" href="#top" aria-label="Sable Meridian, back to top">
          <svg className="brand-mark" viewBox="0 0 28 28" width="26" height="26" aria-hidden="true" focusable="false">
            <rect x="2.5" y="3" width="5.6" height="22" rx="2.8" fill="#2DD4BF" />
            <rect x="11.2" y="6.5" width="5.6" height="18.5" rx="2.8" fill="#E2C78E" />
            <rect x="19.9" y="4.2" width="5.6" height="20.8" rx="2.8" fill="#F2F6F4" fillOpacity="0.78" />
          </svg>
          <span className="brand-name">Sable Meridian</span>
        </a>

        <nav className="site-nav" aria-label="Section navigation">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="nav-link"
              aria-current={active === link.id ? 'location' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a className="header-cta" href="#contact">
          Start a project
        </a>
      </div>
      <div className="header-progress" aria-hidden="true">
        <span ref={progressRef} />
      </div>
    </header>
  );
}
