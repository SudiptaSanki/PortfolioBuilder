import Motif from './Motif.jsx';
import { EDITIONS } from '../data/content.js';

// Flat hero shown when WebGL is unavailable or ?no3d is in the URL. The five
// editions are drawn as inline SVG plates; picking one selects it in the
// configurator below, and every collector section still works.
export default function HeroFallback({ selected, onSelect }) {
  const pick = (i) => {
    onSelect(i);
    const target = document.getElementById('editions');
    if (target) target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  return (
    <section className="hero hero--fallback" id="top" data-mode="fallback" aria-label="Lumen Editions 2026">
      <div className="wrap fb-hero">
        <div className="fb-hero-copy">
          <h1>Five foil editions, printed once.</h1>
          <p>
            The 3D studio needs WebGL, which is switched off on this device. The same five editions are drawn here as
            flat plates. Pick one to set framing and finish, and every section below still works.
          </p>
          <div className="fb-hero-actions">
            <a className="btn btn-primary" href="#editions">
              Configure an edition
            </a>
            <a className="btn btn-ghost" href="./">
              Open the 3D studio
            </a>
          </div>
        </div>

        <ul className="fb-cards" aria-label="The five editions, flat view">
          {EDITIONS.map((ed, i) => (
            <li key={ed.id}>
              <button
                type="button"
                className={`fb-card${selected === i ? ' is-selected' : ''}`}
                style={{ '--trim': ed.trim, '--accent': ed.accent }}
                data-fb-card={ed.id}
                aria-pressed={selected === i}
                onClick={() => pick(i)}
              >
                <span className="fb-card-top mono">
                  <span>Lumen Atelier</span>
                  <span>{ed.serial}</span>
                </span>
                <span className="fb-art">
                  <Motif id={ed.id} className="motif" />
                </span>
                <span className="fb-card-foot">
                  <span className="fb-card-name">{ed.name}</span>
                  <span className="fb-card-tag">{ed.tagline}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
