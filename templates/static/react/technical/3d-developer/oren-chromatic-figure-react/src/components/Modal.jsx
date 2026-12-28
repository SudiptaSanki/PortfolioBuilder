import { useEffect, useRef } from 'react';

/* Native <dialog> wrapper.
   - showModal() gives the focus trap and an inert page behind it
   - enter: 280ms cubic-bezier(.16,1,.3,1); exit: 160ms ease-out (CSS drives both)
   - Escape (cancel) and a click on the backdrop close through onClose
   - focus returns to the trigger element on close
   - reduced motion collapses the transition duration to 0 */
export default function Modal({ open, onClose, variant = 'sheet', labelledBy, className = '', children }) {
  const ref = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const restoreRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return undefined;
    let raf1 = 0;
    let raf2 = 0;
    let timer = 0;

    if (open) {
      if (!wasOpenRef.current) {
        restoreRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      }
      wasOpenRef.current = true;
      document.documentElement.classList.add('has-dialog');
      if (!dlg.open) {
        try {
          dlg.showModal();
        } catch (err) {
          dlg.setAttribute('open', '');
        }
      }
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => dlg.classList.add('is-open'));
      });
      const focusTarget = dlg.querySelector('[data-autofocus]') || dlg.querySelector('button, [href], input, textarea, select');
      timer = window.setTimeout(() => {
        if (focusTarget && typeof focusTarget.focus === 'function') {
          try {
            focusTarget.focus({ preventScroll: true });
          } catch (err) {
            /* noop */
          }
        }
      }, 30);
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      dlg.classList.remove('is-open');
      const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 180;
      timer = window.setTimeout(() => {
        if (dlg.open) {
          try {
            dlg.close();
          } catch (err) {
            dlg.removeAttribute('open');
          }
        }
        const back = restoreRef.current;
        if (back && document.contains(back)) {
          try {
            back.focus({ preventScroll: true });
          } catch (err) {
            /* noop */
          }
        }
        restoreRef.current = null;
        if (!document.querySelector('dialog[open]')) document.documentElement.classList.remove('has-dialog');
      }, delay);
    }

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      clearTimeout(timer);
    };
  }, [open]);

  // Explicit Tab wrap: native <dialog> lets focus fall to <body> for one stop when the
  // last control is passed, so wrap first<->last here for a hard trap in every browser.
  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Tab' || !dlg.open) return;
      const nodes = Array.from(
        dlg.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => {
        const r = el.getBoundingClientRect();
        const s = getComputedStyle(el);
        return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none';
      });
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;
      const outside = !dlg.contains(active) || active === dlg;
      if (e.shiftKey) {
        if (outside || active === first) {
          e.preventDefault();
          last.focus();
        }
      } else if (outside || active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    dlg.addEventListener('keydown', onKey);
    return () => dlg.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return undefined;
    const onCancel = (e) => {
      e.preventDefault();
      onCloseRef.current?.();
    };
    const onClick = (e) => {
      if (e.target !== dlg) return;
      const r = dlg.getBoundingClientRect();
      const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      if (outside) onCloseRef.current?.();
    };
    dlg.addEventListener('cancel', onCancel);
    dlg.addEventListener('click', onClick);
    return () => {
      dlg.removeEventListener('cancel', onCancel);
      dlg.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <dialog ref={ref} className={`modal modal--${variant} ${className}`.trim()} aria-labelledby={labelledBy}>
      {children}
    </dialog>
  );
}
