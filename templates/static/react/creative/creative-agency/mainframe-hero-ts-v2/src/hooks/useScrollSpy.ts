import { useEffect, useState } from 'react';

/**
 * Returns the id of the section currently under a probe line (35% down the
 * viewport). An empty string means the visitor is still in the hero. The `ids`
 * array must be stable (module-level constant) to avoid re-subscribing.
 */
export function useScrollSpy(ids: readonly string[], probe = 0.35): string {
  const [active, setActive] = useState('');

  useEffect(() => {
    let raf = 0;

    const compute = () => {
      raf = 0;
      // Probe line sits 35% down the viewport, never closer than 118px to the top
      // so short landscape viewports (844×390) still register the section just below the navbar.
      const line = Math.max(window.innerHeight * probe, 118);
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= line && rect.bottom > 0) current = id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom && ids.length > 0) current = ids[ids.length - 1];
      setActive((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [ids, probe]);

  return active;
}

export default useScrollSpy;
