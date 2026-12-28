import { brandParts } from '../lib/lines.js';

export default function Footer({ brand, tagline, onTalk }) {
  const { first, rest } = brandParts(brand);
  return (
    <footer className="footer">
      <div className="footer-inner">
        <a className="footer-brand" href="#top" aria-label={`${brand} — back to top`}>
          <span className="brand-mark small" aria-hidden="true">{(first || 'K').charAt(0).toUpperCase()}</span>
          <span className="footer-word"><strong>{first}</strong>{rest ? ` ${rest}` : ''}</span>
        </a>
        <span className="footer-tag">{tagline}</span>
        <span className="footer-copy">© 2026 {brand}</span>
        <button type="button" className="footer-cta" onClick={onTalk}>
          Start a project <span aria-hidden="true">→</span>
        </button>
      </div>
    </footer>
  );
}
