import OfficeHours from '../components/OfficeHours.jsx';
import { img, PHOTOS } from '../lib/data.js';

export const metadata = {
  title: 'Office Hours — Student Advising, Thesis & FAQ',
  description:
    'Book a student advising or thesis slot with Prof. Priya Nair in Room E-204: weekday date validation, weekly slots, a confirmation dialog and answers to the questions asked every term.',
};

export default function OfficeHoursPage() {
  return (
    <>
      <header className="page-head page-head--office">
        <div className="page-head__photo" aria-hidden="true">
          <img src={img('libraryStudy', 2000)} alt="" width={1600} height={1067} fetchPriority="high" />
        </div>
        <div className="page-head__wash" aria-hidden="true" />
        <div className="wrap page-head__inner">
          <p className="kicker kicker--amber">Office hours · Room E-204 · Autumn 2026</p>
          <h1 className="display page-title">Office Hours</h1>
          <p className="page-head__lede">
            Bring the draft, not the slides. Pick a weekly slot and a weekday at least two working days
            ahead — the form checks weekends, institute holidays and the eight-week window before it
            accepts a request.
          </p>
          <div className="page-head__meta">
            <span className="chip">Room E-204</span>
            <span className="chip">Tue–Fri slots</span>
            <span className="chip">Thesis &amp; capstone</span>
            <span className="chip">One working day reply</span>
          </div>
        </div>
      </header>

      <section className="section office-section">
        <div className="wrap">
          <OfficeHours />
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-band__inner">
          <div>
            <p className="kicker kicker--amber">Before you come</p>
            <h2 className="display h2">Put the model through its <em>paces.</em></h2>
          </div>
          <div className="cta-band__actions">
            <a href="/research/economist/prof-nair-econ-nextjs/policy-lab/" className="btn btn--amber">Open the Policy Lab <span aria-hidden="true">→</span></a>
            <a href="/research/economist/prof-nair-econ-nextjs/courses/" className="btn btn--ghost">Flip through the 12 syllabi</a>
          </div>
        </div>
      </section>
    </>
  );
}
