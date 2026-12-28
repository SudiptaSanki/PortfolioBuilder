'use client';

import { ArrowRight, X } from 'lucide-react';
import { useModalDialog } from './useModalDialog';

export default function CaseSheet({ caseData, open, onClose, onTry }) {
  const ref = useModalDialog(open, onClose);

  return (
    <dialog ref={ref} className="drawer case-sheet" aria-labelledby="case-sheet-title" data-testid="case-sheet">
      {open && caseData && (
        <div className="drawer__panel">
          <header className="drawer__head">
            <div className="drawer__head-text">
              <p className="card-label">{caseData.label}</p>
              <h2 className="drawer__title" id="case-sheet-title">
                {caseData.title}
              </h2>
            </div>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close case study" data-testid="case-close">
              <X size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </header>

          <div className="drawer__body">
            <dl className="case-meta">
              {caseData.meta.map((m) => (
                <div key={m.k} className="case-meta__cell">
                  <dt className="mono">{m.k}</dt>
                  <dd>{m.v}</dd>
                </div>
              ))}
            </dl>

            <section className="case-block">
              <h3>Context</h3>
              <p>{caseData.context}</p>
            </section>

            <section className="case-block">
              <h3>What changed</h3>
              <ul className="case-list">
                {caseData.changed.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>

            <section className="case-block">
              <h3>Result</h3>
              <dl className="case-results">
                {caseData.results.map((r) => (
                  <div key={r.k} className="case-results__cell">
                    <dt>{r.k}</dt>
                    <dd className="mono">{r.v}</dd>
                  </div>
                ))}
              </dl>
              <p className="case-outcome">{caseData.outcome}</p>
            </section>
          </div>

          <footer className="drawer__foot">
            <button type="button" className="btn btn--solid btn--icon" onClick={() => onTry(caseData.action.target)} data-testid="case-try">
              <span>{caseData.action.label}</span>
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </button>
            <button type="button" className="link-quiet" onClick={onClose} data-testid="case-dismiss">
              Back to the bento
            </button>
          </footer>
        </div>
      )}
    </dialog>
  );
}
