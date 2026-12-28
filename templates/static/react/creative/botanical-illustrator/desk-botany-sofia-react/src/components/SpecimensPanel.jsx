import { ChevronRight } from 'lucide-react';

export default function SpecimensPanel({ state, specimens, coarse, onSelect, onOpen }) {
  const { sheetIndex } = state;
  return (
    <aside className="panel model-panel specimens-panel" data-panel="specimens" aria-label="Mounted specimen sheets">
      <p className="panel-kicker">In the press · sheets 1 — 6</p>
      <h2 className="panel-title">Six mounted sheets</h2>
      <p className="panel-lead">
        Pressed, drawn and labelled in ink. Pick a sheet to lift it to the top of the press, then open its dossier.
      </p>
      <ul className="work-list">
        {specimens.map((sp, i) => {
          const on = i === sheetIndex;
          return (
            <li key={sp.id}>
              <button
                type="button"
                className={`work-item${on ? ' is-on' : ''}`}
                aria-pressed={on}
                data-specimen={i}
                onClick={() => onSelect(i)}
              >
                <span className="work-main">
                  <span className="work-name work-latin">{sp.latin}</span>
                  <span className="work-meta">{sp.family} · {sp.no}</span>
                  <span className="work-kind">{sp.common} — {sp.province}</span>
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
        <button type="button" className="btn-primary" data-open-specimen onClick={onOpen}>
          Open specimen dossier
        </button>
        <span className="panel-foot">{coarse ? 'Tap the sheet for its dossier.' : 'Or click the sheet itself.'}</span>
      </div>
    </aside>
  );
}
