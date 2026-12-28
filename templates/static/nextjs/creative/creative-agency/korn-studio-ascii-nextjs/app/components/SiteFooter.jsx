import { NAV, SITE, STUDIOS } from '../lib/content';

export default function SiteFooter() {
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <p className="foot-word">
              Korn<span>Studio</span>
            </p>
            <p className="foot-line">
              Design and engineering for independent brands. Copenhagen and Oslo.
            </p>
          </div>

          <nav className="foot-nav" aria-label="Footer">
            <p className="foot-k">Index</p>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="foot-contact">
            <p className="foot-k">New business</p>
            <a className="foot-mail" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
            {STUDIOS.map((s) => (
              <p key={s.city} className="foot-addr">
                <span>{s.city}</span>
                {s.address}
              </p>
            ))}
          </div>
        </div>

        <div className="foot-bottom">
          <p>© 2026 Korn Studio ApS, CVR 41 86 22 07</p>
          <p>Fictional studio, built as a portfolio template with Next.js 15 and React 19</p>
          <a className="foot-up" href="#top">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
