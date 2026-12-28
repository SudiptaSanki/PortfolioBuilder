import { PERSON, WORKS, BLUEPRINTS, PRACTICE_SHEETS, TOOLS, CV } from '../data/profile.js';

function FullText() {
  return (
    <>
      <header className="fb-head">
        <p className="fb-kicker">{PERSON.studio} — {PERSON.base} — {PERSON.ref}</p>
        <h1 className="fb-title">{PERSON.name}</h1>
        <p className="fb-role">{PERSON.role}</p>
        <p className="fb-intro">{PERSON.intro}</p>
        <p className="fb-contact-line">
          <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
          <span>{PERSON.tagline}</span>
        </p>
      </header>

      <section className="fb-sec" aria-labelledby="fb-works">
        <h2 id="fb-works" className="fb-h2">Selected buildings</h2>
        <p className="fb-lead">Six works, 2020 — 2025. On the 3D desk each one has its own foam-and-timber massing model.</p>
        <div className="fb-grid">
          {WORKS.map((w) => (
            <article key={w.id} className="fb-card" id={w.id}>
              <p className="fb-card-k">{w.kind} — {w.place}</p>
              <h3 className="fb-card-t">{w.title}</h3>
              <p className="fb-card-m">{w.year} · {w.area.toLocaleString('en-US')} m² · {w.status}</p>
              <p className="fb-card-p">{w.summary}</p>
              <dl className="fb-dl">
                {w.specs.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
              <p className="fb-card-sub">Deliverables: {w.deliverables.join(', ')}.</p>
            </article>
          ))}
        </div>
      </section>

      <section className="fb-sec" aria-labelledby="fb-blue">
        <h2 id="fb-blue" className="fb-h2">Blueprints on the desk</h2>
        <p className="fb-lead">Three rolled drawings of the Kamo Timber Library unroll on click.</p>
        <ul className="fb-list">
          {BLUEPRINTS.map((b) => (
            <li key={b.key}>
              <strong>{b.drawing} — {b.title} ({b.scale})</strong>
              <span>{b.subject}, {b.stage}. {b.note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="fb-sec" aria-labelledby="fb-practice">
        <h2 id="fb-practice" className="fb-h2">Practice &amp; awards</h2>
        {PRACTICE_SHEETS.map((s) => (
          <article key={s.key} className="fb-card fb-card--wide">
            <h3 className="fb-card-t">{s.label} — {s.title}</h3>
            <p className="fb-card-p">{s.lead}</p>
            {s.steps && (
              <ol className="fb-steps">
                {s.steps.map((st) => <li key={st.k}><strong>{st.name}.</strong> {st.text}</li>)}
              </ol>
            )}
            {s.facts && (
              <dl className="fb-dl">
                {s.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
            )}
            {s.awards && (
              <ul className="fb-list fb-list--tight">
                {s.awards.map((a) => <li key={a.year + a.name}><strong>{a.year}</strong> {a.name} — {a.work}</li>)}
              </ul>
            )}
            {s.exhibitions && (
              <ul className="fb-list fb-list--tight">
                {s.exhibitions.map((e) => <li key={e.year + e.name}><strong>{e.year}</strong> {e.name}, {e.place}. {e.note}</li>)}
              </ul>
            )}
            {s.note && <p className="fb-card-sub">{s.note}</p>}
          </article>
        ))}
      </section>

      <section className="fb-sec" aria-labelledby="fb-tools">
        <h2 id="fb-tools" className="fb-h2">Specs &amp; tools</h2>
        <div className="fb-grid fb-grid--2">
          {TOOLS.map((t) => (
            <article key={t.key} className="fb-card">
              <h3 className="fb-card-t">{t.name}</h3>
              <p className="fb-card-p">{t.items.join(' · ')}</p>
              <p className="fb-card-sub">{t.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="fb-sec" aria-labelledby="fb-cv">
        <h2 id="fb-cv" className="fb-h2">Studio CV</h2>
        <p className="fb-card-p">{CV.summary}</p>
        <ul className="fb-list fb-list--tight">
          {CV.experience.map((e) => <li key={e.role}><strong>{e.years}</strong> {e.role}, {e.place}. {e.note}</li>)}
        </ul>
        <ul className="fb-list fb-list--tight">
          {CV.education.map((e) => <li key={e.name}><strong>{e.years}</strong> {e.name}. {e.note}</li>)}
        </ul>
        <p className="fb-card-sub">{CV.registration} {CV.teaching}</p>
      </section>

      <section className="fb-sec" aria-labelledby="fb-contact">
        <h2 id="fb-contact" className="fb-h2">Contact</h2>
        <p className="fb-lead">
          Email <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a> with the place, rough size and timing of your project. Replies within two working days.
        </p>
        <p className="fb-card-sub">On the 3D desk: the redline card copies the email, opens the printable studio CV and validates an inquiry form with a {PERSON.receiptPrefix}-#### receipt.</p>
      </section>
    </>
  );
}

export default function AccessiblePortfolio({ mode }) {
  if (mode === 'sr') {
    return (
      <div className="sr-only" id="accessible-portfolio">
        <FullText />
      </div>
    );
  }
  return (
    <main className="fallback-page" id="accessible-portfolio">
      <div className="fb-wrap">
        <p className="fb-note">
          Text version — the 3D drafting desk needs WebGL. <a href="./">Open the interactive desk</a>
        </p>
        <FullText />
      </div>
    </main>
  );
}
