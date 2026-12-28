import { ARCHIVE, CAPABILITIES, STACK_LINE } from '../data/content.js';
import Reveal from './Reveal.jsx';

/* Archive: a hairline-ruled list of smaller experiments, tools and studies. Every row opens
   the same detail drawer as the main work. Capabilities and the working stack sit below. */
export default function ArchiveSection({ onOpenArchive }) {
  return (
    <section id="archive" className="section section--archive" aria-labelledby="archive-heading">
      <div className="col">
        <Reveal>
          <h2 id="archive-heading">Archive</h2>
          <p className="lede">
            Experiments, shader studies and open-source tools that sit outside the main seven. Capabilities and the
            stack I work in are listed underneath.
          </p>
        </Reveal>

        <Reveal className="archive-wrap" delay={60}>
          <div className="archive-table">
            <div className="archive-head" aria-hidden="true">
              <span>Year</span>
              <span>Work</span>
              <span>Kind</span>
            </div>
            <ul className="archive-list" aria-label="Archive items">
              {ARCHIVE.map((item, i) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="ar-row"
                    data-archive={item.id}
                    onClick={() => onOpenArchive(i)}
                    aria-label={`${item.title}, ${item.kind}, ${item.year}. Open notes.`}
                  >
                    <span className="ar-year tnum">{item.year}</span>
                    <span className="ar-title">{item.title}</span>
                    <span className="ar-kind">{item.kind}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal className="capabilities" delay={80}>
          <h3>What I take on</h3>
          <ul className="cap-list">
            {CAPABILITIES.map((c) => (
              <li key={c.title} className="cap-row">
                <h4>{c.title}</h4>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
          <h3 className="stack-heading">Stack and tools</h3>
          <p className="stack-line">{STACK_LINE}</p>
        </Reveal>
      </div>
    </section>
  );
}
