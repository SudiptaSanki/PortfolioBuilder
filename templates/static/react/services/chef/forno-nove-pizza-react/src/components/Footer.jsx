import { NAV_LINKS, VENUE } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-inner">
        <div className="footer-line footer-line-top">
          <a className="footer-brand" href="#home">
            Forno <b>Nove</b>
          </a>
          <nav className="footer-nav" aria-label="Footer">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
          <span className="footer-addr">
            {VENUE.address} · <a href={VENUE.phoneHref}>{VENUE.phone}</a>
          </span>
        </div>
        <div className="footer-line footer-line-bottom">
          <span>© 2026 Forno Nove — wood-fired Neapolitan pizzeria &amp; catering studio</span>
          <span>{VENUE.hours} · Oven lit at noon</span>
        </div>
      </div>
    </footer>
  );
}
