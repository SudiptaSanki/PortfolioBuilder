import HeroStage from './components/HeroStage.jsx';
import VoronoiCompare from './components/VoronoiCompare.jsx';
import SeminarLedger from './components/SeminarLedger.jsx';
import { img, PHOTOS, TICKER, STATS, BRIEFS, TRAININGS, BRAND } from './lib/data.js';

export const metadata = {
  title: 'Prof. Priya Nair — NAIR · ECON | Econometrics, Macroeconomics & Urban Policy',
  description:
    'The semester hub of Prof. Priya Nair (KIPE, Pune): a 4-plane 3D stage, a rent-freeze vs land-value-capture compare, policy briefs, the seminar ledger, and doors into Courses, the Policy Lab and Office Hours.',
};

export default function HomePage() {
  return (
    <>
      <HeroStage />

      <div className="ticker" aria-label="Indicator tape">
        <div className="ticker__track">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span className="ticker__item" key={`${t}-${i}`} aria-hidden={i >= TICKER.length ? 'true' : undefined}>
              {t}<i aria-hidden="true">◆</i>
            </span>
          ))}
        </div>
      </div>

      <section className="section statement" id="statement">
        <div className="wrap statement__grid">
          <div className="statement__lede">
            <p className="kicker kicker--amber">The premise</p>
            <h2 className="display h2">
              A model is only as good as the question it was <em>asked.</em>
            </h2>
            <p className="body-lg">
              This term’s question is incidence. When the city taxes a rent, a litre of fuel or a
              tonne of carbon, the statute names one payer and the market chooses another. The twelve
              modules below, the Policy Lab on this site and the seminar series are all built around
              finding out which one it is — before writing a single line of advice.
            </p>
            <div className="statement__sig">
              <span className="statement__sig-line" aria-hidden="true" />
              <div>
                <strong>Prof. Priya Nair</strong>
                <span>Chair, Urban &amp; Public Economics · {BRAND.school}</span>
              </div>
            </div>
          </div>

          <ol className="stats" aria-label="Teaching in numbers">
            {STATS.map((s) => (
              <li className="stat" key={s.k}>
                <span className="stat__v">{s.v}</span>
                <span className="stat__k">{s.k}</span>
                <span className="stat__d">{s.d}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section compare" id="compare">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker kicker--emerald">Policy compare · Voronoi crack seam</p>
              <h2 className="display h2">From rent freeze to <em>land-value capture</em></h2>
            </div>
            <p className="section-head__aside">
              Two wards, two tools. Slide the seam from the 2024 rent cap to the 2027 land-value
              capture levy and watch vacancy, the advertised rent index, housing starts and secure
              tenure move together. Figures are illustrative teaching values.
            </p>
          </div>
          <VoronoiCompare />
          <p className="compare__note">
            <span className="mono">METHOD NOTE</span> Read the readout as a rider on the canvas, not a
            forecast: the point is to see the direction of incidence, then defend it on the Policy Lab
            bench.
          </p>
        </div>
      </section>

      <section className="section briefs" id="briefs">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker kicker--amber">Policy briefs</p>
              <h2 className="display h2">Three memos from the <em>field.</em></h2>
            </div>
            <a className="link-arrow" href="/research/economist/prof-nair-econ-nextjs/policy-lab/">Take the numbers to the lab <span aria-hidden="true">→</span></a>
          </div>

          <div className="brief-grid">
            {BRIEFS.map((b, i) => (
              <article className={`brief card-${i}`} key={b.title}>
                <a href={b.to} className="brief__photo" aria-label={`${b.title} — ${b.cta}`}>
                  <img
                    src={img(b.photo, 1200)}
                    alt={PHOTOS[b.photo].alt}
                    width={1200}
                    height={Math.round(1200 * (PHOTOS[b.photo].h / PHOTOS[b.photo].w))}
                    loading="lazy"
                  />
                  <span className="brief__tag">{b.tag}</span>
                </a>
                <div className="brief__body">
                  <p className="brief__meta">{b.date} · {b.read} read</p>
                  <h3 className="brief__title">{b.title}</h3>
                  <p className="brief__standfirst">{b.standfirst}</p>
                  <a href={b.to} className="link-arrow link-arrow--sm">{b.cta} <span aria-hidden="true">→</span></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section method" id="method">
        <div className="wrap method__grid">
          <div className="method__text">
            <p className="kicker kicker--emerald">Method</p>
            <h2 className="display h2">Identify. Estimate. <em>Advise.</em></h2>
            <p className="body-lg">
              Three verbs, in that order, every week of the term. Students who skip the first one
              get a regression that looks significant and a memo that gets someone fired.
            </p>
            <ol className="method__steps">
              {TRAININGS.map((t) => (
                <li key={t.n}>
                  <span className="method__n">{t.n}</span>
                  <div>
                    <h3>{t.title}</h3>
                    <p>{t.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="method__plates" aria-hidden="true">
            <figure className="plate-card plate-card--a">
              <img src={img('lectureWalk', 1200)} alt="" width={1400} height={934} loading="lazy" />
            </figure>
            <figure className="plate-card plate-card--b">
              <img src={img('libraryStudy', 1000)} alt="" width={1000} height={667} loading="lazy" />
            </figure>
            <figure className="plate-card plate-card--c">
              <img src={img('campusDome', 1000)} alt="" width={1000} height={667} loading="lazy" />
            </figure>
            <span className="method__stamp mono">KIPE · E-204<br />AUTUMN 2026</span>
          </div>
        </div>
      </section>

      <section className="section seminars" id="seminars">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker kicker--amber">Seminar ledger · Autumn 2026 → Winter 2027</p>
              <h2 className="display h2">Monday at 17:30, <em>Hall E-102.</em></h2>
            </div>
            <p className="section-head__aside">
              Six evenings, six working papers, one reading before each. Open a row for the abstract
              and the reading list.
            </p>
          </div>
          <SeminarLedger />
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-band__inner">
          <div>
            <p className="kicker kicker--amber">Next step</p>
            <h2 className="display h2">Bring your question to <em>Room E-204.</em></h2>
          </div>
          <div className="cta-band__actions">
            <a href="/research/economist/prof-nair-econ-nextjs/office-hours/" className="btn btn--amber">Book an advising slot <span aria-hidden="true">→</span></a>
            <a href="/research/economist/prof-nair-econ-nextjs/courses/" className="btn btn--ghost">Browse the 12 modules</a>
          </div>
        </div>
      </section>
    </>
  );
}
