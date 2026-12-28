import { STUDIO } from '../data/content.js';
import { NAV } from './TopBar.jsx';

export default function Footer() {
  return (
    <footer className="foot" data-footer>
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <a className="wordmark" href="#top" aria-label="Lumen Atelier, back to top">
              <svg className="wordmark-mark" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 1.9 22.1 12 12 22.1 1.9 12Z" fill="none" stroke="currentColor" strokeWidth="1.3" />
                <path d="M12 7.3 16.7 12 12 16.7 7.3 12Z" fill="currentColor" />
              </svg>
              <span className="wordmark-text">
                Lumen <em>Atelier</em>
              </span>
            </a>
            <p>Small-run foil editions, printed and framed in Lisbon since {STUDIO.founded}.</p>
          </div>

          <div className="foot-col">
            <h4>Visit</h4>
            <p>
              {STUDIO.address[0]}
              <br />
              {STUDIO.address[1]}
            </p>
            <p>Tuesday to Saturday, by appointment</p>
          </div>

          <div className="foot-col">
            <h4>Contact</h4>
            <p>
              <a className="inline-link" href={`mailto:${STUDIO.email}`}>
                {STUDIO.email}
              </a>
            </p>
            <p>Replies within two working days</p>
          </div>

          <div className="foot-col">
            <h4>Index</h4>
            <ul className="foot-links">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`}>{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="foot-bottom">
          <p>© 2026 Lumen Atelier. A fictional collector studio profile template.</p>
          <p>Editions are original artwork, lit live in Three.js and GLSL.</p>
        </div>
      </div>
    </footer>
  );
}
