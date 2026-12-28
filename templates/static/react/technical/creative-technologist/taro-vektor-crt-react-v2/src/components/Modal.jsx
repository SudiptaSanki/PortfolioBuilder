import { useEffect, useRef } from 'react';

/* Native <dialog> wrapper:
   - showModal() for focus trapping + inert background
   - enters with a crisp ease-out / spring curve; exits faster (CSS drives both, see main.css)
   - Escape (cancel) and backdrop click close through onClose
   - restores focus to the trigger element on close
   - reduced motion: transitions collapse via the global media query */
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
      if (!dlg.open) {
        try {
          dlg.showModal();
        } catch (err) {
          dlg.setAttribute('open', '');
        }
      }
      // double rAF lets the browser paint the closed state before transitioning in
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => dlg.classList.add('is-open'));
      });
      const focusTarget = dlg.querySelector('[data-autofocus]') || dlg.querySelector('button');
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
      const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 230;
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
      }, delay);
    }

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      clearTimeout(timer);
    };
  }, [open]);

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
    <dialog
      ref={ref}
      className={`modal modal--${variant} ${className}`.trim()}
      aria-labelledby={labelledBy}
    >
      {children}
    </dialog>
  );
}
