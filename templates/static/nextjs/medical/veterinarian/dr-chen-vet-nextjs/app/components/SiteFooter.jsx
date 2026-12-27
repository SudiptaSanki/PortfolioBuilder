import { PHOTOS } from '../lib/data.js';

const credits = Array.from(new Set(Object.values(PHOTOS).filter((p) => p.credit).map((p) => p.credit)));

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div className="site-footer__brand">
          <span className="site-footer__word">CHEN <i>·</i> VET</span>
          <p className="site-footer__clinic">Chen Veterinary &amp; Companion Animal Hospital · 27 Alderbrook Lane, Portland, OR 97210 · (503) 555-0147</p>
          <p className="site-footer__note">
            Dr. Mira Chen is a fictional persona and this clinic is a demonstration website template — nothing here is veterinary advice.
            For a real pet, call your own veterinarian or an emergency hospital.
          </p>
        </div>
        <nav className="site-footer__nav" aria-label="Footer">
          <a href="/medical/veterinarian/dr-chen-vet-nextjs/">01 Overview</a>
          <a href="/medical/veterinarian/dr-chen-vet-nextjs/services/">02 Services</a>
          <a href="/medical/veterinarian/dr-chen-vet-nextjs/triage-lab/">03 Triage Lab</a>
          <a href="/medical/veterinarian/dr-chen-vet-nextjs/visit/">04 Book a Visit</a>
        </nav>
      </div>
      <div className="wrap site-footer__fine">
        <span>Photography: free-licence Pexels — {credits.join(', ')}.</span>
        <span>Type: Newsreader · Manrope · IBM Plex Mono (self-hosted WOFF2).</span>
      </div>
    </footer>
  );
}
