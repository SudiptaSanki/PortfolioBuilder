import { useEffect, useState } from 'react';

export default function TopBar({ onOpenIndex }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`topbar${scrolled ? ' is-scrolled' : ''}`}>
      <a className="topbar__mark" href="#top" aria-label="Arjun Verma — back to top">
        Arjun Verma<span className="topbar__dot" aria-hidden="true">.</span>
      </a>
      <button
        type="button"
        className="topbar__index"
        onClick={onOpenIndex}
        aria-haspopup="dialog"
        aria-label="Open index"
      >
        <span className="topbar__index-text">Index</span>
        <span className="topbar__glyph" aria-hidden="true">
          <i />
          <i />
        </span>
      </button>
    </header>
  );
}
