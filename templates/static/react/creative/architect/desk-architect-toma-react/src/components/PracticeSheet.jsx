import { CornerDownRight } from 'lucide-react';

function SheetBody({ sheet }) {
  if (sheet.key === 'process') {
    return (
      <>
        <h3 className="page-title">{sheet.title}</h3>
        <p className="page-lead">{sheet.lead}</p>
        <ol className="step-list">
          {sheet.steps.map((st) => (
            <li key={st.k} className="step-item">
              <span className="step-num" aria-hidden="true">{st.k}</span>
              <div>
                <h4 className="step-name">{st.name}</h4>
                <p className="step-text">{st.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="page-note">{sheet.note}</p>
      </>
    );
  }
  if (sheet.key === 'studio') {
    return (
      <>
        <h3 className="page-title">{sheet.title}</h3>
        <p className="page-lead">{sheet.lead}</p>
        <dl className="fact-list">
          {sheet.facts.map(([k, v]) => (
            <div key={k} className="fact-row">
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <h4 className="page-sub">Awards &amp; honours</h4>
        <ul className="award-list">
          {sheet.awards.map((a) => (
            <li key={a.year + a.name}>
              <span className="award-year">{a.year}</span>
              <span className="award-name">{a.name}</span>
              <span className="award-work">{a.work}</span>
            </li>
          ))}
        </ul>
      </>
    );
  }
  return (
    <>
      <h3 className="page-title">{sheet.title}</h3>
      <p className="page-lead">{sheet.lead}</p>
      <ul className="exh-list">
        {sheet.exhibitions.map((ex) => (
          <li key={ex.year + ex.name}>
            <div className="exh-head">
              <span className="exh-year">{ex.year}</span>
              <span className="exh-name">{ex.name}</span>
            </div>
            <span className="exh-place">{ex.place}</span>
            <p className="exh-note">{ex.note}</p>
          </li>
        ))}
      </ul>
      <p className="page-note">{sheet.note}</p>
    </>
  );
}

export default function PracticeSheet({ state, sheets, coarse, onSelect, onTurn }) {
  const { practiceIndex } = state;
  const count = sheets.length;
  return (
    <section className="practice-wrap" data-panel="practice" aria-label="Practice and awards">
      <div className="paper-stack">
        {sheets.map((s, i) => {
          const turned = i < practiceIndex;
          const current = i === practiceIndex;
          return (
            <article
              key={s.key}
              className={`vellum-page${turned ? ' is-turned' : ''}${current ? ' is-current' : ''}`}
              data-page={s.key}
              aria-hidden={!current}
              style={{ zIndex: current ? 10 : turned ? 12 + i : 6 - i }}
            >
              <SheetBody sheet={s} />
            </article>
          );
        })}
        {/* paper edge tabs */}
        <div className="page-tabs" role="tablist" aria-label="Practice sheets">
          {sheets.map((s, i) => (
            <button
              key={s.key}
              type="button"
              role="tab"
              aria-selected={i === practiceIndex}
              className={`page-tab${i === practiceIndex ? ' is-on' : ''}`}
              data-practice-tab={i}
              onClick={() => onSelect(i)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
      <div className="practice-foot">
        <span className="practice-count">Sheet {practiceIndex + 1} of {count}</span>
        <button type="button" className="turn-btn" data-turn onClick={() => onTurn(1)}>
          Turn sheet
          <span className="turn-ico" aria-hidden="true"><CornerDownRight size={16} strokeWidth={2.2} /></span>
        </button>
        {!coarse && <span className="practice-kbd">← → also flip</span>}
      </div>
    </section>
  );
}
