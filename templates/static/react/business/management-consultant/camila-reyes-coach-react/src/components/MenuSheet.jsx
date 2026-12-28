import { useRef } from 'react';
import useSheet from '../hooks/useSheet.js';
import { NAV } from '../data/content.js';

export default function MenuSheet({ open, onClose, onNavigate }) {
  const ref = useRef(null);
  const handlers = useSheet(ref, open, onClose);

  return (
    <dialog
      ref={ref}
      id="menu-sheet"
      className="menu-sheet"
      aria-label="Site menu"
      {...handlers}
    >
      <div className="menu__inner">
        <div className="menu__top">
          <div className="brand brand--menu">
            <span className="brand__name">Camila Reyes</span>
            <span className="brand__role">Executive Coach &amp; Founder Advisor</span>
          </div>
          <button type="button" className="menu__close" onClick={onClose} data-menu-close>
            Close <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="menu__body">
          <nav aria-label="Primary">
            <ol className="menu__list">
              {NAV.map((item, i) => (
                <li className="menu__item" key={item.id} style={{ '--i': i }}>
                  <button type="button" className="menu__link" onClick={() => onNavigate(item.id)} data-nav={item.id}>
                    <span className="menu__num">{item.index}</span>
                    <span className="menu__label">{item.label}</span>
                    <span className="menu__note">{item.note}</span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <aside className="menu__aside">
            <span className="menu__sig" aria-hidden="true">Camila</span>
            <div className="menu__contact">
              <a className="menu__mail" href="mailto:hello@camilareyes.co">
                hello@camilareyes.co
              </a>
              <p className="menu__place">Mexico City · Working worldwide</p>
              <p className="menu__place">English · Español</p>
            </div>
          </aside>
        </div>
      </div>
    </dialog>
  );
}
