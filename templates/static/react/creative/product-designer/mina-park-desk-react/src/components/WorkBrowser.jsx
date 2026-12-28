import { forwardRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, CATEGORIES } from '../data/portfolio.js';

// The interactive Work browser that sits inside the opened laptop screen.
const WorkBrowser = forwardRef(function WorkBrowser({ cat, onCat, onOpen }, ref) {
  const list = cat === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === cat);
  return (
    <div className="work-overlay" ref={ref} role="region" aria-label="Work browser — shipped projects">
      <div className="wb-chrome" aria-hidden="true">
        <span className="wb-dots"><i /><i /><i /></span>
        <span className="wb-url">minapark.dev/work</span>
        <span className="wb-count">{list.length} of {PROJECTS.length} shipped</span>
      </div>
      <div className="wb-body">
        <header className="wb-head">
          <div>
            <h2 className="wb-title">Things I shipped</h2>
            <p className="wb-sub">Six projects, real users, honest numbers. Open one for the case study.</p>
          </div>
          <div className="wb-tabs" role="group" aria-label="Filter projects by kind">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={`wb-tab${cat === c ? ' is-on' : ''}`}
                aria-pressed={cat === c}
                data-wb-cat={c}
                onClick={() => onCat(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </header>
        <ul className="wb-grid" data-wb-list>
          {list.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                className="wb-card"
                data-project={p.id}
                style={{ '--accent': p.accent }}
                onClick={() => onOpen(p.id)}
              >
                <span className="wb-card-top">
                  <span className="wb-cat">{p.category}</span>
                  <span className="wb-year">{p.year}</span>
                </span>
                <span className="wb-name">{p.name}</span>
                <span className="wb-tag">{p.tagline}</span>
                <span className="wb-card-foot">
                  <span className="wb-stack">{p.stack.slice(0, 3).join(' · ')}</span>
                  <span className="wb-open">
                    Case study
                    <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <span className="wb-glass" aria-hidden="true" />
    </div>
  );
});

export default WorkBrowser;
