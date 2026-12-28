import { useCallback, useEffect, useRef, useState } from 'react';
import { setLock } from '../lib/scrollLock';
import { STUDIO } from '../data/studio';

export const TABS = [
  { id: 'model', no: '01', label: 'Model', note: 'Pavilion study 07 on the drafting sheet' },
  { id: 'commissions', no: '02', label: 'Commissions', note: 'Five rooms on the register' },
  { id: 'studio', no: '03', label: 'Studio', note: 'People, process and recognition' },
  { id: 'brief', no: '04', label: 'Brief', note: 'Start a project brief' }
];

function BrandMark() {
  return (
    <svg className="brand__mark" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M6 25V7h12M18 7a9 9 0 0 1 9 9v9" fill="none" stroke="currentColor" strokeWidth="2.3" />
      <path d="M6 25h21" stroke="currentColor" strokeWidth="2.3" />
      <circle cx="18" cy="25" r="2.4" fill="#DC2626" />
    </svg>
  );
}

export default function Navbar({ active = 'model', onOpenBrief }) {
  const [open, setOpen] = useState(false);
  const burgerRef = useRef(null);
  const closeRef = useRef(null);
  const panelRef = useRef(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    setLock('drawer-open', open);
    return () => setLock('drawer-open', false);
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.activeElement;
    if (closeRef.current) closeRef.current.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
      }
      if (e.key === 'Tab' && panelRef.current) {
        const nodes = panelRef.current.querySelectorAll('a[href], button:not([disabled])');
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
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      if (prev && prev.focus) prev.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onResize = () => {
      if (window.innerWidth >= 900) setOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [open]);

  const openBriefFromDrawer = () => {
    setOpen(false);
    onOpenBrief();
  };

  return (
    <>
      <header className="nav" data-open={open ? '1' : '0'}>
        <a className="brand" href="#model" aria-label="Atelier Plume — back to sheet A-01">
          <BrandMark />
          <span className="brand__text">
            <span className="brand__name">Atelier Plume</span>
            <span className="brand__sub">Spatial &amp; Exhibition Design · Nantes</span>
          </span>
        </a>

        <nav className="nav__tabs" aria-label="Sheets">
          {TABS.map((t) => (
            <a
              key={t.id}
              href={`#${t.id}`}
              className={`nav__tab${t.id === 'brief' ? ' nav__tab--brief' : ''}`}
              aria-current={active === t.id ? 'true' : undefined}
              data-tab={t.id}
            >
              <i aria-hidden="true">{t.no}</i>
              {t.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="nav__index"
          ref={burgerRef}
          aria-expanded={open}
          aria-controls="sheet-drawer"
          aria-label="Open sheet index"
          onClick={() => setOpen(true)}
        >
          Index
          <span className="nav__index-icon" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </header>

      {open && (
        <div className="drawer" id="sheet-drawer" role="dialog" aria-modal="true" aria-label="Sheet index">
          <button type="button" className="drawer__backdrop" aria-label="Close sheet index" onClick={close} tabIndex={-1} />
          <aside className="drawer__panel" ref={panelRef}>
            <div className="drawer__head">
              <div>
                <p className="drawer__eyebrow">SHEET INDEX · A-01</p>
                <p className="drawer__title">Atelier Plume</p>
              </div>
              <button type="button" className="drawer__close" ref={closeRef} onClick={close} aria-label="Close sheet index">
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <nav className="drawer__nav" aria-label="Sheet tabs">
              {TABS.map((t) => (
                <a
                  key={t.id}
                  href={`#${t.id}`}
                  className={`drawer__link${t.id === 'brief' ? ' drawer__link--brief' : ''}`}
                  onClick={close}
                >
                  <span className="drawer__no">{t.no}</span>
                  <span className="drawer__linktext">
                    <b>{t.label}</b>
                    <em>{t.note}</em>
                  </span>
                </a>
              ))}
            </nav>

            <div className="drawer__brief">
              <p>Got a site, a story and a budget band? The brief sheet takes two minutes.</p>
              <button type="button" className="btn btn--red btn--wide" onClick={openBriefFromDrawer}>
                Open the brief sheet <span aria-hidden="true">↗</span>
              </button>
            </div>

            <div className="drawer__contact">
              <p>
                <span>EMAIL</span>
                <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
              </p>
              <p>
                <span>STUDIO</span>
                {STUDIO.address}
              </p>
              <p>
                <span>HOURS</span>
                {STUDIO.hours}
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
