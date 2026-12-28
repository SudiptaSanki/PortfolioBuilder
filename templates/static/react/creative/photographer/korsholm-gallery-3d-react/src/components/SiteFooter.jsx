import { BRAND, FOOTER, NAV } from '../data/site.js';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <div className="site-footer__col">
          <p className="site-footer__name">{BRAND.name}</p>
          <p className="site-footer__line">
            {BRAND.address[0]}
            <br />
            {BRAND.address[1]}, {BRAND.address[2]}
          </p>
        </div>

        <nav className="site-footer__col site-footer__nav" aria-label="Footer">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`}>
              {n.label}
            </a>
          ))}
          <a href="#hall">Back to the top</a>
        </nav>

        <div className="site-footer__col">
          <a className="site-footer__mail" href={`mailto:${BRAND.email}`}>
            {BRAND.email}
          </a>
          <p className="site-footer__line">Free entry, Tuesday to Sunday. Closed on Mondays.</p>
        </div>
      </div>

      <div className="site-footer__bottom">
        <p>© 2026 {BRAND.name}</p>
        <p>{FOOTER.note}</p>
      </div>
    </footer>
  );
}
