import { useEffect, useState } from 'react';

export interface TypewriterState {
  displayed: string;
  done: boolean;
}

/**
 * Reveals `text` one character at a time after `startDelay` ms,
 * then one character every `speed` ms.
 */
export function useTypewriter(text: string, speed = 38, startDelay = 600): TypewriterState {
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(false);

  // Wait for the opening delay before the first character appears.
  useEffect(() => {
    setIndex(0);
    setStarted(false);
    const delayTimer = window.setTimeout(() => setStarted(true), startDelay);
    return () => window.clearTimeout(delayTimer);
  }, [text, startDelay]);

  // Reveal one character per tick until the full text is on screen.
  useEffect(() => {
    if (!started || index >= text.length) return;
    const timer = window.setTimeout(() => setIndex((current) => current + 1), speed);
    return () => window.clearTimeout(timer);
  }, [started, index, speed, text.length]);

  return {
    displayed: text.slice(0, index),
    done: index >= text.length
  };
}

export default useTypewriter;
