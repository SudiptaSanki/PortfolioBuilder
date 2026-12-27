'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useAudio } from './AudioProvider.jsx';

const NAV = [
  { href: '/medical/veterinarian/dr-chen-vet-nextjs/', label: 'Overview', n: '01' },
  { href: '/medical/veterinarian/dr-chen-vet-nextjs/services/', label: 'Services', n: '02' },
  { href: '/medical/veterinarian/dr-chen-vet-nextjs/triage-lab/', label: 'Triage Lab', n: '03' },
  { href: '/medical/veterinarian/dr-chen-vet-nextjs/visit/', label: 'Book a Visit', n: '04' },
];

export default function SiteHeader() {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const { enabled, toggle, play } = useAudio();

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    const onResize = () => { if (window.innerWidth > 960) setOpen(false); };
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
        <a href="/medical/veterinarian/dr-chen-vet-nextjs/" className="brand" aria-label="CHEN · VET — home" onClick={() => play('tick')}>
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none">
              <path d="M12 20.2c-3.8-2.4-6.8-5-6.8-8.4a3.7 3.7 0 0 1 6.8-2.1 3.7 3.7 0 0 1 6.8 2.1c0 3.4-3 6-6.8 8.4Z" fill="currentColor" />
              <circle cx="6.6" cy="5.4" r="1.9" fill="currentColor" />
              <circle cx="17.4" cy="5.4" r="1.9" fill="currentColor" />
              <circle cx="10.2" cy="2.9" r="1.7" fill="currentColor" />
              <circle cx="13.8" cy="2.9" r="1.7" fill="currentColor" />
            </svg>
          </span>
          <span className="brand__text">
            <span className="brand__word">CHEN <i>·</i> VET</span>
            <span className="brand__sub">Companion Animal Hospital</span>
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
            aria-label={enabled ? 'Turn the heartbeat sound off' : 'Turn the heartbeat sound on'}
            onClick={toggle}
            title={enabled ? 'Turn the heartbeat and chime off' : 'Turn on the gentle heartbeat and chime'}
          >
            <span className="audio-btn__bars" aria-hidden="true"><i /><i /><i /><i /></span>
            <span className="audio-btn__label">Pulse {enabled ? 'on' : 'off'}</span>
          </button>

          <a href="/medical/veterinarian/dr-chen-vet-nextjs/visit/" className="btn btn--amber header-cta" onClick={() => play('chime')}>
            Book a visit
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
            <span>Mon–Fri 07:30–19:00 · Sat 08:00–16:00</span>
            <span>Triage line (503) 555-0199 · 24 h</span>
          </div>
        </div>
      )}
    </header>
  );
}
