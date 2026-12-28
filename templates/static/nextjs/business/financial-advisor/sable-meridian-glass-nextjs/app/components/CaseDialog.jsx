'use client';

import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export default function CaseDialog({ study, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = 'hidden';

    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    dialog.focus();

    return () => {
      root.style.overflow = prevOverflow;
      if (dialog.open && typeof dialog.close === 'function') dialog.close();
    };
  }, []);

  const handleCancel = (event) => {
    event.preventDefault();
    onClose();
  };

  const handleBackdrop = (event) => {
    if (event.target === dialogRef.current) onClose();
  };

  const handleKeyDown = (event) => {
    if (event.key !== 'Tab') return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const focusables = Array.from(
      dialog.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')
    ).filter((el) => !el.disabled && el.getClientRects().length > 0);
    if (focusables.length === 0) {
      event.preventDefault();
      dialog.focus();
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    if (!dialog.contains(active) || active === dialog) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
      return;
    }
    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="case-dialog"
      aria-labelledby="case-title"
      tabIndex={-1}
      onCancel={handleCancel}
      onClick={handleBackdrop}
      onKeyDown={handleKeyDown}
    >
      <article className="case-sheet">
        <header className="case-head">
          <div className="case-top">
            <p className="case-meta">
              <span>{study.discipline}</span>
              <span className="case-sep" aria-hidden="true">/</span>
              <span>{study.sector}</span>
              <span className="case-year">{study.year}</span>
            </p>
            <button type="button" className="icon-btn case-close" onClick={onClose} aria-label="Close case study">
              <X size={20} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
          <p className="case-client">{study.client}</p>
          <h2 id="case-title" className="case-title">
            {study.headline}
          </h2>
          <p className="case-summary">{study.summary}</p>
        </header>

        <div className="case-body">
          <section className="case-col">
            <h3>Overview</h3>
            {study.overview.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            <h3>What changed</h3>
            <p>{study.outcomes}</p>
          </section>

          <section className="case-col">
            <h3>How it is built</h3>
            <ul className="case-notes">
              {study.architecture.map((note) => (
                <li key={note.slice(0, 24)}>{note}</li>
              ))}
            </ul>
            <h3>Deliverables</h3>
            <ul className="case-deliverables">
              {study.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <footer className="case-foot">
          <p>{study.team}</p>
          <button type="button" className="btn btn-quiet case-done" onClick={onClose}>
            Back to selected work
          </button>
        </footer>
      </article>
    </dialog>
  );
}
