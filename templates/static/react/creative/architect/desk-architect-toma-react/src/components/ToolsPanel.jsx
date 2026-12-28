import { ChevronRight } from 'lucide-react';

export default function ToolsPanel({ state, tools, coarse, onActivate }) {
  const { toolIndex } = state;
  return (
    <aside className="panel tools-panel" data-panel="tools" aria-label="Specs and tools">
      <p className="panel-kicker">From the compass &amp; scale ruler</p>
      <h2 className="panel-title">Specs &amp; Tools</h2>
      <p className="panel-lead">
        What the drawings are made with, what the buildings are made of, and how the hard details get tested before site.
      </p>
      <ul className="tool-list">
        {tools.map((t, i) => {
          const open = toolIndex === i;
          return (
            <li key={t.key} className={`tool-row${open ? ' is-open' : ''}`}>
              <button
                type="button"
                className="tool-head"
                aria-expanded={open}
                data-tool={i}
                onClick={() => onActivate(i, 'click')}
                onMouseEnter={coarse ? undefined : () => onActivate(i, 'hover')}
                onMouseLeave={coarse ? undefined : () => onActivate(null, 'hover')}
                onFocus={coarse ? undefined : () => onActivate(i, 'hover')}
                onBlur={coarse ? undefined : () => onActivate(null, 'hover')}
              >
                <span className="tool-name">{t.name}</span>
                <span className="tool-count">{t.items.length}</span>
                <span className="tool-chev" aria-hidden="true">
                  <ChevronRight size={18} strokeWidth={2} />
                </span>
              </button>
              <div className="tool-body">
                <div className="tool-body-in">
                  <p className="tool-items">{t.items.join(' · ')}</p>
                  <p className="tool-detail">{t.detail}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
