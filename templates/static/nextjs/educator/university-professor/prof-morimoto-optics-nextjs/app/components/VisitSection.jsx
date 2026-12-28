'use client';

import { HOURS, BRAND } from '../lib/data.js';
import { useBench } from './BenchProvider.jsx';

function WingPlan() {
  return (
    <svg viewBox="0 0 380 236" className="wingplan" role="img" aria-label="Wing B fourth-floor plan: entrance and lifts on the left, Seminar Room 4-120 and lab 4-118 along the north corridor, office 4-412 near the north stair, computation room 4-116 south of the corridor">
      <rect x="8" y="8" width="364" height="220" rx="12" fill="rgba(8,18,32,0.7)" stroke="rgba(125,211,252,0.25)" strokeWidth="1.2" />
      <rect x="12" y="105" width="356" height="30" fill="rgba(125,211,252,0.09)" />
      <line x1="12" y1="120" x2="368" y2="120" stroke="rgba(125,211,252,0.4)" strokeWidth="1" strokeDasharray="3 5" />

      <rect x="22" y="24" width="118" height="72" rx="5" fill="rgba(6,182,212,0.1)" stroke="rgba(6,182,212,0.55)" strokeWidth="1.2" />
      <text x="32" y="46" className="wingplan__t">Lab 4-118</text>
      <text x="32" y="62" className="wingplan__s">Laser suite</text>
      <text x="32" y="76" className="wingplan__s">Tours start here</text>

      <rect x="150" y="24" width="114" height="72" rx="5" fill="rgba(125,211,252,0.05)" stroke="rgba(125,211,252,0.28)" strokeWidth="1" />
      <text x="160" y="46" className="wingplan__t">Seminar 4-120</text>
      <text x="160" y="62" className="wingplan__s">Group meeting</text>
      <text x="160" y="76" className="wingplan__s">Tue 09:30</text>

      <rect x="274" y="24" width="84" height="72" rx="5" fill="rgba(16,185,129,0.1)" stroke="rgba(16,185,129,0.6)" strokeWidth="1.2" />
      <text x="282" y="46" className="wingplan__t">Office 4-412</text>
      <text x="282" y="62" className="wingplan__s">Office hours</text>
      <text x="282" y="76" className="wingplan__s">Tue &amp; Thu</text>

      <rect x="22" y="144" width="128" height="70" rx="5" fill="rgba(125,211,252,0.05)" stroke="rgba(125,211,252,0.25)" strokeWidth="1" />
      <text x="32" y="166" className="wingplan__t">Lifts &amp; lobby</text>
      <text x="32" y="182" className="wingplan__s">Wing B atrium</text>
      <text x="32" y="196" className="wingplan__s">Enter here</text>

      <rect x="160" y="144" width="198" height="70" rx="5" fill="rgba(125,211,252,0.04)" stroke="rgba(125,211,252,0.2)" strokeWidth="1" />
      <text x="170" y="166" className="wingplan__t">Computation room 4-116</text>
      <text x="170" y="182" className="wingplan__s">12 inverse-design workstations</text>
      <text x="170" y="196" className="wingplan__s">Python · FDTD · adjoint</text>

      <circle cx="190" cy="120" r="4.5" fill="#10B981" />
      <text x="200" y="124" className="wingplan__s">you are here · Wing B, 4F</text>
    </svg>
  );
}

export default function VisitSection() {
  const { openVisit } = useBench();

  return (
    <section className="section section--visit" id="visit" data-nav-section aria-labelledby="visit-title">
      <div className="wrap">
        <header className="section__head">
          <p className="section__kicker">Office hours &amp; lab visits</p>
          <h2 className="section__title" id="visit-title">
            Come by <span className="nowrap">Room 4-412,</span> or walk through the laser suite
          </h2>
          <p className="section__lede">
            Office hours are open to KIPS students without a booking. External visitors, school groups and prospective
            applicants should reserve a slot below.
          </p>
        </header>

        <div className="visit-layout">
          <div className="visit-main">
            <div className="visit-sched">
              <h3 className="block-title">Office hours</h3>
              {HOURS.office.map((h) => (
                <div key={h.day} className="visit-row">
                  <b>{h.day}</b>
                  <span>{h.time}</span>
                  <i>{h.place}</i>
                </div>
              ))}
              <h3 className="block-title block-title--gap">Lab visits</h3>
              {HOURS.tours.map((h) => (
                <div key={h.day} className="visit-row">
                  <b>{h.day}</b>
                  <span>{h.time}</span>
                  <i>{h.place}</i>
                </div>
              ))}
              <ul className="visit-notes">
                {HOURS.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>

            <div className="visit-book">
              <h3 className="block-title">Reserve a slot</h3>
              <p>
                Bookings open a request form. Choose <b>Office hours</b> for a 30-minute conversation,{' '}
                <b>Lab visit</b> for a Friday tour (max six people), or <b>Opening enquiry</b> if you are asking about a
                PhD or postdoc seat.
              </p>
              <div className="visit-book__btns">
                <button type="button" className="btn btn--primary" onClick={() => openVisit('office')} data-testid="book-office">
                  Book office hours
                </button>
                <button type="button" className="btn btn--ghost" onClick={() => openVisit('visit')} data-testid="book-visit">
                  Book a lab visit
                </button>
              </div>
              <dl className="visit-contact">
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                  </dd>
                </div>
                <div>
                  <dt>Department office</dt>
                  <dd>{BRAND.phone}</dd>
                </div>
                <div>
                  <dt>Post</dt>
                  <dd>{BRAND.address}</dd>
                </div>
              </dl>
            </div>
          </div>

          <figure className="visit-plan">
            <WingPlan />
            <figcaption>Research Wing B, 4th floor — offices along the north corridor, labs on the south side.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
