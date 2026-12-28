import { useEffect, useState } from 'react';

function readInitial() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/* Reads the media query synchronously on the first render, so the preloader,
   canvas loops, token springs and cursor never start for visitors who ask
   their system for reduced motion. */
export function useReducedMotion() {
  const [reduce, setReduce] = useState(readInitial);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduce(Boolean(mq.matches));
    update();
    if (mq.addEventListener) mq.addEventListener('change', update);
    else mq.addListener(update);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', update);
      else mq.removeListener(update);
    };
  }, []);

  return reduce;
}
