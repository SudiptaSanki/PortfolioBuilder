import { useEffect, useRef, useState } from 'react';
import { NAV } from '../data/content.js';
import { useAudio } from '../hooks/useAudio.jsx';
import { PeakMark, MenuIcon, CloseIcon, SpeakerOn, SpeakerOff, CalendarIcon } from './Icons.jsx';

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
  return (
    <div className="scroll-progress" aria-hidden="true">
      <i ref={barRef} />
    </div>
  );
}

export default function Header({ route }) {
  const { enabled, toggle } = useAudio();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef(null);
  const burgerRef = useRef(null);

  useEffect(() => {
    setOpen(false);
  }, [route]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Escape closes; resizing up to desktop closes; lock page scroll while open */
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        if (burgerRef.current) burgerRef.current.focus();
      }
    };
    const mq = window.matchMedia('(min-width: 1025px)');
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const first = drawerRef.current && drawerRef.current.querySelector('a, button');
    if (first) first.focus();
    return () => {
      window.removeEventListener('keydown', onKey);
      if (mq.removeEventListener) mq.removeEventListener('change', onChange);
      else if (mq.removeListener) mq.removeListener(onChange);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const soundBtn = (extraClass = '', testid = 'sound-toggle') => (
    <button
      type="button"
      className={`sound-toggle ${extraClass}`}
      aria-pressed={enabled}
      aria-label={enabled ? 'Turn the wind and ice chimes off' : 'Turn the wind and ice chimes on'}
      onClick={toggle}
      data-testid={testid}
    >
      {enabled ? <SpeakerOn /> : <SpeakerOff />}
      <span className="sound-toggle__txt" aria-hidden="true">
        Wind <b>{enabled ? 'on' : 'off'}</b>
      </span>
    </button>
  );

  return (
    <>
      <ScrollProgress />
      <header className={`site-head${scrolled || open ? ' is-scrolled' : ''}`} id="top">
        <div className="site-head__in">
          <a className="brand" href="#/" aria-label="Zermatt & Ice — alpine architecture studio, home">
            <span className="brand__mark" aria-hidden="true"><PeakMark size={38} /></span>
            <span className="brand__txt">
              <span className="brand__name">ZERMATT <span>&amp;</span> ICE</span>
              <span className="brand__sub">Alpine architecture · 2,588 m · est. 2012</span>
            </span>
          </a>

          <nav className="site-nav" aria-label="Primary">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={n.route}
                className={`site-nav__link${route === n.id ? ' is-active' : ''}`}
                aria-current={route === n.id ? 'page' : undefined}
              >
                <span className="site-nav__no">{n.no}</span>
                {n.label}
              </a>
            ))}
          </nav>

          <div className="site-head__actions">
            {soundBtn()}
            <a className="btn btn--crimson btn--sm head-cta" href="#/bookings" data-testid="head-cta">
              <CalendarIcon size={14} /> Reserve
            </a>
            <button
              type="button"
              ref={burgerRef}
              className="burger"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-drawer"
              onClick={() => setOpen((v) => !v)}
              data-testid="burger"
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        <div className="drawer-wrap">
          <div id="mobile-drawer" ref={drawerRef} className="drawer" hidden={!open} data-testid="drawer">
            <nav className="drawer__nav" aria-label="Mobile">
              {NAV.map((n) => (
                <a
                  key={n.id}
                  href={n.route}
                  className={`drawer__link${route === n.id ? ' is-active' : ''}`}
                  aria-current={route === n.id ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span className="drawer__no">{n.no}</span>
                  <span>{n.label}</span>
                </a>
              ))}
            </nav>
            <div className="drawer__foot">
              <a className="btn btn--crimson" href="#/bookings" onClick={() => setOpen(false)} data-testid="drawer-cta">
                <CalendarIcon size={14} /> Reserve the Ice Loft
              </a>
              {soundBtn('sound-toggle--drawer', 'sound-toggle-drawer')}
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
