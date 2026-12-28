import { useEffect, useRef, useState } from 'react';
import { NAV_LINKS, STUDIO } from '../data/content.js';

const DESCRIPTIONS = {
  hero: 'Live 3D voxel diorama',
  worlds: 'Four shipped & upcoming worlds',
  capabilities: 'Systems · Shaders · Worlds & Audio',
  devlog: 'Releases & studio timeline',
  studio: 'Nine craftspeople, two hubs',
  inquiry: 'Publisher & client brief'
};

export default function Navbar({ open, setOpen, onOpenInquiry }) {
  const [active, setActive] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const toggleRef = useRef(null);
  const firstLinkRef = useRef(null);
  const curtainRef = useRef(null);

  // Scroll progress + active section
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const doc = document.documentElement;
        const max = Math.max(1, doc.scrollHeight - window.innerHeight);
        const p = Math.min(1, Math.max(0, window.scrollY / max));
        setProgress(p);
        setScrolled(window.scrollY > 40);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible && visible.target.id) setActive(visible.target.id);
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0, 0.15, 0.4, 0.7] }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Menu open: scroll lock, Escape, focus handling
  useEffect(() => {
    const root = document.documentElement;
    if (open) {
      root.classList.add('menu-open');
      const t = window.setTimeout(() => {
        if (firstLinkRef.current) firstLinkRef.current.focus({ preventScroll: true });
      }, 80);
      const onKey = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          setOpen(false);
          window.setTimeout(() => {
            if (toggleRef.current) toggleRef.current.focus({ preventScroll: true });
          }, 30);
        }
        if (e.key === 'Tab' && curtainRef.current) {
          const focusables = curtainRef.current.querySelectorAll(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          );
          const visibleOnes = Array.from(focusables).filter((el) => !el.closest('.curtain-panel') && el.offsetParent !== null);
          if (!visibleOnes.length) return;
          const first = visibleOnes[0];
          const last = visibleOnes[visibleOnes.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };
      document.addEventListener('keydown', onKey);
      return () => {
        window.clearTimeout(t);
        document.removeEventListener('keydown', onKey);
        root.classList.remove('menu-open');
      };
    }
    root.classList.remove('menu-open');
    return undefined;
  }, [open, setOpen]);

  const closeAndRestore = () => {
    setOpen(false);
    window.setTimeout(() => {
      if (toggleRef.current) toggleRef.current.focus({ preventScroll: true });
    }, 20);
  };

  const goTo = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      window.setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  };

  const activeIdx = NAV_LINKS.find((l) => l.id === active)?.index || '01';
  const activeLabel = NAV_LINKS.find((l) => l.id === active)?.label || 'Diorama';

  return (
    <>
      <div className="hud-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>

      <header className={`hud-nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
        <a href="#hero" className="hud-brand" aria-label="Nyx & Voxel — back to top" onClick={goTo('hero')}>
          <svg className="hud-mark" viewBox="0 0 40 40" aria-hidden="true">
            <path d="M20 4 34 12v16L20 36 6 28V12Z" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M20 4v16m0 0L6 12m14 8 14-8M20 20v16m0-16-10 6m10-6 10 6" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
            <path d="M20 15 27 19l-7 4-7-4Z" fill="var(--coral)" />
          </svg>
          <span className="hud-word">
            NYX <i>&amp;</i> VOXEL
          </span>
        </a>

        <div className="hud-status" aria-live="polite">
          <span className="hud-status-idx">
            {activeIdx} <i>/ 06</i>
          </span>
          <span className="hud-status-bar" aria-hidden="true" />
          <span className="hud-status-label">{activeLabel.toUpperCase()}</span>
        </div>

        <div className="hud-right">
          <span className="hud-avail">
            <i className="hud-live-dot" aria-hidden="true" />
            OPEN FOR 2026–27
          </span>
          <button
            ref={toggleRef}
            type="button"
            className="hud-menu-btn"
            aria-expanded={open}
            aria-controls="curtain-menu"
            aria-label={open ? 'Close menu' : 'Open full-screen menu'}
            onClick={() => setOpen(!open)}
            data-cursor-label={open ? 'CLOSE' : 'MENU'}
          >
            <span className="hud-menu-txt">{open ? 'CLOSE' : 'MENU'}</span>
            <span className="hud-menu-blocks" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      <div
        id="curtain-menu"
        ref={curtainRef}
        className={`curtain${open ? ' is-open' : ''}`}
        aria-hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
      >
        <div className="curtain-panels" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="curtain-panel" style={{ '--i': i }} />
          ))}
        </div>

        <div className="curtain-inner">
          <div className="curtain-head">
            <span className="curtain-kicker">NAVIGATION // {STUDIO.locations.toUpperCase()}</span>
            <button type="button" className="curtain-close" onClick={closeAndRestore} data-menu-close>
              CLOSE <span aria-hidden="true">×</span>
            </button>
          </div>

          <nav className="curtain-nav" aria-label="Primary">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.id}
                ref={i === 0 ? firstLinkRef : undefined}
                href={link.href}
                className={`curtain-link${active === link.id ? ' is-active' : ''}`}
                onClick={goTo(link.id)}
                style={{ '--i': i }}
                data-menu-link={link.id}
                tabIndex={open ? 0 : -1}
              >
                <span className="curtain-idx">{link.index}</span>
                <span className="curtain-word">{link.label}</span>
                <span className="curtain-desc">{DESCRIPTIONS[link.id]}</span>
                <span className="curtain-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </nav>

          <div className="curtain-foot">
            <div className="curtain-foot-col">
              <span className="curtain-mini">STUDIO DESK</span>
              <a href={`mailto:${STUDIO.email}`} className="curtain-email">
                {STUDIO.email}
              </a>
              <p className="curtain-addr">{STUDIO.locations}</p>
            </div>
            <div className="curtain-foot-col curtain-foot-right">
              <span className="curtain-mini">HAVE A WORLD IN MIND?</span>
              <button
                type="button"
                className="btn btn-primary curtain-cta"
                tabIndex={open ? 0 : -1}
                onClick={() => {
                  setOpen(false);
                  onOpenInquiry();
                }}
              >
                Pitch a Project <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
