'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useAudio } from './AudioProvider.jsx';

const NAV = [
  { href: '/research/economist/prof-nair-econ-nextjs/', label: 'Overview', n: '01' },
  { href: '/research/economist/prof-nair-econ-nextjs/courses/', label: 'Courses', n: '02' },
  { href: '/research/economist/prof-nair-econ-nextjs/policy-lab/', label: 'Policy Lab', n: '03' },
  { href: '/research/economist/prof-nair-econ-nextjs/office-hours/', label: 'Office Hours', n: '04' },
];

export default function SiteHeader() {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const { enabled, toggle, play } = useAudio();

  /* close the drawer whenever the route changes */
  useEffect(() => { setOpen(false); }, [pathname]);

  /* Escape closes the drawer; refuse body scroll while it is open on small screens */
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

  const isActive = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href.replace(/\/$/, '')));

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a href="/research/economist/prof-nair-econ-nextjs/" className="brand" aria-label="Prof. Priya Nair — NAIR · ECON, home" onClick={() => play('click')}>
          <span className="brand__mark" aria-hidden="true">N</span>
          <span className="brand__text">
            <span className="brand__word">NAIR <i>·</i> ECON</span>
            <span className="brand__sub">KIPE · Department of Economics</span>
          </span>
        </a>

        <nav className="nav" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav__link${isActive(item.href) ? ' is-active' : ''}`}
              aria-current={isActive(item.href) ? 'page' : undefined}
              onClick={() => play('click')}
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
            onClick={toggle}
            title={enabled ? 'Turn room tone and register clicks off' : 'Turn on room tone and register clicks'}
          >
            <span className="audio-btn__bars" aria-hidden="true"><i /><i /><i /><i /></span>
            <span className="audio-btn__label">Sound {enabled ? 'on' : 'off'}</span>
          </button>

          <a href="/research/economist/prof-nair-econ-nextjs/office-hours/" className="btn btn--amber header-cta" onClick={() => play('register')}>
            Book advising
          </a>

          <button
            type="button"
            className={`nav-toggle${open ? ' is-open' : ''}`}
            aria-expanded={open}
            aria-controls="nav-drawer"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => { setOpen((v) => !v); play('click'); }}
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
                onClick={() => { setOpen(false); play('click'); }}
              >
                <span>{item.n}</span>
                {item.label}
                <em aria-hidden="true">→</em>
              </a>
            ))}
          </nav>
          <div className="nav-drawer__foot">
            <span>Autumn 2026 · Week 10</span>
            <span>Room E-204 · Policy Studio E-11</span>
          </div>
        </div>
      )}
    </header>
  );
}
