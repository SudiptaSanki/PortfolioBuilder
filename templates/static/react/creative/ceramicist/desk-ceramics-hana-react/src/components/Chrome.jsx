import { ArrowLeft, Check, Flame } from 'lucide-react';
import { NAV, VESSELS } from '../data/profile.js';

const TAB_LABELS = ['Chawan', 'Moon Jar', 'Tokkuri', 'Yunomi', 'Plate', 'Ikebana'];

function hintFor(state, coarse) {
  switch (state.view) {
    case 'desk':
      return coarse ? 'Drag to look around. Tap a thing to open it.' : 'Drag to look around. Click a thing to open it.';
    case 'glazes':
      return coarse ? 'Tap the board to move along the tiles. Anything missing is above.' : 'Click the board to walk the tiles. Left / right arrows work too.';
    case 'process':
      return coarse ? 'Tap a heading to open its notes.' : 'Open a heading to read its notes. K toggles the kiln.';
    case 'notes':
      return coarse ? 'Tap a tab to turn the page.' : 'Pick a tab to turn the page. Arrow keys work too.';
    case 'contact':
      return coarse ? 'Copy the email or fill in the card to draft a commission note.' : 'Copy the email, or fill in the card to draft a commission note.';
    default:
      return null;
  }
}

export default function Chrome({
  state, coarse, onNav, onBack, onKiln, onVessel, toast,
}) {
  const { view, kiln, vesselIndex } = state;
  const active = view;
  const hint = hintFor(state, coarse);
  const vessel = VESSELS[vesselIndex] || VESSELS[0];

  return (
    <>
      <nav className="shortcuts" aria-label="Workbench shortcuts">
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
          className={`pill-btn pill-kiln${kiln ? ' is-on' : ''}`}
          aria-pressed={kiln}
          data-kiln-toggle
          onClick={onKiln}
          title={kiln ? 'Switch the kiln back to oxidation (K)' : 'Switch the kiln to reduction (K)'}
        >
          <Flame size={15} strokeWidth={1.8} aria-hidden="true" />
          <span>{kiln ? 'Reduction' : 'Oxidation'}</span>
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

      {view === 'vessels' && (
        <>
          <div className="sheet-caption" data-vessel-caption aria-live="polite">
            <span className="sheet-caption-k">{vessel.no} · {vessel.form}</span>
            <span className="sheet-caption-t">{vessel.name}</span>
            <span className="sheet-caption-d">{vessel.glaze} — {vessel.cone}</span>
          </div>
          <div className="sheet-bar" role="group" aria-label="Thrown vessel forms">
            {TAB_LABELS.map((label, i) => (
              <button
                key={label}
                type="button"
                className={`sheet-tab${i === vesselIndex ? ' is-on' : ''}`}
                aria-pressed={i === vesselIndex}
                aria-label={`Vessel ${i + 1}: ${label}`}
                data-vessel={i}
                onClick={() => onVessel(i)}
              >
                <span className="tab-num" aria-hidden="true">{i + 1}</span>
                <span className="tab-full">{label}</span>
              </button>
            ))}
            <span className="sheet-bar-hint" data-hint>
              {coarse ? 'Swipe to turn.' : 'Scroll or swipe to turn.'}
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
