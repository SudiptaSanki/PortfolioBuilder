import { PRESETS, PALETTES } from '../data/content.js';
import { brandParts } from '../lib/lines.js';

export default function Header({ brand, activePreset, onPreset, audioOn, onToggleAudio, onTalk }) {
  const { first, rest } = brandParts(brand);
  const paletteOf = (id) => PALETTES.find((p) => p.id === id) || PALETTES[0];

  return (
    <header className="hero-top">
      <a className="brand" href="#top" aria-label={`${brand} — back to top`}>
        <span className="brand-mark" aria-hidden="true">{(first || 'K').charAt(0).toUpperCase()}</span>
        <span className="brand-word">
          <strong>{first}</strong>{rest ? <span> {rest}</span> : null}
        </span>
      </a>

      <nav className="preset-pill" aria-label="Try it for">
        <span className="preset-label" aria-hidden="true">Try it for</span>
        <div className="preset-scroll">
          {PRESETS.map((p) => {
            const pal = paletteOf(p.palette);
            const active = activePreset === p.id;
            return (
              <button
                key={p.id}
                type="button"
                className={`preset-btn${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => onPreset(p.id)}
              >
                <span className="preset-dot" style={{ background: pal.bgA, boxShadow: `0 0 0 1.5px ${pal.bgB}55` }} aria-hidden="true" />
                {p.label}
              </button>
            );
          })}
        </div>
      </nav>

      <div className="hero-actions">
        <button
          type="button"
          className={`sound-btn${audioOn ? ' is-on' : ''}`}
          aria-pressed={audioOn}
          aria-label={audioOn ? 'Sound on — click to mute' : 'Sound off — click to enable pendulum tick and chime'}
          title={audioOn ? 'Sound on' : 'Sound off'}
          onClick={onToggleAudio}
        >
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 7.5h3L10 4v12l-4-3.5H3z" fill="currentColor" stroke="none" />
            {audioOn ? (
              <>
                <path d="M13 7.2a4 4 0 0 1 0 5.6" />
                <path d="M15.4 5a7.2 7.2 0 0 1 0 10" />
              </>
            ) : (
              <path d="M13.4 7.6l4 4.8M17.4 7.6l-4 4.8" />
            )}
          </svg>
        </button>
        <button type="button" className="btn-talk" onClick={onTalk}>
          Let&rsquo;s talk
        </button>
      </div>
    </header>
  );
}
