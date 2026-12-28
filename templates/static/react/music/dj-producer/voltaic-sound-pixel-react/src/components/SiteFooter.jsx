import { BRAND, NAV } from '../data/content.js';

export default function SiteFooter({ onNav }) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <p className="footer-name">{BRAND.name}</p>
            <p className="footer-line">Stage design, sound, light and LED visuals. {BRAND.base}.</p>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            {NAV.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={(e) => onNav(item.id, e)}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <a className="footer-email" href={`mailto:${BRAND.email}`}>
            {BRAND.email}
          </a>
          <p className="footer-copy">© 2026 {BRAND.name}</p>
          <a className="footer-top-link" href="#top" onClick={(e) => onNav('top', e)}>
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
