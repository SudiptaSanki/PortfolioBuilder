'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const SECTIONS = [
  { id: 'experience', no: '01', label: 'Experience' },
  { id: 'stack', no: '02', label: 'Stack' },
  { id: 'cases', no: '03', label: 'Cases' },
  { id: 'credentials', no: '04', label: 'Credentials' },
  { id: 'cv-contact', no: '05', label: 'Contact' },
];

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#%+_';

function ScrambleLink({ href, label, no, reduced, onNavigate, testid }) {
  const [shown, setShown] = useState(label);
  const frameRef = useRef(0);
  const timersRef = useRef([]);
  const labelRef = useRef(label);

  const stop = useCallback(() => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  }, []);

  useEffect(() => stop, [stop]);

  const scramble = () => {
    if (reduced) return;
    stop();
    const target = labelRef.current;
    const total = 16;
    for (let step = 0; step <= total; step += 1) {
      const id = window.setTimeout(() => {
        const reveal = Math.floor((step / total) * target.length);
        let next = '';
        for (let i = 0; i < target.length; i += 1) {
          if (i < reveal || target[i] === ' ') next += target[i];
          else next += GLYPHS[(i * 7 + step * 11 + Math.floor(Math.random() * 7)) % GLYPHS.length];
        }
        setShown(next);
      }, step * 27);
      timersRef.current.push(id);
    }
    const done = window.setTimeout(() => setShown(target), (total + 1) * 27);
    timersRef.current.push(done);
    frameRef.current = 1;
  };

  return (
    <a
      className="nav-link"
      href={href}
      onMouseEnter={scramble}
      onFocus={scramble}
      onClick={onNavigate}
      data-testid={testid}
      aria-label={`${no} ${label}`}
    >
      <span className="nav-link__no" aria-hidden="true">
        {no}
      </span>
      <span className="nav-link__txt" aria-hidden="true" style={{ '--chars': `${label.length + 1}ch` }}>
        {shown}
      </span>
      <span className="nav-link__line" aria-hidden="true" />
    </a>
  );
}

export default function Header({ onOpenCv, onOpenContact, reduced }) {
  const headRef = useRef(null);
  const barRef = useRef(null);
  const [current, setCurrent] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - doc.clientHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / max));
      if (barRef.current) barRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      if (headRef.current) headRef.current.classList.toggle('is-scrolled', window.scrollY > 28);

      const probe = window.scrollY + Math.min(180, window.innerHeight * 0.32);
      let found = null;
      SECTIONS.forEach((s) => {
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= probe) found = s;
      });
      setCurrent(found);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 920) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      html.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const secLabel = current ? `${current.no} / 05 · ${current.label}` : '00 / 05 · Index';

  return (
    <>
      <header className="site-head" ref={headRef} data-testid="site-head">
        <div className="site-head__progress" ref={barRef} aria-hidden="true" />
        <div className="site-head__in">
          <a className="brand" href="#top" aria-label="Elena Vance — back to top" onClick={closeMenu}>
            <span className="brand__mark" aria-hidden="true">
              EV
            </span>
            <span className="brand__txt">
              <span className="brand__name">ELENA VANCE</span>
              <span className="brand__role">STAFF SYSTEMS ENGINEER</span>
            </span>
          </a>

          <nav className="site-head__nav" aria-label="Section directory">
            {SECTIONS.slice(0, 4).map((s) => (
              <ScrambleLink
                key={s.id}
                href={`#${s.id}`}
                no={s.no}
                label={s.label}
                reduced={reduced}
                testid={`nav-${s.id}`}
              />
            ))}
          </nav>

          <div className="site-head__right">
            <span className="head-sec" data-testid="section-indicator" aria-live="polite">
              <i aria-hidden="true" />
              <span className="head-sec__no">{current ? `${current.no} / 05` : '00 / 05'}</span>
              <span className="head-sec__lbl"> · {current ? current.label : 'Index'}</span>
            </span>
            <div className="site-head__actions">
              <button type="button" className="btn btn--sm btn--ghost" onClick={onOpenCv} data-testid="header-cv">
                CV
              </button>
              <button
                type="button"
                className="btn btn--sm btn--primary"
                onClick={onOpenContact}
                data-testid="header-contact"
              >
                Contact
              </button>
            </div>
            <button
              type="button"
              className={`nav-toggle${menuOpen ? ' is-open' : ''}`}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((v) => !v)}
              data-testid="nav-toggle"
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div className="nav-drawer" id="mobile-menu" data-testid="nav-drawer" role="dialog" aria-modal="true" aria-label="Navigation">
          <div className="nav-drawer__top">
            <span className="nav-drawer__k">INDEX / 01—05</span>
            <span className="nav-drawer__sec">{secLabel}</span>
          </div>
          <nav className="nav-drawer__nav" aria-label="Mobile section directory">
            {SECTIONS.map((s) => (
              <ScrambleLink
                key={s.id}
                href={`#${s.id}`}
                no={s.no}
                label={s.label}
                reduced={reduced}
                onNavigate={closeMenu}
                testid={`m-nav-${s.id}`}
              />
            ))}
          </nav>
          <div className="nav-drawer__actions">
            <button
              type="button"
              className="btn btn--ghost btn--lg"
              onClick={() => {
                closeMenu();
                onOpenCv();
              }}
              data-testid="m-nav-cv"
            >
              Open CV
            </button>
            <button
              type="button"
              className="btn btn--primary btn--lg"
              onClick={() => {
                closeMenu();
                onOpenContact();
              }}
              data-testid="m-nav-contact"
            >
              Contact for Roles
            </button>
          </div>
          <p className="nav-drawer__foot">ELENA.VANCE // STAFF SYSTEMS ENGINEER · LONDON / REMOTE</p>
        </div>
      ) : null}
    </>
  );
}
