import { useCallback, useEffect, useRef, useState } from 'react';
import { NAV_LINKS } from '../data/site.js';

function prefersReduced() {
  return typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function scrollToStage(progress) {
  const track = document.getElementById('experience');
  if (!track) return;
  const max = Math.max(0, track.offsetHeight - window.innerHeight);
  window.scrollTo({ top: Math.round(max * progress), behavior: prefersReduced() ? 'auto' : 'smooth' });
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const headerH = window.innerWidth < 760 ? 60 : 70;
  const top = el.getBoundingClientRect().top + window.scrollY - headerH;
  window.scrollTo({ top: Math.max(0, Math.round(top)), behavior: prefersReduced() ? 'auto' : 'smooth' });
}

function BeamMark() {
  return (
    <svg class="brand-mark" viewBox="0 0 28 30" aria-hidden="true">
      <rect x="2" y="2" width="24" height="5" rx="1" fill="currentColor" />
      <rect x="2" y="23" width="24" height="5" rx="1" fill="currentColor" />
      <rect x="10.5" y="7" width="7" height="16" fill="currentColor" />
      <rect x="2" y="2" width="24" height="4" fill="#F97316" />
      <rect x="2" y="24" width="24" height="4" fill="#F97316" />
      <rect x="10.5" y="7" width="7" height="16" fill="#F97316" />
    </svg>
  );
}

export default function Header({ onOpenBid }) {
  const [open, setOpen] = useState(false);
  const drawerRef = useRef(null);
  const burgerRef = useRef(null);

  const navigate = useCallback((link) => {
    if (link.kind === 'stage') scrollToStage(link.progress);
    else scrollToSection(link.target);
  }, []);

  const closeDrawer = useCallback((refocus = true) => {
    setOpen(false);
    if (refocus && burgerRef.current) burgerRef.current.focus();
  }, []);

  const handleLink = (link) => {
    if (open) {
      setOpen(false);
      window.setTimeout(() => navigate(link), 30);
    } else {
      navigate(link);
    }
  };

  const openBid = () => {
    if (open) setOpen(false);
    onOpenBid();
  };

  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const drawer = drawerRef.current;
    const focusables = () => {
      if (!drawer) return [];
      return Array.from(
        drawer.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);
    };
    const first = focusables()[0];
    if (first) first.focus();
    const focusTimer = window.setTimeout(() => {
      const list = focusables();
      if (list[0] && !drawer?.contains(document.activeElement)) list[0].focus();
    }, 40);

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDrawer(true);
        return;
      }
      if (e.key === 'Tab') {
        const list = focusables();
        if (!list.length) return;
        const firstEl = list[0];
        const lastEl = list[list.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    const onResize = () => {
      if (window.innerWidth >= 1080) closeDrawer(false);
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open, closeDrawer]);

  return (
    <>
      <header class="site-header" data-header>
        <button
          type="button"
          class="brand"
          onClick={() => {
            if (open) setOpen(false);
            window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' });
          }}
          aria-label="PILAR — back to the lift"
        >
          <span class="brand-icon">
            <BeamMark />
          </span>
          <span class="brand-word">PILAR</span>
          <span class="brand-sub">/ STRUCTURAL</span>
        </button>

        <nav class="desktop-nav" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <button type="button" class="nav-link" key={link.label} onClick={() => handleLink(link)}>
              <span>{link.index}</span>
              {link.label}
            </button>
          ))}
        </nav>

        <div class="header-actions">
          <button type="button" class="btn btn--amber btn--header" data-open-bid onClick={onOpenBid}>
            Start a bid
          </button>
          <button
            ref={burgerRef}
            type="button"
            class={`nav-burger ${open ? 'is-open' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-drawer"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div
        class={`drawer-veil ${open ? 'is-open' : ''}`}
        aria-hidden="true"
        onClick={() => closeDrawer(true)}
      />
      <aside
        id="mobile-drawer"
        ref={drawerRef}
        class={`drawer ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        tabIndex={-1}
      >
        <div class="drawer-top">
          <span class="drawer-brand">
            <span class="brand-icon">
              <BeamMark />
            </span>
            <span>PILAR</span>
          </span>
          <button type="button" class="drawer-close" aria-label="Close menu" onClick={() => closeDrawer(true)}>
            ✕
          </button>
        </div>

        <p class="drawer-kicker">3D CONSTRUCTION &amp; STRUCTURAL ENGINEERING</p>

        <nav class="drawer-nav" aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <button type="button" class="drawer-link" key={link.label} onClick={() => handleLink(link)}>
              <span>{link.index}</span>
              <b>{link.label}</b>
              <i aria-hidden="true">↗</i>
            </button>
          ))}
          <button
            type="button"
            class="drawer-link"
            onClick={() => {
              setOpen(false);
              window.setTimeout(() => scrollToSection('contact'), 30);
            }}
          >
            <span>06</span>
            <b>Contact</b>
            <i aria-hidden="true">↗</i>
          </button>
        </nav>

        <div class="drawer-facts">
          <div>
            <span>SECTION</span>
            <b>HEB 220 · S355</b>
          </div>
          <div>
            <span>PROGRAMME</span>
            <b>640 days · 9 storeys</b>
          </div>
          <div>
            <span>ENQUIRIES</span>
            <b>build@pilar.studio</b>
          </div>
        </div>

        <div class="drawer-foot">
          <button type="button" class="btn btn--amber btn--block" data-drawer-bid onClick={openBid}>
            Start a bid
          </button>
          <p>Structural engineering · steel · concrete · civil</p>
        </div>
      </aside>
    </>
  );
}
