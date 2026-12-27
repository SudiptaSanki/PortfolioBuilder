import { BRAND, PHOTOS } from '../lib/data.js';

const PAGES = [
  { href: '/research/economist/prof-nair-econ-nextjs/', label: 'Overview' },
  { href: '/research/economist/prof-nair-econ-nextjs/courses/', label: 'Courses — 12 modules' },
  { href: '/research/economist/prof-nair-econ-nextjs/policy-lab/', label: 'Policy Lab' },
  { href: '/research/economist/prof-nair-econ-nextjs/office-hours/', label: 'Office Hours' },
];

export default function SiteFooter() {
  const credits = Array.from(new Set(Object.values(PHOTOS).map((p) => p.credit.replace(' / Pexels', ''))));
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <div className="site-footer__brand">
          <p className="kicker">Kaveri Institute of Public Economics</p>
          <p className="site-footer__title">NAIR <i>·</i> ECON</p>
          <p className="site-footer__line">{BRAND.role}</p>
          <p className="site-footer__line">{BRAND.address}</p>
          <p className="site-footer__line site-footer__line--dim">Room E-204, Ashoka Wing · Policy Studio E-11</p>
        </div>
        <div className="site-footer__col">
          <p className="kicker">Pages</p>
          {PAGES.map((p) => (
            <a key={p.href} href={p.href} className="site-footer__link">{p.label}</a>
          ))}
        </div>
        <div className="site-footer__col">
          <p className="kicker">Term</p>
          <p className="site-footer__line">Autumn 2026 · Week 10</p>
          <p className="site-footer__line">Seminar series: Mondays, 17:30</p>
          <p className="site-footer__line">Office hours: Tue–Fri, by slot</p>
          <p className="site-footer__line site-footer__line--dim">Prospectus 2026–27</p>
        </div>
      </div>
      <div className="site-footer__bottom">
        <p>© 2026 KIPE — fictional persona &amp; teaching demo. No real person, institution or data is represented.</p>
        <p>
          Photography: free-licence Pexels ({credits.join(', ')}). Type: Fraunces, Instrument Sans, JetBrains Mono — self-hosted WOFF2, no font CDN.
        </p>
      </div>
    </footer>
  );
}
