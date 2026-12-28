import { X } from 'lucide-react';
import Modal from './Modal.jsx';

export function HalftonePlate({ plate }) {
  const style = {
    '--mx': plate.mx,
    '--my': plate.my,
    '--dot': plate.dot
  };
  return (
    <div className="plate" style={style} aria-hidden="true">
      <i className="plate__layer plate__layer--r" />
      <i className="plate__layer plate__layer--g" />
      <i className="plate__layer plate__layer--b" />
    </div>
  );
}

export default function ProjectDialog({ project, open, onClose, onNext }) {
  return (
    <Modal open={open} onClose={onClose} variant="sheet" labelledBy="project-title" className="project-modal">
      {project && (
        <>
          <button type="button" className="dialog-x" onClick={onClose} aria-label="Close project" data-testid="project-close">
            <X size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <div className="pdialog" data-testid="project-dialog">
            <HalftonePlate plate={project.plate} />

            <h2 className="pdialog__title" id="project-title">
              {project.title}
            </h2>
            <p className="pdialog__discipline">{project.discipline}</p>
            <p className="pdialog__summary">{project.summary}</p>

            <dl className="pdialog__meta">
              <div>
                <dt>Client</dt>
                <dd>{project.client}</dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd className="num">{project.year}</dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Deliverables</dt>
                <dd>{project.deliverables}</dd>
              </div>
              <div>
                <dt>Recognition</dt>
                <dd>{project.recognition}</dd>
              </div>
            </dl>

            <div className="pdialog__body">
              {project.body.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>

            <footer className="pdialog__foot">
              <button type="button" className="btn btn--ghost" onClick={onClose}>
                Close
              </button>
              <button type="button" className="btn btn--solid" onClick={onNext} data-testid="project-next">
                Next project
              </button>
            </footer>
          </div>
        </>
      )}
    </Modal>
  );
}
