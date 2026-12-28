import { CONTACT, NAV_LINKS } from '../data/content.js';

/* Clean two-line footer. */
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-line footer-line--top">
          <a href="#top" className="footer-brand">
            <span className="brand-mark" aria-hidden="true">
              RM
            </span>
            <span>Rohan Mehra</span>
          </a>
          <nav className="footer-nav" aria-label="Footer">
            {NAV_LINKS.map((link) => (
              <a key={link.id} href={`#${link.id}`}>
                {link.label}
              </a>
            ))}
          </nav>
          <a href="#top" className="footer-top">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
        <div className="footer-line footer-line--bottom">
          <span>© 2026 Rohan Mehra · Product builder, Bengaluru &amp; remote</span>
          <span className="footer-colophon">
            Sora, Manrope &amp; IBM Plex Mono · React 18 + Three.js ·{' '}
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
