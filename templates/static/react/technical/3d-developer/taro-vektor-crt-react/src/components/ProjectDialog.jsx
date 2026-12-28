import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import Modal from './Modal.jsx';
import ProjectPlate from './ProjectPlate.jsx';
import { PROJECTS } from '../data/content.js';

/* Project detail drawer — native <dialog>, slides from the right edge (bottom sheet on phones). */
export default function ProjectDialog({ index, onClose, onNavigate, onCommission }) {
  const [shown, setShown] = useState(index === null ? 0 : index);

  useEffect(() => {
    if (index !== null) setShown(index);
  }, [index]);

  const p = PROJECTS[shown] || PROJECTS[0];
  const total = String(PROJECTS.length).padStart(2, '0');

  return (
    <Modal
      open={index !== null}
      onClose={onClose}
      variant="drawer"
      labelledBy="project-dialog-title"
      className="project-modal"
    >
      <div className="drawer-shell">
        <div className="drawer-top">
          <span className="eyebrow">
            PROJECT {p.index} / {total} — {p.discipline}
          </span>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close project details"
            data-autofocus
          >
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-scroll" data-dialog-scroll>
          <h2 id="project-dialog-title" className="drawer-title">
            {p.title}
          </h2>
          <p className="drawer-line">{p.line}</p>

          <div className="drawer-plate" data-dialog-media>
            <ProjectPlate project={p} />
          </div>

          <p className="drawer-summary">{p.summary}</p>

          <dl className="drawer-meta">
            <div>
              <dt>YEAR</dt>
              <dd className="tnum">{p.year}</dd>
            </div>
            <div>
              <dt>DISCIPLINE</dt>
              <dd>{p.discipline}</dd>
            </div>
            <div>
              <dt>ROLE</dt>
              <dd>{p.role}</dd>
            </div>
            <div>
              <dt>STACK</dt>
              <dd>{p.stack}</dd>
            </div>
            <div>
              <dt>OUTPUT</dt>
              <dd>{p.output}</dd>
            </div>
            <div>
              <dt>STATUS</dt>
              <dd>{p.status}</dd>
            </div>
          </dl>

          <div className="drawer-approach">
            <h3>APPROACH</h3>
            <p>{p.approach}</p>
          </div>

          <div className="drawer-actions">
            <button
              type="button"
              className="btn btn--ghost btn--icon-start"
              onClick={() => onNavigate((shown - 1 + PROJECTS.length) % PROJECTS.length)}
            >
              <ArrowLeft size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>PREV</span>
            </button>
            <button type="button" className="btn btn--solid" onClick={() => onCommission(p)}>
              COMMISSION SIMILAR
            </button>
            <button
              type="button"
              className="btn btn--ghost btn--icon-end"
              onClick={() => onNavigate((shown + 1) % PROJECTS.length)}
            >
              <span>NEXT</span>
              <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
