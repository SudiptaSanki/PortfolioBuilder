import React, { useEffect, useRef } from 'react';
import { X, ArrowLeft, ArrowRight } from 'lucide-react';
import { PLATES } from '../data/content.js';
import { getPlateURL } from '../lib/art.js';

export default function PlateDialog({ index, onClose, onStep }) {
  const dialogRef = useRef(null);
  const backdropDown = useRef(false);
  const onCloseRef = useRef(onClose);
  const onStepRef = useRef(onStep);
  onCloseRef.current = onClose;
  onStepRef.current = onStep;

  const plate = PLATES[index];
  const titleId = `plate-sheet-title-${plate.id}`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    const scrollbarW = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
    document.documentElement.style.setProperty('--sbw', `${scrollbarW}px`);
    document.documentElement.classList.add('modal-open');
    const handleClose = () => {
      document.documentElement.classList.remove('modal-open');
      document.documentElement.style.removeProperty('--sbw');
      onCloseRef.current?.();
    };
    const handleKey = (ev) => {
      if (ev.key === 'ArrowLeft') {
        ev.preventDefault();
        onStepRef.current?.(-1);
      } else if (ev.key === 'ArrowRight') {
        ev.preventDefault();
        onStepRef.current?.(1);
      }
    };
    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('keydown', handleKey);
    if (!dialog.open) dialog.showModal();
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('keydown', handleKey);
      document.documentElement.classList.remove('modal-open');
      document.documentElement.style.removeProperty('--sbw');
      if (dialog.open) dialog.close();
    };
  }, []);

  const close = () => {
    const dialog = dialogRef.current;
    // release the scroll lock immediately on explicit close; the native
    // close event still drives unmount and focus restoration
    document.documentElement.classList.remove('modal-open');
    document.documentElement.style.removeProperty('--sbw');
    if (dialog && dialog.open) dialog.close();
    else onClose?.();
  };

  return (
    <dialog
      ref={dialogRef}
      className="plate-dialog"
      aria-labelledby={titleId}
      onPointerDown={(e) => {
        backdropDown.current = e.target === dialogRef.current;
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current && backdropDown.current) close();
        backdropDown.current = false;
      }}
    >
      <div className="dialog-panel">
        <button type="button" className="dialog-close" onClick={close} aria-label="Close artwork sheet">
          <X size={20} strokeWidth={1.6} />
        </button>

        <div className="dialog-grid">
          <div className="dialog-art">
            <div className="dialog-art-frame">
              <img
                src={getPlateURL(plate)}
                alt={`${plate.title}, ${plate.year} — ${plate.medium}`}
                draggable="false"
              />
            </div>
          </div>

          <div className="dialog-info">
            <p className="dialog-room">
              {plate.room} — {plate.hour}
            </p>
            <h2 id={titleId} className="dialog-title">
              {plate.title}
            </h2>
            <p className="dialog-meta">
              {plate.year}, {plate.medium}, {plate.number}
            </p>

            <div className="dialog-rule" aria-hidden="true" />

            {plate.note.map((paragraph) => (
              <p key={paragraph.slice(0, 28)} className="dialog-note">
                {paragraph}
              </p>
            ))}

            <div className="dialog-palette">
              <p className="dialog-label">Pigments</p>
              <ul className="swatches">
                {plate.pigmentList.map((pigment) => (
                  <li key={pigment.name}>
                    <span className="swatch" style={{ background: pigment.hex }} aria-hidden="true" />
                    <span className="swatch-name">{pigment.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="dialog-nav">
              <button
                type="button"
                className="dialog-step"
                onClick={() => onStep(-1)}
                aria-label="Previous plate"
              >
                <ArrowLeft size={18} strokeWidth={1.6} />
                <span>Previous</span>
              </button>
              <span className="dialog-count" aria-live="polite">
                {index + 1} / {PLATES.length}
              </span>
              <button type="button" className="dialog-step" onClick={() => onStep(1)} aria-label="Next plate">
                <span>Next</span>
                <ArrowRight size={18} strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
