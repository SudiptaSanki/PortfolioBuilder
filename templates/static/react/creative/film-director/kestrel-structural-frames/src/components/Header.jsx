import { useCallback, useEffect, useRef, useState } from 'react';

const NAV = [
  { href: '#timeline', label: 'Timeline', num: '01' },
  { href: '#compare', label: 'Compare', num: '02' },
  { href: '#systems', label: 'Systems', num: '03' },
  { href: '#projects', label: 'Projects', num: '04' },
  { href: '#lab', label: 'Load Lab', num: '05' }
];

export default function Header({ onBid, audio }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const burgerRef = useRef(null);
  const drawerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = useCallback((returnFocus) => {
    setMenuOpen(false);
    if (returnFocus) {
      window.requestAnimationFrame(() => burgerRef.current?.focus());
    }
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      const first = drawerRef.current?.querySelector('a[href], button:not([disabled])');
      if (first) first.focus();
    }, 40);

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu(true);
        return;
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const nodes = drawerRef.current.querySelectorAll('a[href], button:not([disabled])');
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const onResize = () => {
      if (window.innerWidth > 1080) closeMenu(false);
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen, closeMenu]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-menu-open' : ''}`}>
        <a href="#top" className="brand" aria-label="Kestrel Structural — back to top">
          <span className="brand-mark" aria-hidden="true">
            K
          </span>
          <span className="brand-word">KESTREL</span>
          <span className="brand-sub mono">STRUCTURAL · 72</span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="nav-link">
              <span className="nav-num mono">{n.num}</span>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className={`audio-btn mono ${audio.enabled ? 'is-on' : ''}`}
            onClick={audio.toggle}
            aria-pressed={audio.enabled}
            aria-label={audio.enabled ? 'Turn site audio off' : 'Turn site audio on'}
            data-audio-toggle
          >
            <span className="audio-eq" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="audio-text">SITE AUDIO {audio.enabled ? 'ON' : 'OFF'}</span>
          </button>
          <button type="button" className="btn btn-amber header-bid" onClick={onBid} data-open-bid>
            Request a bid
          </button>
          <button
            type="button"
            ref={burgerRef}
            className="burger"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="nav-drawer"
            onClick={() => setMenuOpen((o) => !o)}
            data-burger
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div
        className={`drawer-veil ${menuOpen ? 'is-open' : ''}`}
        onClick={() => closeMenu(true)}
        aria-hidden="true"
      />

      <aside
        id="nav-drawer"
        ref={drawerRef}
        className={`drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
        aria-label="Site menu"
      >
        <div className="drawer-top">
          <span className="drawer-kicker mono">MENU / KESTREL · 72</span>
          <button
            type="button"
            className="drawer-close"
            onClick={() => closeMenu(true)}
            aria-label="Close menu"
            data-drawer-close
          >
            ✕
          </button>
        </div>
        <nav className="drawer-nav" aria-label="Drawer">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="drawer-link"
              onClick={() => closeMenu(false)}
              data-drawer-link
            >
              <span className="drawer-num mono">{n.num}</span>
              <span className="drawer-label">{n.label}</span>
              <span className="drawer-arrow" aria-hidden="true">
                →
              </span>
            </a>
          ))}
        </nav>
        <div className="drawer-foot">
          <button
            type="button"
            className="btn btn-amber drawer-bid"
            onClick={() => {
              closeMenu(false);
              onBid();
            }}
            data-drawer-bid
          >
            Request a structural bid
          </button>
          <button
            type="button"
            className={`audio-btn drawer-audio mono ${audio.enabled ? 'is-on' : ''}`}
            onClick={audio.toggle}
            aria-pressed={audio.enabled}
            data-audio-toggle-drawer
          >
            SITE AUDIO {audio.enabled ? 'ON' : 'OFF'}
          </button>
          <p className="drawer-contact mono">
            bids@kestrelstructural.co.uk
            <br />
            LONDON · ROTTERDAM · SINGAPORE
          </p>
        </div>
      </aside>
    </>
  );
}
