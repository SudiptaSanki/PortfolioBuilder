import { useEffect, useRef } from 'react';

// Desktop target crosshair + lagging interactive ring cursor, with contextual labels
// (e.g. DRAG over the diorama, VIEW over world cards, MEET over team cards).
// Disabled on touch pointers and under prefers-reduced-motion.
export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return undefined;

    const root = document.documentElement;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return undefined;
    root.classList.add('has-cursor');

    let x = -120;
    let y = -120;
    let rx = -120;
    let ry = -120;
    let raf = 0;

    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const over = (e) => {
      const t = e.target instanceof Element ? e.target : null;
      const text = t && t.closest('input, textarea, select');
      const labelled = t && t.closest('[data-cursor-label]');
      const interactive = t && t.closest('a, button, summary, [role="button"], label, [data-magnetic]');
      const canvas = t && t.closest('[data-cursor-label="DRAG"]');

      ring.classList.toggle('is-text', !!text);
      ring.classList.toggle('is-hover', !!interactive && !text && !labelled);
      ring.classList.toggle('has-label', !!labelled && !text);
      dot.classList.toggle('is-hover', !!interactive && !text);
      dot.classList.toggle('is-hidden', !!text);
      if (labelled && !text) {
        label.textContent = labelled.getAttribute('data-cursor-label') || 'VIEW';
      }
      ring.classList.toggle('is-drag', !!canvas && !text);
    };

    const leave = () => {
      x = -120;
      y = -120;
      dot.style.transform = 'translate3d(-120px, -120px, 0)';
    };
    const down = () => {
      ring.classList.add('is-down');
      dot.classList.add('is-down');
    };
    const up = () => {
      ring.classList.remove('is-down');
      dot.classList.remove('is-down');
    };

    const loop = () => {
      rx += (x - rx) * 0.17;
      ry += (y - ry) * 0.17;
      ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerover', over, { passive: true });
    window.addEventListener('pointerdown', down, { passive: true });
    window.addEventListener('pointerup', up, { passive: true });
    document.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(loop);

    return () => {
      root.classList.remove('has-cursor');
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true">
        <span className="cursor-tick cursor-tick-n" />
        <span className="cursor-tick cursor-tick-e" />
        <span className="cursor-tick cursor-tick-s" />
        <span className="cursor-tick cursor-tick-w" />
      </div>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <span ref={labelRef} className="cursor-label" />
      </div>
    </>
  );
}
