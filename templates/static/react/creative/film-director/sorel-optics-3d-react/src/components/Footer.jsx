import { ArrowUp } from 'lucide-react';
import { BRAND, NAV } from '../data/content.js';
import Mark from './Mark.jsx';

export default function Footer() {
  return (
    <footer className="footer" aria-label="Site footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <a className="brand" href="#top" aria-label="Sorel Optics — back to top">
            <Mark size={20} />
            <span className="brand-name">{BRAND.name}</span>
          </a>
          <p className="footer-line">Films, title design and real-time optics by Émile Sorel.</p>
        </div>

        <div className="footer-col">
          <span className="footer-label">Contact</span>
          <a className="footer-link" href={`mailto:${BRAND.email}`}>
            {BRAND.email}
          </a>
          <span className="footer-muted">Working worldwide · Replies in two working days</span>
        </div>

        <nav className="footer-col" aria-label="Footer">
          <span className="footer-label">Index</span>
          {NAV.map((item) => (
            <a key={item.id} className="footer-link" href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
          <a className="footer-link footer-top" href="#top">
            Back to top <ArrowUp size={13} strokeWidth={2} />
          </a>
        </nav>
      </div>
      <div className="wrap footer-base">
        <span>© 2026 Sorel Optics · Directed by Émile Sorel</span>
        <span>Set in Bricolage Grotesque, Hanken Grotesk &amp; Fragment Mono · Built with Three.js</span>
      </div>
    </footer>
  );
}
