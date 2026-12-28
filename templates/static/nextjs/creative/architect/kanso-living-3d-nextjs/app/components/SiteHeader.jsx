'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { BRAND, NAV_LINKS } from '../lib/data.js';

/* Minimal corner HUD: monogram, survey coordinates, index trigger.
   The full-screen architectural index opens with staggered rows. */
export default function SiteHeader({ reduced, onInquire }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const btnRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (open) {
      root.classList.add('menu-open');
      const first = menuRef.current?.querySelector('a, button');
      first?.focus({ preventScroll: true });
    } else {
      root.classList.remove('menu-open');
    }
    return () => root.classList.remove('menu-open');
  }, [open]);

  const close = useCallback(() => {
    setOpen(false);
    btnRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      }
      if (e.key === 'Tab' && menuRef.current) {
        const nodes = menuRef.current.querySelectorAll('a[href], button:not([disabled])');
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close]);

  const go = (e, link) => {
    e.preventDefault();
    if (link.action === 'inquiry') {
      setOpen(false);
      onInquire?.();
      return;
    }
    setOpen(false);
    const target = document.querySelector(link.href);
    window.setTimeout(() => {
      target?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      target?.focus?.({ preventScroll: true });
    }, 40);
  };

  return (
    <>
      <header className={`hud${scrolled ? ' is-scrolled' : ''}`} data-testid="site-header">
        <a className="hud__mark" href="#pavilion" aria-label="Kanso Living — back to the pavilion" data-hover data-cursor="HOME">
          <span className="hud__mono">KANSO°</span>
          <span className="hud__word">Living</span>
        </a>
        <p className="hud__coords" aria-hidden="true">{BRAND.coords}<i />TYO</p>
        <div className="hud__right">
          <span className="hud__est" aria-hidden="true">EST. {BRAND.founded}</span>
          <button
            ref={btnRef}
            type="button"
            className="hud__index"
            aria-expanded={open}
            aria-controls="studio-index"
            onClick={() => (open ? close() : setOpen(true))}
            data-testid="menu-button"
            data-hover
            data-cursor="INDEX"
          >
            <span>{open ? 'Close' : 'Index'}</span>
            <i className={`hud__glyph${open ? ' is-open' : ''}`} aria-hidden="true"><b /><b /></i>
          </button>
        </div>
      </header>

      {open && (
        <div
          className="index-menu"
          id="studio-index"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Studio index"
          data-testid="index-menu"
        >
          <div className="index-menu__bg" aria-hidden="true" onClick={close} />
          <div className="index-menu__inner">
            <div className="index-menu__head">
              <p className="kicker">Studio index — 05 entries</p>
              <button type="button" className="index-menu__close" onClick={close} data-testid="menu-close" data-hover data-cursor="ESC">
                Close <span aria-hidden="true">✕</span>
              </button>
            </div>

            <nav className="index-menu__nav" aria-label="Sections">
              {NAV_LINKS.map((link, i) => (
                <a
                  key={link.index}
                  href={link.href || '#visit'}
                  className="index-link"
                  style={{ '--i': i }}
                  onClick={(e) => go(e, link)}
                  data-testid={`index-link-${link.index}`}
                  data-hover
                  data-cursor="GO"
                >
                  <span className="index-link__num">{link.index}</span>
                  <span className="index-link__label">{link.label}</span>
                  <span className="index-link__sub">{link.sub}</span>
                  <span className="index-link__arrow" aria-hidden="true">↗</span>
                </a>
              ))}
            </nav>

            <div className="index-menu__foot">
              <div>
                <p className="index-menu__k">Studio</p>
                <p>{BRAND.address}</p>
              </div>
              <div>
                <p className="index-menu__k">Contact</p>
                <p><a href={`tel:${BRAND.phone.replace(/\s/g, '')}`} data-hover data-cursor="CALL">{BRAND.phone}</a> · <a href={`mailto:${BRAND.email}`} data-hover data-cursor="MAIL">{BRAND.email}</a></p>
              </div>
              <div>
                <p className="index-menu__k">Hours</p>
                <p>{BRAND.hours}</p>
              </div>
              <div>
                <p className="index-menu__k">Survey</p>
                <p>{BRAND.coords} — Sun 18:30 · 8.1° elevation</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
