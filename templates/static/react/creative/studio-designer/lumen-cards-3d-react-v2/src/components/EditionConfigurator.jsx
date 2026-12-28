import { Bookmark, BookmarkCheck, Box, Check, ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';
import { EDITION_TYPES, FINISHES, STATUS_LABEL, finishById, money, typeById } from '../data/content.js';

const VAULT_LABEL = { owned: 'Owned', wanted: 'Wanted', onhold: 'On hold' };

// The edition sheet and the print configurator are the same panel in two
// placements: `sheet` slides beside the 3D stage when a card is flipped,
// `inline` sits sticky beside the edition plates lower on the page. Both read
// and write the same selection and config state held in App.
export default function EditionConfigurator({
  variant,
  edition,
  index,
  count,
  config,
  onType,
  onFinish,
  vaultStatus,
  onToggleVault,
  inReservation,
  stale,
  onToggleReservation,
  onPrev,
  onNext,
  onClose,
  onInspect,
}) {
  const type = typeById(config.type);
  const finish = finishById(config.finish);
  const total = edition.price + type.add + finish.add;
  const inVault = !!vaultStatus;
  const isWaitlist = edition.status === 'waitlist';
  const reserveLabel = inReservation ? (stale ? 'Update reservation' : 'In reservation') : 'Add to reservation';

  return (
    <div className={`cfg cfg--${variant}`} data-configurator={variant} data-edition={edition.id}>
      <header className="cfg-head">
        <div className="cfg-head-text">
          <span className="cfg-serial mono">{edition.serial}</span>
          <h3 className="cfg-title">{edition.name}</h3>
        </div>
        {variant === 'sheet' && (
          <button type="button" className="icon-btn" data-sheet-close onClick={onClose} aria-label="Close edition sheet">
            <X size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>
        )}
      </header>

      <div className="cfg-body">
        <div className="cfg-nav">
          <div className="cfg-nav-btns">
            <button type="button" className="cfg-arrow" data-prev aria-label="Previous edition" onClick={onPrev}>
              <ChevronLeft size={18} strokeWidth={1.9} aria-hidden="true" />
            </button>
            <button type="button" className="cfg-arrow" data-next aria-label="Next edition" onClick={onNext}>
              <ChevronRight size={18} strokeWidth={1.9} aria-hidden="true" />
            </button>
          </div>
          <span className="cfg-count mono">
            Edition {index + 1} of {count}
          </span>
          <span className={`status status--${edition.status}`} data-status={edition.status}>
            {STATUS_LABEL[edition.status]}
          </span>
        </div>

        <p className="cfg-tagline">{edition.tagline}</p>
        {variant === 'sheet' && <p className="cfg-story">{edition.story}</p>}
        {variant === 'sheet' && (
          <p className="cfg-meta">
            <span className="mono">{edition.edition}</span>, {edition.material.replace(' · ', ', ')}
          </p>
        )}

        <div className="cfg-group" role="group" aria-label="Edition type">
          <p className="cfg-label">Edition type</p>
          <div className="cfg-options">
            {EDITION_TYPES.map((t) => (
              <button
                key={t.id}
                type="button"
                className="opt"
                data-type-option={t.id}
                aria-pressed={config.type === t.id}
                onClick={() => onType(t.id)}
              >
                <span className="opt-main">
                  <span className="opt-name">{t.name}</span>
                  <span className="opt-blurb">{t.blurb}</span>
                </span>
                <span className="opt-add mono">{t.add === 0 ? 'Included' : `+${money(t.add)}`}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="cfg-group" role="group" aria-label="Finish">
          <p className="cfg-label">Finish</p>
          <div className="cfg-options">
            {FINISHES.map((f) => (
              <button
                key={f.id}
                type="button"
                className="opt opt--finish"
                data-finish-option={f.id}
                aria-pressed={config.finish === f.id}
                onClick={() => onFinish(f.id)}
              >
                <span className={`swatch swatch--${f.swatch}`} aria-hidden="true" />
                <span className="opt-main">
                  <span className="opt-name">{f.name}</span>
                  <span className="opt-blurb">{f.blurb}</span>
                </span>
                <span className="opt-add mono">{f.add === 0 ? 'Included' : `+${money(f.add)}`}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="cfg-dock">
        <div className="cfg-price" aria-live="polite">
          <div className="cfg-price-row">
            <span>Edition {edition.serial}</span>
            <span className="mono">{money(edition.price)}</span>
          </div>
          <div className="cfg-price-row">
            <span>{type.name}</span>
            <span className="mono">{type.add === 0 ? 'Included' : `+${money(type.add)}`}</span>
          </div>
          <div className="cfg-price-row">
            <span>{finish.name} finish</span>
            <span className="mono">{finish.add === 0 ? 'Included' : `+${money(finish.add)}`}</span>
          </div>
          <div className="cfg-price-row cfg-price-total">
            <span>Estimated total</span>
            <span className="mono" data-price-total={total}>
              {money(total)}
            </span>
          </div>
        </div>

        {isWaitlist && (
          <p className="cfg-note">The run of {edition.editionOf} is closed. Reservations join the numbered waitlist.</p>
        )}

        <div className="cfg-actions">
          <button
            type="button"
            className="btn btn-primary"
            data-add-reservation
            aria-pressed={inReservation}
            title={inReservation ? (stale ? 'Replace the reserved options with these' : 'These options are in your reservation') : undefined}
            onClick={onToggleReservation}
          >
            {inReservation ? (
              <Check size={16} strokeWidth={2.2} aria-hidden="true" />
            ) : (
              <Plus size={16} strokeWidth={2.2} aria-hidden="true" />
            )}
            <span>{reserveLabel}</span>
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            data-save-vault
            aria-pressed={inVault}
            title={inVault ? 'Remove from vault' : undefined}
            onClick={onToggleVault}
          >
            {inVault ? (
              <BookmarkCheck size={16} strokeWidth={1.9} aria-hidden="true" />
            ) : (
              <Bookmark size={16} strokeWidth={1.9} aria-hidden="true" />
            )}
            <span>{inVault ? `In vault, ${VAULT_LABEL[vaultStatus]}` : 'Save to vault'}</span>
          </button>
        </div>

          <div className="cfg-foot">
            {inReservation && (
              <a className="cfg-link" href="#reserve" data-review-link>
                Review the inquiry
              </a>
            )}
            {variant === 'inline' && onInspect && (
              <button type="button" className="cfg-link cfg-link--btn" data-inspect-3d onClick={onInspect}>
                <Box size={15} strokeWidth={1.8} aria-hidden="true" />
                <span>Inspect {edition.serial} in the 3D studio</span>
              </button>
            )}
          </div>
      </div>
    </div>
  );
}
