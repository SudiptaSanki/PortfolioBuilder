import { ChevronRight } from 'lucide-react';

export default function FieldPanel({ state, expeditions, grants, onSelect }) {
  const { fieldIndex } = state;
  const active = expeditions[fieldIndex] || expeditions[0];
  return (
    <aside className="panel field-panel" data-panel="field" aria-label="Field expeditions and grants">
      <p className="panel-kicker">From the seed jars · 2022 — 2025</p>
      <h2 className="panel-title">Field expeditions &amp; grants</h2>
      <p className="panel-lead">
        Four seasons of survey along the west coast, each with its own jar of banked seed. Pick an expedition to bring the brass lens over its jar.
      </p>

      <ul className="work-list">
        {expeditions.map((ex, i) => {
          const on = i === fieldIndex;
          return (
            <li key={ex.key}>
              <button
                type="button"
                className={`work-item${on ? ' is-on' : ''}`}
                aria-pressed={on}
                data-expedition={i}
                onClick={() => onSelect(i)}
              >
                <span className="work-main">
                  <span className="work-name">{ex.title}</span>
                  <span className="work-meta">{ex.year} · {ex.place}</span>
                  <span className="work-kind">{ex.days} — {ex.count}</span>
                </span>
                <span className="work-chev" aria-hidden="true">
                  <ChevronRight size={17} strokeWidth={2} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="expedition-note" data-expedition-note>
        <p className="expedition-jar">{active.jarLabel}</p>
        <p className="expedition-text">{active.note}</p>
        <p className="expedition-text expedition-text--soft">{active.detail}</p>
      </div>

      <h3 className="panel-sub">Grants &amp; support</h3>
      <ul className="grant-list">
        {grants.map((g) => (
          <li key={g.year + g.name} className="grant-row">
            <span className="grant-year">{g.year}</span>
            <div className="grant-main">
              <p className="grant-name">{g.name}</p>
              <p className="grant-body">{g.body} — {g.sum}</p>
              <p className="grant-use">{g.use}</p>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}
