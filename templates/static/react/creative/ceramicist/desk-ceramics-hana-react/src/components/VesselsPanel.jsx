import { ChevronRight } from 'lucide-react';

export default function VesselsPanel({ state, vessels, coarse, onSelect, onOpen }) {
  const { vesselIndex } = state;
  return (
    <aside className="panel model-panel vessels-panel" data-panel="vessels" aria-label="Thrown stoneware vessels">
      <p className="panel-kicker">On the banding wheel · forms 1 — 6</p>
      <h2 className="panel-title">Six thrown forms</h2>
      <p className="panel-lead">
        Each form carries its own glaze from the test board. Pick one to spin it onto the wheel, then open its dossier.
      </p>
      <ul className="work-list">
        {vessels.map((v, i) => {
          const on = i === vesselIndex;
          return (
            <li key={v.id}>
              <button
                type="button"
                className={`work-item${on ? ' is-on' : ''}`}
                aria-pressed={on}
                data-vessel-item={i}
                onClick={() => onSelect(i)}
              >
                <span className="work-main">
                  <span className="work-name">{v.name}</span>
                  <span className="work-meta">{v.form} · {v.no}</span>
                  <span className="work-kind">{v.glaze} — {v.cone}</span>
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
        <button type="button" className="btn-primary" data-open-vessel onClick={onOpen}>
          Open vessel dossier
        </button>
        <span className="panel-foot">{coarse ? 'Tap the vessel for its dossier.' : 'Or click the vessel itself.'}</span>
      </div>
    </aside>
  );
}
