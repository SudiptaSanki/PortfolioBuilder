import { useRef, useState } from 'react';
import { MATERIALS, MATERIAL_MAP } from '../data/materials';

export default function MaterialArchive() {
  const [active, setActive] = useState('obsidian');
  const listRef = useRef(null);
  const material = MATERIAL_MAP[active];

  const onKeyDown = (e) => {
    if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const idx = MATERIALS.findIndex((m) => m.id === active);
    let next = idx;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % MATERIALS.length;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (idx - 1 + MATERIALS.length) % MATERIALS.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = MATERIALS.length - 1;
    const id = MATERIALS[next].id;
    setActive(id);
    const btn = listRef.current && listRef.current.querySelector(`[data-material-btn="${id}"]`);
    if (btn) btn.focus();
  };

  return (
    <section id="archive" className="archive section" data-archive data-active-material={active}>
      <div className="section-inner">
        <header className="section-head">
          <div>
            <span className="mono-label">04 — MATERIAL ARCHIVE</span>
            <h2 className="section-title">
              Four house textiles. <em>Every metre traceable.</em>
            </h2>
          </div>
          <p className="section-lede">
            Each cloth is a contract between a mill, a herd or a loom and the body that will wear it.
            Select a specimen to read its hand, weight and drape before it ever touches the runway.
          </p>
        </header>

        <div className="archive-grid">
          <div className="material-list" ref={listRef} role="tablist" aria-label="House textiles" onKeyDown={onKeyDown}>
            {MATERIALS.map((m) => {
              const isActive = active === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  id={`material-tab-${m.id}`}
                  aria-selected={isActive}
                  aria-controls="material-plate"
                  className={`material-row${isActive ? ' is-active' : ''}`}
                  data-material-btn={m.id}
                  onClick={() => setActive(m.id)}
                  data-cursor-label="INSPECT"
                >
                  <span className="material-no">{m.no}</span>
                  <span className="material-chip" style={{ background: m.gradient }} aria-hidden="true" />
                  <span className="material-row-main">
                    <span className="material-row-name">{m.name}</span>
                    <span className="material-row-sub">{m.composition}</span>
                  </span>
                  <span className="material-row-weight">{m.weight}</span>
                  <span className="material-row-arrow" aria-hidden="true">
                    ↗
                  </span>
                </button>
              );
            })}
            <div className="material-list-note">
              <span className="mono-label">SWATCH BOOK</span>
              <p>
                Order a physical swatch card of all four textiles — posted worldwide from Lisbon. Mentioned
                with every confirmed fitting.
              </p>
            </div>
          </div>

          <div
            className="material-plate"
            id="material-plate"
            role="tabpanel"
            aria-labelledby={`material-tab-${active}`}
            data-material-plate={active}
            style={{ '--mat-accent': material.accent }}
          >
            <div className="material-photo-stack">
              {MATERIALS.map((m) => (
                <img
                  key={m.id}
                  src={m.photo}
                  alt={`${m.name} — ${m.composition} close-up`}
                  className={`material-photo${active === m.id ? ' is-active' : ''}`}
                  data-material-img={m.id}
                  width="1200"
                  height="900"
                  decoding="async"
                  draggable="false"
                />
              ))}
              <div className="material-photo-scrim" aria-hidden="true" />
              <div className="material-plate-top">
                <span className="mono-label">{material.label}</span>
                <span className="material-hex">{material.hex.toUpperCase()}</span>
              </div>
              <div className="material-plate-bottom">
                <div className="material-swatch-pill" style={{ background: material.gradient }} aria-hidden="true" />
                <div>
                  <h3 className="material-name" data-material-name>
                    {material.name}
                  </h3>
                  <p className="material-uses">{material.uses}</p>
                </div>
              </div>
            </div>

            <div className="material-info">
              <p className="material-hand" data-material-hand>
                “{material.hand}”
              </p>
              <dl className="material-specs">
                <div>
                  <dt>Composition</dt>
                  <dd data-material-spec="composition">{material.composition}</dd>
                </div>
                <div>
                  <dt>Weight</dt>
                  <dd data-material-spec="weight">{material.weight}</dd>
                </div>
                <div>
                  <dt>Mill / Loom</dt>
                  <dd data-material-spec="mill">{material.mill}</dd>
                </div>
                <div>
                  <dt>Drape coefficient</dt>
                  <dd data-material-spec="drape">{material.drape}</dd>
                </div>
                <div>
                  <dt>Stretch</dt>
                  <dd data-material-spec="stretch">{material.stretch}</dd>
                </div>
                <div>
                  <dt>Traceability</dt>
                  <dd data-material-spec="trace">{material.trace}</dd>
                </div>
              </dl>
              <div className="material-spec-strip" aria-hidden="true">
                <span style={{ width: `${Number(material.drape) * 100}%`, background: material.gradient }} />
              </div>
              <div className="material-spec-caption">
                <span>DRAPE 0</span>
                <span>FLUID 1</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
