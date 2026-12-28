import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

/* Character-split kinetic headline reveal.
   segments: [{ text, accent? } | { br: true }]. Each word is clipped and each
   character rises on a short stagger. `play` forces the hero state after the
   preloader; otherwise an IntersectionObserver triggers on scroll, backed by a
   scroll listener and a light poll so a slow frame can never strand a heading. */
export default function SplitReveal({
  segments,
  as: Tag = 'h2',
  className = '',
  id,
  play,
  step = 11,
  ariaLabel
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (reduce) {
      setShown(true);
      return undefined;
    }
    if (play !== undefined) {
      if (play) setShown(true);
      return undefined;
    }
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return undefined;
    }

    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      setShown(true);
    };

    const inView = () => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight * 0.92 && r.bottom > 0;
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal();
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    io.observe(el);

    /* Scroll + resize fallback — reads the rect directly on the event so a
       starved frame can never skip past a heading */
    const check = () => {
      if (!done && inView()) reveal();
    };
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check, { passive: true });

    /* Light safety poll — a handful of getBoundingClientRect calls a second */
    const poll = window.setInterval(check, 160);
    const fallback = window.setTimeout(() => {
      if (el.getBoundingClientRect().top < window.innerHeight * 1.1) reveal();
    }, 900);

    return () => {
      window.clearTimeout(fallback);
      window.clearInterval(poll);
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
      io.disconnect();
    };
  }, [play, reduce]);

  let charIdx = 0;
  const fullText = segments
    .filter((s) => !s.br)
    .map((s) => s.text)
    .join('');

  return (
    <Tag
      ref={ref}
      id={id}
      className={`split-reveal ${shown ? 'is-in' : ''} ${className}`.trim()}
      style={{ '--step': `${step}ms` }}
      aria-label={ariaLabel || fullText}
    >
      <span className="split-inner" aria-hidden="true">
        {segments.map((seg, si) => {
          if (seg.br) return <br key={`br-${si}`} />;
          const tokens = seg.text.split(/(\s+)/);
          return (
            <span key={si} className={seg.accent ? 'split-seg split-seg--accent' : 'split-seg'}>
              {tokens.map((token, ti) => {
                if (/^\s+$/.test(token)) return ' ';
                return (
                  <span key={ti} className="split-word">
                    {token.split('').map((ch, ci) => {
                      const idx = charIdx;
                      charIdx += 1;
                      return (
                        <span key={ci} className="split-char" style={{ '--i': idx }}>
                          {ch}
                        </span>
                      );
                    })}
                  </span>
                );
              })}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
