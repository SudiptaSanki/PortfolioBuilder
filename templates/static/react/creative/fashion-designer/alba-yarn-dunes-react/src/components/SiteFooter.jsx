import { BRAND, NAV } from '../data/site.js';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <p className="site-footer__mark">
              Alba <em>&amp;</em> Yarn
            </p>
            <p className="site-footer__line">Heavy merino knitted in Hawick, Scottish Borders.</p>
          </div>

          <nav className="site-footer__col" aria-label="Sections in the footer">
            <p className="site-footer__label">The house</p>
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`}>
                {n.label}
              </a>
            ))}
          </nav>

          <div className="site-footer__col">
            <p className="site-footer__label">Write</p>
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            <p className="site-footer__small">Stockist list sent on request.</p>
          </div>
        </div>

        <div className="site-footer__base">
          <p>© 2026 Alba &amp; Yarn</p>
          <p>Short runs, mended for ten years.</p>
        </div>
      </div>
    </footer>
  );
}
