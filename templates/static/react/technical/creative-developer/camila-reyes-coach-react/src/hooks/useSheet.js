import { useEffect } from 'react';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Native <dialog> showModal / close wiring + backdrop click + Escape + Tab trap. */
export default function useSheet(ref, open, onClose) {
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      if (typeof d.showModal === 'function') d.showModal();
      else d.setAttribute('open', '');
      const body = d.querySelector('.sheet__body, .menu__body');
      if (body) body.scrollTop = 0;
    } else if (!open && d.open) {
      d.close();
    }
  }, [open, ref]);

  const onCancel = (e) => {
    e.preventDefault();
    onClose();
  };

  const onClick = (e) => {
    if (e.target === ref.current) onClose();
  };

  const onKeyDown = (e) => {
    if (e.key !== 'Tab') return;
    const d = ref.current;
    if (!d) return;
    const nodes = Array.from(d.querySelectorAll(FOCUSABLE)).filter(
      (el) => el.getClientRects().length > 0 && !el.hasAttribute('hidden')
    );
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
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

  return { onCancel, onClick, onKeyDown };
}
