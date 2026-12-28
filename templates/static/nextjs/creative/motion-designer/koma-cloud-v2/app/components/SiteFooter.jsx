import { STUDIO } from '../data.js';

export default function SiteFooter() {
  return (
    <footer className="foot" data-testid="footer">
      <div className="shell foot__in">
        <p className="foot__line foot__line--brand">
          <em>Koma &amp; Cloud</em> — {STUDIO.role}, {STUDIO.place}
        </p>
        <p className="foot__line foot__line--meta">
          <a className="foot__link" href={`mailto:${STUDIO.email}`} data-testid="footer-email">
            {STUDIO.email}
          </a>
          <span aria-hidden="true">·</span>
          <a className="foot__link" href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <span className="foot__spacer" aria-hidden="true" />
          <span>© 2026 — {STUDIO.short}</span>
        </p>
      </div>
    </footer>
  );
}
