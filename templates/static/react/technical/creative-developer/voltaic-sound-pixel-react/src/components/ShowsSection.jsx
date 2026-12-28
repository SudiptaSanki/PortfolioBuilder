import { FileText } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { SHOWS } from '../data/content.js';

export default function ShowsSection({ onOpenShow, reduced }) {
  return (
    <section id="shows" className="section shows-section" aria-labelledby="shows-heading">
      <div className="wrap">
        <Reveal className="section-head" reduced={reduced}>
          <div className="section-head-text">
            <h2 id="shows-heading">Shows from advance to last note</h2>
            <p className="section-lede">
              Six recent productions, with the run of show and the gear list behind each one.
            </p>
          </div>
          <p className="section-hint">Open any row for its production sheet.</p>
        </Reveal>

        <Reveal className="ledger-wrap" delay={70} reduced={reduced}>
          <div className="ledger-head" aria-hidden="true">
            <span>Show</span>
            <span>City</span>
            <span>Year</span>
            <span>Role</span>
            <span>Format</span>
            <span className="ledger-head-sheet">Sheet</span>
          </div>
          <ul className="ledger">
            {SHOWS.map((show, i) => (
              <li key={show.id} className="ledger-item">
                <button
                  type="button"
                  className="show-row"
                  data-show={show.id}
                  aria-haspopup="dialog"
                  onClick={() => onOpenShow(i)}
                >
                  <span className="show-title">{show.title}</span>
                  <span className="show-city">{show.city}</span>
                  <span className="show-year tnum">{show.year}</span>
                  <span className="show-role">{show.role}</span>
                  <span className="show-format">{show.format}</span>
                  <span className="show-sheet" aria-hidden="true">
                    <FileText size={16} strokeWidth={1.5} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
