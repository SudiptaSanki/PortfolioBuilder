import { ArrowLeft, Check, Sun } from 'lucide-react';
import { NAV, SPECIMENS } from '../data/profile.js';

const TAB_LABELS = ['Pulsatilla', 'Linnaea', 'Nymphaea', 'Aconitum', 'Pinguicula', 'Cypripedium'];

function hintFor(state, coarse) {
  switch (state.view) {
    case 'desk':
      return coarse ? 'Drag to look around. Tap a thing to open it.' : 'Drag to look around. Click a thing to open it.';
    case 'field':
      return coarse ? 'Tap the jars to move the lens, or pick an expedition.' : 'Click the jars to move the lens, or pick an expedition.';
    case 'notes':
      return coarse ? 'Tap a tab to turn the page. Arrow keys work too.' : 'Pick a tab to turn the page. ← → work too.';
    case 'contact':
      return coarse ? 'Copy the email or fill in the card to draft a commission note.' : 'Copy the email, or fill in the card to draft a commission note.';
    default:
      return null;
  }
}

export default function Chrome({
  state, coarse, onNav, onBack, onSun, onSheet, toast,
}) {
  const { view, sun, sheetIndex } = state;
  const active = view;
  const hint = hintFor(state, coarse);
  const spec = SPECIMENS[sheetIndex] || SPECIMENS[0];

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
          className={`pill-btn pill-sun${sun ? ' is-on' : ''}`}
          aria-pressed={sun}
          data-sun-toggle
          onClick={onSun}
          title={sun ? 'Switch back to overcast daylight (S)' : 'Switch on the golden conservatory sunbeam (S)'}
        >
          <Sun size={15} strokeWidth={1.8} aria-hidden="true" />
          <span>{sun ? 'Overcast' : 'Sun'}</span>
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

      {view === 'specimens' && (
        <>
          <div className="sheet-caption" data-sheet-caption aria-live="polite">
            <span className="sheet-caption-k">{spec.no} · {spec.family}</span>
            <span className="sheet-caption-t">{spec.latin}</span>
            <span className="sheet-caption-d">{spec.common} — {spec.locality}, {spec.elevation}</span>
          </div>
          <div className="sheet-bar" role="group" aria-label="Specimen sheets">
            {TAB_LABELS.map((label, i) => (
              <button
                key={label}
                type="button"
                className={`sheet-tab${i === sheetIndex ? ' is-on' : ''}`}
                aria-pressed={i === sheetIndex}
                aria-label={`Sheet ${i + 1}: ${label}`}
                data-sheet={i}
                onClick={() => onSheet(i)}
              >
                <span className="tab-num" aria-hidden="true">{i + 1}</span>
                <span className="tab-full">{label}</span>
              </button>
            ))}
            <span className="sheet-bar-hint" data-hint>
              {coarse ? 'Swipe to flip.' : 'Scroll or swipe to flip.'}
            </span>
          </div>
        </>
      )}

      {hint && (
        <div className={`hint-pill${view === 'desk' ? ' hint-pill--solo' : ''}`} data-hint aria-live="polite">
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
