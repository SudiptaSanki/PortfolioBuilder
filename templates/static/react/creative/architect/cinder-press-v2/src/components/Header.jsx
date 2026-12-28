import { useCallback, useEffect, useRef, useState } from 'react';
import { Mark, Close } from './Icons.jsx';

export default function Header({ onOpenCommission }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const burgerRef = useRef(null);
  const drawerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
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

  const goPlates = (e) => {
    e.preventDefault();
    closeDrawer(false);
    document.getElementById('plates')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const goVisit = (e) => {
    e.preventDefault();
    closeDrawer(false);
    document.getElementById('visit')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <>
      <header
        className={`site-head${scrolled ? ' is-scrolled' : ''}`}
        data-scrolled={scrolled ? 'true' : 'false'}
      >
        <div className="site-head__in">
          <a className="brand" href="#top" aria-label="Cinder Press — back to top">
            <Mark />
            <span className="brand__text">
              <span className="brand__name">Cinder Press</span>
              <span className="brand__sub">Type Foundry · Leeds</span>
            </span>
          </a>

          <nav className="site-nav" aria-label="Primary">
            <a className="nav-link" href="#plates" data-testid="nav-specimens">
              Specimens
            </a>
            <a className="nav-link" href="#visit" data-testid="nav-visit">
              Visit
            </a>
            <button
              className="btn btn--primary btn--sm"
              type="button"
              onClick={onOpenCommission}
              data-testid="nav-commission"
            >
              Commission a run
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
              <span className="brand__name">Cinder Press</span>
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
              <a href="#plates" onClick={goPlates} data-testid="drawer-specimens">
                Specimens <span>01</span>
              </a>
              <a href="#visit" onClick={goVisit} data-testid="drawer-visit">
                Visit <span>02</span>
              </a>
            </nav>
            <button
              className="btn btn--primary btn--block"
              type="button"
              onClick={() => {
                closeDrawer(false);
                onOpenCommission();
              }}
              data-testid="drawer-commission"
            >
              Commission a run
            </button>
            <p className="drawer__meta">Mabgate Mills, Leeds · Thu–Sat 11–17</p>
          </aside>
        </div>
      )}
    </>
  );
}
