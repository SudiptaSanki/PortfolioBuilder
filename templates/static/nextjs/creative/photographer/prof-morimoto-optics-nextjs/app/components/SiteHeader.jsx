'use client';

import { useCallback, useEffect, useState } from 'react';
import { NAV, BRAND } from '../lib/data.js';
import { useBench } from './BenchProvider.jsx';
import ScrambleText from './ScrambleText.jsx';

function PrismMark() {
  return (
    <svg className="brand__mark" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
      <path d="M16 3.5 29 26.5H3L16 3.5Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M1 18.5 13.2 16h4.2L31 9.5" fill="none" stroke="#06B6D4" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M13.2 16 24.5 26" fill="none" stroke="#10B981" strokeWidth="1.4" strokeLinecap="round" opacity=".9" />
      <path d="M13.2 16 22.5 21.4" fill="none" stroke="#F8FAFC" strokeWidth="1.1" strokeLinecap="round" opacity=".65" />
    </svg>
  );
}

export default function SiteHeader() {
  const { readout } = useBench();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('bench');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV.map((n) => n.id);
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0] && visible[0].target.id) setActive(visible[0].target.id);
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: [0.05, 0.25, 0.5] }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 1024) setOpen(false);
    };
    document.documentElement.classList.add('drawer-open');
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.documentElement.classList.remove('drawer-open');
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  const pillTxt = readout.isWhite ? 'White · 400–670 nm' : `${readout.label} · n ${readout.n.toFixed(4)}`;

  return (
    <>
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`} data-testid="site-header">
      <div className="site-header__inner">
        <a className="brand" href="#bench" aria-label={`${BRAND.name} — ${BRAND.lab}, back to the optical bench`} onClick={close}>
          <PrismMark />
          <span className="brand__txt">
            <b>Morimoto</b>
            <i>Photonics Lab · KIPS</i>
          </span>
        </a>

        <nav className="site-nav" aria-label="Sections">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`site-nav__link ${active === item.id ? 'is-active' : ''}`}
              aria-current={active === item.id ? 'true' : undefined}
              data-testid={`nav-${item.id}`}
            >
              <ScrambleText text={item.label} />
            </a>
          ))}
        </nav>

        <div className="site-header__right">
          <a className="wl-pill" href="#bench" data-testid="nav-wavelength" title="Current optical-bench source — jump to the bench">
            <span className={`wl-pill__dot ${readout.isWhite ? 'is-spectrum' : ''}`} style={readout.isWhite ? undefined : { '--c': readout.mode === '450' ? '#4D7BFF' : readout.mode === '633' ? '#FF5A47' : '#10B981' }} />
            <span className="wl-pill__txt" data-testid="nav-wavelength-text">{pillTxt}</span>
          </a>
          <button
            type="button"
            className={`menu-btn ${open ? 'is-open' : ''}`}
            aria-expanded={open}
            aria-controls="mobile-drawer"
            aria-label={open ? 'Close section index' : 'Open section index'}
            onClick={() => setOpen((o) => !o)}
            data-testid="menu-btn"
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>

      {open && (
        <div className="drawer" id="mobile-drawer" role="dialog" aria-modal="true" aria-label="Section index" data-testid="mobile-drawer">
          <nav className="drawer__nav" aria-label="Mobile sections">
            {NAV.map((item, i) => (
              <a key={item.id} href={`#${item.id}`} className="drawer__link" onClick={close} style={{ '--i': i }}>
                <span className="drawer__idx">0{i + 1}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
          <div className="drawer__foot">
            <span className={`wl-pill__dot ${readout.isWhite ? 'is-spectrum' : ''}`} style={readout.isWhite ? undefined : { '--c': readout.mode === '450' ? '#4D7BFF' : readout.mode === '633' ? '#FF5A47' : '#10B981' }} />
            <span>{pillTxt}</span>
            <span className="drawer__sep">·</span>
            <span>{BRAND.institutionShort} · Kyoto</span>
          </div>
        </div>
      )}
    </>
  );
}
