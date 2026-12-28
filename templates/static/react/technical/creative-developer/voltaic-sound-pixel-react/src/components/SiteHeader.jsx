import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV } from '../data/content.js';

/* Sticky scroll-spy header with:
   - wordmark left, inline nav links right on >= 960px
   - a spring-sliding active indicator (spring-loaded-tab-rail concept, read-only
     from the cinematic-3d-shaders pack)
   - a compact menu sheet under 960px with 48px links and Escape / outside-close
   - a 2px scroll progress hairline along the bottom edge (scroll progress rail) */
export default function SiteHeader({ active, onNav, menuOpen, setMenuOpen, hoverCapable }) {
  const headerRef = useRef(null);
  const navRef = useRef(null);
  const indicatorRef = useRef(null);
  const linkRefs = useRef({});
  const barRef = useRef(null);
  const menuButtonRef = useRef(null);

  const positionIndicator = useCallback(() => {
    const ind = indicatorRef.current;
    const nav = navRef.current;
    if (!ind || !nav) return;
    const el = active ? linkRefs.current[active] : null;
    if (!el) {
      ind.style.opacity = '0';
      return;
    }
    const navRect = nav.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    ind.style.opacity = '1';
    ind.style.width = `${rect.width}px`;
    ind.style.transform = `translate3d(${rect.left - navRect.left}px, 0, 0)`;
  }, [active]);

  useLayoutEffect(() => {
    positionIndicator();
    const t = window.setTimeout(positionIndicator, 60);
    window.addEventListener('resize', positionIndicator);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(positionIndicator).catch(() => {});
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('resize', positionIndicator);
    };
  }, [positionIndicator, active]);

  // Scroll-driven stuck state and 2px progress rail, rAF-throttled.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const y = window.scrollY || 0;
      const p = Math.max(0, Math.min(1, y / max));
      if (barRef.current) barRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      if (headerRef.current) headerRef.current.classList.toggle('is-stuck', y > 24);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Close the compact menu on Escape, outside click, or wide resize.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        if (menuButtonRef.current) menuButtonRef.current.focus();
      }
    };
    const onDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 960) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen, setMenuOpen]);

  const brandClick = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    if (onNav) onNav('top', e);
  };

  const navClick = (id, e) => {
    setMenuOpen(false);
    if (onNav) onNav(id, e);
  };

  return (
    <header className="site-header" ref={headerRef}>
      <div className="header-inner wrap">
        <a className="brand" href="#top" onClick={brandClick} aria-label={`${BRAND.name}, back to top`}>
          <svg className="brand-mark" viewBox="0 0 32 32" width="26" height="26" aria-hidden="true" focusable="false">
            <rect x="3" y="15" width="5" height="14" rx="1.6" fill="#08D9D6" />
            <rect x="10.5" y="6" width="5" height="23" rx="1.6" fill="#F5F4F0" />
            <rect x="18" y="11" width="5" height="18" rx="1.6" fill="#FF2E63" />
            <rect x="25.5" y="3" width="4" height="26" rx="1.6" fill="#08D9D6" />
          </svg>
          <span className="brand-name">{BRAND.name}</span>
        </a>

        <nav className="desktop-nav" ref={navRef} aria-label="Primary">
          <span className="nav-indicator" ref={indicatorRef} aria-hidden="true" />
          {NAV.map((item) => (
            <a
              key={item.id}
              ref={(node) => {
                linkRefs.current[item.id] = node;
              }}
              href={`#${item.id}`}
              className={`nav-link ${active === item.id ? 'is-active' : ''}`}
              aria-current={active === item.id ? 'location' : undefined}
              data-nav={item.id}
              onClick={(e) => navClick(item.id, e)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="menu-toggle"
          ref={menuButtonRef}
          aria-expanded={menuOpen}
          aria-controls="compact-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={20} strokeWidth={1.5} aria-hidden="true" /> : <Menu size={20} strokeWidth={1.5} aria-hidden="true" />}
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      <div id="compact-menu" className={`compact-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <nav className="compact-nav wrap" aria-label="Compact primary">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`compact-link ${active === item.id ? 'is-active' : ''}`}
              data-compact-nav={item.id}
              tabIndex={menuOpen ? 0 : -1}
              onClick={(e) => navClick(item.id, e)}
            >
              <span>{item.label}</span>
              <span className="compact-dot" aria-hidden="true" />
            </a>
          ))}
          <p className="compact-note">Advance inbox: {BRAND.email}</p>
        </nav>
      </div>

      <div className="scroll-rail" aria-hidden="true">
        <span className="scroll-rail-fill" ref={barRef} />
      </div>
    </header>
  );
}
