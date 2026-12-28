'use client';

import { useCallback } from 'react';
import useModalDialog from './useModalDialog';
import CvSheet from './CvSheet';
import { CloseIcon, PrintIcon } from './Icons';

export default function CvDialog({ open, onClose }) {
  const ref = useModalDialog(open, onClose);

  const handlePrint = useCallback(() => {
    const body = document.body;
    body.classList.add('is-printing-cv');
    try {
      window.print();
    } catch (e) {
      /* printing unavailable — ignore */
    }
    window.setTimeout(() => body.classList.remove('is-printing-cv'), 1400);
  }, []);

  return (
    <dialog ref={ref} className="dialog dialog--cv" data-testid="cv-dialog" aria-labelledby="cv-dialog-title">
      <div className="dialog__panel">
        <header className="dialog__bar">
          <div className="dialog__bar-meta">
            <span className="dialog__code">DOC-01</span>
            <span className="dialog__tag">Printable CV · A4 · dark ink on white</span>
          </div>
          <div className="cv-toolbar">
            <button type="button" className="btn btn--primary btn--sm" onClick={handlePrint} data-testid="cv-print">
              <PrintIcon />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              className="dialog__close"
              onClick={onClose}
              aria-label="Close CV sheet"
              data-testid="cv-dialog-close"
            >
              <CloseIcon />
            </button>
          </div>
        </header>

        <div className="dialog__scroll dialog__scroll--cv">
          <h2 className="sr-only" id="cv-dialog-title">
            Curriculum Vitae — Elena Vance
          </h2>
          <CvSheet id="cv-sheet-screen" />
          <p className="cv-print-hint">
            “Print / Save PDF” prints only this sheet — no site chrome, A4, dark ink on white.
          </p>
        </div>
      </div>
    </dialog>
  );
}
