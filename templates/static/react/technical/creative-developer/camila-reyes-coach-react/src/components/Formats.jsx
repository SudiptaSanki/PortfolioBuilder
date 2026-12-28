import { FORMATS } from '../data/content.js';

export default function Formats({ onOpen }) {
  return (
    <section className="section" id="advisory" aria-labelledby="advisory-title">
      <div className="section__inner">
        <div className="sec-head" data-reveal>
          <div>
            <span className="eyebrow">Advisory</span>
            <h2 className="sec-head__title" id="advisory-title">
              Ways to <em>work</em> together
            </h2>
          </div>
          <p className="sec-head__intro">
            Three formats, shaped around the season your company is in. Most engagements begin with a
            single conversation and run for six months or longer. Open any format to see how it works.
          </p>
        </div>

        <ul className="formats" role="list">
          {FORMATS.map((f, i) => (
            <li key={f.id} data-reveal style={{ '--rd': i }}>
              <button
                type="button"
                className="format-row"
                onClick={() => onOpen(f.id)}
                aria-haspopup="dialog"
                data-format={f.id}
              >
                <span className="format-row__index">{f.index}</span>
                <span className="format-row__title">{f.title}</span>
                <span className="format-row__tag">{f.tagline}</span>
                <span className="format-row__meta">
                  {f.meta}
                  <i>{f.cadenceShort}</i>
                </span>
                <span className="format-row__arrow" aria-hidden="true">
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
