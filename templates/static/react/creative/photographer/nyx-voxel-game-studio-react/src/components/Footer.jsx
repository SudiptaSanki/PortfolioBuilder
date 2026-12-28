import { STUDIO } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-line">
        <span>© 2026 {STUDIO.legal}</span>
        <span className="footer-sep" aria-hidden="true">·</span>
        <span>{STUDIO.locations}</span>
        <span className="footer-sep" aria-hidden="true">·</span>
        <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
      </p>
      <p className="footer-line footer-line-sub">
        <span>{STUDIO.tagline}</span>
        <span className="footer-sep" aria-hidden="true">·</span>
        <span>All titles, people &amp; metrics are fictional placeholders.</span>
      </p>
    </footer>
  );
}
