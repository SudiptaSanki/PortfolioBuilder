import { useEffect, useRef } from 'react';

/* Wires a native <dialog> to React state: showModal() on open, close() on
   close, backdrop click closes, Esc (native cancel) closes, page scroll locks
   while any modal is open, focus stays inside on Tab, and the `close` event
   always syncs state back. */
export function useModalDialog(open, onClose) {
  const ref = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return undefined;
    if (open && !dialog.open) {
      try {
        dialog.showModal();
      } catch (e) {
        dialog.setAttribute('open', '');
      }
      document.documentElement.classList.add('is-locked');
    } else if (!open && dialog.open) {
      dialog.close();
      document.documentElement.classList.remove('is-locked');
    }
    return () => {
      if (dialog.open) dialog.close();
      document.documentElement.classList.remove('is-locked');
    };
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return undefined;
    const handleClose = () => {
      document.documentElement.classList.remove('is-locked');
      onCloseRef.current && onCloseRef.current();
    };
    const handleClick = (e) => {
      if (e.target === dialog) onCloseRef.current && onCloseRef.current();
    };
    const handleKeyDown = (e) => {
      if (e.key !== 'Tab' || !dialog.open) return;
      const focusables = Array.from(
        dialog.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.getClientRects().length > 0);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (e.shiftKey) {
        if (active === first || !dialog.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last || !dialog.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    };
    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('click', handleClick);
    dialog.addEventListener('keydown', handleKeyDown);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('click', handleClick);
      dialog.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return ref;
}
