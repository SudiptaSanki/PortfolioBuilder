import { ArrowUpRight } from 'lucide-react';
import { NOTES } from '../data/content.js';
import Reveal from './Reveal.jsx';

/* Field notes read inline. Each preview is a single button; clicking it opens the full
   essay in the note drawer. */
export default function NotesSection({ onOpenNote }) {
  return (
    <section id="notes" className="section section--notes" aria-labelledby="notes-heading">
      <div className="col">
        <Reveal>
          <h2 id="notes-heading">Field notes</h2>
          <p className="lede">Short pieces written between projects, about tubes, paper and paying attention to a screen.</p>
        </Reveal>

        <div className="notes-list">
          {NOTES.map((note, i) => (
            <Reveal key={note.id} delay={i * 60}>
              <article className="note-preview">
                <button
                  type="button"
                  className="note-open"
                  data-note={note.id}
                  onClick={() => onOpenNote(i)}
                  aria-label={`Read the note: ${note.title}`}
                >
                  <span className="note-date tnum">{note.date}</span>
                  <span className="note-title-row">
                    <span className="note-title">{note.title}</span>
                    <ArrowUpRight className="note-arrow" size={18} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="note-excerpt">{note.excerpt}</span>
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
