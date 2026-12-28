import { useCallback, useRef, useState } from 'react';
import { MENU_TABS } from '../data/site.js';

export default function Menu() {
  const [tab, setTab] = useState('pies');
  const [preview, setPreview] = useState({
    src: MENU_TABS[0].rows[0].photo,
    alt: MENU_TABS[0].rows[0].name,
    visible: false
  });
  const previewRef = useRef(null);

  const isFine = () =>
    typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const placePreview = useCallback((e) => {
    const el = previewRef.current;
    if (!el) return;
    const x = Math.max(12, Math.min(window.innerWidth - 300, e.clientX + 30));
    const y = Math.max(76, Math.min(window.innerHeight - 340, e.clientY - 150));
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }, []);

  const showPreview = (row, e) => {
    if (!isFine()) return;
    setPreview({ src: row.photo, alt: row.name, visible: true });
    placePreview(e);
  };

  const hidePreview = useCallback(() => {
    setPreview((p) => (p.visible ? { ...p, visible: false } : p));
  }, []);

  const onTabKey = (e, index) => {
    let next = null;
    if (e.key === 'ArrowRight') next = (index + 1) % MENU_TABS.length;
    else if (e.key === 'ArrowLeft') next = (index - 1 + MENU_TABS.length) % MENU_TABS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = MENU_TABS.length - 1;
    if (next === null) return;
    e.preventDefault();
    const id = MENU_TABS[next].id;
    setTab(id);
    hidePreview();
    window.requestAnimationFrame(() => {
      const el = document.getElementById(`tab-${id}`);
      if (el) el.focus();
    });
  };

  const active = MENU_TABS.find((t) => t.id === tab) || MENU_TABS[0];

  return (
    <section className="section section--light menu-section" id="menu" aria-labelledby="menu-title">
      <div className="container">
        <header className="section-head" data-reveal>
          <div>
            <p className="kicker">The menu</p>
            <h2 id="menu-title" className="section-title">
              Fired, poured &amp; <em>catered</em>
            </h2>
          </div>
          <p className="section-lede">
            Six pies, five low-intervention wines and a catering menu for the long table. Browse by tab — prices match the
            builder above.
          </p>
        </header>

        <div className="menu-tabs" role="tablist" aria-label="Menu categories" data-reveal>
          {MENU_TABS.map((t, i) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`panel-${t.id}`}
              tabIndex={tab === t.id ? 0 : -1}
              className={`menu-tab${tab === t.id ? ' is-active' : ''}`}
              data-tab={t.id}
              onClick={() => {
                setTab(t.id);
                hidePreview();
              }}
              onKeyDown={(e) => onTabKey(e, i)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div
          key={active.id}
          role="tabpanel"
          id={`panel-${active.id}`}
          aria-labelledby={`tab-${active.id}`}
          className="menu-panel"
          data-panel={active.id}
        >
          <ul className="menu-list" onMouseLeave={hidePreview}>
            {active.rows.map((row) => (
              <li
                key={row.name}
                className="menu-row"
                data-menu-row={row.name}
                onMouseEnter={(e) => showPreview(row, e)}
                onMouseMove={placePreview}
              >
                <img className="menu-thumb" src={row.photo} alt="" width="72" height="72" loading="lazy" decoding="async" />
                <div className="menu-row-main">
                  <h3 className="menu-row-name">{row.name}</h3>
                  <p className="menu-row-desc">{row.desc}</p>
                </div>
                <span className="menu-row-meta">{row.meta}</span>
                <span className="menu-row-price">{row.price}</span>
              </li>
            ))}
          </ul>
          <p className="menu-note">{active.note}</p>
        </div>
      </div>

      <div
        ref={previewRef}
        className={`menu-preview${preview.visible ? ' is-visible' : ''}`}
        data-preview
        data-visible={preview.visible ? '1' : '0'}
        data-src={preview.src}
        aria-hidden="true"
      >
        <img src={preview.src} alt="" width="300" height="360" decoding="async" />
        <span className="menu-preview-cap">{preview.alt}</span>
      </div>
    </section>
  );
}
