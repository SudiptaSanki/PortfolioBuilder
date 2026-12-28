import { useEffect, useRef } from 'react';

/* --------------------------------------------------------------------------
   Central dark-aperture modal shell.
   Opens with a chromatic glass-ring expansion (three iridescent rings iris
   outward around the panel while the frosted black aperture scales in).
   Handles Escape, backdrop click, focus trap and focus restore.
   -------------------------------------------------------------------------- */
export default function ApertureModal({ kicker, titleId, testid, closeTestid, onClose, children }) {
  const veilRef = useRef(null);
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const prev = document.activeElement;
    if (closeRef.current) closeRef.current.focus({ preventScroll: true });

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const nodes = panelRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !panelRef.current.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !panelRef.current.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      if (prev && typeof prev.focus === 'function' && document.contains(prev)) prev.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div
      className="aperture-veil"
      ref={veilRef}
      data-testid={testid}
      data-state="open"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="aperture-rings" aria-hidden="true" data-testid={`${testid}-rings`}>
        <span className="aperture-rings__art" />
        <span className="aperture-iris" />
        <span className="aperture-glass" />
      </div>
      <div className="aperture" ref={panelRef} role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <div className="aperture__sheen" aria-hidden="true" />
        <div className="aperture__head">
          <span className="aperture__kicker">{kicker}</span>
          <button
            type="button"
            className="aperture__close"
            ref={closeRef}
            data-testid={closeTestid}
            onClick={onClose}
            aria-label="Close dialog"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
              <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="aperture__body">{children}</div>
      </div>
    </div>
  );
}
