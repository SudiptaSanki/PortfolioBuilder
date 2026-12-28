import { useCallback, useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export default function ShowDialog({ shows, index, onClose, onStep }) {
  const dialogRef = useRef(null);
  const show = index !== null && index !== undefined ? shows[index] : null;

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (show) {
      if (!dlg.open) {
        if (typeof dlg.showModal === 'function') dlg.showModal();
        else dlg.setAttribute('open', '');
      }
      const focusTarget = dlg.querySelector('.dialog-close');
      if (focusTarget) focusTarget.focus();
    } else if (dlg.open) {
      dlg.close();
    }
  }, [show]);

  const handleBackdrop = (e) => {
    if (e.target === dialogRef.current) onClose();
  };

  const handleCancel = (e) => {
    e.preventDefault();
    onClose();
  };

  const handleCloseEvent = () => {
    if (show) onClose();
  };

  const trapTab = useCallback((e) => {
    if (e.key !== 'Tab') return;
    const dlg = dialogRef.current;
    if (!dlg) return;
    const focusables = Array.from(
      dlg.querySelectorAll('button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    ).filter((el) => el.offsetParent !== null || el === document.activeElement);
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    if (!dlg.contains(active)) {
      e.preventDefault();
      first.focus();
      return;
    }
    if (e.shiftKey && active === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="show-dialog"
      aria-labelledby="show-dialog-title"
      onCancel={handleCancel}
      onClick={handleBackdrop}
      onClose={handleCloseEvent}
      onKeyDown={trapTab}
    >
      {show ? (
        <div className="sheet-panel">
          <button
            type="button"
            className="dialog-close"
            onClick={onClose}
            aria-label="Close production sheet"
          >
            <X size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>

          <figure className="show-sheet-figure">
            <img src={show.image} alt={show.imageAlt} width="1000" height="625" decoding="async" />
          </figure>

          <div className="show-sheet-body">
            <h2 id="show-dialog-title" className="show-sheet-title">
              {show.title}
            </h2>

            <dl className="show-sheet-meta">
              <div>
                <dt>City</dt>
                <dd>{show.city}</dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd className="tnum">{show.year}</dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>{show.role}</dd>
              </div>
              <div>
                <dt>Format</dt>
                <dd>{show.format}</dd>
              </div>
            </dl>

            <p className="show-sheet-summary">{show.summary}</p>

            <div className="show-sheet-lists">
              <section aria-labelledby="ros-heading">
                <h3 id="ros-heading">Run of show</h3>
                <ul className="sheet-list sheet-list--times">
                  {show.runOfShow.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </section>
              <section aria-labelledby="gear-heading">
                <h3 id="gear-heading">Gear list</h3>
                <ul className="sheet-list">
                  {show.gear.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="sheet-pager">
              <button type="button" className="btn btn-ghost btn-small" onClick={() => onStep(-1)}>
                Previous show
              </button>
              <button type="button" className="btn btn-ghost btn-small" onClick={() => onStep(1)}>
                Next show
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
