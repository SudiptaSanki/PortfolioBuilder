import { useEffect, useRef } from 'react';
import MiniDemo from './MiniDemo.jsx';

/* Native <dialog> case sheet for a selected build: live plate, meta grid,
   brief / approach / outcome, three metrics, highlights, prev / next and a
   "start a project like this" hand-off to the commission form. */
export default function BuildDialog({ project, onClose, onNavigate, onCommission, reduce }) {
  const dlgRef = useRef(null);

  useEffect(() => {
    const dlg = dlgRef.current;
    if (!dlg) return undefined;
    if (project) {
      if (!dlg.open) {
        dlg.showModal();
        document.body.classList.add('modal-open');
      }
      dlg.scrollTop = 0;
      const t = window.setTimeout(() => {
        const c = dlg.querySelector('.dlg__close');
        if (c) c.focus();
      }, 50);
      return () => window.clearTimeout(t);
    }
    if (dlg.open) dlg.close();
    document.body.classList.remove('modal-open');
    return undefined;
  }, [project]);

  /* Native close (Escape, form method=dialog) syncs React state. */
  useEffect(() => {
    const dlg = dlgRef.current;
    if (!dlg) return undefined;
    const onNative = () => {
      document.body.classList.remove('modal-open');
      if (project) onClose();
    };
    dlg.addEventListener('close', onNative);
    dlg.addEventListener('cancel', onNative);
    return () => {
      dlg.removeEventListener('close', onNative);
      dlg.removeEventListener('cancel', onNative);
    };
  }, [project, onClose]);

  return (
    <dialog
      ref={dlgRef}
      className="dlg build-dlg"
      aria-labelledby="build-dlg-title"
      data-dialog="build"
      onClick={(e) => {
        if (e.target === dlgRef.current) onClose();
      }}
    >
      {project && (
        <article className="dlg__card">
          <header className="dlg__top">
            <p className="dlg__kicker">
              <span>{project.no} / 07</span>
              <span>{project.discipline.toUpperCase()}</span>
              <span>{project.year}</span>
            </p>
            <button
              type="button"
              className="dlg__close pill pill--ghost"
              onClick={onClose}
              aria-label="Close case study"
              data-cursor="pill"
              data-magnetic
            >
              CLOSE ✕
            </button>
          </header>

          <div className="dlg__plate">
            <MiniDemo kind={project.demo} active={!reduce} className="dlg__demo" />
            <div className="dlg__title-block">
              <p className="dlg__client">{project.client}</p>
              <h3 id="build-dlg-title" className="dlg__title">
                {project.name}
              </h3>
              <p className="dlg__desc">{project.descriptor}</p>
            </div>
          </div>

          <dl className="dlg__meta">
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{project.timeline}</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>{project.stack.join(' · ')}</dd>
            </div>
          </dl>

          <div className="dlg__body">
            <section>
              <h4>01 — Brief</h4>
              <p>{project.brief}</p>
            </section>
            <section>
              <h4>02 — Approach</h4>
              <p>{project.approach}</p>
            </section>
            <section>
              <h4>03 — Outcome</h4>
              <p>{project.outcome}</p>
            </section>
          </div>

          <ul className="dlg__metrics">
            {project.metrics.map((m) => (
              <li key={m.label}>
                <strong>
                  {m.value}
                  {m.unit ? <em>{m.unit}</em> : null}
                </strong>
                <span>{m.label}</span>
              </li>
            ))}
          </ul>

          <ul className="dlg__highlights">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>

          <footer className="dlg__foot">
            <div className="dlg__nav">
              <button
                type="button"
                className="pill pill--ghost"
                onClick={() => onNavigate(-1)}
                data-cursor="pill"
                data-magnetic
              >
                ← PREV
              </button>
              <button
                type="button"
                className="pill pill--ghost"
                onClick={() => onNavigate(1)}
                data-cursor="pill"
                data-magnetic
              >
                NEXT →
              </button>
            </div>
            <button
              type="button"
              className="pill pill--red"
              onClick={() => onCommission(project)}
              data-cursor="pill"
              data-magnetic
              data-from-case
            >
              START A PROJECT LIKE THIS
            </button>
          </footer>
        </article>
      )}
    </dialog>
  );
}
