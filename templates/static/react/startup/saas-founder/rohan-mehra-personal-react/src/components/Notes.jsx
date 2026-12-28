import SplitReveal from './SplitReveal.jsx';
import { ESSAYS } from '../data/content.js';
import { ArrowUpRight } from './Icons.jsx';

export default function Notes({ onOpenEssay }) {
  return (
    <section id="notes" className="section section--notes" aria-labelledby="notes-title">
      <div className="container">
        <div className="section-head section-head--split reveal">
          <div>
            <p className="section-index">
              <span className="section-num">04</span>
              <span className="section-rule" aria-hidden="true" />
              <span>Notes / writing</span>
            </p>
            <SplitReveal
              as="h2"
              id="notes-title"
              className="section-title"
              step={15}
              segments={[{ text: 'Notes from ' }, { text: 'the build.', accent: true }]}
            />
          </div>
          <p className="section-side-copy">
            Short essays on the parts of product work that don't fit in a changelog.
          </p>
        </div>

        <div className="essay-grid">
          {ESSAYS.map((essay, i) => (
            <article
              key={essay.id}
              className="essay-card reveal"
              style={{ '--d': `${i * 80}ms` }}
              data-essay={essay.id}
            >
              <span className="essay-ghost" aria-hidden="true">
                {essay.issue.replace('No. ', '')}
              </span>
              <div className="essay-top">
                <span className="essay-issue">{essay.issue}</span>
                <span className="tag tag--cyan">{essay.category}</span>
              </div>
              <h3 className="essay-title">{essay.title}</h3>
              <p className="essay-excerpt">{essay.excerpt}</p>
              <div className="essay-foot">
                <span className="essay-meta">
                  {essay.date} · {essay.readTime}
                </span>
                <button
                  type="button"
                  className="essay-open"
                  onClick={() => onOpenEssay(essay)}
                  aria-label={`Read essay: ${essay.title}`}
                >
                  Read note
                  <span className="essay-open__arrow" aria-hidden="true">
                    <ArrowUpRight size={16} />
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
