import { useEffect, useRef } from 'react';
import { setLock } from '../lib/scrollLock';

export const INDEX_LINKS = [
  { no: '01', label: 'Cloth Study', sub: 'Live GLSL drape — drag to ripple', href: '#hero' },
  { no: '02', label: 'Lookbook', sub: 'Six collections · SS26 runway', href: '#lookbook' },
  { no: '03', label: 'Commissions', sub: 'Runway Piece · Custom Tailoring · Textile R&D', href: '#commissions' },
  { no: '04', label: 'Material Archive', sub: 'Four house textiles, traceable to source', href: '#archive' },
  { no: '05', label: 'Studio Story', sub: 'Lisbon atelier · est. 2021', href: '#studio' }
];

export default function IndexMenu({ open, onClose, onOpenFitting, reduced }) {
  const menuRef = useRef(null);

  useEffect(() => {
    setLock('menu-open', open);
    if (!open) return undefined;
    const t = setTimeout(() => {
      const first = menuRef.current && menuRef.current.querySelector('[data-menu-link]');
      if (first) first.focus();
    }, 80);
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  useEffect(() => () => setLock('menu-open', false), []);

  const go = (href) => {
    onClose(true);
    setTimeout(() => {
      const el = document.querySelector(href);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
    }, 70);
  };

  const handleLink = (e, href) => {
    e.preventDefault();
    go(href);
  };

  const handleFitting = () => {
    onClose(true);
    setTimeout(() => onOpenFitting({ interest: 'Private Fitting' }), 90);
  };

  return (
    <div
      id="index-menu"
      ref={menuRef}
      className={`index-menu${open ? ' is-open' : ''}`}
      aria-hidden={!open}
      data-index-menu
    >
      <div className="index-menu-glow" aria-hidden="true" />
      <div className="index-menu-inner">
        <div className="index-menu-head">
          <span className="mono-label">INDEX — LOOKBOOK &amp; ATELIER</span>
          <button
            type="button"
            className="index-close"
            onClick={() => onClose(true)}
            data-cursor-label="CLOSE"
            aria-label="Close index menu"
          >
            <span />
            <span />
          </button>
        </div>

        <div className="index-menu-grid">
          <nav className="index-list" aria-label="Lookbook index">
            {INDEX_LINKS.map((item, i) => (
              <a
                key={item.no}
                href={item.href}
                className="index-link"
                data-menu-link={item.no === '01' ? 'hero' : item.no}
                style={{ transitionDelay: open ? `${0.12 + i * 0.06}s` : '0s' }}
                onClick={(e) => handleLink(e, item.href)}
                data-cursor-label="GO"
              >
                <span className="index-no">{item.no}</span>
                <span className="index-name">
                  <em>{item.label}</em>
                  <small>{item.sub}</small>
                </span>
                <span className="index-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
            <button
              type="button"
              className="index-link index-link-action"
              data-menu-link="fitting"
              data-open-fitting
              style={{ transitionDelay: open ? `${0.12 + 5 * 0.06}s` : '0s' }}
              onClick={handleFitting}
              data-cursor-label="BOOK"
            >
              <span className="index-no">06</span>
              <span className="index-name">
                <em>Private Fitting</em>
                <small>Book an appointment with the atelier</small>
              </span>
              <span className="index-arrow" aria-hidden="true">
                ↗
              </span>
            </button>
          </nav>

          <aside className="index-aside">
            <div className="index-aside-block">
              <span className="mono-label">ATELIER</span>
              <p>
                Rua das Flores 118
                <br />
                Príncipe Real, Lisbon
              </p>
              <p>
                By appointment only
                <br />
                <a href="mailto:atelier@soraia.studio">atelier@soraia.studio</a>
              </p>
            </div>
            <div className="index-aside-block">
              <span className="mono-label">FITTING ROOMS</span>
              <p>Lisbon · Paris · Milan · Private video</p>
            </div>
            <div className="index-aside-block">
              <span className="mono-label">HOUSE TEXTILES</span>
              <div className="index-swatches" aria-hidden="true">
                <span style={{ background: 'linear-gradient(135deg,#0B0812,#2A1B38 55%,#FB7185)' }} />
                <span style={{ background: 'linear-gradient(135deg,#3A0F04,#F97316 55%,#FDE68A)' }} />
                <span style={{ background: 'linear-gradient(135deg,#081737,#2563EB 55%,#67E8F9)' }} />
                <span style={{ background: 'linear-gradient(135deg,#4A3B37,#D8C5B6 58%,#FAF8F5)' }} />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
