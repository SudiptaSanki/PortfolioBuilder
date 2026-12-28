import { NAV_LINKS } from '../data/site.js';

function go(link) {
  if (link.kind === 'stage') {
    const track = document.getElementById('experience');
    if (!track) return;
    const max = Math.max(0, track.offsetHeight - window.innerHeight);
    const red = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: Math.round(max * link.progress), behavior: red ? 'auto' : 'smooth' });
  } else {
    const el = document.getElementById(link.target);
    if (!el) return;
    const red = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: Math.round(el.getBoundingClientRect().top + window.scrollY - 64), behavior: red ? 'auto' : 'smooth' });
  }
}

export default function Footer({ onOpenBid }) {
  return (
    <>
      <section id="contact" class="contact-band" aria-labelledby="contact-title">
        <div class="shell contact-inner">
          <div>
            <span class="section-eyebrow">
              <span>06</span>
              <i aria-hidden="true" />
              <span>NEXT LIFT</span>
            </span>
            <h2 id="contact-title">
              Have a site, a span,
              <br />
              or a structure in mind?
            </h2>
          </div>
          <div class="contact-side">
            <p>
              Send the brief, the site address and the date you need steel in the air. A named
              structural engineer replies within one working day.
            </p>
            <div class="contact-actions">
              <button type="button" class="btn btn--amber btn--lg" data-open-bid onClick={onOpenBid}>
                Start a bid
              </button>
              <a class="contact-mail" href="mailto:build@pilar.studio">
                build@pilar.studio
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer class="site-footer">
        <div class="shell footer-grid">
          <div class="footer-brand">
            <span class="footer-word">PILAR</span>
            <p>
              3D construction &amp; structural engineering. Steel frames, concrete cores and civil
              works built around one tolerance.
            </p>
            <span class="footer-status">
              <i class="hud-dot hud-dot--amber" />
              EST. 1998 · STEEL · CONCRETE · CIVIL
            </span>
          </div>

          <div class="footer-col">
            <span>EXPERIENCE</span>
            {NAV_LINKS.slice(0, 3).map((l) => (
              <button type="button" key={l.label} onClick={() => go(l)}>
                {l.label}
              </button>
            ))}
          </div>

          <div class="footer-col">
            <span>STUDIO</span>
            {NAV_LINKS.slice(3).map((l) => (
              <button type="button" key={l.label} onClick={() => go(l)}>
                {l.label}
              </button>
            ))}
            <button type="button" onClick={onOpenBid}>
              Start a bid
            </button>
          </div>

          <div class="footer-col footer-col--contact">
            <span>CONTACT</span>
            <a href="mailto:build@pilar.studio">build@pilar.studio</a>
            <p>Docklands · Leeds · Rotterdam</p>
            <p class="footer-small">Mon–Fri 08:00–18:00 · Site visits by appointment</p>
          </div>
        </div>

        <div class="shell footer-bottom">
          <span>© 2026 PILAR Structural Engineering. Original concept &amp; build.</span>
          <span>
            React 18 · Vite · Three.js · 72-frame time-lapse · self-hosted WOFF2
          </span>
        </div>
      </footer>
    </>
  );
}
