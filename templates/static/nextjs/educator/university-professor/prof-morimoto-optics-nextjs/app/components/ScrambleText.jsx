'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import usePrefersReducedMotion from './usePrefersReducedMotion.js';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&/\\<>+=*';

/* Scramble-text decode on hover / focus. Width is locked by an invisible ghost copy,
   so decoding never reflows the navbar (Zero-CLS). Skipped under reduced motion. */
export default function ScrambleText({ text, className = '' }) {
  const reduced = usePrefersReducedMotion();
  const [display, setDisplay] = useState(text);
  const rafRef = useRef(0);
  const startRef = useRef(0);

  useEffect(() => {
    setDisplay(text);
    return () => cancelAnimationFrame(rafRef.current);
  }, [text]);

  const run = useCallback(() => {
    if (reduced) return;
    cancelAnimationFrame(rafRef.current);
    startRef.current = performance.now();
    const duration = 360;
    const tick = (now) => {
      const p = Math.min(1, (now - startRef.current) / duration);
      let out = '';
      for (let i = 0; i < text.length; i += 1) {
        if (text[i] === ' ') {
          out += ' ';
        } else if (p * (text.length + 4) > i + 2) {
          out += text[i];
        } else {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      setDisplay(out);
      if (p < 1) rafRef.current = requestAnimationFrame(tick);
      else setDisplay(text);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [reduced, text]);

  return (
    <span className={`scramble ${className}`.trim()} onPointerEnter={run} onFocus={run}>
      <span className="scramble__ghost" aria-hidden="true">{text}</span>
      <span className="scramble__live" aria-hidden="true">{display}</span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
