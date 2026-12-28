import { STATS, LEADERS, TEAM_NOTE, PROCESS, AWARDS, PRESS, SECTORS_SERVED } from '../data/studio';
import { useInView } from '../hooks/useInView';
import SheetMeta from './SheetMeta';

export default function Studio() {
  const [wrapRef, inView] = useInView({ threshold: 0.06, rootMargin: '0px 0px -6% 0px' });

  return (
    <section id="studio" className="section section--studio" aria-labelledby="studio-title">
      <SheetMeta sheet="SHEET A-03" title="Studio, process & recognition" note="NANTES · SINCE 2016 · 9 PEOPLE" />
      <div className={`wrap studio${inView ? ' is-in' : ''}`} ref={wrapRef}>
        <header className="sec-head">
          <p className="sec-kicker">
            <span>03</span> Studio
          </p>
          <div className="sec-head__row">
            <h2 id="studio-title" className="sec-title">
              A small studio
              <br />
              that <em>draws first.</em>
            </h2>
            <div className="hand-anno sec-head__note sec-head__note--studio" aria-hidden="true">
              <span>every junction at 1:1</span>
              <svg viewBox="0 0 96 40">
                <path pathLength="1" d="M6 8C28 6 56 14 84 32M84 32l-13-2M84 32l-2-12" />
              </svg>
            </div>
          </div>
        </header>

        <div className="studio__top">
          <div className="studio__statement">
            <p className="studio__lead">
              Atelier Plume is nine people on the Quai Turenne in Nantes. We take on six to eight commissions a year,
              which is enough to keep every drawing in the hands of the people who signed it.
            </p>
            <p>
              The studio started in 2016 with a single gallery fit-out across the river in Rezé and a borrowed plan
              chest. Most of our work now is exhibition space: tasting halls, heritage galleries, touring shows, and the
              odd public room attached to a station or a science centre.
            </p>
            <p>
              A model maker is in three days a week, and our junction library holds 1,400 details drawn at full size. It
              saves arguments on site. Fabricators also price our packages a little lower, because there is nothing left
              to guess.
            </p>
            <ul className="studio__sectors" aria-label="Sectors we build for">
              {SECTORS_SERVED.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="studio__teamnote">{TEAM_NOTE}</p>
          </div>

          <aside className="leaders" aria-label="Studio leadership">
            <p className="leaders__head">
              <span>LEADERSHIP</span>
              <span>3 OF 9</span>
            </p>
            <ul className="leaders__list">
              {LEADERS.map((p) => (
                <li key={p.name} className="leader">
                  <span className="leader__mono" aria-hidden="true">
                    {p.initials}
                  </span>
                  <div className="leader__body">
                    <h3>{p.name}</h3>
                    <p className="leader__role">{p.role}</p>
                    <p className="leader__bio">{p.bio}</p>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <dl className="stats" aria-label="Studio figures">
          {STATS.map((s) => (
            <div key={s.label} className="stat">
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>

        <div className="process">
          <header className="process__head">
            <h3>
              How a commission <em>runs</em>
            </h3>
            <p>
              Two or three projects run at once. The fee is fixed at the end of phase 02, once the scope is fully drawn.
            </p>
          </header>
          <ol className="process__rail">
            {PROCESS.map((p) => (
              <li key={p.no} className="process__step">
                <span className="process__no">{p.no}</span>
                <h4>{p.name}</h4>
                <p className="process__time">{p.time}</p>
                <p className="process__text">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="recog">
          <div className="recog__col">
            <h3 className="recog__head">
              <span>Recognition</span>
              <span>2023 — 2025</span>
            </h3>
            <ul className="awards">
              {AWARDS.map((a) => (
                <li key={a.title}>
                  <span className="awards__year">{a.year}</span>
                  <span className="awards__text">
                    <b>{a.title}</b>
                    <em>{a.project}</em>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="recog__col recog__col--press">
            <h3 className="recog__head">
              <span>In print</span>
              <span>Selected lines</span>
            </h3>
            <ul className="press">
              {PRESS.map((p) => (
                <li key={p.source}>
                  <blockquote>“{p.quote}”</blockquote>
                  <cite>
                    — {p.source}, {p.year}
                  </cite>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
