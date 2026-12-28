import { LOOKBOOK } from '../data/site.js';

// Lookbook Notes — quiet seasonal pairings and how each one sits in the cold.
export default function LookbookNotes() {
  return (
    <section id="lookbook" className="section lookbook" aria-labelledby="lookbook-title">
      <div className="container">
        <header className="section__head lookbook__head" data-reveal>
          <h2 id="lookbook-title" className="section__title">
            Notes from a winter of wearing.
          </h2>
          <p className="section__lede">
            Three ways we have worn the line between first frost and the January thaw, with the
            temperatures each one is good for.
          </p>
        </header>

        <ul className="lookbook__grid">
          {LOOKBOOK.map((note) => (
            <li key={note.title} className="note" data-reveal>
              <div className="note__palette" aria-hidden="true">
                {note.palette.map((c, i) => (
                  <i key={i} style={{ background: c }} />
                ))}
              </div>
              <h3 className="note__title">{note.title}</h3>
              <p className="note__text">{note.text}</p>
              <p className="note__wearing">
                <span className="note__label">Wearing</span>
                {note.wearing.join(' with ')}
              </p>
              <p className="note__fit">{note.fit}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
