'use client';

import useModalDialog from './useModalDialog';
import CaseDiagram from './CaseDiagram';
import { ArrowUpRight, CloseIcon } from './Icons';

export default function CaseDialog({ item, onClose, onContact }) {
  const open = !!item;
  const ref = useModalDialog(open, onClose);

  return (
    <dialog
      ref={ref}
      className="dialog dialog--case"
      data-testid="case-dialog"
      aria-labelledby="case-dialog-title"
    >
      {item ? (
        <div className="dialog__panel">
          <header className="dialog__bar">
            <div className="dialog__bar-meta">
              <span className="dialog__code">{item.code}</span>
              <span className="dialog__tag">{item.tag}</span>
            </div>
            <button
              type="button"
              className="dialog__close"
              onClick={onClose}
              aria-label="Close technical breakdown"
              data-testid="case-dialog-close"
            >
              <CloseIcon />
            </button>
          </header>

          <div className="dialog__scroll">
            <h2 className="dialog__title" id="case-dialog-title">
              {item.title}
            </h2>
            <ul className="taglist taglist--dialog" aria-label="Stack">
              {item.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>

            <div className="case-detail">
              <section className="case-detail__block">
                <h3 className="detail-k">
                  <span>01</span> The problem
                </h3>
                <p className="case-detail__p">{item.problem}</p>
                <p className="case-detail__constraint">
                  <span className="case-detail__constraint-k">CONSTRAINT</span>
                  {item.constraint}
                </p>
              </section>

              <section className="case-detail__block">
                <h3 className="detail-k">
                  <span>02</span> Trade-offs considered
                </h3>
                <ul className="tradeoffs">
                  {item.tradeoffs.map((t) => (
                    <li
                      key={t.option}
                      className={t.verdict === 'Chosen' ? 'is-chosen' : 'is-rejected'}
                    >
                      <div className="tradeoff__head">
                        <span className="tradeoff__opt">{t.option}</span>
                        <span className="tradeoff__verdict">{t.verdict}</span>
                      </div>
                      <p>{t.why}</p>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="case-detail__block case-detail__block--wide">
                <h3 className="detail-k">
                  <span>03</span> Architecture
                </h3>
                <div className="arch-grid">
                  <div className="arch-figure">
                    <CaseDiagram kind={item.diagram} />
                  </div>
                  <ol className="arch-steps">
                    {item.architecture.map((a, i) => (
                      <li key={a.name}>
                        <span className="arch-steps__n">{String(i + 1).padStart(2, '0')}</span>
                        <div>
                          <strong>{a.name}</strong>
                          <p>{a.detail}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>

              <section className="case-detail__block case-detail__block--wide">
                <h3 className="detail-k">
                  <span>04</span> Outcome
                </h3>
                <ul className="result-grid">
                  {item.results.map((r) => (
                    <li key={r.label}>
                      <strong>{r.value}</strong>
                      <span className="result-grid__label">{r.label}</span>
                      <em>{r.note}</em>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="case-detail__block case-detail__block--wide">
                <div className="lesson">
                  <span className="lesson__k">WHAT BROKE FIRST</span>
                  <p>{item.lesson}</p>
                </div>
              </section>
            </div>
          </div>

          <footer className="dialog__foot">
            <button type="button" className="btn btn--ghost btn--sm" onClick={onClose}>
              Close breakdown
            </button>
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => {
                onClose();
                onContact();
              }}
              data-testid="case-dialog-contact"
            >
              <span>Contact for roles</span>
              <ArrowUpRight />
            </button>
          </footer>
        </div>
      ) : null}
    </dialog>
  );
}
