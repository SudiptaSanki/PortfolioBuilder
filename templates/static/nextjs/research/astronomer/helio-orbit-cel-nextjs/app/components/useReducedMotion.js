'use client';

import { useEffect, useState } from 'react';

/* Tracks prefers-reduced-motion. Starts false on the server so hydration matches;
   CSS also guards every animation so a reduced-motion visitor never sees motion. */
export default function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(mq.matches);
    apply();
    if (mq.addEventListener) mq.addEventListener('change', apply);
    else mq.addListener?.(apply);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', apply);
      else mq.removeListener?.(apply);
    };
  }, []);
  return reduced;
}
