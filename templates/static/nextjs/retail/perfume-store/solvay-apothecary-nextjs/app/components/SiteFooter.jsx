import { PHOTOS } from '../lib/data.js';

const credits = Array.from(
  new Set(Object.values(PHOTOS).filter((p) => p.credit).map((p) => p.credit)),
);

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div className="site-footer__brand">
          <span className="site-footer__word">SOLVAY <i>◆</i> BLOOM</span>
          <p className="site-footer__clinic">
            Botanical Perfumery &amp; Olfactory Lab · 26 Rue de l’Iris, Le Marais, Paris 75003 · +33 1 84 55 26 26
          </p>
          <p className="site-footer__note">
            Solvay &amp; Bloom is a fictional 1926 Parisian atelier and this site is a demonstration template —
            every composition, harvest and tariff is illustrative. Photography: free-licence Pexels.
          </p>
        </div>
        <nav className="site-footer__nav" aria-label="Footer">
          <a href="/">01 Maison</a>
          <a href="/accords/">02 Accords</a>
          <a href="/accord-lab/">03 Accord Lab</a>
          <a href="/appointments/">04 Appointments</a>
        </nav>
      </div>
      <div className="wrap site-footer__fine">
        <span>Photography: free-licence Pexels — {credits.join(', ')}.</span>
        <span>Type: Cinzel · Jost · IBM Plex Mono (self-hosted WOFF2 data URIs).</span>
      </div>
    </footer>
  );
}
