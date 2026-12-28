import { useCallback, useEffect, useRef, useState } from 'react';
import { Mark, Close } from './Icons.jsx';

const LINKS = [
  { id: 'work', label: 'Work', no: '01' },
  { id: 'services', label: 'Services', no: '02' },
  { id: 'process', label: 'Process', no: '03' },
  { id: 'studio', label: 'Studio', no: '04' }
];

export default function Header({ onOpenScope }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const burgerRef = useRef(null);
  const drawerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeDrawer = useCallback((returnFocus = true) => {
    setDrawerOpen(false);
    if (returnFocus) {
      requestAnimationFrame(() => burgerRef.current?.focus());
    }
  }, []);

  // Drawer: scroll lock, Escape to close, focus first link, close on desktop resize.
  useEffect(() => {
    if (!drawerOpen) return undefined;
    const root = document.documentElement;
    root.classList.add('is-locked');

    const first = drawerRef.current?.querySelector('.drawer__nav a') || drawerRef.current?.querySelector('button');
    first?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDrawer(true);
      }
    };
    const mq = window.matchMedia('(min-width: 901px)');
    const onMq = () => {
      if (mq.matches) closeDrawer(false);
    };
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);

    return () => {
      root.classList.remove('is-locked');
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [drawerOpen, closeDrawer]);

  const goTo = (id) => (e) => {
    e.preventDefault();
    const wasDrawer = drawerOpen;
    if (wasDrawer) closeDrawer(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ block: 'start' });
      });
    });
  };

  return (
    <>
      <header className={`site-head${scrolled ? ' is-scrolled' : ''}`} data-scrolled={scrolled ? 'true' : 'false'}>
        <div className="site-head__in">
          <a className="brand" href="#top" aria-label="Northwind Digital — back to top" data-testid="brand">
            <Mark />
            <span className="brand__text">
              <span className="brand__name">NORTHWIND</span>
              <span className="brand__sub">Digital · B2B Studio</span>
            </span>
          </a>

          <nav className="site-nav" aria-label="Primary">
            {LINKS.map((l) => (
              <a
                key={l.id}
                className="nav-link"
                href={`#${l.id}`}
                onClick={goTo(l.id)}
                data-testid={`nav-${l.id}`}
              >
                {l.label}
              </a>
            ))}
            <button
              className="btn btn--primary btn--sm"
              type="button"
              onClick={onOpenScope}
              data-testid="nav-scope"
            >
              Scope a Project
            </button>
          </nav>

          <button
            ref={burgerRef}
            className={`burger${drawerOpen ? ' is-open' : ''}`}
            type="button"
            aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={drawerOpen}
            aria-controls="mobile-drawer"
            onClick={() => setDrawerOpen((v) => !v)}
            data-testid="burger"
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {drawerOpen && (
        <div className="drawer-wrap" data-testid="drawer">
          <button
            className="drawer-scrim"
            type="button"
            aria-label="Close menu"
            onClick={() => closeDrawer(true)}
            data-testid="drawer-scrim"
            tabIndex={-1}
          />
          <aside
            ref={drawerRef}
            id="mobile-drawer"
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="drawer__top">
              <span className="drawer__brandline">
                <Mark size={30} />
                <span className="brand__name">NORTHWIND</span>
              </span>
              <button
                className="drawer__close"
                type="button"
                aria-label="Close menu"
                onClick={() => closeDrawer(true)}
                data-testid="drawer-close"
              >
                <Close />
              </button>
            </div>
            <nav className="drawer__nav" aria-label="Mobile">
              {LINKS.map((l) => (
                <a key={l.id} href={`#${l.id}`} onClick={goTo(l.id)} data-testid={`drawer-${l.id}`}>
                  {l.label} <span>{l.no}</span>
                </a>
              ))}
              <a href="#clients" onClick={goTo('clients')} data-testid="drawer-clients">
                Clients <span>05</span>
              </a>
            </nav>
            <button
              className="btn btn--primary btn--block"
              type="button"
              onClick={() => {
                closeDrawer(false);
                onOpenScope();
              }}
              data-testid="drawer-scope"
            >
              Scope a Project
            </button>
            <p className="drawer__meta">Product design &amp; engineering for B2B teams · Copenhagen</p>
          </aside>
        </div>
      )}
    </>
  );
}
