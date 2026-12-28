import { ArrowLeft, Check, Lamp } from 'lucide-react';
import { NAV, BLUEPRINTS } from '../data/profile.js';

function hintFor(state, coarse) {
  const tap = coarse ? 'Tap' : 'Click';
  switch (state.view) {
    case 'desk':
      return coarse ? 'Drag to look around. Tap a thing to open it.' : 'Drag to look around. Click a thing to open it.';
    case 'model':
      return coarse ? 'Drag the model to turn it. Tap it for its case sheet.' : 'Drag the model to turn it. Click it for its case sheet.';
    case 'practice':
      return coarse ? 'Tap Turn sheet or the tabs to flip pages.' : 'Click Turn sheet or press ← → to flip pages.';
    case 'tools':
      return coarse ? 'Tap a row to read its note.' : 'Hover or click a row to read its note.';
    case 'contact':
      return coarse ? 'Copy the email or fill in the card to draft an inquiry.' : 'Copy the email, or fill in the card to draft an inquiry.';
    default:
      return null;
  }
}

export default function Chrome({
  state, coarse, onNav, onBack, onLamp, onSheet, toast,
}) {
  const { view, lamp, sheetIndex, toolIndex } = state;
  const active = view === 'tools' ? null : view;
  const hint = view === 'blueprint' ? null : hintFor(state, coarse);
  const sheet = BLUEPRINTS[sheetIndex] || BLUEPRINTS[0];

  return (
    <>
      <nav className="shortcuts" aria-label="Desk shortcuts">
        {NAV.map((n) => (
          <button
            key={n.key}
            type="button"
            className={`pill-btn${active === n.key ? ' is-on' : ''}`}
            aria-pressed={active === n.key}
            data-shortcut={n.key}
            onClick={() => onNav(n.key)}
          >
            {n.label}
          </button>
        ))}
        <button
          type="button"
          className={`pill-btn pill-lamp${lamp ? ' is-on' : ''}`}
          aria-pressed={lamp}
          data-lamp-toggle
          onClick={onLamp}
          title={lamp ? 'Switch back to daylight (L)' : 'Switch on the warm drafting lamp (L)'}
        >
          <Lamp size={15} strokeWidth={1.8} aria-hidden="true" />
          <span>{lamp ? 'Daylight' : 'Lamp'}</span>
        </button>
      </nav>

      {view !== 'desk' && (
        <button type="button" className="back-pill" data-back onClick={onBack}>
          <span className="back-ico" aria-hidden="true">
            <ArrowLeft size={17} strokeWidth={2.2} />
          </span>
          Back to desk
        </button>
      )}

      {view === 'blueprint' && (
        <>
          <div className="sheet-caption" data-sheet-caption aria-live="polite">
            <span className="sheet-caption-k">{sheet.drawing} · {sheet.scale}</span>
            <span className="sheet-caption-t">{sheet.title}</span>
            <span className="sheet-caption-d">{sheet.note}</span>
          </div>
          <div className="sheet-bar" role="group" aria-label="Blueprint sheets">
            {BLUEPRINTS.map((b, i) => (
              <button
                key={b.key}
                type="button"
                className={`sheet-tab${i === sheetIndex ? ' is-on' : ''}`}
                aria-pressed={i === sheetIndex}
                data-sheet={i}
                onClick={() => onSheet(i)}
              >
                {b.title}
              </button>
            ))}
            <span className="sheet-bar-hint" data-hint>{coarse ? 'Swipe up or down to roll sheets.' : 'Scroll or swipe to roll between sheets.'}</span>
          </div>
        </>
      )}

      {hint && (
        <div className={`hint-pill${view === 'desk' ? ' hint-pill--solo' : ''}${view === 'tools' && toolIndex != null && !coarse ? ' hint-pill--dim' : ''}`} data-hint aria-live="polite">
          {hint}
        </div>
      )}

      {toast && (
        <div className="toast-pill" role="status" aria-live="polite" data-toast>
          <Check size={14} strokeWidth={2.4} aria-hidden="true" />
          {toast.msg}
        </div>
      )}
    </>
  );
}
