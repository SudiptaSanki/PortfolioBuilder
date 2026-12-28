import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import Modal from './Modal.jsx';

/* Field note drawer: the full essay in a native <dialog>, right sheet on desktop and bottom
   sheet on phones. Keeps the last note mounted while it animates out. */
export default function NoteDialog({ notes, index, onClose }) {
  const [shown, setShown] = useState(index === null ? 0 : index);

  useEffect(() => {
    if (index !== null) setShown(index);
  }, [index]);

  const note = notes[shown] || notes[0];

  return (
    <Modal
      open={index !== null}
      onClose={onClose}
      variant="drawer"
      labelledBy="note-dialog-title"
      className="note-modal"
    >
      <div className="drawer-shell">
        <div className="drawer-top">
          <span className="eyebrow">Field note</span>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close field note"
            data-autofocus
          >
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
        <div className="drawer-scroll" data-dialog-scroll>
          <p className="note-date tnum">{note.date}</p>
          <h2 id="note-dialog-title" className="drawer-title">
            {note.title}
          </h2>
          <div className="note-essay">
            {note.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}
