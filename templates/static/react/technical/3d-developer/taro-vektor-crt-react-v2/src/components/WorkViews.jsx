import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/content.js';
import ProjectPlate from './ProjectPlate.jsx';

/* Ledger view: hairline rows. Hovering or focusing a row flips it to paper white and raises
   the floating project plate on desktop. Clicking a row opens the detail drawer. */
export function Ledger({ onHover, onHoverEnd, onOpenProject }) {
  return (
    <div className="view-panel ledger-panel">
      <ul className="ledger" onMouseLeave={onHoverEnd}>
        {PROJECTS.map((p, i) => (
          <li key={p.id} className="ledger-item" style={{ '--i': i }}>
            <button
              type="button"
              className="work-row"
              data-project={p.id}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') onHover(p.id);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') onHoverEnd(p.id);
              }}
              onFocus={() => onHover(p.id)}
              onBlur={() => onHoverEnd(p.id)}
              onClick={() => onOpenProject(p.id)}
              aria-label={`${p.title}, ${p.discipline}, ${p.year}. Open project notes.`}
            >
              <span className="row-title">{p.title}</span>
              <span className="row-disc">{p.discipline}</span>
              <span className="row-year tnum">{p.year}</span>
              <ArrowUpRight className="row-arrow" size={17} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Grid view: the same seven works as a contact sheet. Each item is the project plate with a
   short caption underneath; there is no card box around it. */
export function IndexGrid({ onOpenProject }) {
  return (
    <div className="view-panel grid-panel">
      {PROJECTS.map((p, i) => (
        <button
          key={p.id}
          type="button"
          className="work-card"
          data-project={p.id}
          style={{ '--i': i }}
          onClick={() => onOpenProject(p.id)}
          aria-label={`${p.title}, ${p.discipline}, ${p.year}. Open project notes.`}
        >
          <ProjectPlate project={p} />
          <span className="card-meta">
            <span className="card-title">{p.title}</span>
            <span className="card-bottom">
              <span className="card-disc">{p.discipline}</span>
              <span className="card-year tnum">{p.year}</span>
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}
