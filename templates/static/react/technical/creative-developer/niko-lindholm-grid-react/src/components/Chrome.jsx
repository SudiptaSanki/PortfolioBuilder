import { useEffect, useRef } from 'react';
import { NAV, PROFILE } from '../data/content.js';
import { telemetry } from '../lib/telemetry.js';
import { useMagnetic } from '../hooks/useMagnetic.js';

const pad = (v, n) => String(Math.max(0, Math.round(v))).padStart(n, '0');

/* Whisper-quiet chrome: two vermilion micro-pills at top-left (MENU / LET'S TALK)
   and nothing else except a hairline coordinate readout at the bottom-left edge.
   The MENU pill opens the coordinate drawer. */
export default function Chrome({ menuOpen, setMenuOpen, onTalk, reduce }) {
  const rootRef = useRef(null);
  const readRef = useRef(null);
  const drawerRef = useRef(null);
  const menuBtnRef = useRef(null);
  const closeRef = useRef(null);
  const wasOpen = useRef(false);

  useMagnetic(rootRef, { enabled: !reduce });

  /* tiny muted X / Y readout at the bottom-left edge, fed by the grid canvas */
  useEffect(() => {
    const id = window.setInterval(() => {
      if (!readRef.current) return;
      readRef.current.textContent = `X ${pad(telemetry.x, 4)} · Y ${pad(telemetry.y, 4)}`;
    }, 140);
    return () => window.clearInterval(id);
  }, []);

  /* drawer: scroll lock, Escape, focus trap, resize close, focus restore */
  useEffect(() => {
    if (!menuOpen) {
      if (wasOpen.current && menuBtnRef.current) menuBtnRef.current.focus();
      wasOpen.current = false;
      return undefined;
    }
    wasOpen.current = true;
    document.body.classList.add('drawer-open');
    const focusT = window.setTimeout(() => closeRef.current?.focus(), 40);

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (e.key !== 'Tab') return;
      const panel = drawerRef.current;
      if (!panel) return;
      const focusables = Array.from(panel.querySelectorAll('a[href], button:not([disabled])')).filter(
        (el) => el.offsetParent !== null
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('drawer-open');
      document.removeEventListener('keydown', onKey);
      window.clearTimeout(focusT);
    };
  }, [menuOpen, setMenuOpen]);

  return (
    <header className="chrome" ref={rootRef}>
      <div className="chrome__left">
        <button
          ref={menuBtnRef}
          type="button"
          className={`pill pill--red ${menuOpen ? 'is-on' : ''}`}
          aria-expanded={menuOpen}
          aria-controls="site-drawer"
          onClick={() => setMenuOpen((v) => !v)}
          data-cursor="pill"
          data-magnetic
        >
          <i className="pill__bars" aria-hidden="true" />
          MENU
        </button>
        <button
          type="button"
          className="pill pill--red"
          onClick={onTalk}
          data-cursor="pill"
          data-magnetic
          data-open-commission
        >
          LET&apos;S TALK
        </button>
      </div>

      <p className="edge-readout" ref={readRef} aria-hidden="true" data-readout>
        X 0000 · Y 0000
      </p>

      {menuOpen && (
        <div className="drawer" id="site-drawer" role="dialog" aria-modal="true" aria-label="Site menu">
          <button type="button" className="drawer__scrim" aria-label="Close menu" tabIndex={-1} onClick={() => setMenuOpen(false)} />
          <nav className="drawer__panel" ref={drawerRef} aria-label="Primary">
            <div className="drawer__head">
              <span className="drawer__tag">NAV / 06</span>
              <button
                ref={closeRef}
                type="button"
                className="pill pill--ghost"
                onClick={() => setMenuOpen(false)}
                data-cursor="pill"
              >
                CLOSE ✕
              </button>
            </div>
            <ol className="drawer__list">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="drawer__link" onClick={() => setMenuOpen(false)} data-cursor="pill">
                    <span className="drawer__no">{n.no}</span>
                    <span className="drawer__label">{n.label}</span>
                    <span className="drawer__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ol>
            <div className="drawer__foot">
              <p className="drawer__status">
                <i className="dot" aria-hidden="true" />
                {PROFILE.availability}
              </p>
              <a href={`mailto:${PROFILE.email}`} className="drawer__mail" data-cursor="pill">
                {PROFILE.email}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
