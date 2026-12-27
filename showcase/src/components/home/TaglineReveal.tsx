'use client';

import { useEffect, useRef } from 'react';

interface TaglineRevealProps {
  lines: string[];
  /** Words (lowercase, punctuation stripped) that finish in the accent color. */
  accentWords?: string[];
}

function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n));
}

function buildEllipseClip(progress: number): string {
  if (progress >= 0.99) return 'none';
  const rx = (progress * 135).toFixed(1);
  const ry = (110 + progress * 55).toFixed(1);
  return `ellipse(${rx}% ${ry}% at -8% 50%)`;
}

/**
 * Scroll-driven curved clip-path arc reveal.
 * Renders dual-layer stacked line spans (muted base + full-contrast accent overlay)
 * and mutates CSS variables / clip-path directly on DOM refs in an
 * IntersectionObserver-gated requestAnimationFrame handler (zero React scroll re-renders).
 */
export default function TaglineReveal({ lines, accentWords = [] }: TaglineRevealProps) {
  const rootRef = useRef<HTMLParagraphElement | null>(null);
  const overlayRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const accentSet = new Set(accentWords.map((w) => w.toLowerCase()));

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const applyProgress = (p: number) => {
      const clamped = clamp01(p);
      const p1 = clamp01(clamped / 0.65);
      const p2 = clamp01((clamped - 0.3) / 0.7);
      const vals = [p1, p2];

      node.style.setProperty('--pb-arc-p1', p1.toFixed(4));
      node.style.setProperty('--pb-arc-p2', p2.toFixed(4));
      node.setAttribute('data-reveal-progress', clamped.toFixed(3));
      node.setAttribute('data-line1-progress', p1.toFixed(3));
      node.setAttribute('data-line2-progress', p2.toFixed(3));

      overlayRefs.current.forEach((el, idx) => {
        if (!el) return;
        const lp = idx === 0 ? p1 : idx === 1 ? p2 : vals[1];
        el.style.clipPath = buildEllipseClip(lp);
      });
    };

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      applyProgress(1);
      return;
    }

    let frame = 0;
    let inView = true;

    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const start = vh * 0.88;
      const end = vh * 0.32;
      const progress = (start - rect.top) / Math.max(1, start - end);
      applyProgress(progress);
    };

    const schedule = () => {
      if (!inView && frame) return;
      if (!frame) frame = requestAnimationFrame(update);
    };

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          inView = Boolean(entries[0]?.isIntersecting);
          schedule();
        },
        { rootMargin: '160px 0px', threshold: 0 }
      );
      io.observe(node);
    }

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (io) io.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [lines.length]);

  const renderTokens = (line: string, isOverlay: boolean) => {
    const tokens = line.split(' ');
    return tokens.map((w, wi) => {
      const key = w.toLowerCase().replace(/[^a-z0-9]/g, '');
      const isAccent = isOverlay && accentSet.has(key);
      return (
        <span key={wi}>
          <span className={isAccent ? 'text-[#e7b86b]' : undefined}>{w}</span>
          {wi < tokens.length - 1 ? ' ' : ''}
        </span>
      );
    });
  };

  return (
    <p
      ref={rootRef}
      data-reveal-progress="1"
      data-line1-progress="1"
      data-line2-progress="1"
      className="pb-arc-tagline max-w-[880px] text-4xl font-semibold leading-tight tracking-tight sm:text-5xl sm:leading-tight lg:text-6xl lg:leading-tight"
    >
      {lines.map((line, li) => (
        <span key={li} className="pb-arc-line relative block pb-[0.14em]">
          <span className="block text-[#3f3f46]">{renderTokens(line, false)}</span>
          <span
            ref={(el) => {
              overlayRefs.current[li] = el;
            }}
            aria-hidden="true"
            className="pb-arc-overlay pointer-events-none absolute inset-0 block text-[#f4f4f5]"
          >
            {renderTokens(line, true)}
          </span>
        </span>
      ))}
    </p>
  );
}
