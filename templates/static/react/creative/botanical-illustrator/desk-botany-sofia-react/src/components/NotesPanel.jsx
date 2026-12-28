function NoteBody({ note }) {
  if (note.key === 'method') {
    return (
      <>
        <h3 className="page-title">{note.title}</h3>
        <p className="page-lead">{note.lead}</p>
        <ol className="step-list">
          {note.steps.map((st) => (
            <li key={st.k} className="step-item">
              <span className="step-num" aria-hidden="true">{st.k}</span>
              <div>
                <h4 className="step-name">{st.name}</h4>
                <p className="step-text">{st.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="page-note">{note.note}</p>
      </>
    );
  }
  if (note.key === 'plates') {
    return (
      <>
        <h3 className="page-title">{note.title}</h3>
        <p className="page-lead">{note.lead}</p>
        <ul className="plate-list">
          {note.plates.map((pl) => (
            <li key={pl.no} className="plate-row">
              <span className="plate-no">{pl.no}</span>
              <div>
                <h4 className="plate-title">{pl.title}</h4>
                <p className="plate-medium">{pl.medium}</p>
                <p className="plate-note">{pl.note}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="page-note">{note.note}</p>
      </>
    );
  }
  return (
    <>
      <h3 className="page-title">{note.title}</h3>
      <p className="page-lead">{note.lead}</p>
      <ul className="pub-list">
        {note.pubs.map((p) => (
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
      <p className="page-note">{note.note}</p>
    </>
  );
}

export default function NotesPanel({ state, notes, onSelect }) {
  const activeIndex = Math.max(0, notes.findIndex((n) => n.key === state.notesTab));
  const active = notes[activeIndex] || notes[0];
  return (
    <aside className="panel notes-panel" data-panel="notes" aria-label="Field notebook">
      <p className="panel-kicker">From the linen field notebook</p>
      <h2 className="panel-title">Field notes</h2>
      <div className="notes-tabs" role="tablist" aria-label="Field notebook tabs">
        {notes.map((n, i) => (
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
        <NoteBody note={active} />
      </div>
    </aside>
  );
}
