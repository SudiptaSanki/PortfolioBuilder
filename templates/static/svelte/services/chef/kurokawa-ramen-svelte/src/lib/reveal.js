// Svelte 5 attachment: scroll-reveal on first intersection (transform + opacity only,
// so it never contributes to CLS). Skipped entirely under prefers-reduced-motion.
// Usage: {@attach reveal()} or {@attach reveal({ delay: 90 })}
export function reveal(params = {}) {
  return (node) => {
    if (typeof window === 'undefined') return;
    const delay = params.delay ?? 0;
    if (delay) node.style.setProperty('--reveal-delay', `${delay}ms`);
    node.classList.add('reveal');

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      node.classList.add('is-in');
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.classList.add('is-in');
            io.disconnect();
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    io.observe(node);
    return () => io.disconnect();
  };
}
