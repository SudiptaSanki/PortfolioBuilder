import { useEffect } from 'react';

/* Progressive scroll reveal for `.reveal` blocks. Transform and opacity only,
   so nothing reflows and CLS stays at zero. Reduced motion and browsers
   without IntersectionObserver reveal everything immediately. */
export function useReveal() {
  useEffect(() => {
    const show = (el) => {
      el.classList.add('is-in');
    };
    const els = Array.from(document.querySelectorAll('.reveal'));
    if (!els.length) return undefined;

    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce || typeof IntersectionObserver === 'undefined') {
      els.forEach(show);
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
    );

    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.95) show(el);
      else io.observe(el);
    });

    /* Safety net so nothing can stay hidden if observation is missed. */
    const fallback = window.setTimeout(() => {
      els.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 1.15) show(el);
      });
    }, 1100);

    return () => {
      window.clearTimeout(fallback);
      io.disconnect();
    };
  }, []);
}
