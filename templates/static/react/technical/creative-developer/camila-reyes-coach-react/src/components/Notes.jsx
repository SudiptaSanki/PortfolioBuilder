import { NOTES } from '../data/content.js';

export default function Notes({ onOpen }) {
  return (
    <section className="section" id="notes" aria-labelledby="notes-title">
      <div className="section__inner">
        <div className="sec-head" data-reveal>
          <div>
            <span className="eyebrow">Client Notes</span>
            <h2 className="sec-head__title" id="notes-title">
              Notes from the <em>work</em>
            </h2>
          </div>
          <p className="sec-head__intro">
            Short pieces I send to clients between sessions — about the parts of leading that are
            easier to name once someone else has.
          </p>
        </div>

        <ul className="notes" role="list">
          {NOTES.map((n, i) => (
            <li key={n.id} data-reveal style={{ '--rd': i }}>
              <button
                type="button"
                className="note-row"
                onClick={() => onOpen(n.id)}
                aria-haspopup="dialog"
                data-note={n.id}
              >
                <span className="note-row__index">{n.index}</span>
                <span className="note-row__main">
                  <span className="note-row__title">{n.title}</span>
                  <span className="note-row__dek">{n.dek}</span>
                </span>
                <span className="note-row__meta">
                  {n.minutes} · {n.year}
                </span>
                <span className="note-row__arrow" aria-hidden="true">
                  <i />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
