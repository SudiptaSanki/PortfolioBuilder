import { CRAFT, TOOLKIT } from '../data/content.js';

export default function CraftSection() {
  return (
    <section id="craft" className="section craft" aria-labelledby="craft-title">
      <div className="wrap">
        <header className="sec-head reveal">
          <p className="eyebrow">02 — Craft</p>
          <h2 className="sec-title" id="craft-title">
            How the work gets made.
          </h2>
        </header>

        <div className="craft-grid">
          {CRAFT.map((c) => (
            <article key={c.index} className="craft-item reveal">
              <span className="craft-index">{c.index}</span>
              <h3 className="craft-title">{c.title}</h3>
              <p className="craft-body">{c.body}</p>
            </article>
          ))}
        </div>

        <div className="toolkit reveal" aria-label="Tools and formats">
          <span className="toolkit-label">Bench &amp; kit</span>
          <ul className="toolkit-list">
            {TOOLKIT.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
