'use client';

import { BrandMark } from './SiteHeader.jsx';
import { BRAND, NAV } from '../lib/data.js';
import { useAudio } from './AudioProvider.jsx';
import { useBooking } from './BookingProvider.jsx';

export function CtaBand({
  title = 'Your year is already over. Make it worth a share.',
  copy = 'Tell us what you counted this year. We will tell you which twelve moments deserve a chapter — and have the wrap live in nine working days.',
} = {}) {
  const { openBooking } = useBooking();
  const { play } = useAudio();
  return (
    <section className="cta-band" aria-labelledby="cta-band-title">
      <div className="cta-band__inner">
        <div className="cta-band__tally" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => <i key={i} />)}
          <b />
        </div>
        <div className="cta-band__text">
          <h2 id="cta-band-title">{title}</h2>
          <p>{copy}</p>
        </div>
        <div className="cta-band__actions">
          <button
            type="button"
            className="btn btn--ink"
            onClick={() => { play('tick'); openBooking(); }}
            data-testid="cta-book"
          >
            Book a wrap kickoff <span aria-hidden="true">→</span>
          </button>
          <a href="/booking/" className="cta-band__link" onClick={() => play('tick')}>
            Or read what a kickoff covers
          </a>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  const { play } = useAudio();
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <div className="site-footer__brand">
          <a href="/" className="site-footer__logo" onClick={() => play('tick')}>
            <BrandMark size={24} />
            <span>VERVE &amp; TALLY</span>
          </a>
          <p>Year-end wrapped recaps, counted with care. Studio in Lisbon, launches everywhere.</p>
          <p className="site-footer__small">© 2026 {BRAND.legal} · Made between Cais do Sodré and a spreadsheet.</p>
        </div>
        <nav className="site-footer__col" aria-label="Footer">
          <span className="site-footer__h">Explore</span>
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => play('tick')}>{n.label}</a>
          ))}
        </nav>
        <div className="site-footer__col">
          <span className="site-footer__h">Studio</span>
          <span>{BRAND.address}</span>
          <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
          <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`}>{BRAND.phone}</a>
          <span>{BRAND.hours}</span>
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>Wrapped stories · data films · microsites · live decks</span>
        <a href="#top" onClick={(e) => { e.preventDefault(); play('tick'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Back to top ↑</a>
      </div>
    </footer>
  );
}
