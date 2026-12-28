function PageBody({ page }) {
  if (page.key === 'exhibitions') {
    return (
      <>
        <h3 className="page-title">{page.title}</h3>
        <p className="page-lead">{page.lead}</p>
        <ul className="exh-list">
          {page.exhibitions.map((e) => (
            <li key={e.year + e.name}>
              <div className="exh-head">
                <span className="exh-year">{e.year}</span>
                <span className="exh-name">{e.name}</span>
              </div>
              <span className="exh-place">{e.place} · {e.work}</span>
              <p className="exh-note">{e.note}</p>
            </li>
          ))}
        </ul>
        <p className="page-note">{page.note}</p>
      </>
    );
  }
  if (page.key === 'stockists') {
    return (
      <>
        <h3 className="page-title">{page.title}</h3>
        <p className="page-lead">{page.lead}</p>
        <ul className="exh-list">
          {page.stockists.map((s) => (
            <li key={s.name}>
              <div className="exh-head">
                <span className="exh-year">{s.since}</span>
                <span className="exh-name">{s.name}</span>
              </div>
              <span className="exh-place">{s.city}</span>
              <p className="exh-note">{s.note}</p>
            </li>
          ))}
        </ul>
        <p className="page-note">{page.note}</p>
      </>
    );
  }
  return (
    <>
      <h3 className="page-title">{page.title}</h3>
      <p className="page-lead">{page.lead}</p>
      <ul className="pub-list">
        {page.press.map((p) => (
          <li key={p.title} className="pub-row">
            <span className="pub-year">{p.year}</span>
            <div>
              <h4 className="pub-title">{p.title}</h4>
              <p className="pub-where">{p.where}</p>
              <p className="pub-note">{p.note}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="page-note">{page.note}</p>
    </>
  );
}

export default function NotebookPanel({ state, notebook, onSelect }) {
  const activeIndex = Math.max(0, notebook.findIndex((n) => n.key === state.notesTab));
  const active = notebook[activeIndex] || notebook[0];
  return (
    <aside className="panel notes-panel" data-panel="notes" aria-label="Firing notebook">
      <p className="panel-kicker">From the cloth-bound firing notebook</p>
      <h2 className="panel-title">Firing notebook</h2>
      <div className="notes-tabs" role="tablist" aria-label="Firing notebook tabs">
        {notebook.map((n, i) => (
          <button
            key={n.key}
            type="button"
            role="tab"
            aria-selected={i === activeIndex}
            className={`notes-tab${i === activeIndex ? ' is-on' : ''}`}
            data-note-tab={n.key}
            onClick={() => onSelect(n.key)}
          >
            {n.label}
          </button>
        ))}
      </div>
      <div className="notes-body" role="tabpanel" aria-live="polite">
        <PageBody page={active} />
      </div>
    </aside>
  );
}
