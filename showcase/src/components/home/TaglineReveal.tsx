'use client';

import { useEffect, useRef, useState } from 'react';

interface TaglineRevealProps {
  lines: string[];
  /** Words (lowercase, punctuation stripped) that finish in the accent color. */
  accentWords?: string[];
}

/**
 * Large type moment. Each word moves from a muted tone to full color, one at
 * a time in reading order, as the block scrolls past a trigger line. Scroll
 * work is throttled through requestAnimationFrame.
 */
export default function TaglineReveal({ lines, accentWords = [] }: TaglineRevealProps) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const words = lines.map((l) => l.split(' '));
  const total = words.reduce((n, l) => n + l.length, 0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const raf = requestAnimationFrame(() => setActive(total));
      return () => cancelAnimationFrame(raf);
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      // Starts when the block top reaches 85% of the viewport, completes at 40%.
      const start = vh * 0.85;
      const end = vh * 0.4;
      const progress = (start - rect.top) / (start - end + rect.height * 0.5);
      const clamped = Math.min(1, Math.max(0, progress));
      setActive(Math.round(clamped * total));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [total]);

  let index = 0;
  return (
    <p
      ref={ref}
      className="max-w-[880px] text-4xl font-semibold leading-tight tracking-tight sm:text-5xl sm:leading-tight lg:text-6xl lg:leading-tight"
    >
      {words.map((line, li) => (
        <span key={li} className="block">
          {line.map((w, wi) => {
            const i = index++;
            const key = w.toLowerCase().replace(/[^a-z0-9]/g, '');
            const accent = accentWords.includes(key);
            return (
              <span key={wi}>
                <span
                  className={`pb-word${accent ? ' pb-word-accent' : ''}`}
                  data-on={i < active ? 'true' : 'false'}
                >
                  {w}
                </span>
                {wi < line.length - 1 ? ' ' : ''}
              </span>
            );
          })}
        </span>
      ))}
    </p>
  );
}
