'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useAudio } from './AudioProvider.jsx';

const NAV = [
  { href: '/', label: 'Maison', n: '01' },
  { href: '/accords/', label: 'Accords', n: '02' },
  { href: '/accord-lab/', label: 'Accord Lab', n: '03' },
  { href: '/appointments/', label: 'Appointments', n: '04' },
];

export default function SiteHeader() {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const { enabled, toggle, play } = useAudio();

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    const onResize = () => { if (window.innerWidth > 980) setOpen(false); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const isActive = (href) => {
    if (href === '/') return pathname === '/' || pathname === '/index.html';
    const base = href.replace(/\/$/, '');
    return pathname === base || pathname.startsWith(`${base}/`) || pathname === `${base}.html`;
  };

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a href="/" className="brand" aria-label="Solvay & Bloom — Maison" onClick={() => play('tick')}>
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 28 28" width="21" height="21" fill="none">
              <path d="M14 2 26 14 14 26 2 14Z" stroke="currentColor" strokeWidth="1.5" />
              <path d="M14 7 21 14 14 21 7 14Z" fill="currentColor" />
              <path d="M14 2v24M2 14h24" stroke="currentColor" strokeWidth="1" opacity=".55" />
            </svg>
          </span>
          <span className="brand__text">
            <span className="brand__word">SOLVAY <i>·</i> BLOOM</span>
            <span className="brand__sub">Botanical Perfumery · Paris 1926</span>
          </span>
        </a>

        <nav className="nav" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav__link${isActive(item.href) ? ' is-active' : ''}`}
              aria-current={isActive(item.href) ? 'page' : undefined}
              onClick={() => play('tick')}
            >
              <span className="nav__n">{item.n}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <button
            type="button"
            className={`audio-btn${enabled ? ' is-on' : ''}`}
            aria-pressed={enabled}
            aria-label={enabled ? 'Turn atelier ambience off' : 'Turn atelier ambience on'}
            onClick={toggle}
            title={enabled ? 'Turn the atelier ambience off' : 'Turn on the quiet atelier ambience'}
          >
            <span className="audio-btn__bars" aria-hidden="true"><i /><i /><i /><i /></span>
            <span className="audio-btn__label">Ambience {enabled ? 'on' : 'off'}</span>
          </button>

          <a href="/appointments/" className="btn btn--amber header-cta" onClick={() => play('chime')}>
            Book a fitting
          </a>

          <button
            type="button"
            className={`nav-toggle${open ? ' is-open' : ''}`}
            aria-expanded={open}
            aria-controls="nav-drawer"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => { setOpen((v) => !v); play('tick'); }}
          >
            <span aria-hidden="true"><i /><i /><i /></span>
          </button>
        </div>
      </div>
      <div className="site-header__deco" aria-hidden="true" />

      {open && (
        <div className="nav-drawer" id="nav-drawer">
          <nav aria-label="Mobile">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-drawer__link${isActive(item.href) ? ' is-active' : ''}`}
                aria-current={isActive(item.href) ? 'page' : undefined}
                onClick={() => { setOpen(false); play('tick'); }}
              >
                <span>{item.n}</span>
                {item.label}
                <em aria-hidden="true">→</em>
              </a>
            ))}
          </nav>
          <div className="nav-drawer__foot">
            <span>Tue–Sat 10:00–19:00 · Closed Sun &amp; Mon</span>
            <span>26 Rue de l’Iris, Le Marais, Paris · +33 1 84 55 26 26</span>
          </div>
        </div>
      )}
    </header>
  );
}
