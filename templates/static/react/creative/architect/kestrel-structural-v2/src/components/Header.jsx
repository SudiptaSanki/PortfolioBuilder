import { useCallback, useEffect, useRef, useState } from 'react';
import { Mark, Close } from './Icons.jsx';

export default function Header({ onOpenBrief }) {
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
          <a className="brand" href="#top" aria-label="Kestrel Structural — back to top">
            <Mark />
            <span className="brand__text">
              <span className="brand__name">KESTREL</span>
              <span className="brand__sub">Structural · Tyneside</span>
            </span>
          </a>

          <nav className="site-nav" aria-label="Primary">
            <a className="nav-link" href="#practice" onClick={goTo('practice')} data-testid="nav-practice">
              Practice
            </a>
            <a className="nav-link" href="#plates" onClick={goTo('plates')} data-testid="nav-plates">
              Plates
            </a>
            <button
              className="btn btn--primary btn--sm"
              type="button"
              onClick={onOpenBrief}
              data-testid="nav-brief"
            >
              Start a project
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
              <span className="brand__name">KESTREL</span>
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
              <a href="#practice" onClick={goTo('practice')} data-testid="drawer-practice">
                Practice <span>01</span>
              </a>
              <a href="#plates" onClick={goTo('plates')} data-testid="drawer-plates">
                Plates <span>02</span>
              </a>
            </nav>
            <button
              className="btn btn--primary btn--block"
              type="button"
              onClick={() => {
                closeDrawer(false);
                onOpenBrief();
              }}
              data-testid="drawer-brief"
            >
              Start a project
            </button>
            <p className="drawer__meta">Steel &amp; lime engineering studio · Tyneside</p>
          </aside>
        </div>
      )}
    </>
  );
}
