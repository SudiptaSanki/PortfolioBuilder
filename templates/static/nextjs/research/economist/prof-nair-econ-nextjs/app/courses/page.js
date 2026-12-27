import CoursesExplorer from '../components/CoursesExplorer.jsx';
import { img, PHOTOS, COURSES } from '../lib/data.js';

export const metadata = {
  title: 'Courses — 12 modules in Macroeconomics, Econometrics & Urban Policy',
  description:
    'Twelve filterable modules across three tracks with 3D flip syllabus cards: ECON 201 to ECON 410, teaching slots, assessment weights and prerequisites.',
};

const ASSESS = [
  { k: 'Problem sets & labs', v: '30%', d: 'Weekly, marked for reasoning, not the answer.' },
  { k: 'Policy memo or field audit', v: '30%', d: 'Two pages a commissioner would read — in the lift.' },
  { k: 'Final examination', v: '40%', d: 'Open notes. Closed phones. Applied questions only.' },
];

export default function CoursesPage() {
  return (
    <>
      <header className="page-head page-head--courses">
        <div className="page-head__photo" aria-hidden="true">
          <img src={img('libraryGothic', 2000)} alt="" width={1600} height={1067} fetchPriority="high" />
        </div>
        <div className="page-head__wash" aria-hidden="true" />
        <div className="wrap page-head__inner">
          <p className="kicker kicker--amber">Prospectus 2026–27 · 12 modules · 3 tracks</p>
          <h1 className="display page-title">Courses</h1>
          <p className="page-head__lede">
            Three tracks — macroeconomics, econometrics and urban policy — pointed at one question:
            <em> who pays?</em> Filter by track or level, search by keyword, and flip any card for the
            week-by-week syllabus.
          </p>
          <div className="page-head__meta">
            <span className="chip">12 modules</span>
            <span className="chip">4 per track</span>
            <span className="chip">Foundation → Advanced</span>
            <span className="chip">Data Studio E-11</span>
          </div>
        </div>
      </header>

      <section className="section courses-section">
        <div className="wrap">
          <CoursesExplorer />
        </div>
      </section>

      <section className="section assess">
        <div className="wrap assess__grid">
          <div>
            <p className="kicker kicker--emerald">How every module is marked</p>
            <h2 className="display h2">Grades follow the <em>argument.</em></h2>
            <p className="body-lg">
              Weights shift a little between modules — the flip cards show each one. The spine is the
              same: weekly reasoning, one two-page brief written for a real reader, and a final that
              only asks applied questions.
            </p>
            <p className="assess__note mono">
              {COURSES.length} modules · 4 credits unless noted · cross-listed with Public Policy &amp; Data Science
            </p>
          </div>
          <ul className="assess__list">
            {ASSESS.map((a) => (
              <li key={a.k}>
                <span className="assess__v">{a.v}</span>
                <div>
                  <strong>{a.k}</strong>
                  <p>{a.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-band__inner">
          <div>
            <p className="kicker kicker--amber">Try before you enrol</p>
            <h2 className="display h2">Put the syllabus to <em>work.</em></h2>
          </div>
          <div className="cta-band__actions">
            <a href="/research/economist/prof-nair-econ-nextjs/policy-lab/" className="btn btn--amber">Open the Policy Lab <span aria-hidden="true">→</span></a>
            <a href="/research/economist/prof-nair-econ-nextjs/office-hours/" className="btn btn--ghost">Ask about a module</a>
          </div>
        </div>
      </section>
    </>
  );
}
