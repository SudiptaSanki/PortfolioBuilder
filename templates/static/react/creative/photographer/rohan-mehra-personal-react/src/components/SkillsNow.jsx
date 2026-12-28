import SplitReveal from './SplitReveal.jsx';
import { CAPABILITIES, NOW } from '../data/content.js';
import { ArrowUpRight } from './Icons.jsx';

export default function SkillsNow({ onOpenCoffee }) {
  return (
    <section id="stack" className="section section--stack" aria-labelledby="stack-title">
      <div className="container">
        <div className="section-head reveal">
          <p className="section-index">
            <span className="section-num">03</span>
            <span className="section-rule" aria-hidden="true" />
            <span>Skills &amp; stack</span>
          </p>
          <SplitReveal
            as="h2"
            id="stack-title"
            className="section-title"
            step={15}
            segments={[{ text: 'Range, ' }, { text: 'without the noise.', accent: true }]}
          />
        </div>

        <div className="cap-grid">
          {CAPABILITIES.map((cap, i) => (
            <article
              key={cap.title}
              className="cap-card reveal"
              style={{ '--d': `${i * 80}ms` }}
            >
              <div className="cap-head">
                <span className="cap-n">{cap.n}</span>
                <h3>{cap.title}</h3>
              </div>
              <p className="cap-blurb">{cap.blurb}</p>
              <ul className="cap-list">
                {cap.items.map(([skill, note]) => (
                  <li key={skill} className="cap-item">
                    <span className="cap-skill">{skill}</span>
                    <span className="cap-note">{note}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div id="now" className="now-panel reveal" aria-labelledby="now-title">
          <div className="now-head">
            <p className="eyebrow">
              <span className="pulse-dot pulse-dot--cyan" aria-hidden="true" /> Now
            </p>
            <h3 id="now-title">Current orbit</h3>
            <p className="now-updated">Updated December 2026</p>
            <button type="button" className="btn btn--glass btn--sm" onClick={onOpenCoffee}>
              Start a conversation <ArrowUpRight size={15} />
            </button>
          </div>

          <div className="now-list">
            {NOW.map((item) => (
              <article key={item.label} className="now-item">
                <span className="now-label">{item.label}</span>
                <h4>{item.title}</h4>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
