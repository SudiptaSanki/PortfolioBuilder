'use client';

import { Play, VolumeX, SlidersHorizontal } from 'lucide-react';
import { BPMS } from '../data/content.js';

export function WaveMark({ size = 28 }) {
  return (
    <svg
      className="brand-mark"
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      <rect x="1" y="1" width="26" height="26" rx="8" fill="#1E222B" stroke="rgba(240,242,245,0.16)" />
      <rect x="6" y="12" width="2.6" height="6" rx="1.3" fill="#20E3B2" />
      <rect x="10.3" y="7.5" width="2.6" height="13" rx="1.3" fill="#20E3B2" />
      <rect x="14.6" y="10" width="2.6" height="9.5" rx="1.3" fill="#8B5CF6" />
      <rect x="18.9" y="5.5" width="2.6" height="17" rx="1.3" fill="#FF6B35" />
    </svg>
  );
}

export default function SiteHeader({ bpm, onBpm, playing, onTogglePlay }) {
  return (
    <header className="topbar">
      <a className="brand" href="#top" aria-label="Driftwave Synth, back to top">
        <WaveMark />
        <span className="brand-name">Driftwave</span>
        <span className="brand-sub">Synth</span>
      </a>

      <div className="topbar-right">
        <div className="bpm-sel" role="group" aria-label="Tempo in beats per minute">
          <span className="bpm-label" aria-hidden="true">
            BPM
          </span>
          {BPMS.map((b) => (
            <button
              key={b}
              type="button"
              className="bpm-btn"
              data-testid={`bpm-${b}`}
              aria-pressed={bpm === b}
              aria-label={`${b} BPM`}
              onClick={() => onBpm(b)}
            >
              {b}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="play-btn"
          data-testid="play-toggle"
          data-playing={playing ? 'true' : 'false'}
          aria-pressed={playing}
          onClick={onTogglePlay}
        >
          {playing ? (
            <VolumeX size={18} strokeWidth={2.1} aria-hidden="true" />
          ) : (
            <Play size={18} strokeWidth={2.1} aria-hidden="true" className="play-icon" />
          )}
          <span>{playing ? 'Mute' : 'Play'}</span>
        </button>

        <a className="mixer-link" href="#mixer" aria-label="Jump to the remix deck">
          <SlidersHorizontal size={17} strokeWidth={1.9} aria-hidden="true" />
          <span>Mixer</span>
        </a>
      </div>
    </header>
  );
}
