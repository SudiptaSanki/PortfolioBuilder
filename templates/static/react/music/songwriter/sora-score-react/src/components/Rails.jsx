import React from 'react';

function SoundIcon({ active, pulsing }) {
  return (
    <span className={`rail-icon ${active ? 'is-on' : ''} ${pulsing ? 'is-pulsing' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 18 18" width="14" height="14" fill="none">
        <circle cx="9" cy="9" r="7.2" stroke="currentColor" strokeWidth="1" />
        <rect className="bar bar-1" x="5.6" y="6.9" width="1.3" height="4.2" rx="0.65" fill="currentColor" />
        <rect className="bar bar-2" x="8.35" y="5.2" width="1.3" height="7.6" rx="0.65" fill="currentColor" />
        <rect className="bar bar-3" x="11.1" y="6.3" width="1.3" height="5.4" rx="0.65" fill="currentColor" />
      </svg>
    </span>
  );
}

function NotesIcon({ active }) {
  return (
    <span className={`rail-icon ${active ? 'is-on' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 18 18" width="14" height="14" fill="none">
        <circle cx="9" cy="9" r="7.2" stroke="currentColor" strokeWidth="1" />
        <path
          d="M5.6 11.5 C 6.4 7.4, 9.2 5.4, 12.4 6.4"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path d="M6.2 12.4 C 8 11.4, 10.2 10.6, 12 10.8" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export default function Rails({
  menuOpen,
  soundOn,
  notesOn,
  soundPulsing,
  onMenu,
  onSound,
  onNotes
}) {
  return (
    <>
      <aside className="rail rail--left" aria-label="Sora Kurosawa, Visual and Sound Designer">
        <div className="rail-group rail-group--brand">
          <span className="rail-brand">SORA KUROSAWA</span>
          <span className="rail-tri" aria-hidden="true" />
        </div>
        <div className="rail-group rail-group--role">
          <span className="rail-role">VISUAL &amp; SOUND DESIGNER</span>
        </div>
      </aside>

      <nav className="rail rail--right" aria-label="Score controls">
        <div className="rail-group rail-group--top">
          <button
            type="button"
            className="rail-btn rail-btn--menu"
            data-testid="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="menu-overlay"
            onClick={onMenu}
          >
            <span className="rail-btn-text">{menuOpen ? 'CLOSE' : 'MENU'}</span>
          </button>
        </div>

        <div className="rail-group rail-group--mid">
          <button
            type="button"
            className="rail-btn"
            data-testid="sound-toggle"
            data-sound={soundOn ? 'on' : 'off'}
            aria-pressed={soundOn}
            aria-label={`Sound on hover: ${soundOn ? 'on' : 'off'}`}
            onClick={onSound}
          >
            <span className="rail-btn-text">{soundOn ? 'SOUND: ON' : 'SOUND: OFF'}</span>
            <SoundIcon active={soundOn} pulsing={soundPulsing} />
          </button>
        </div>

        <div className="rail-group rail-group--bottom">
          <button
            type="button"
            className="rail-btn"
            data-testid="notes-toggle"
            data-notes={notesOn ? 'on' : 'off'}
            aria-pressed={notesOn}
            aria-label={`Handwritten notes: ${notesOn ? 'on' : 'off'}`}
            onClick={onNotes}
          >
            <span className="rail-btn-text">{notesOn ? 'NOTES: ON' : 'NOTES: OFF'}</span>
            <NotesIcon active={notesOn} />
          </button>
        </div>
      </nav>
    </>
  );
}
