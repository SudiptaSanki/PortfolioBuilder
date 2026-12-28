import { useEffect, useState } from 'react';

/* A fine, hovering pointer (desktop mouse or trackpad). Media query first; a
   non-touch fallback covers headless browsers that report no pointer type. */
export function detectFinePointer() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) return true;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const touch =
    (typeof navigator !== 'undefined' && (navigator.maxTouchPoints || 0) > 0) ||
    (typeof window !== 'undefined' && 'ontouchstart' in window);
  return !coarse && !touch;
}

export function useFinePointer() {
  const [fine, setFine] = useState(detectFinePointer);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const queries = [
      window.matchMedia('(hover: hover) and (pointer: fine)'),
      window.matchMedia('(pointer: coarse)')
    ];
    const update = () => setFine(detectFinePointer());
    update();
    queries.forEach((mq) => {
      if (mq.addEventListener) mq.addEventListener('change', update);
      else mq.addListener(update);
    });
    return () => {
      queries.forEach((mq) => {
        if (mq.removeEventListener) mq.removeEventListener('change', update);
        else mq.removeListener(update);
      });
    };
  }, []);

  return fine;
}
