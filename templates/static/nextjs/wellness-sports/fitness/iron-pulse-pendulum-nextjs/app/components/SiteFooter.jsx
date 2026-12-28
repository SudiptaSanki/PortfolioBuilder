export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__row">
        <a href="/" className="brand brand--footer" aria-label="Iron & Pulse — home">
          <span className="brand__mark" aria-hidden="true">IP</span>
          <span className="brand__name">Iron &amp; Pulse</span>
        </a>
        <nav className="site-footer__links" aria-label="Footer">
          <a href="/programs/">Programs</a>
          <a href="/training-lab/">Lab</a>
          <a href="/trial/">Free week</a>
        </nav>
        <p className="site-footer__note">© 2026 Iron &amp; Pulse · Demo build</p>
      </div>
    </footer>
  );
}
