import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import useFocusTrap from '../hooks/useFocusTrap.js';
import WorkPlate from './WorkPlate.jsx';

// Exhibition sheet — a native modal <dialog> opened from the 3D hall, a
// collection plate, or the keyboard list. Esc, the close button and a backdrop
// click all close it; focus is kept inside while open.
export default function WorkDialog({ work, onClose, onInquire }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(null);
  useFocusTrap(ref);

  useEffect(() => {
    if (work) setShown(work);
  }, [work]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (work && !d.open) {
      try {
        d.showModal();
      } catch (err) {
        d.setAttribute('open', '');
      }
    }
    if (!work && d.open) d.close();
  }, [work]);

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="sheet-title"
      onClose={() => {
        if (work) onClose();
      }}
      onCancel={(e) => {
        // Close through React state so the scroll lock and trigger focus stay in sync.
        e.preventDefault();
        onClose();
      }}
      onPointerDown={(e) => {
        // Close on a press that lands on the backdrop itself. Using pointerdown (not
        // click) means the tap that opened the sheet can never dismiss it again.
        if (e.target === ref.current) onClose();
      }}
    >
      {shown && (
        <div className="sheet__inner">
          <div className="sheet__bar">
            <p className="sheet__label">Exhibition sheet</p>
            <button type="button" className="icon-btn" aria-label="Close exhibition sheet" onClick={onClose}>
              <X size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <div className="sheet__body">
            <div className="sheet__plate">
              <WorkPlate work={shown} />
            </div>

            <div className="sheet__text">
              <p className="sheet__artist">{shown.artist}</p>
              <h2 id="sheet-title" className="sheet__title">
                {shown.title}
              </h2>
              <p className="sheet__year">{shown.year}</p>

              <dl className="sheet__facts">
                <div>
                  <dt>Materials</dt>
                  <dd>{shown.materials}</dd>
                </div>
                <div>
                  <dt>Dimensions</dt>
                  <dd>{shown.dimensions}</dd>
                </div>
                <div>
                  <dt>Room</dt>
                  <dd>{shown.room}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>{shown.status}</dd>
                </div>
                <div>
                  <dt>Edition</dt>
                  <dd>{shown.edition}</dd>
                </div>
                <div>
                  <dt>Accession</dt>
                  <dd className="mono">{shown.accession}</dd>
                </div>
              </dl>

              <div className="sheet__note">
                <h3>From the artist</h3>
                <p>{shown.note}</p>
              </div>

              <div className="sheet__actions">
                <button type="button" className="btn btn--accent" onClick={() => onInquire(shown.id)}>
                  Ask about a loan
                </button>
                <button type="button" className="btn btn--ghost" onClick={onClose}>
                  Back to the collection
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
