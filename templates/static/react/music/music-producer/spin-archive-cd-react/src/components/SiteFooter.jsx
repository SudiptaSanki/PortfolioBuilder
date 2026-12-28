import { BRAND, NAV } from '../data/albums.js';

export default function SiteFooter() {
  return (
    <footer className="site-footer" data-footer>
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <a className="brand" href="#top" aria-label="SPIN ARCHIVE, back to top">
            <svg className="brand__mark" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9.1" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <circle cx="12" cy="12" r="3.3" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <circle cx="12" cy="12" r="1" fill="currentColor" />
              <path d="M12 2.9 A9.1 9.1 0 0 1 20.4 8.2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="brand__name">SPIN ARCHIVE</span>
          </a>
          <p>Independent archival record label and sound-design studio in Rotterdam. Twelve pressings in print, 1996 to 2026.</p>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>{n.label}</a>
          ))}
          <a href={`mailto:${BRAND.email}`}>Email the label</a>
        </nav>

        <div className="footer__meta">
          <p className="mono">SPIN ARCHIVE, {BRAND.firstYear} to {BRAND.lastYear}</p>
          <p>Every artist, pressing, catalogue number and liner note in this template is fictional and drawn from code.</p>
          <p className="mono">© 2026 SPIN ARCHIVE</p>
          <a className="footer__top" href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
