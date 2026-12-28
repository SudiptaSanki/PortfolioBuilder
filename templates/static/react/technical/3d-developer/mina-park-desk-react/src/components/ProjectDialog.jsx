import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { PROJECTS, PROJECT_BY_ID } from '../data/portfolio.js';

// Case study sheet opened from the Work browser.
export default function ProjectDialog({ projectId, onClose, onChange }) {
  const dlg = useRef(null);
  const open = !!projectId;
  const p = projectId ? PROJECT_BY_ID[projectId] : null;
  const index = projectId ? PROJECTS.findIndex((x) => x.id === projectId) : -1;

  useEffect(() => {
    const el = dlg.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  const step = (dir) => {
    if (index < 0) return;
    const n = (index + dir + PROJECTS.length) % PROJECTS.length;
    onChange(PROJECTS[n].id);
  };

  const backdrop = (e) => {
    if (e.target === dlg.current) dlg.current.close();
  };

  return (
    <dialog
      ref={dlg}
      className="sheet-dialog project-dialog"
      aria-labelledby="pd-title"
      data-dialog="project"
      onClose={() => { if (open) onClose(); }}
      onClick={backdrop}
    >
      {p && (
        <div className="sheet-scroll" style={{ '--accent': p.accent }}>
          <button type="button" className="dlg-close" aria-label="Close case study" onClick={() => dlg.current.close()}>
            <X size={18} strokeWidth={2} aria-hidden="true" />
          </button>
          <header className="case-head">
            <div className="case-crumb">
              <span className="case-cat">{p.category}</span>
              <span className="case-dot" aria-hidden="true">✦</span>
              <span className="case-year">{p.year}</span>
              <span className="case-dot" aria-hidden="true">✦</span>
              <span className="case-role">{p.role}</span>
            </div>
            <h2 id="pd-title" className="case-title">{p.name}</h2>
            <p className="case-tag">{p.tagline}</p>
          </header>

          <dl className="case-metrics">
            {p.metrics.map((m) => (
              <div key={m.label} className="case-metric">
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>

          <div className="case-cols">
            <section className="case-sec">
              <h3>The problem</h3>
              <p>{p.problem}</p>
            </section>
            <section className="case-sec">
              <h3>What shipped</h3>
              <ul className="case-list">
                {p.built.map((b) => <li key={b.slice(0, 24)}>{b}</li>)}
              </ul>
            </section>
            <section className="case-sec">
              <h3>Deliverables</h3>
              <ul className="case-chips">
                {p.deliverables.map((d) => <li key={d}>{d}</li>)}
              </ul>
            </section>
            <section className="case-sec">
              <h3>Stack</h3>
              <ul className="case-chips case-chips--mono">
                {p.stack.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </section>
          </div>

          <footer className="case-foot">
            <button type="button" className="ghost-btn" data-case-prev onClick={() => step(-1)}>
              <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
              Previous
            </button>
            <span className="case-count" aria-live="polite">{index + 1} / {PROJECTS.length}</span>
            <button type="button" className="ghost-btn" data-case-next onClick={() => step(1)}>
              Next
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </button>
          </footer>
        </div>
      )}
    </dialog>
  );
}
