import RecapGrid from '../components/RecapGrid.jsx';
import { CtaBand } from '../components/CtaBand.jsx';
import { RECAPS } from '../lib/data.js';

export const metadata = {
  title: 'The Wrap Archive — 12 Year-End Wrapped Case Studies',
  description:
    'Twelve year-end Wrapped case studies from Verve & Tally: coffee chains, run clubs, record labels, film studios, inns, bookshops, stadiums, markets, oyster bars, gyms, airlines and plant shops. Flip any card for the numbers.',
};

export default function RecapsPage() {
  const brands = RECAPS.filter((r) => r.category === 'brand').length;
  const creators = RECAPS.filter((r) => r.category === 'creator').length;
  const teams = RECAPS.filter((r) => r.category === 'team').length;
  const venues = RECAPS.filter((r) => r.category === 'venue').length;
  return (
    <>
      <section className="pagehead pagehead--recaps" aria-labelledby="recaps-title">
        <div className="pagehead__inner">
          <p className="pagehead__kicker">The wrap archive · 2025—2026</p>
          <h1 id="recaps-title" className="pagehead__h1">Twelve wraps that ended the year loudly.</h1>
          <p className="pagehead__sub">
            Filter by who you are, search for a format, then flip any card for the numbers, deliverables and the
            client’s own line about it.
          </p>
          <dl className="pagehead__stats">
            <div><dt>Case studies</dt><dd>{RECAPS.length}</dd></div>
            <div><dt>Brands</dt><dd>{brands}</dd></div>
            <div><dt>Creators</dt><dd>{creators}</dd></div>
            <div><dt>Teams</dt><dd>{teams}</dd></div>
            <div><dt>Venues</dt><dd>{venues}</dd></div>
          </dl>
        </div>
      </section>

      <section className="recaps-section" aria-label="Wrapped case studies">
        <div className="recaps-section__inner">
          <RecapGrid />
        </div>
      </section>

      <CtaBand
        title="Want your year on a flip card next December?"
        copy="Every wrap starts with a 30-minute kickoff. Bring the numbers you already have — we will tell you which twelve moments deserve a chapter."
      />
    </>
  );
}
