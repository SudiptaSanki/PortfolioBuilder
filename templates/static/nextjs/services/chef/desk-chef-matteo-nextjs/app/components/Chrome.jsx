'use client';
import { ArrowLeft, Check, Volume2, VolumeX } from 'lucide-react';
import { RECIPES } from '../data/content.js';

const SHORTCUTS = [
  { key: 'tin', label: 'Recipes' },
  { key: 'moka', label: 'Calendar' },
  { key: 'journal', label: 'Notes' },
  { key: 'reserve', label: 'Reserve' },
];

function hintFor(snap, coarse) {
  switch (snap.view) {
    case 'desk':
      return coarse ? 'Drag to look around. Tap a prop to open it.' : 'Drag to look around. Click a prop to open it.';
    case 'tin':
      return coarse
        ? `Card ${snap.card + 1} of 6 — swipe to flip, tap to read.`
        : `Card ${snap.card + 1} of 6 — scroll to flip, click to read.`;
    case 'journal':
      return snap.portrait
        ? 'Swipe or scroll for the other page.'
        : coarse
          ? 'Tap Back to counter when you have finished reading.'
          : 'Read the spread. Scroll up or Esc to close.';
    default:
      return null;
  }
}

export default function Chrome({ snap, coarse, soundOn, onShortcut, onBack, onToggleService, onToggleSound, toast }) {
  const { view, card, service } = snap;
  const active = view === 'journal' ? 'journal' : SHORTCUTS.some((s) => s.key === view) ? view : null;
  const hint = hintFor(snap, coarse);
  const showHint = hint && view !== 'moka' && view !== 'reserve';

  return (
    <>
      <nav className="chrome-nav" aria-label="Counter shortcuts">
        {SHORTCUTS.map((s) => (
          <button
            key={s.key}
            type="button"
            className={`pill-btn${active === s.key ? ' is-on' : ''}`}
            aria-pressed={active === s.key}
            data-shortcut={s.key}
            onClick={() => onShortcut(s.key)}
          >
            {s.label}
          </button>
        ))}
        <button
          type="button"
          className="dial-toggle"
          data-dial-toggle
          aria-pressed={service}
          aria-label={`Service lighting: ${service ? 'Service' : 'Prep'} mode is on. Switch to ${service ? 'Prep' : 'Service'}.`}
          title={`Service lighting — now ${service ? 'Service' : 'Prep'}`}
          onClick={onToggleService}
        >
          <span className="dial-face" style={{ '--rot': service ? '38deg' : '-38deg' }} aria-hidden="true" />
          <span className="dial-label">Service</span>
        </button>
        <button
          type="button"
          className="sound-btn"
          data-sound-toggle
          aria-pressed={soundOn}
          aria-label={soundOn ? 'Sound is on — timer ticks. Mute.' : 'Sound is off. Turn on timer ticks.'}
          title={soundOn ? 'Sound on' : 'Sound off'}
          onClick={onToggleSound}
        >
          {soundOn ? <Volume2 size={17} strokeWidth={1.8} aria-hidden="true" /> : <VolumeX size={17} strokeWidth={1.8} aria-hidden="true" />}
        </button>
      </nav>

      {view !== 'desk' && (
        <button type="button" className="back-pill" data-back onClick={onBack}>
          <span className="back-ico" aria-hidden="true">
            <ArrowLeft size={17} strokeWidth={2.2} />
          </span>
          <span className="back-label">Back to counter</span>
        </button>
      )}

      {showHint && (
        <div className={`hint-pill${view === 'desk' ? ' hint-pill--solo' : ''}`} data-hint aria-live="polite">
          {view === 'tin' && <span className="hint-card">{RECIPES[card].name}</span>}
          {hint}
        </div>
      )}

      {toast && (
        <div className="toast-pill" role="status" aria-live="polite" data-toast>
          <Check size={14} strokeWidth={2.4} aria-hidden="true" />
          {toast.msg}
        </div>
      )}
    </>
  );
}
