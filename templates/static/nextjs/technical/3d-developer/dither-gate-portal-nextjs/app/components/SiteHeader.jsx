'use client';

import { useRef } from 'react';
import { MODES } from '../lib/content.js';

const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'notes', label: 'Notes' },
  { id: 'contact', label: 'Contact' },
];

export default function SiteHeader({ mode, onMode, scrolled, active, showToggle }) {
  const btnRefs = useRef([]);
  const idx = Math.max(
    0,
    MODES.findIndex((m) => m.id === mode)
  );

  function pick(next) {
    onMode(MODES[next].id);
    const el = btnRefs.current[next];
    if (el) el.focus();
  }

  function onGroupKey(e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      pick((idx + 1) % MODES.length);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      pick((idx - 1 + MODES.length) % MODES.length);
    }
  }

  return (
    <header className={`site-head${scrolled ? ' is-scrolled' : ''}`} data-testid="site-header">
      <div className="head-inner wrap">
        <a className="brand" href="#top" aria-label="Dither Gate, back to top" data-testid="brand">
          <svg className="brand-mark" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
            <rect x="2.2" y="3.4" width="19.6" height="17.2" rx="1.4" fill="none" stroke="currentColor" strokeWidth="1.7" />
            <rect className="brand-seam" x="10.4" y="3.4" width="3.2" height="17.2" fill="#3CFF8F" />
          </svg>
          <span className="brand-name">Dither Gate</span>
          <span className="brand-tag">print and shader studio</span>
        </a>

        <nav className="head-nav" aria-label="Primary">
          {NAV.map((n) => (
            <a
              key={n.id}
              className="nav-link"
              href={`#${n.id}`}
              aria-current={active === n.id ? 'location' : undefined}
              data-testid={`nav-${n.id}`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        {showToggle && (
          <div
            className="mode-toggle"
            role="radiogroup"
            aria-label="Rendering mode"
            data-testid="mode-toggle"
            style={{ '--mode-idx': idx }}
            onKeyDown={onGroupKey}
          >
            <span className="mode-thumb" aria-hidden="true" />
            {MODES.map((m, i) => (
              <button
                key={m.id}
                ref={(el) => {
                  btnRefs.current[i] = el;
                }}
                type="button"
                role="radio"
                aria-checked={mode === m.id}
                aria-label={`${m.label}: ${m.hint}`}
                tabIndex={mode === m.id ? 0 : -1}
                className="mode-btn"
                data-testid={`mode-${m.id}`}
                onClick={() => onMode(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
