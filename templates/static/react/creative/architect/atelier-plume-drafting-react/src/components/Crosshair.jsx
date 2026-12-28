import { useEffect, useRef } from 'react';

// Live coordinate crosshair cursor (desktop fine pointer only — hidden on touch via CSS + JS).
// Spans the viewport with two drafting hairlines and prints A1 sheet coordinates in millimetres.
export default function Crosshair({ enabled }) {
  const rootRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    if (!enabled) return undefined;
    const root = rootRef.current;
    if (!root) return undefined;
    let px = 0;
    let py = 0;
    let shown = false;

    const apply = () => {
      rafRef.current = 0;
      root.style.setProperty('--mx', `${px}px`);
      root.style.setProperty('--my', `${py}px`);
      // A1 sheet = 841 × 594 mm mapped across the viewport
      const mmX = (px / Math.max(1, window.innerWidth)) * 841;
      const mmY = (py / Math.max(1, window.innerHeight)) * 594;
      const sx = mmX.toFixed(1);
      const sy = mmY.toFixed(1);
      const hx = document.querySelector('[data-sheet-x]');
      const hy = document.querySelector('[data-sheet-y]');
      if (hx) hx.textContent = sx;
      if (hy) hy.textContent = sy;
    };

    const onMove = (e) => {
      px = e.clientX;
      py = e.clientY;
      if (!shown) {
        shown = true;
        root.dataset.on = '1';
        apply();
        return;
      }
      if (!rafRef.current) rafRef.current = requestAnimationFrame(apply);
    };
    const onLeave = (e) => {
      if (e.relatedTarget === null) {
        shown = false;
        root.dataset.on = '0';
      }
    };
    const onDown = () => {
      root.dataset.down = '1';
    };
    const onUp = () => {
      root.dataset.down = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div className="xhair" ref={rootRef} data-on="0" aria-hidden="true">
      <span className="xhair__h" />
      <span className="xhair__v" />
      <span className="xhair__box" />
    </div>
  );
}
