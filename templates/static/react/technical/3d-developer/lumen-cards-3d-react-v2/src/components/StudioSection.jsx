import { STUDIO, TIMELINE, EXHIBITIONS, PRESS } from '../data/content.js';

export default function StudioSection() {
  return (
    <section id="studio" className="section" data-section="studio">
      <div className="wrap">
        <div className="sec-head">
          <h2>Studio archive and press</h2>
          <p className="lede">
            Who prints the editions, where the press stands, and what the studio has shown since it opened in{' '}
            {STUDIO.founded}.
          </p>
        </div>

        <div className="studio-top">
          <div className="studio-bio">
            <h3>The founder</h3>
            {STUDIO.bio.map((p) => (
              <p key={p.slice(0, 22)} className="studio-p">
                {p}
              </p>
            ))}
            <p className="studio-sign">
              <span className="studio-sign-name">{STUDIO.founder}</span>
              <span className="mono studio-sign-role">Founder and master printer</span>
            </p>
          </div>

          <aside className="panel studio-visit" aria-label="Visiting the studio">
            <h3>Visit the studio</h3>
            <dl className="hours-list">
              {STUDIO.hours.map(([days, time]) => (
                <div key={days}>
                  <dt>{days}</dt>
                  <dd>{time}</dd>
                </div>
              ))}
            </dl>
            <p className="studio-address">
              {STUDIO.address[0]}
              <br />
              {STUDIO.address[1]}
            </p>
            <p className="studio-visit-note">{STUDIO.viewing}</p>
            <a className="btn btn-ghost studio-mail" href={`mailto:${STUDIO.email}?subject=Studio%20viewing%20request`}>
              Book a viewing
            </a>
          </aside>
        </div>

        <div className="studio-two">
          <div>
            <h3 className="sub-head">Edition timeline</h3>
            <ol className="timeline">
              {TIMELINE.map(([year, text]) => (
                <li key={year}>
                  <span className="mono timeline-year">{year}</span>
                  <span className="timeline-text">{text}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="sub-head">Exhibitions</h3>
            <ul className="exhibitions">
              {EXHIBITIONS.map(([year, title, venue, city]) => (
                <li key={`${year}-${title}`}>
                  <span className="mono ex-year">{year}</span>
                  <span className="ex-main">
                    <strong>{title}</strong>
                    <span>
                      {venue}, {city}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="press-row">
          {PRESS.map((p) => (
            <blockquote key={p.source} className="press-quote">
              <p>“{p.quote}”</p>
              <footer className="mono">
                {p.source}, {p.date}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
