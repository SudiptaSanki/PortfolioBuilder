import { ChevronRight } from 'lucide-react';

export default function ModelPanel({ state, works, coarse, onSelect, onOpen }) {
  const { workIndex } = state;
  return (
    <aside className="panel model-panel" data-panel="model" aria-label="Selected buildings">
      <p className="panel-kicker">Selected buildings, 2020 — 2025</p>
      <h2 className="panel-title">Six buildings on one plinth</h2>
      <p className="panel-lead">
        White foam for the volumes, basswood for the timber. Pick a name to swap the model, then open its case sheet.
      </p>
      <ul className="work-list">
        {works.map((w, i) => {
          const on = i === workIndex;
          return (
            <li key={w.id}>
              <button
                type="button"
                className={`work-item${on ? ' is-on' : ''}`}
                aria-pressed={on}
                data-work={i}
                onClick={() => onSelect(i)}
              >
                <span className="work-main">
                  <span className="work-name">{w.title}</span>
                  <span className="work-meta">{w.place} — {w.year}</span>
                  <span className="work-kind">{w.kind}, {w.area.toLocaleString('en-US')} m²</span>
                </span>
                <span className="work-chev" aria-hidden="true">
                  <ChevronRight size={17} strokeWidth={2} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="panel-actions">
        <button type="button" className="btn-primary" data-open-work onClick={onOpen}>
          Open case sheet
        </button>
        <span className="panel-foot">{coarse ? 'Tap the model for its case sheet.' : 'Or click the model itself.'}</span>
      </div>
    </aside>
  );
}
