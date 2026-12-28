import { PERSON, RECIPES, EVENTS, PRESS, JOURNAL, SAMPLE_MENU, RESERVE, FALLBACK_NOTE } from '../data/content.js';

function Sections({ interactive }) {
  return (
    <>
      <section aria-labelledby="sr-recipes">
        <h2 id="sr-recipes">Recipes in the brass tin</h2>
        <ol>
          {RECIPES.map((r) => (
            <li key={r.id}>
              <h3>
                {r.no} — {r.name} ({r.kind}, {r.season})
              </h3>
              <p>{r.note}</p>
              <p>{r.story}</p>
              <p>Pairs with: {r.pairing}. {r.prep}. {r.serves}. {r.course}.</p>
              <ul>
                {r.ingredients.map((it) => (
                  <li key={it.t}>
                    {it.q} {it.t}
                  </li>
                ))}
              </ul>
              <ol>
                {r.method.map((m) => (
                  <li key={m.slice(0, 30)}>{m}</li>
                ))}
              </ol>
              <p>Ferment note: {r.ferment}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="sr-cal">
        <h2 id="sr-cal">Pop-up calendar, winter and spring 2027</h2>
        <ul>
          {EVENTS.map((ev) => (
            <li key={ev.id}>
              {ev.weekday} {ev.day} {ev.month} {ev.year} — {ev.title}, {ev.venue}, {ev.city}. {ev.note} ({ev.status})
            </li>
          ))}
        </ul>
        <h3>In the press</h3>
        <ul>
          {PRESS.map((p) => (
            <li key={p.source}>
              “{p.quote}” — {p.source}, {p.year}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="sr-journal">
        <h2 id="sr-journal">Pantry notes — {JOURNAL.left.title}</h2>
        <p>{JOURNAL.left.kicker}</p>
        {JOURNAL.left.paragraphs.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
        <p>{JOURNAL.left.margin} — {JOURNAL.left.sign}</p>
        <h3>{JOURNAL.right.title}</h3>
        <ul>
          {JOURNAL.right.rows.map((row) => (
            <li key={row.name}>
              {row.name}: {row.detail}. {row.ready}.
            </li>
          ))}
        </ul>
        <p>{JOURNAL.right.note}</p>
      </section>

      <section aria-labelledby="sr-reserve">
        <h2 id="sr-reserve">Book a table or private dining</h2>
        <p>{RESERVE.blurb}</p>
        <p>
          Email: <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
        </p>
        <ul>
          <li>Counter tastings: Friday and Saturday evenings, 19:30</li>
          <li>Private dining: the whole room, 8–24 guests</li>
          <li>Every request is answered personally within one working day</li>
        </ul>
        <h3>Sample menu — {SAMPLE_MENU.title} ({SAMPLE_MENU.subtitle})</h3>
        <p>{SAMPLE_MENU.venue}</p>
        <ol>
          {SAMPLE_MENU.courses.map((c) => (
            <li key={c.n}>
              {c.n}: {c.name}
            </li>
          ))}
        </ol>
        <p>{SAMPLE_MENU.price}. {SAMPLE_MENU.note}</p>
      </section>
    </>
  );
}

// Screen-reader mirror of everything on the counter (always present in WebGL mode).
export function SrContent() {
  return (
    <div className="sr-only" data-sr-content>
      <h2>Matteo Ferretti — chef’s recipe counter desk</h2>
      <p>
        {PERSON.name}, {PERSON.role}, {PERSON.base}. Everything on the interactive counter is written out below.
      </p>
      <Sections interactive={false} />
    </div>
  );
}

// Full visible page when WebGL is unavailable.
export default function FallbackPage() {
  return (
    <main className="fallback-page" data-fallback>
      <header className="fb-head">
        <p className="fb-kicker">Matteo Ferretti — {PERSON.role}</p>
        <h1>Chef’s recipe counter desk</h1>
        <p className="fb-note">{FALLBACK_NOTE.webgl}</p>
      </header>
      <div className="fb-body">
        <Sections interactive />
      </div>
      <footer className="fb-foot">
        <p>
          {PERSON.name} · {PERSON.venue} · <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
        </p>
      </footer>
    </main>
  );
}
