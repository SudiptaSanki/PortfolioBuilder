import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' }
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      const probe = y + window.innerHeight * 0.34;
      let current = '';
      for (const { id } of LINKS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + y;
        if (probe >= top) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Quiet magnetic lean, adapted from the magnetic-pill-nav pack module:
  // each nav link drifts a few pixels toward the pointer as it passes, then settles.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return undefined;
    const mqHover = window.matchMedia('(hover: hover)');
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const links = () => Array.from(nav.querySelectorAll('a'));
    const onMove = (e) => {
      if (!mqHover.matches || mqReduce.matches) return;
      for (const a of links()) {
        const r = a.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const reach = r.width / 2 + 34;
        const lean = Math.abs(dx) < reach ? Math.max(-3.5, Math.min(3.5, dx * 0.09)) : 0;
        a.style.transform = lean ? `translateX(${lean.toFixed(2)}px)` : '';
      }
    };
    const reset = () => {
      for (const a of links()) a.style.transform = '';
    };
    nav.addEventListener('pointermove', onMove);
    nav.addEventListener('pointerleave', reset);
    return () => {
      nav.removeEventListener('pointermove', onMove);
      nav.removeEventListener('pointerleave', reset);
    };
  }, []);

  return (
    <header className={`site-head${scrolled ? ' is-scrolled' : ''}`}>
      <a className="site-head__mark" href="#top" aria-label="Oren Halvorsen, back to top">
        Oren Halvorsen
      </a>
      <nav className="site-head__nav" aria-label="Primary" ref={navRef}>
        {LINKS.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={active === id ? 'is-active' : undefined}
            aria-current={active === id ? 'location' : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
