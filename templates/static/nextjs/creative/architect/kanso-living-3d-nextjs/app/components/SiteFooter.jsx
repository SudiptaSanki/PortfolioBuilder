import { BRAND } from '../lib/data.js';

/* Clean two-line footer. */
export default function SiteFooter() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="wrap footer__row">
        <p>© 2026 {BRAND.name} — Architectural Residences &amp; Spatial Studio · 2-14-6 Komaba, Meguro-ku, Tokyo</p>
        <p className="footer__meta">35.6762° N / 139.6503° E · <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`} data-hover data-cursor="CALL">{BRAND.phone}</a> · <a href={`mailto:${BRAND.email}`} data-hover data-cursor="MAIL">{BRAND.email}</a></p>
      </div>
    </footer>
  );
}
