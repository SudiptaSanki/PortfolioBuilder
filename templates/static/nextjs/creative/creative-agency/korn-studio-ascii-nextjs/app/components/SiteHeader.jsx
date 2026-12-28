'use client';

import { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { NAV } from '../lib/content';
import { PRESETS } from '../lib/asciiField';

export default function SiteHeader({ form, setForm }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    let raf = 0;
    const compute = () => {
      raf = 0;
      const headH = document.querySelector('.site-head')?.offsetHeight || 68;
      setScrolled(window.scrollY > 16);
      let cur = '';
      for (const n of NAV) {
        const el = document.getElementById(n.href.slice(1));
        if (!el) continue;
        if (el.getBoundingClientRect().top <= headH + 90) cur = n.href.slice(1);
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = 'contact';
      setActive(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const next = PRESETS[(form + 1) % PRESETS.length];

  return (
    <header className={`site-head${scrolled ? ' is-scrolled' : ''}`}>
      <div className="head-in">
        <a className="wordmark" href="#top" aria-label="Korn Studio, back to top">
          <span className="wm-word">Korn</span>
          <span className="wm-tag">Studio</span>
        </a>

        <nav className="head-nav" aria-label="Primary">
          {NAV.map((n) => {
            const id = n.href.slice(1);
            const isActive = active === id;
            return (
              <a
                key={n.href}
                className={`nav-link${isActive ? ' is-active' : ''}`}
                href={n.href}
                aria-current={isActive ? 'location' : undefined}
              >
                {n.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          className="form-toggle"
          data-testid="form-toggle"
          aria-label={`ASCII form: ${PRESETS[form]}. Switch to ${next}.`}
          onClick={() => setForm((form + 1) % PRESETS.length)}
        >
          <RefreshCw size={13} strokeWidth={1.5} aria-hidden="true" />
          <span className="ft-k">Form</span>
          <span className="ft-v" data-testid="form-value">
            {PRESETS[form]}
          </span>
        </button>
      </div>
    </header>
  );
}
