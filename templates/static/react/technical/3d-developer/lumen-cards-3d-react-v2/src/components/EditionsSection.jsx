import { Box } from 'lucide-react';
import Motif from './Motif.jsx';
import EditionConfigurator from './EditionConfigurator.jsx';
import { EDITIONS, STATUS_LABEL, money } from '../data/content.js';

function statusText(ed) {
  if (ed.status === 'waitlist') return 'Waitlist';
  if (ed.status === 'final') return `Final copies, ${ed.remaining} left`;
  return `${STATUS_LABEL[ed.status]}`;
}

export default function EditionsSection({
  live,
  selected,
  onSelect,
  onInspect,
  config,
  onType,
  onFinish,
  vault,
  onToggleVault,
  reservedIds,
  reservedStale,
  onReserve,
  onPrev,
  onNext,
}) {
  const ed = EDITIONS[selected];
  return (
    <section id="editions" className="section" data-section="editions">
      <div className="wrap">
        <div className="sec-head">
          <h2>Editions and print options</h2>
          <p className="lede">
            Five foil editions, each numbered on the backplate and capped at a fixed run. Pick a plate to set framing
            and finish here, or flip the card in the studio above.
          </p>
        </div>

        <div className="editions-grid">
          <ol className="plates" aria-label="The five editions">
            {EDITIONS.map((e, i) => (
              <li
                key={e.id}
                className={`plate${selected === i ? ' is-selected' : ''}${reservedIds.includes(e.id) ? ' is-reserved' : ''}`}
                style={{ '--trim': e.trim, '--accent': e.accent }}
                data-plate-row={e.id}
              >
                <button
                  type="button"
                  className="plate-select"
                  data-plate={e.id}
                  aria-pressed={selected === i}
                  onClick={() => onSelect(i)}
                >
                  <span className="plate-art">
                    <Motif id={e.id} className="motif" />
                  </span>
                  <span className="plate-text">
                    <span className="plate-top">
                      <span className="mono plate-serial">{e.serial}</span>
                      <span className={`status status--${e.status}`}>{statusText(e)}</span>
                    </span>
                    <span className="plate-name">{e.name}</span>
                    <span className="plate-tag">{e.tagline}</span>
                    <span className="plate-meta mono">
                      {e.edition}, {e.foil}
                    </span>
                  </span>
                  <span className="plate-price">
                    <span className="plate-from">from</span>
                    <span className="mono plate-amount">{money(e.price)}</span>
                  </span>
                </button>
                {live && (
                  <button
                    type="button"
                    className="plate-3d"
                    data-plate-3d={e.id}
                    title="Inspect in the 3D studio"
                    aria-label={`Inspect ${e.serial} ${e.name} in the 3D studio`}
                    onClick={() => onInspect(i)}
                  >
                    <Box size={18} strokeWidth={1.7} aria-hidden="true" />
                  </button>
                )}
              </li>
            ))}
          </ol>

          <aside className="cfg-panel" aria-label="Edition configurator">
            <EditionConfigurator
              variant="inline"
              edition={ed}
              index={selected}
              count={EDITIONS.length}
              config={config}
              onType={onType}
              onFinish={onFinish}
              vaultStatus={vault[ed.id] || null}
              onToggleVault={onToggleVault}
              inReservation={reservedIds.includes(ed.id)}
              stale={reservedStale}
              onToggleReservation={onReserve}
              onPrev={onPrev}
              onNext={onNext}
              onInspect={live ? () => onInspect(selected) : null}
            />
          </aside>
        </div>
      </div>
    </section>
  );
}
