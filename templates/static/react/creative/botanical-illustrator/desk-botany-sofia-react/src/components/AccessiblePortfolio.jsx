import { PERSON, SPECIMENS, EXPEDITIONS, GRANTS, NOTES, CV } from '../data/profile.js';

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

      <section className="fb-sec" aria-labelledby="fb-specimens">
        <h2 id="fb-specimens" className="fb-h2">Specimen sheets in the press</h2>
        <p className="fb-lead">Six mounted sheets, 2024. On the 3D desk each one lifts out of the slatted oak plant press with its own dossier.</p>
        <div className="fb-grid">
          {SPECIMENS.map((s) => (
            <article key={s.id} className="fb-card" id={s.id}>
              <p className="fb-card-k">{s.family} — {s.province}</p>
              <h3 className="fb-card-t"><i>{s.latin}</i> {s.authority}</h3>
              <p className="fb-card-m">{s.common} ({s.swedish}) · {s.no} · {s.date} · {s.elevation}</p>
              <p className="fb-card-p">{s.summary}</p>
              <p className="fb-card-p">{s.detail}</p>
              <dl className="fb-dl">
                {s.specs.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
              <p className="fb-card-sub">Field characters: {s.characters.join('; ')}. {s.status}. {s.duplicate}.</p>
            </article>
          ))}
        </div>
      </section>

      <section className="fb-sec" aria-labelledby="fb-field">
        <h2 id="fb-field" className="fb-h2">Field expeditions &amp; grants</h2>
        <p className="fb-lead">Four survey seasons, each kept in its own labelled seed jar on the tray.</p>
        <div className="fb-grid">
          {EXPEDITIONS.map((ex) => (
            <article key={ex.key} className="fb-card">
              <p className="fb-card-k">{ex.year} — {ex.place}</p>
              <h3 className="fb-card-t">{ex.title}</h3>
              <p className="fb-card-m">{ex.days} · {ex.count} · jar: {ex.jarLabel}</p>
              <p className="fb-card-p">{ex.note}</p>
              <p className="fb-card-sub">{ex.detail}</p>
            </article>
          ))}
        </div>
        <h3 className="fb-card-t">Grants &amp; support</h3>
        <ul className="fb-list fb-list--tight">
          {GRANTS.map((g) => (
            <li key={g.year + g.name}><strong>{g.year}</strong> {g.name}, {g.body} — {g.sum}. {g.use}</li>
          ))}
        </ul>
      </section>

      <section className="fb-sec" aria-labelledby="fb-notes">
        <h2 id="fb-notes" className="fb-h2">Field notes</h2>
        <p className="fb-lead">The three tabs of the linen field notebook: Method, Sketch Plates and Publications.</p>
        {NOTES.map((n) => (
          <article key={n.key} className="fb-card fb-card--wide">
            <h3 className="fb-card-t">{n.label} — {n.title}</h3>
            <p className="fb-card-p">{n.lead}</p>
            {n.steps && (
              <ol className="fb-steps">
                {n.steps.map((st) => <li key={st.k}><strong>{st.name}.</strong> {st.text}</li>)}
              </ol>
            )}
            {n.plates && (
              <ul className="fb-list fb-list--tight">
                {n.plates.map((pl) => <li key={pl.no}><strong>{pl.no} — {pl.title}</strong>. {pl.medium}. {pl.note}</li>)}
              </ul>
            )}
            {n.pubs && (
              <ul className="fb-list fb-list--tight">
                {n.pubs.map((p) => <li key={p.title}><strong>{p.year} — {p.title}</strong>. {p.where}. {p.note}</li>)}
              </ul>
            )}
            {n.note && <p className="fb-card-sub">{n.note}</p>}
          </article>
        ))}
      </section>

      <section className="fb-sec" aria-labelledby="fb-cv">
        <h2 id="fb-cv" className="fb-h2">Botanist &amp; illustrator CV</h2>
        <p className="fb-card-p">{CV.summary}</p>
        <ul className="fb-list fb-list--tight">
          {CV.experience.map((e) => <li key={e.role}><strong>{e.years}</strong> {e.role}, {e.place}. {e.note}</li>)}
        </ul>
        <ul className="fb-list fb-list--tight">
          {CV.education.map((e) => <li key={e.name}><strong>{e.years}</strong> {e.name}. {e.note}</li>)}
        </ul>
        <p className="fb-card-sub">{CV.registration} {CV.teaching}</p>
        <ul className="fb-list fb-list--tight">
          {CV.awards.map((a) => <li key={a}>{a}</li>)}
        </ul>
      </section>

      <section className="fb-sec" aria-labelledby="fb-contact">
        <h2 id="fb-contact" className="fb-h2">Collaborations &amp; commissions</h2>
        <p className="fb-lead">
          Email <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a> with the plant or place, plate size and timing of your commission. Replies within two working days.
        </p>
        <p className="fb-card-sub">On the 3D desk: the brass herbarium tag copies the email, opens the printable studio CV and validates a commission form with a {PERSON.receiptPrefix}-#### receipt.</p>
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
          Text version — the 3D herbarium desk needs WebGL. <a href="./">Open the interactive desk</a>
        </p>
        <FullText />
      </div>
    </main>
  );
}
