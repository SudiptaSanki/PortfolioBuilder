import { ArrowLeft, Check, Copy } from 'lucide-react';
import { TOOLS } from '../data/portfolio.js';

const SHORTCUTS = [
  { key: 'laptop', label: 'Work' },
  { key: 'folder', label: 'Experience' },
  { key: 'tools', label: 'Tools' },
  { key: 'phone', label: 'Contact' },
];

function hintFor(state, coarse) {
  const tap = coarse ? 'Tap' : 'Click';
  switch (state.view) {
    case 'desk':
      return coarse ? 'Drag to look around. Tap things to open them.' : 'Drag to look around. Click things to open them.';
    case 'id':
      return state.flip ? `${tap} the badge to flip it back.` : `${tap} the badge to flip it over.`;
    case 'folder':
      if (state.spreadDone) return coarse ? 'Tap a sheet to read it.' : 'Click a sheet to read it. Scroll up to tuck them back.';
      return coarse ? 'Swipe up to spread out the four papers.' : 'Scroll to spread out the papers';
    case 'sheet':
      return coarse ? 'Tap Back to papers to pick another sheet.' : 'Use ← → to switch papers. Esc goes back to the spread.';
    case 'tools':
      if (state.tool != null) return null;
      return coarse ? 'Tap a row to see the detail.' : 'Hover a row to see the detail.';
    case 'laptop':
      return coarse ? 'Tap a project to open its case study.' : 'Click a project to open its case study.';
    default:
      return null;
  }
}

export default function Chrome({ state, coarse, onShortcut, onBack, onCopyHandle, copied, toast }) {
  const { view, flip } = state;
  const activeMap = { laptop: 'laptop', folder: 'folder', sheet: 'folder', tools: 'tools', phone: 'phone', id: null };
  const active = activeMap[view];
  const hint = hintFor(state, coarse);
  const tool = view === 'tools' && state.tool != null ? TOOLS[state.tool] : null;

  return (
    <>
      <nav className="shortcuts" aria-label="Desk shortcuts">
        {SHORTCUTS.map((s) => (
          <button
            key={s.key}
            type="button"
            className={`pill-btn${active === s.key ? ' is-on' : ''}`}
            aria-pressed={active === s.key}
            data-shortcut={s.key}
            onClick={() => onShortcut(s.key)}
          >
            {s.label}
          </button>
        ))}
      </nav>

      {view !== 'desk' && (
        <button type="button" className="back-pill" data-back onClick={onBack}>
          <span className="back-ico" aria-hidden="true">
            <ArrowLeft size={17} strokeWidth={2.2} />
          </span>
          {view === 'sheet' ? 'Back to papers' : 'Back to desk'}
        </button>
      )}

      {view === 'id' && flip && (
        <button type="button" className="copy-pill" data-copy-handle onClick={onCopyHandle}>
          {copied ? <Check size={15} strokeWidth={2.2} aria-hidden="true" /> : <Copy size={15} strokeWidth={1.8} aria-hidden="true" />}
          {copied ? 'Copied @minapark.dev' : 'Copy @minapark.dev'}
        </button>
      )}

      {tool && (
        <aside className="tool-card" role="status" aria-live="polite" data-tool-card>
          <span className="tool-card-k">{tool.label}</span>
          <span className="tool-card-t">{tool.items.join(' · ')}</span>
          <span className="tool-card-d">{tool.detail}</span>
        </aside>
      )}

      {hint && !tool && (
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
