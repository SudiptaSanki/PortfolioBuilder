import { useEffect, useState } from 'react';

export default function TopBar({ onOpenIndex }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`topbar${scrolled ? ' is-scrolled' : ''}`}>
      <a className="topbar__mark" href="#top" aria-label="Signal and Noise — back to top">
        <span className="topbar__dots" aria-hidden="true">
          <i />
          <i />
        </span>
        <span className="topbar__name">Signal &amp; Noise</span>
      </a>
      <button type="button" className="topbar__index" onClick={onOpenIndex} aria-haspopup="dialog">
        Index
      </button>
    </header>
  );
}
