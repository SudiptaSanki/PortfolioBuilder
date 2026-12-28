'use client';

import { useEffect, useRef } from 'react';

/**
 * Wires a native <dialog> to React state.
 *  - open=true  -> showModal() (focus trap, inert background, Escape handled natively)
 *  - Escape      -> the cancel event is intercepted so state stays in sync with the DOM
 *  - backdrop    -> pointerdown outside the dialog's own box closes it
 *  - keeps documentElement.has-modal in sync so page scroll locks while any dialog is open
 */
export function useModalDialog(open, onClose) {
  const ref = useRef(null);
  const closeRef = useRef(onClose);
  const openRef = useRef(open);
  closeRef.current = onClose;
  openRef.current = open;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      // Reserve the scrollbar's width before locking scroll so the page behind
      // the backdrop never shifts sideways when the classic scrollbar disappears.
      const root = document.documentElement;
      if (!root.style.getPropertyValue('--sbw')) {
        const sbw = Math.max(0, window.innerWidth - root.clientWidth);
        root.style.setProperty('--sbw', `${sbw}px`);
      }
      d.showModal();
      root.classList.add('has-modal');
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;

    const syncClass = () => {
      const root = document.documentElement;
      const anyOpen = !!document.querySelector('dialog[open]');
      root.classList.toggle('has-modal', anyOpen);
      if (!anyOpen) root.style.removeProperty('--sbw');
    };

    const onCancel = (e) => {
      e.preventDefault();
      closeRef.current?.();
    };

    const onCloseEvt = () => {
      syncClass();
      if (openRef.current) closeRef.current?.();
    };

    const onPointerDown = (e) => {
      if (e.target !== d) return;
      const r = d.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) closeRef.current?.();
    };

    // Keep Tab / Shift+Tab cycling inside the modal (some browsers let focus escape to chrome).
    const onKeyDown = (e) => {
      if (e.key !== 'Tab' || !d.open) return;
      const focusables = Array.from(
        d.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.getClientRects().length > 0);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (e.shiftKey) {
        if (active === first || !d.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last || !d.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    };

    d.addEventListener('cancel', onCancel);
    d.addEventListener('close', onCloseEvt);
    d.addEventListener('pointerdown', onPointerDown);
    d.addEventListener('keydown', onKeyDown);
    return () => {
      d.removeEventListener('cancel', onCancel);
      d.removeEventListener('close', onCloseEvt);
      d.removeEventListener('pointerdown', onPointerDown);
      d.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return ref;
}
