import { useEffect, useRef } from 'react';

/**
 * Magnetic tailor's needle + measuring-ring cursor (desktop fine-pointer only).
 * The copper dot follows the pointer instantly; the stitched ring trails with a
 * lerp and snaps magnetically toward [data-magnetic] controls.
 */
export default function Cursor({ enabled }) {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-cursor');
      return undefined;
    }
    document.documentElement.classList.add('has-cursor');
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    let x = window.innerWidth * 0.5;
    let y = window.innerHeight * 0.5;
    let rx = x;
    let ry = y;
    let tx = x;
    let ty = y;
    let raf = 0;

    const onMove = (e) => {
      document.documentElement.classList.add('cursor-armed');
      x = e.clientX;
      y = e.clientY;
      const target = e.target;
      const inter =
        target && target.closest
          ? target.closest('a, button, input, select, textarea, label, [data-cursor]')
          : null;
      let hover = false;
      let lbl = '';
      if (inter) {
        hover = true;
        lbl = inter.getAttribute('data-cursor-label') || '';
      } else if (target && target.closest && target.closest('.hero')) {
        hover = true;
        lbl = 'DRAG';
      }
      ring.classList.toggle('is-hover', hover);
      ring.classList.toggle('has-label', !!lbl);
      label.textContent = lbl;
      const magnetic = inter && inter.hasAttribute('data-magnetic');
      ring.classList.toggle('is-magnet', !!magnetic);
      if (magnetic) {
        const r = inter.getBoundingClientRect();
        tx = r.left + r.width / 2;
        ty = r.top + r.height / 2;
      } else {
        tx = x;
        ty = y;
      }
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(38deg)`;
    };

    const onDown = () => ring.classList.add('is-down');
    const onUp = () => ring.classList.remove('is-down');

    const loop = () => {
      rx += (tx - rx) * 0.18;
      ry += (ty - ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.classList.remove('has-cursor');
      document.documentElement.classList.remove('cursor-armed');
    };
  }, [enabled]);

  return (
    <div className="cursor" aria-hidden="true">
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef}>
        <span className="cursor-ring-inner" />
        <span className="cursor-label" ref={labelRef} />
      </div>
    </div>
  );
}
