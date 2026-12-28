import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import Modal from './Modal.jsx';
import ProjectPlate from './ProjectPlate.jsx';

/* Detail drawer for a selected work or an archive item.
   Native <dialog>, slides in from the right edge on desktop and from the bottom on phones.
   Prev and next walk the list it was opened from. */
export default function DetailDialog({ items, index, mode, onClose, onNavigate, onCommission }) {
  const [shown, setShown] = useState(index === null ? 0 : index);

  useEffect(() => {
    if (index !== null) setShown(index);
  }, [index]);

  const item = items[shown] || items[0];
  const isArchive = mode === 'archive';
  const kindText = isArchive ? item.kind : 'Project';

  return (
    <Modal
      open={index !== null}
      onClose={onClose}
      variant="drawer"
      labelledBy="detail-dialog-title"
      className="detail-modal"
    >
      <div className="drawer-shell">
        <div className="drawer-top">
          <span className="eyebrow">{kindText}</span>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close details"
            data-autofocus
          >
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-scroll" data-dialog-scroll>
          <h2 id="detail-dialog-title" className="drawer-title">
            {item.title}
          </h2>
          <p className="drawer-line">{item.line}</p>

          {item.plate ? (
            <div className="drawer-plate" data-dialog-media>
              <ProjectPlate project={item} />
            </div>
          ) : null}

          <p className="drawer-summary">{item.summary}</p>

          <dl className="drawer-meta">
            <div>
              <dt>Year</dt>
              <dd className="tnum">{item.year}</dd>
            </div>
            <div>
              <dt>{isArchive ? 'Kind' : 'Discipline'}</dt>
              <dd>{isArchive ? item.kind : item.discipline}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{item.role}</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>{item.stack}</dd>
            </div>
            <div>
              <dt>Output</dt>
              <dd>{item.output}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{item.status}</dd>
            </div>
          </dl>

          <div className="drawer-approach">
            <h3>{isArchive ? 'Notes' : 'Approach'}</h3>
            <p>{item.approach}</p>
          </div>

          <div className="drawer-actions">
            <button
              type="button"
              className="btn btn--ghost btn--icon-start"
              onClick={() => onNavigate((shown - 1 + items.length) % items.length)}
              aria-label={isArchive ? 'Previous archive item' : 'Previous project'}
            >
              <ArrowLeft size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button type="button" className="btn btn--solid" onClick={() => onCommission(item)}>
              Commission similar
            </button>
            <button
              type="button"
              className="btn btn--ghost btn--icon-end"
              onClick={() => onNavigate((shown + 1) % items.length)}
              aria-label={isArchive ? 'Next archive item' : 'Next project'}
            >
              <span>Next</span>
              <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
