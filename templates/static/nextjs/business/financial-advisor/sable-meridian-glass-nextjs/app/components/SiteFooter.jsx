import { STUDIO_EMAIL } from '../lib/data';

const FOOTER_LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'systems', label: 'Systems' },
  { id: 'studio', label: 'Studio' },
  { id: 'contact', label: 'Contact' },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <a className="brand" href="#top" aria-label="Sable Meridian, back to top">
            <svg className="brand-mark" viewBox="0 0 28 28" width="24" height="24" aria-hidden="true" focusable="false">
              <rect x="2.5" y="3" width="5.6" height="22" rx="2.8" fill="#2DD4BF" />
              <rect x="11.2" y="6.5" width="5.6" height="18.5" rx="2.8" fill="#E2C78E" />
              <rect x="19.9" y="4.2" width="5.6" height="20.8" rx="2.8" fill="#F2F6F4" fillOpacity="0.78" />
            </svg>
            <span className="brand-name">Sable Meridian</span>
          </a>
          <p className="footer-tag">Interfaces for money, markets and the teams who run them.</p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          {FOOTER_LINKS.map((link) => (
            <a key={link.id} href={`#${link.id}`}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer-meta">
          <a className="footer-email" href={`mailto:${STUDIO_EMAIL}`}>
            {STUDIO_EMAIL}
          </a>
          <p>© 2026 Sable Meridian. A fictional studio, written and built as a template.</p>
        </div>
      </div>
    </footer>
  );
}
