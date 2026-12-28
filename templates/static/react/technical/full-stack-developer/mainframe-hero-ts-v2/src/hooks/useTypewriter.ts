import { useEffect, useState } from 'react';

export interface TypewriterState {
  displayed: string;
  done: boolean;
}

/**
 * Reveals `text` one character at a time after `startDelay` ms,
 * then one character every `speed` ms. Pass `instant` (reduced motion)
 * to show the whole sentence at once.
 */
export function useTypewriter(
  text: string,
  speed = 38,
  startDelay = 600,
  instant = false
): TypewriterState {
  const [index, setIndex] = useState(instant ? text.length : 0);
  const [started, setStarted] = useState(instant);

  useEffect(() => {
    if (instant) {
      setIndex(text.length);
      setStarted(true);
      return;
    }
    setIndex(0);
    setStarted(false);
    const delayTimer = window.setTimeout(() => setStarted(true), startDelay);
    return () => window.clearTimeout(delayTimer);
  }, [text, startDelay, instant]);

  useEffect(() => {
    if (instant || !started || index >= text.length) return;
    const timer = window.setTimeout(() => setIndex((current) => current + 1), speed);
    return () => window.clearTimeout(timer);
  }, [started, index, speed, text.length, instant]);

  return {
    displayed: instant ? text : text.slice(0, index),
    done: instant || index >= text.length
  };
}

export default useTypewriter;
