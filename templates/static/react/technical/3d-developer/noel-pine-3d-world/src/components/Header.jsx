import { useCallback, useEffect, useRef, useState } from 'react';
import { BRAND, NAV } from '../data/content.js';
import { SunIcon, MoonIcon, NoteIcon, CloseIcon, MenuIcon, Snowflake, ArrowRight } from './Icons.jsx';

export default function Header({ season, onSeason, audioOn, onToggleAudio, onCommission }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const burgerRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    if (burgerRef.current) burgerRef.current.focus();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (closeRef.current) closeRef.current.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') closeMenu();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen, closeMenu]);

  const SeasonSwitch = ({ className = '' }) => (
    <div className={`season-switch ${className}`} role="group" aria-label="Season swap">
      <button
        type="button"
        className={season === 'day' ? 'is-on' : ''}
        aria-pressed={season === 'day'}
        onClick={() => onSeason('day')}
      >
        <SunIcon />
        <span>Daylight Alpine</span>
      </button>
      <button
        type="button"
        className={season === 'night' ? 'is-on' : ''}
        aria-pressed={season === 'night'}
        onClick={() => onSeason('night')}
      >
        <MoonIcon />
        <span>Lantern Eve</span>
      </button>
    </div>
  );

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <a className="brand" href="#hero" aria-label="Noël and Pine — back to the top">
          <span className="brand-mark" aria-hidden="true">
            <Snowflake />
          </span>
          <span className="brand-word">
            Noël <i>&amp;</i> Pine
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`}>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="header-tools">
          <SeasonSwitch className="header-season" />
          <button
            type="button"
            className={`icon-btn audio-btn ${audioOn ? 'is-on' : ''}`}
            aria-pressed={audioOn}
            aria-label={audioOn ? 'Turn the music box off' : 'Turn the music box on'}
            title={audioOn ? 'Music box on' : 'Music box off'}
            onClick={onToggleAudio}
          >
            <NoteIcon />
            <span className="tool-label">{audioOn ? 'Chime on' : 'Chime off'}</span>
          </button>
          <button type="button" className="btn btn-cranberry header-cta" onClick={onCommission}>
            Commission a piece
          </button>
          <button
            type="button"
            className="icon-btn burger"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            ref={burgerRef}
            onClick={() => setMenuOpen(true)}
          >
            <MenuIcon />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="drawer-backdrop" onClick={closeMenu}>
          <div
            id="mobile-menu"
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer-top">
              <span className="brand-word">
                Noël <i>&amp;</i> Pine
              </span>
              <button type="button" className="icon-btn" aria-label="Close menu" ref={closeRef} onClick={closeMenu}>
                <CloseIcon />
              </button>
            </div>
            <nav className="drawer-nav" aria-label="Mobile">
              {NAV.map((n) => (
                <a key={n.id} href={`#${n.id}`} onClick={closeMenu}>
                  {n.label}
                  <ArrowRight />
                </a>
              ))}
            </nav>
            <div className="drawer-block">
              <p className="drawer-label">Season swap</p>
              <SeasonSwitch className="drawer-season" />
            </div>
            <div className="drawer-block">
              <p className="drawer-label">Music box</p>
              <button
                type="button"
                className={`btn btn-ghost drawer-audio ${audioOn ? 'is-on' : ''}`}
                aria-pressed={audioOn}
                onClick={onToggleAudio}
              >
                <NoteIcon />
                {audioOn ? 'Chime is on — tap to silence' : 'Chime is off — tap to play'}
              </button>
            </div>
            <button
              type="button"
              className="btn btn-cranberry drawer-cta"
              onClick={() => {
                setMenuOpen(false);
                onCommission();
              }}
            >
              Commission a piece
            </button>
            <p className="drawer-foot">
              {BRAND.address}
              <br />
              {BRAND.hours}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
