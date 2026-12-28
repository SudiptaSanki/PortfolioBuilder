import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

const LINKS = [
  { id: 'commissions', label: 'Commissions' },
  { id: 'process', label: 'Process' },
  { id: 'index', label: 'Foundry index' },
  { id: 'inquiry', label: 'Inquiry' },
];

export function BrandMark({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M13.6 2.2 5.4 13.6h5.1L8.3 21.8l8.6-12.4h-5.2z" fill="#FF7A2F" />
      <circle cx="18.6" cy="6.1" r="1.7" fill="#6ED3FF" />
      <circle cx="4.6" cy="19.4" r="1.1" fill="#6ED3FF" opacity="0.7" />
    </svg>
  );
}

export default function Header() {
  const [stuck, setStuck] = useState(false);
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const els = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(en.target.id);
        });
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [menuOpen]);

  const jump = (id) => (e) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      if (history.replaceState) history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <header ref={headerRef} className={`site-header ${stuck ? 'is-stuck' : ''} ${menuOpen ? 'is-open' : ''}`}>
      <div className="site-header__inner">
        <a className="brand" href="#top" aria-label="Cinder and Flux, back to top" onClick={jump('top')}>
          <BrandMark />
          <span className="brand__text">Cinder &amp; Flux</span>
        </a>

        <nav className="site-nav" aria-label="Sections">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`site-nav__link ${active === l.id ? 'is-active' : ''}`}
              data-nav={l.id}
              aria-current={active === l.id ? 'true' : undefined}
              onClick={jump(l.id)}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
        </button>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!menuOpen}>
        <nav aria-label="Sections, mobile">
          {LINKS.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`mobile-menu__link ${active === l.id ? 'is-active' : ''}`}
              style={{ '--d': `${i * 40}ms` }}
              onClick={jump(l.id)}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
