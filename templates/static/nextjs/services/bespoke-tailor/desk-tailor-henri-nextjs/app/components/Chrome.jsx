'use client';
import { ArrowLeft, Check, Volume2, VolumeX } from 'lucide-react';
import { SWATCHES } from '../data/content.js';

const SHORTCUTS = [
  { key: 'book', label: 'Swatches' },
  { key: 'process', label: 'Process' },
  { key: 'atelier', label: 'Atelier' },
  { key: 'fitting', label: 'Fitting' },
];

function hintFor(snap, coarse) {
  switch (snap.view) {
    case 'desk':
      return coarse ? 'Drag to look around. Tap a prop to open it.' : 'Drag to look around. Click a prop to open it.';
    case 'book':
      return coarse
        ? `Swatch ${snap.swatch + 1} of 6 — swipe up to turn, tap to read.`
        : `Swatch ${snap.swatch + 1} of 6 — scroll to turn the cloth, click to read its dossier.`;
    default:
      return null;
  }
}

export default function Chrome({ snap, coarse, soundOn, onShortcut, onBack, onToggleLamp, onToggleSound, toast }) {
  const { view, swatch, lamp } = snap;
  const active = SHORTCUTS.some((s) => s.key === view) ? view : null;
  const hint = hintFor(snap, coarse);

  return (
    <>
      <nav className="chrome-nav" aria-label="Cutting table shortcuts">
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
          className="lamp-toggle"
          data-lamp-toggle
          aria-pressed={lamp}
          aria-label={`Fitting lamp: ${lamp ? 'evening lamp' : 'showroom daylight'} is on. Switch to ${lamp ? 'showroom daylight' : 'evening lamp'}.`}
          title={`Fitting lamp — now ${lamp ? 'evening lamp' : 'showroom daylight'}`}
          onClick={onToggleLamp}
        >
          <span className="lamp-face" aria-hidden="true" />
          <span className="lamp-label">Lamp</span>
        </button>
        <button
          type="button"
          className="sound-btn"
          data-sound-toggle
          aria-pressed={soundOn}
          aria-label={soundOn ? 'Sound is on — snips and cloth. Mute.' : 'Sound is off. Turn on snips and cloth sounds.'}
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
          <span className="back-label">Back to table</span>
        </button>
      )}

      {hint && (
        <div className={`hint-pill${view === 'desk' ? ' hint-pill--solo' : ''}`} data-hint aria-live="polite">
          {view === 'book' && <span className="hint-card">{SWATCHES[swatch].label}</span>}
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
