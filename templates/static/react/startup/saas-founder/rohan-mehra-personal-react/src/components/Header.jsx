import { useCallback, useEffect, useRef, useState } from 'react';
import { CONTACT, NAV_LINKS } from '../data/content.js';
import { useMagnetic } from '../hooks/useMagnetic.js';
import { ArrowUpRight, CloseIcon } from './Icons.jsx';

/* Floating Dynamic Island navbar.
   Two pills cross-fade and scale inside one fixed anchor — a full glass pill
   (brand + nav + Say hello) and a compact pill (monogram + active section).
   Toggling them is transform + opacity only, so the page never lays out again
   (Zero-CLS). Scrolled + idle shows the compact pill; hover or keyboard focus
   morphs the full nav back open. On ≤1020px the same pill drops into a sheet. */
export default function Header({ activeSection, onOpenCoffee }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const islandRef = useRef(null);
  const navRef = useRef(null);
  const toggleRef = useRef(null);
  const drawerRef = useRef(null);
  const linkRefs = useRef({});
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });

  useMagnetic(islandRef, { strength: 0.28, max: 9, enabled: !open });

  /* Scroll → compact pill */
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 56);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Sliding active pill behind the current link */
  const measurePill = useCallback(() => {
    const nav = navRef.current;
    const active = linkRefs.current[activeSection];
    if (!nav || !active) {
      setPill((p) => ({ ...p, ready: false }));
      return;
    }
    setPill({ left: active.offsetLeft, width: active.offsetWidth, ready: true });
  }, [activeSection]);

  useEffect(() => {
    measurePill();
    const t = window.setTimeout(measurePill, 350);
    const onResize = () => measurePill();
    window.addEventListener('resize', onResize);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measurePill).catch(() => {});
    }
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('resize', onResize);
    };
  }, [measurePill]);

  /* Mobile sheet behaviour: lock scroll, focus trap, Escape, resize reset */
  useEffect(() => {
    if (!open) return undefined;
    document.body.classList.add('drawer-open');
    const first = drawerRef.current?.querySelector('a[href], button');
    const focusTimer = window.setTimeout(() => first?.focus(), 60);

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab') return;
      const nodes = drawerRef.current
        ? Array.from(drawerRef.current.querySelectorAll('a[href], button:not([disabled])')).filter(
            (el) => el.offsetParent !== null
          )
        : [];
      if (!nodes.length) return;
      const firstEl = nodes[0];
      const lastEl = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 1020) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.classList.remove('drawer-open');
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const handleCoffee = () => {
    setOpen(false);
    onOpenCoffee();
  };

  const activeLink = NAV_LINKS.find((l) => l.id === activeSection);
  const activeLabel = activeLink
    ? `${String(NAV_LINKS.indexOf(activeLink) + 1).padStart(2, '0')} / ${activeLink.label}`
    : 'Portfolio / 2026';

  return (
    <>
      <header
        ref={islandRef}
        className={`island ${scrolled ? 'is-compact' : ''} ${open ? 'is-open' : ''}`}
        data-header
      >
        {/* Full semantic pill */}
        <div className="island__layer island__full">
          <a href="#top" className="island__brand" data-magnetic aria-label="Rohan Mehra — back to top">
            <span className="brand-mark" aria-hidden="true">
              RM
            </span>
            <span className="island__name">
              <strong>Rohan Mehra</strong>
              <small>Product builder</small>
            </span>
          </a>

          <nav className="island__nav" ref={navRef} aria-label="Primary">
            <span
              className="island__pill"
              aria-hidden="true"
              style={{
                transform: `translate3d(${pill.left}px, 0, 0)`,
                width: `${pill.width}px`,
                opacity: pill.ready ? 1 : 0
              }}
            />
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                ref={(el) => {
                  linkRefs.current[link.id] = el;
                }}
                href={`#${link.id}`}
                className={`island__link ${activeSection === link.id ? 'is-active' : ''}`}
                aria-current={activeSection === link.id ? 'location' : undefined}
                data-magnetic
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button type="button" className="island__cta" onClick={onOpenCoffee} data-magnetic>
            <span className="island__cta-dot" aria-hidden="true" />
            <span>Say hello</span>
            <ArrowUpRight size={14} />
          </button>

          <button
            type="button"
            className="island__toggle"
            ref={toggleRef}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="island-drawer"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="menu-bars" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>

        {/* Compact visual mirror (monogram + active section) — decorative twin */}
        <div className="island__layer island__mini" aria-hidden="true">
          <span className="island__brand island__brand--mini">
            <span className="brand-mark">RM</span>
          </span>
          <span className="island__now">
            <i />
            {activeLabel}
          </span>
          <button
            type="button"
            tabIndex={-1}
            className="island__cta"
            onClick={onOpenCoffee}
          >
            <span className="island__cta-dot" />
            <span>Say hello</span>
            <ArrowUpRight size={14} />
          </button>
          <button
            type="button"
            tabIndex={-1}
            className="island__toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="island-drawer"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="menu-bars">
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      {open && (
        <>
          <button
            type="button"
            className="island-backdrop"
            aria-label="Close menu"
            tabIndex={-1}
            onClick={() => {
              setOpen(false);
              toggleRef.current?.focus();
            }}
          />
          <div
            className="island-drawer"
            id="island-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            ref={drawerRef}
          >
            <div className="island-drawer__top">
              <span className="eyebrow">Menu</span>
              <button
                type="button"
                className="island-drawer__close"
                onClick={() => {
                  setOpen(false);
                  toggleRef.current?.focus();
                }}
              >
                Close <CloseIcon size={15} />
              </button>
            </div>
            <nav className="island-drawer__nav" aria-label="Mobile primary">
              {NAV_LINKS.map((link, i) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`island-drawer__link ${activeSection === link.id ? 'is-active' : ''}`}
                  onClick={() => setOpen(false)}
                >
                  <span className="island-drawer__num">0{i + 1}</span>
                  <span>{link.label}</span>
                  <ArrowUpRight size={18} />
                </a>
              ))}
            </nav>
            <div className="island-drawer__foot">
              <p className="island-drawer__avail">
                <span className="pulse-dot" aria-hidden="true" />
                Open for 2027 collaborations
              </p>
              <button type="button" className="btn btn--primary btn--full" onClick={handleCoffee}>
                Book a coffee chat <ArrowUpRight size={16} />
              </button>
              <a className="island-drawer__email" href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </a>
            </div>
          </div>
        </>
      )}
    </>
  );
}
