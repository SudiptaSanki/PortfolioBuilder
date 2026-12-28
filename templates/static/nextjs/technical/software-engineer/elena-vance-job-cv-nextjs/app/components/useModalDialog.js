'use client';

import { useEffect, useRef } from 'react';

/* Native <dialog> controller: showModal() when open, close() when not, Escape + backdrop
   close, scroll lock (html overflow hidden) while open. Returns the dialog ref. */
export default function useModalDialog(open, onClose) {
  const ref = useRef(null);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return undefined;
    const html = document.documentElement;

    if (open) {
      if (!dlg.open) {
        if (typeof dlg.showModal === 'function') dlg.showModal();
        else dlg.setAttribute('open', '');
      }
      const prevOverflow = html.style.overflow;
      html.style.overflow = 'hidden';

      const onCancel = (e) => {
        e.preventDefault();
        onClose();
      };
      const onClick = (e) => {
        if (e.target === dlg) onClose();
      };
      dlg.addEventListener('cancel', onCancel);
      dlg.addEventListener('click', onClick);
      return () => {
        dlg.removeEventListener('cancel', onCancel);
        dlg.removeEventListener('click', onClick);
        html.style.overflow = prevOverflow;
      };
    }

    if (dlg.open) {
      if (typeof dlg.close === 'function') dlg.close();
      else dlg.removeAttribute('open');
    }
    return undefined;
  }, [open, onClose]);

  return ref;
}
