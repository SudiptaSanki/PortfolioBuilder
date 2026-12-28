import { Crosshair } from 'lucide-react';
import { LAYERS } from '../data/site.js';

export default function LayersSection({ pinnedLayer, rowHover, setRowHover, onIsolate }) {
  return (
    <section id="layers" className="section section--layers" aria-labelledby="layers-title">
      <div className="section__inner">
        <div className="section-head">
          <h2 id="layers-title" className="section-title">
            Five layers. Nothing glued.
          </h2>
          <div className="section-head__side">
            <p className="section-lede">
              The R1 opens with one T6 Torx driver. Every layer is a part you can order, swap and keep using, so a worn
              stick cap does not cost you a controller.
            </p>
            <p className="section-hint">Pick a layer to isolate it in the 3D teardown above.</p>
          </div>
        </div>

        <div className="layer-list" role="list">
          {LAYERS.map((layer, i) => {
            const active = rowHover === i || pinnedLayer === i;
            return (
              <button
                key={layer.id}
                type="button"
                className={`layer-row${active ? ' is-active' : ''}${pinnedLayer === i ? ' is-pinned' : ''}`}
                role="listitem"
                aria-pressed={pinnedLayer === i}
                onClick={() => onIsolate(i)}
                onMouseEnter={() => setRowHover(i)}
                onMouseLeave={() => setRowHover(null)}
                onFocus={() => setRowHover(i)}
                onBlur={() => setRowHover(null)}
              >
                <span className="layer-row__rail" aria-hidden="true" />
                <span className="layer-row__body">
                  <span className="layer-row__top">
                    <span className="layer-row__name">{layer.name}</span>
                    <span className="layer-row__meta">{layer.meta}</span>
                  </span>
                  <span className="layer-row__lead">{layer.lead}</span>
                  <span className="layer-row__specs">
                    {layer.specs.map(([k, v]) => (
                      <span key={k} className="layer-row__spec">
                        <span className="layer-row__spec-k">{k}</span>
                        <span className="layer-row__spec-v">{v}</span>
                      </span>
                    ))}
                  </span>
                </span>
                <span className="layer-row__act">
                  <Crosshair size={16} strokeWidth={1.6} aria-hidden="true" />
                  <span>Isolate in 3D</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
