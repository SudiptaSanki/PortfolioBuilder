import { useEffect } from 'react';

/* Progressive scroll reveal. Transform + opacity only, so nothing reflows.
   Reduced motion and browsers without IntersectionObserver reveal immediately. */
export function useReveal() {
  useEffect(() => {
    const show = (el) => {
      el.classList.add('is-in');
      el.dataset.in = '1';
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
      { rootMargin: '0px 0px -5% 0px', threshold: 0.06 }
    );

    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.96) show(el);
      else io.observe(el);
    });

    /* Safety net: if observation is ever missed, nothing stays invisible. */
    const fallback = window.setTimeout(() => {
      els.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 1.2) show(el);
      });
    }, 900);

    return () => {
      window.clearTimeout(fallback);
      io.disconnect();
    };
  }, []);
}
