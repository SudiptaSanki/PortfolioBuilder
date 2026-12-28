import { PERSON, VESSELS, GLAZES, PROCESS, FIRING_TIMETABLE, FIRING_LOG, NOTEBOOK, CV, SCHEDULE } from '../data/profile.js';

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

      <section className="fb-sec" aria-labelledby="fb-vessels">
        <h2 id="fb-vessels" className="fb-h2">Vessels on the banding wheel</h2>
        <p className="fb-lead">Six thrown stoneware forms, 2026. On the 3D desk each one spins onto the walnut banding wheel with its own glaze, and opens into a vessel dossier.</p>
        <div className="fb-grid">
          {VESSELS.map((v) => (
            <article key={v.id} className="fb-card" id={v.id}>
              <p className="fb-card-k">{v.form} — {v.korean} — {v.no}</p>
              <h3 className="fb-card-t">{v.name}</h3>
              <p className="fb-card-m">{v.glaze} · {v.cone} · {v.dimensions} · {v.edition}</p>
              <p className="fb-card-p">{v.summary}</p>
              <p className="fb-card-p">{v.detail}</p>
              <dl className="fb-dl">
                {v.specs.map(([k, val]) => (
                  <div key={k}><dt>{k}</dt><dd>{val}</dd></div>
                ))}
              </dl>
              <p className="fb-card-sub">Glaze notes: {v.notes.join(' ')}. Form notes: {v.characters.join('; ')}. {v.date}.</p>
            </article>
          ))}
        </div>
      </section>

      <section className="fb-sec" aria-labelledby="fb-glazes">
        <h2 id="fb-glazes" className="fb-h2">Glaze chemistry &amp; firing log</h2>
        <p className="fb-lead">Twelve test tiles from the board. On the 3D desk, flip the kiln between oxidation and reduction to see each glaze change colour.</p>
        <div className="fb-grid">
          {GLAZES.map((g) => (
            <article key={g.id} className="fb-card">
              <p className="fb-card-k">{g.code} — {g.cone} — {g.atmosphere}</p>
              <h3 className="fb-card-t">{g.name}</h3>
              <p className="fb-card-m">{g.family} · {g.surface}</p>
              <p className="fb-card-p">{g.notes}</p>
              <p className="fb-card-sub">Recipe (parts by weight): {g.recipe.map(([m, p]) => `${m} ${p}`).join(', ')}. {g.firing}.</p>
            </article>
          ))}
        </div>
        <h3 className="fb-card-t">Firing log</h3>
        <ul className="fb-list fb-list--tight">
          {FIRING_LOG.map((l) => (
            <li key={l.date + l.cone}><strong>{l.date}</strong> — {l.cone}, {l.kiln}. {l.load}. {l.result}</li>
          ))}
        </ul>
      </section>

      <section className="fb-sec" aria-labelledby="fb-process">
        <h2 id="fb-process" className="fb-h2">Process, wheel &amp; kiln cycle</h2>
        <div className="fb-grid">
          {PROCESS.map((p) => (
            <article key={p.key} className="fb-card">
              <p className="fb-card-k">{p.items}</p>
              <h3 className="fb-card-t">{p.name}</h3>
              <p className="fb-card-p">{p.detail}</p>
            </article>
          ))}
        </div>
        <h3 className="fb-card-t">Firing timetable</h3>
        <ul className="fb-list fb-list--tight">
          {FIRING_TIMETABLE.map((r) => (
            <li key={r[0] + r[1]}><strong>{r[1]}</strong> — {r[2]}, {r[3]}. {r[4]}. (Stage: {r[0]})</li>
          ))}
        </ul>
      </section>

      <section className="fb-sec" aria-labelledby="fb-notes">
        <h2 id="fb-notes" className="fb-h2">Firing notebook</h2>
        <p className="fb-lead">The three tabs of the cloth-bound notebook: Exhibitions, Stockists and Press.</p>
        {NOTEBOOK.map((n) => (
          <article key={n.key} className="fb-card fb-card--wide">
            <h3 className="fb-card-t">{n.label} — {n.title}</h3>
            <p className="fb-card-p">{n.lead}</p>
            {n.exhibitions && (
              <ul className="fb-list fb-list--tight">
                {n.exhibitions.map((e) => <li key={e.year + e.name}><strong>{e.year} — {e.name}</strong>, {e.place}. {e.work}. {e.note}</li>)}
              </ul>
            )}
            {n.stockists && (
              <ul className="fb-list fb-list--tight">
                {n.stockists.map((s) => <li key={s.name}><strong>{s.name}</strong>, {s.city} — since {s.since}. {s.note}</li>)}
              </ul>
            )}
            {n.press && (
              <ul className="fb-list fb-list--tight">
                {n.press.map((p) => <li key={p.title}><strong>{p.year} — {p.title}</strong>. {p.where}. {p.note}</li>)}
              </ul>
            )}
            {n.note && <p className="fb-card-sub">{n.note}</p>}
          </article>
        ))}
      </section>

      <section className="fb-sec" aria-labelledby="fb-cv">
        <h2 id="fb-cv" className="fb-h2">Ceramicist CV</h2>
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

      <section className="fb-sec" aria-labelledby="fb-schedule">
        <h2 id="fb-schedule" className="fb-h2">{SCHEDULE.title}</h2>
        <p className="fb-lead">{SCHEDULE.note}</p>
        <ul className="fb-list fb-list--tight">
          {SCHEDULE.prices.map((r) => <li key={r[0]}><strong>{r[0]}</strong> — {r[1]}. {r[2]}</li>)}
        </ul>
        <ul className="fb-list fb-list--tight">
          {SCHEDULE.studio.map((r) => <li key={r[0]}><strong>{r[0]}</strong> — {r[1]}, {r[2]}</li>)}
        </ul>
        <ul className="fb-list fb-list--tight">
          {SCHEDULE.firing.map((r) => <li key={r[0]}><strong>{r[0]}</strong> — {r[1]}, {r[2]}</li>)}
        </ul>
        <ul className="fb-list fb-list--tight">
          {SCHEDULE.terms.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </section>

      <section className="fb-sec" aria-labelledby="fb-contact">
        <h2 id="fb-contact" className="fb-h2">Commissions &amp; stockist inquiries</h2>
        <p className="fb-lead">
          Email <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a> with the form, glaze, quantity and timing of your
          commission. Replies within two working days.
        </p>
        <p className="fb-card-sub">On the 3D desk: the stamped packing tag copies the email, opens the printable price &amp; firing schedule and validates an inquiry form with a {PERSON.receiptPrefix}-#### receipt.</p>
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
          Text version — the 3D glaze workbench needs WebGL. <a href="./">Open the interactive workbench</a>
        </p>
        <FullText />
      </div>
    </main>
  );
}
