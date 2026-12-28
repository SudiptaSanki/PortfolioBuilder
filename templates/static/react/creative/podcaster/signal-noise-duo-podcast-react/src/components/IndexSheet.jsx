import { EPISODES, NAV, SHOW } from '../data/content.js';
import { useModalDialog } from '../hooks/useModalDialog.js';

export default function IndexSheet({ open, onClose, onNavigate, onOpenEpisode }) {
  const ref = useModalDialog(open, onClose);
  const recent = EPISODES.slice(0, 3);

  return (
    <dialog ref={ref} className="sheet sheet--index" aria-labelledby="index-title" data-dialog="index">
      <div className="sheet__inner">
        <header className="sheet__bar">
          <span className="sheet__crumb" id="index-title">
            Index
          </span>
          <button type="button" className="sheet__close" onClick={onClose} aria-label="Close index">
            <span>Close</span>
            <kbd>Esc</kbd>
          </button>
        </header>

        <div className="sheet__scroll indexnav">
          <nav className="indexnav__nav" aria-label="Sections">
            {NAV.map((n) => (
              <button key={n.id} type="button" className="indexnav__item" onClick={() => onNavigate(n.id)}>
                <span className="indexnav__no">{n.no}</span>
                <span className="indexnav__label">{n.label}</span>
                <span className="indexnav__arrow" aria-hidden="true">
                  →
                </span>
              </button>
            ))}
          </nav>

          <h2 className="indexnav__sub">Latest episodes</h2>
          <div className="indexnav__eps">
            {recent.map((ep) => (
              <button key={ep.no} type="button" className="indexnav__ep" onClick={() => onOpenEpisode(ep.no)}>
                <span className="indexnav__epno">EP.{ep.no}</span>
                <span className="indexnav__eptitle">{ep.title}</span>
                <span className="indexnav__epguest">{ep.guest}</span>
              </button>
            ))}
          </div>

          <p className="indexnav__foot">
            {SHOW.name} · {SHOW.tagline}
            <br />
            {SHOW.email}
          </p>
        </div>
      </div>
    </dialog>
  );
}
