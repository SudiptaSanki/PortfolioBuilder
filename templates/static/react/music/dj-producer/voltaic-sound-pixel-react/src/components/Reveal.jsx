import { useEffect, useRef, useState } from 'react';

/* Quiet entrance: opacity + 14px rise once, no layout shift. Immediately visible
   when prefers-reduced-motion is set or IntersectionObserver is unavailable. */
export default function Reveal({ children, as: Tag = 'div', className = '', delay = 0, reduced = false }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(reduced);

  useEffect(() => {
    if (reduced) {
      setShown(true);
      return undefined;
    }
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return undefined;
    }
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -6% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'is-in' : ''} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
