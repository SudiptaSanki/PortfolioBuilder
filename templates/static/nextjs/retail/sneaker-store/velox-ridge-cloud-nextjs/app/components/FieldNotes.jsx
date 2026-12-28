import { buildContourLines } from '../lib/shoeData';
import { FIELD_NOTES } from '../lib/content';

function Glyph({ seed }) {
  const paths = buildContourLines(seed, 180, 96, 7);
  return (
    <svg className="note-glyph" viewBox="0 0 180 96" aria-hidden="true" focusable="false">
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

export default function FieldNotes() {
  return (
    <section id="field-notes" className="section field-notes">
      <div className="section-inner">
        <header className="section-head">
          <h2>What the testers wrote back.</h2>
          <p>Three runners, one prototype batch, and the terrain they gave it to before anyone signed off on it.</p>
        </header>

        <div className="notes-grid">
          {FIELD_NOTES.map((n) => (
            <article key={n.id} className="note">
              <Glyph seed={n.seed} />
              <p className="note-place">{n.place}</p>
              <h3 className="note-terrain">{n.terrain}</h3>
              <p className="note-body">{n.body}</p>
              <p className="note-after">{n.afterthought}</p>
              <dl className="note-stats">
                {n.stats.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="note-runner">Tested by {n.runner}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
