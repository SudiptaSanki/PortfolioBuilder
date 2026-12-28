import { useEffect, useRef } from 'react';
import { BRAND, NAV } from '../data/site.js';
import useFocusTrap from '../hooks/useFocusTrap.js';

export default function IndexSheet({ open, onClose, onNavigate, onInquire }) {
  const ref = useRef(null);
  useFocusTrap(ref);
  const cbRef = useRef({ onClose, onNavigate, onInquire });
  cbRef.current = { onClose, onNavigate, onInquire };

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

  return (
    <dialog
      id="index-sheet"
      ref={ref}
      className="index-sheet"
      aria-labelledby="index-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="index-sheet__inner">
        <header className="index-sheet__top">
          <span id="index-title" className="brand brand--static">
            {BRAND.name}
          </span>
          <button type="button" className="sheet-close" data-sheet-close onClick={close}>
            Close
          </button>
        </header>

        <nav className="index-nav" aria-label="Index">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="index-nav__link"
              data-nav={item.id}
              onClick={(e) => {
                e.preventDefault();
                if (cbRef.current.onNavigate) cbRef.current.onNavigate(item.id);
              }}
            >
              <span className="index-nav__no">{item.no}</span>
              <span className="index-nav__label">{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="index-sheet__foot">
          <p>Prints · Editions of twelve · Oslo</p>
          <button
            type="button"
            className="text-link"
            data-index-inquire
            onClick={() => {
              if (cbRef.current.onInquire) cbRef.current.onInquire();
            }}
          >
            Print Inquiry
          </button>
        </div>
      </div>
    </dialog>
  );
}
