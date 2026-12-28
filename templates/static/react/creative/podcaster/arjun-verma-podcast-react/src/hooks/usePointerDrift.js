import { useEffect, useRef } from 'react';

/* Normalised pointer position (-1..1), eased toward the real cursor each frame.
   Consumers read ref.current directly inside their own rAF loop, so pointer
   movement never triggers a React re-render. */
export function usePointerDrift(enabled) {
  const ref = useRef({ x: 0, y: 0, tx: 0, ty: 0, active: false });

  useEffect(() => {
    const s = ref.current;
    if (!enabled) {
      s.x = 0;
      s.y = 0;
      s.tx = 0;
      s.ty = 0;
      s.active = false;
      return undefined;
    }
    let raf = 0;
    const onMove = (e) => {
      s.tx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      s.ty = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      s.active = true;
    };
    const onLeave = () => {
      s.tx = 0;
      s.ty = 0;
      s.active = false;
    };
    const tick = () => {
      s.x += (s.tx - s.x) * 0.08;
      s.y += (s.ty - s.y) * 0.08;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('blur', onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('blur', onLeave);
    };
  }, [enabled]);

  return ref;
}
