import { ArrowUp } from 'lucide-react';
import { EMAIL } from '../lib/content.js';

export default function SiteFooter() {
  return (
    <footer className="site-foot" data-testid="site-footer">
      <div className="wrap foot-line">
        <span>Dither Gate, an independent print-meets-shader studio.</span>
        <nav className="foot-links" aria-label="Footer">
          <a className="foot-link" href="#work">
            Work
          </a>
          <a className="foot-link" href="#notes">
            Notes
          </a>
          <a className="foot-link" href="#contact">
            Contact
          </a>
          <a className="foot-up" href="#top" aria-label="Back to top">
            Top
            <ArrowUp size={14} strokeWidth={2.2} aria-hidden="true" />
          </a>
        </nav>
      </div>
      <div className="wrap foot-line foot-sub">
        <span>&copy; 2026 Dither Gate. All projects and people are fiction for this template.</span>
        <a className="foot-mail" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
      </div>
    </footer>
  );
}
