import { BRAND, NAV } from '../data/site.js';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <p className="site-footer__name">Vexor Instruments</p>
          <p className="site-footer__line">{BRAND.address}</p>
          <p className="site-footer__note">{BRAND.note}</p>
        </div>

        <nav className="site-footer__nav" aria-label="Footer">
          <p className="site-footer__h">Explore</p>
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`}>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="site-footer__contact">
          <p className="site-footer__h">Contact</p>
          <a href={`mailto:${BRAND.support}`}>{BRAND.support}</a>
          <p className="site-footer__line">First run ships February 2027</p>
          <a className="site-footer__top" href="#top">
            Back to top
          </a>
        </div>
      </div>
      <div className="site-footer__base">
        <p>© 2026 Vexor Instruments</p>
        <p>Built as an original concept template. No real products are sold here.</p>
      </div>
    </footer>
  );
}
