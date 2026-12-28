import { COLOURWAYS } from '../data/content.js';
import WatchGlyph from './WatchGlyph.jsx';

export default function Footer({ cw, onPick }) {
  return (
    <footer id="footer" className="footer" aria-label="Finishes">
      <div className="footer-head">
        <p className="kicker">05 — FINISHES</p>
        <h2 className="footer-title">
          Four finishes.
          <br />
          <em>One calibre.</em>
        </h2>
        <p className="footer-note">Pick a finish — the stage glides back to the top with your choice on the wrist.</p>
      </div>
      <div className="finish-grid" role="group" aria-label="Choose a finish">
        {COLOURWAYS.map((c, i) => (
          <button
            key={c.id}
            type="button"
            className={`finish ${cw === i ? 'is-current' : ''}`}
            onClick={() => onPick(i)}
            aria-pressed={cw === i}
            aria-label={`${c.name} — show on stage`}
            data-cw={i}
          >
            <span className="finish-glyph">
              <WatchGlyph cw={c} uid={`glyph-${i}`} />
            </span>
            <span className="finish-meta">
              <span className="finish-idx">{c.index}</span>
              <span className="finish-name">{c.name}</span>
              <span className="finish-spec">{c.spec}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="footer-base">
        <span>VESPERA HOROLOGY — CALIBRE V58 — V58 · 138G</span>
        <span>AN ORIGINAL DESIGN CONCEPT · 2026</span>
      </div>
    </footer>
  );
}
