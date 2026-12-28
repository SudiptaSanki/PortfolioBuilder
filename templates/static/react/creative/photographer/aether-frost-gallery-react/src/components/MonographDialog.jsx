import { useEffect, useRef } from 'react';
import { PHOTOS } from '../data/photos.js';
import useFocusTrap from '../hooks/useFocusTrap.js';

export default function MonographDialog({ plate, onClose, onInquire }) {
  const ref = useRef(null);
  useFocusTrap(ref);
  const cbRef = useRef({ onClose, onInquire });
  cbRef.current = { onClose, onInquire };
  const open = !!plate;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    else if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return undefined;
    const handleClose = () => {
      if (cbRef.current.onClose) cbRef.current.onClose();
    };
    d.addEventListener('close', handleClose);
    return () => d.removeEventListener('close', handleClose);
  }, []);

  const close = () => {
    if (cbRef.current.onClose) cbRef.current.onClose();
  };

  const photo = plate ? PHOTOS[plate.photo] : null;

  return (
    <dialog
      id="monograph-dialog"
      ref={ref}
      className="monograph"
      aria-labelledby="monograph-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      {plate && photo && (
        <div className="monograph__inner">
          <header className="monograph__bar">
            <span className="eyebrow">Monograph · Plate {plate.no}</span>
            <button type="button" className="sheet-close" data-sheet-close onClick={close}>
              Close
            </button>
          </header>

          <div className="monograph__scroll">
            <h2 id="monograph-title" className="monograph__title">
              {plate.title}
            </h2>
            <p className="monograph__place">
              {plate.location} · {plate.year}
            </p>

            <figure className="monograph__fig">
              <img
                src={photo.src}
                alt={plate.alt}
                width={photo.width}
                height={photo.height}
                draggable="false"
                data-monograph-img
              />
            </figure>

            <p className="monograph__note">{plate.note}</p>

            <dl className="monograph__specs">
              <div>
                <dt>Camera</dt>
                <dd>{plate.camera}</dd>
              </div>
              <div>
                <dt>Lens</dt>
                <dd>{plate.lens}</dd>
              </div>
              <div>
                <dt>Exposure</dt>
                <dd>{plate.exposure}</dd>
              </div>
              <div>
                <dt>Edition</dt>
                <dd>{plate.edition}</dd>
              </div>
            </dl>

            <div className="monograph__print">
              <p className="eyebrow">Print edition</p>
              <p>
                Archival pigment on cotton rag, proofed and signed by hand. Available in 30 × 45, 60 × 90 and 90 × 135 cm,
                inside an edition of twelve with two artist proofs.
              </p>
              <button
                type="button"
                className="text-link"
                data-monograph-inquire
                onClick={() => {
                  if (cbRef.current.onInquire) cbRef.current.onInquire(plate.id);
                }}
              >
                Inquire about this print
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
