import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/content.js';
import ProjectPlate from './ProjectPlate.jsx';

/* PHOSPHOR LEDGER — hairline selected-work rows.
   Year is tabular-nums; hovering/focusing a row raises the crisp project plate. */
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
              aria-label={`${p.title} — ${p.discipline}, ${p.year}. Open project details.`}
            >
              <span className="row-title">{p.title}</span>
              <span className="row-disc">{p.discipline}</span>
              <span className="row-year">{p.year}</span>
              <ArrowUpRight className="row-arrow" size={15} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* INDEX GRID — the same seven works as a crisp contact-sheet of bordered index cards. */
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
          aria-label={`${p.title} — ${p.discipline}, ${p.year}. Open project details.`}
        >
          <ProjectPlate project={p} />
          <span className="card-meta">
            <span className="card-top">
              <span className="card-idx">{p.index}</span>
              <span className="card-year">{p.year}</span>
            </span>
            <span className="card-title">{p.title}</span>
            <span className="card-bottom">
              <span className="card-disc">{p.discipline}</span>
              <ArrowUpRight className="card-arrow" size={14} strokeWidth={1.5} aria-hidden="true" />
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}
