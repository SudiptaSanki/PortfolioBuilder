import { STUDIO } from '../data/projects.js';

/* Minimal two-line studio footer — exactly two lines of copy. */
export default function StudioFooter() {
  return (
    <footer className="foot" data-testid="footer">
      <p className="foot__line" data-testid="footer-line-1">{STUDIO.footerA}</p>
      <p className="foot__line foot__line--links" data-testid="footer-line-2">
        <a href={`mailto:${STUDIO.email}`}>{STUDIO.footerB[0]}</a>
        <span aria-hidden="true">·</span>
        <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">{STUDIO.footerB[1]}</a>
        <span aria-hidden="true">·</span>
        <a href="https://www.behance.net/" target="_blank" rel="noopener noreferrer">{STUDIO.footerB[2]}</a>
      </p>
    </footer>
  );
}
