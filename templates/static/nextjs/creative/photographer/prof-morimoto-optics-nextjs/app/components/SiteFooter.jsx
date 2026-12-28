import { FOOTER } from '../lib/data.js';

export default function SiteFooter() {
  return (
    <footer className="site-footer" data-testid="site-footer">
      <p className="site-footer__l1">{FOOTER[0]}</p>
      <p className="site-footer__l2">{FOOTER[1]}</p>
    </footer>
  );
}
