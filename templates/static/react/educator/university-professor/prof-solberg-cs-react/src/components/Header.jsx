import { useEffect, useRef, useState } from 'react';
import { NAV } from '../data/content.js';
import { useAudio } from '../hooks/useAudio.jsx';
import { MenuIcon, CloseIcon, SpeakerOn, SpeakerOff, CalendarIcon } from './Icons.jsx';

function ScrollProgress() {
  const barRef = useRef(null);
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        const el = barRef.current;
        if (!el) return;
        const h = document.documentElement.scrollHeight - window.innerHeight;
        const p = h > 0 ? window.scrollY / h : 0;
        el.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return <div className="scroll-progress" aria-hidden="true"><i ref={barRef} /></div>;
}

export default function Header({ route }) {
  const { enabled, toggle, play } = useAudio();
  const [open, setOpen] = useState(false);
  const drawerRef = useRef(null);
  const burgerRef = useRef(null);

  /* close the drawer whenever the route changes */
  useEffect(() => { setOpen(false); }, [route]);

  /* Escape closes; resizing up to desktop closes */
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        if (burgerRef.current) burgerRef.current.focus();
      }
    };
    const mq = window.matchMedia('(min-width: 961px)');
    const onChange = () => { if (mq.matches) setOpen(false); };
    window.addEventListener('keydown', onKey);
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
    /* move focus into the drawer */
    const first = drawerRef.current && drawerRef.current.querySelector('a, button');
    if (first) first.focus();
    return () => {
      window.removeEventListener('keydown', onKey);
      if (mq.removeEventListener) mq.removeEventListener('change', onChange);
      else if (mq.removeListener) mq.removeListener(onChange);
    };
  }, [open]);

  const onNavClick = () => {
    play('nav');
    setOpen(false);
  };

  const soundBtn = (extraClass = '') => (
    <button
      type="button"
      className={`sound-toggle ${extraClass}`}
      aria-pressed={enabled}
      aria-label={enabled ? 'Turn sound off' : 'Turn sound on'}
      onClick={toggle}
      data-testid="sound-toggle"
    >
      {enabled ? <SpeakerOn /> : <SpeakerOff />}
      <span aria-hidden="true">Sound <b>{enabled ? 'on' : 'off'}</b></span>
    </button>
  );

  return (
    <>
      <ScrollProgress />
      <header className="site-head" id="top">
        <div className="site-head__in">
          <a className="brand" href="#/" onClick={onNavClick} aria-label="Prof. Henrik Solberg — overview">
            <span className="brand__mark" aria-hidden="true">
              <svg viewBox="0 0 40 40" width="34" height="34" fill="none">
                <rect x="1" y="1" width="38" height="38" rx="9" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="12.5" cy="14" r="3.2" fill="#38BDF8" />
                <circle cx="27.5" cy="14" r="3.2" fill="#38BDF8" />
                <circle cx="20" cy="27" r="3.2" fill="#F43F5E" />
                <path d="M15.7 14h8.6M14.7 16.9l3.6 7.2M25.3 16.9l-3.6 7.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </span>
            <span className="brand__txt">
              <span className="brand__name">SOLBERG<span> · </span>CS</span>
              <span className="brand__sub">Nordhavn Institute of Technology</span>
            </span>
          </a>

          <nav className="site-nav" aria-label="Primary">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={n.route}
                className={`site-nav__link${route === n.id ? ' is-active' : ''}`}
                aria-current={route === n.id ? 'page' : undefined}
                onClick={() => play('nav')}
              >
                <span className="site-nav__no">{n.no}</span>
                {n.label}
              </a>
            ))}
          </nav>

          <div className="site-head__actions">
            {soundBtn()}
            <a className="btn btn--primary btn--sm head-cta" href="#/office-hours" onClick={() => play('nav')}>
              <CalendarIcon size={14} /> Office hours
            </a>
            <button
              type="button"
              ref={burgerRef}
              className="burger"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-drawer"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        <div className="drawer-wrap">
          <div
            id="mobile-drawer"
            ref={drawerRef}
            className={`drawer${open ? ' is-open' : ''}`}
            hidden={!open}
          >
            <nav className="drawer__nav" aria-label="Mobile">
              {NAV.map((n) => (
                <a
                  key={n.id}
                  href={n.route}
                  className={`drawer__link${route === n.id ? ' is-active' : ''}`}
                  aria-current={route === n.id ? 'page' : undefined}
                  onClick={onNavClick}
                >
                  <span className="drawer__no">{n.no}</span>
                  <span>{n.label}</span>
                </a>
              ))}
            </nav>
            <div className="drawer__foot">
              <a className="btn btn--primary" href="#/office-hours" onClick={onNavClick}>
                <CalendarIcon size={14} /> Book office hours
              </a>
              {soundBtn('sound-toggle--drawer')}
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
