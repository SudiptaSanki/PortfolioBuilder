import { useEffect, useRef } from 'react';

// Magnetic dot + ring cursor. Desktop fine pointers only, off under reduced motion.
export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return undefined;

    const root = document.documentElement;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;
    root.classList.add('has-cursor');

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;

    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const over = (e) => {
      const t = e.target instanceof Element ? e.target : null;
      const interactive = t && t.closest('a, button, [data-magnetic], summary, [role="button"], input[type="range"]');
      const text = t && t.closest('input, textarea, select');
      ring.classList.toggle('is-hover', !!interactive);
      ring.classList.toggle('is-text', !!text);
      dot.classList.toggle('is-hover', !!interactive);
    };
    const leave = () => {
      x = -100;
      y = -100;
      dot.style.transform = 'translate3d(-100px, -100px, 0)';
    };
    const down = () => ring.classList.add('is-down');
    const up = () => ring.classList.remove('is-down');

    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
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
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
}
