import { PERSON, SWATCHES, PROCESS, ATELIER, FITTING, GUIDE, FALLBACK_NOTE } from '../data/content.js';

function Sections() {
  return (
    <>
      <section aria-labelledby="sr-cloths">
        <h2 id="sr-cloths">Cloths in the swatch book</h2>
        <ol>
          {SWATCHES.map((sw) => (
            <li key={sw.id}>
              <h3>
                {sw.no} — {sw.title} ({sw.kind}) · {sw.cloth}
              </h3>
              <p>{sw.note}</p>
              <p>{sw.story}</p>
              <p>
                Cloth: {sw.cloth} — {sw.mill}, {sw.millPlace}. {sw.weight} g/m², {sw.weave}, {sw.comp}. {sw.hand}
              </p>
              <p>Silhouette: {sw.silhouette}</p>
              <ul>
                {sw.cut.map((c) => (
                  <li key={c.t}>
                    <strong>{c.t}</strong>: {c.d}
                  </li>
                ))}
              </ul>
              <p>Fittings: {sw.fittingNote} Lead time {sw.lead}. Guide price {sw.guide}.</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="sr-process">
        <h2 id="sr-process">{PROCESS.title}</h2>
        <p>{PROCESS.lede}</p>
        <ol>
          {PROCESS.steps.map((st) => (
            <li key={st.t}>
              <strong>{st.t}</strong> ({st.time}): {st.d}
            </li>
          ))}
        </ol>
        <h3>The three fittings</h3>
        <ul>
          {PROCESS.fittings.map((f) => (
            <li key={f.t}>
              <strong>{f.t}</strong> ({f.when}): {f.d}
            </li>
          ))}
        </ul>
        <h3>House rules</h3>
        <ul>
          {PROCESS.rules.map((r) => (
            <li key={r.slice(0, 20)}>{r}</li>
          ))}
        </ul>
        <p>{PROCESS.note}</p>
      </section>

      <section aria-labelledby="sr-atelier">
        <h2 id="sr-atelier">Atelier history — {ATELIER.title}</h2>
        <p>{ATELIER.lede}</p>
        {ATELIER.story.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
        <p>{ATELIER.sign}</p>
        <h3>The house, year by year</h3>
        <ul>
          {ATELIER.timeline.map((t) => (
            <li key={t.y}>
              {t.y} — {t.t}: {t.d}
            </li>
          ))}
        </ul>
        <h3>In the press</h3>
        <ul>
          {ATELIER.press.map((p) => (
            <li key={p.source}>
              “{p.quote}” — {p.source}, {p.year}
            </li>
          ))}
        </ul>
        <p>
          Visiting: {ATELIER.visit.address}. {ATELIER.visit.hours}. {ATELIER.visit.note}
        </p>
      </section>

      <section aria-labelledby="sr-fitting">
        <h2 id="sr-fitting">Book a fitting</h2>
        <p>{FITTING.blurb}</p>
        <p>
          Email: <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
        </p>
        <ul>
          {FITTING.facts.map((t) => (
            <li key={t.slice(0, 18)}>{t}</li>
          ))}
        </ul>
        <h3>Commissions</h3>
        <ul>
          {FITTING.commissions.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <h3>{GUIDE.title}</h3>
        <p>{GUIDE.lede}</p>
        <ul>
          {GUIDE.rows.map((r) => (
            <li key={r.garment}>
              {r.garment} — {r.cloth}, {r.fittings} fittings, {r.lead}, from {r.from}
            </li>
          ))}
        </ul>
        <h3>{GUIDE.measuresTitle}</h3>
        <p>{GUIDE.measures.join(', ')}.</p>
        <h3>{GUIDE.includedTitle}</h3>
        <ul>
          {GUIDE.included.map((m) => (
            <li key={m.slice(0, 18)}>{m}</li>
          ))}
        </ul>
        <p>{GUIDE.note}</p>
        <p>
          {PERSON.address} · {PERSON.email}
        </p>
      </section>
    </>
  );
}

// Screen-reader mirror of everything on the table (always present in WebGL mode).
export function SrContent() {
  return (
    <div className="sr-only" data-sr-content>
      <h2>Henri Delacroix — bespoke tailor’s cutting table</h2>
      <p>
        {PERSON.name}, {PERSON.role}, {PERSON.base}. Everything on the interactive cutting table is written out below.
      </p>
      <Sections />
    </div>
  );
}

// Full visible page when WebGL is unavailable.
export default function FallbackPage() {
  return (
    <main className="fallback-page" data-fallback>
      <header className="fb-head">
        <p className="fb-kicker">Henri Delacroix — {PERSON.role}, Lyon</p>
        <h1>Bespoke tailor’s cutting table</h1>
        <p className="fb-note">{FALLBACK_NOTE.webgl}</p>
      </header>
      <div className="fb-body">
        <Sections />
      </div>
      <footer className="fb-foot">
        <p>
          {PERSON.name} · {PERSON.address} · <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
        </p>
      </footer>
    </main>
  );
}
