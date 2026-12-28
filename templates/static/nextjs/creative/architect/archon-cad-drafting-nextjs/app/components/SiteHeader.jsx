'use client';

import { useState } from 'react';
import { useDemo } from './AppProvider.jsx';
import { enableSound, disableSound, sfx } from '../lib/sound';

export default function SiteHeader() {
  const { openDemo } = useDemo();
  const [sound, setSound] = useState(false);

  const toggleSound = () => {
    if (sound) {
      disableSound();
      setSound(false);
    } else {
      enableSound();
      setSound(true);
      sfx.click();
    }
  };

  return (
    <header className="site-header">
      <a className="brand" href="#sheet" aria-label="Archon CAD by Vektor Spatial Lab — back to the drafting sheet">
        <span className="brand__mark" aria-hidden="true">
          <svg viewBox="0 0 34 34" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="1.5" y="1.5" width="31" height="31" />
            <path d="M8 26 L17 7 L26 26" />
            <path d="M12.4 18.6 H21.6" />
            <path d="M5 29.5 H29" strokeWidth="1.1" />
            <circle cx="17" cy="7" r="1.9" fill="currentColor" stroke="none" />
          </svg>
        </span>
        <span className="brand__text">
          <strong>ARCHON<span className="brand__cad"> CAD</span></strong>
          <small>VEKTOR SPATIAL LAB</small>
        </span>
      </a>

      <nav className="nav" aria-label="Primary">
        <a className="nav__cell" href="#sheet" data-testid="nav-sheet">
          <span>Sheet</span>
        </a>
        <a className="nav__cell" href="#plan-lab" data-testid="nav-plan">
          <span>Plan Lab</span>
        </a>
        <button type="button" className="nav__cell nav__cta" data-testid="book-demo" onClick={openDemo}>
          <span>Book Demo</span>
          <span className="nav__arrow" aria-hidden="true">→</span>
        </button>
        <button
          type="button"
          className="nav__cell nav__sound"
          data-testid="sound-toggle"
          aria-pressed={sound}
          aria-label={sound ? 'Sound on — turn off drafting ticks' : 'Sound off — turn on drafting ticks'}
          onClick={toggleSound}
        >
          <span className="sound-bars" aria-hidden="true"><i /><i /><i /></span>
          <span className="sound-long">SOUND {sound ? 'ON' : 'OFF'}</span>
          <span className="sound-short" aria-hidden="true">SFX {sound ? 'ON' : 'OFF'}</span>
        </button>
      </nav>
    </header>
  );
}
