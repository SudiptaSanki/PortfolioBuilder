import { EPISODES, INDEX_LINKS, SHOW } from '../data/content.js';
import { useModalDialog } from '../hooks/useModalDialog.js';

export default function IndexSheet({ open, onClose, onNavigate, onOpenEpisode }) {
  const ref = useModalDialog(open, onClose);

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

        <nav className="indexnav" aria-label="Sections">
          <ol>
            {INDEX_LINKS.map((l) => (
              <li key={l.id}>
                <button type="button" className="indexnav__item" onClick={() => onNavigate(l.id)}>
                  <span className="indexnav__no">{l.no}</span>
                  <span className="indexnav__body">
                    <span className="indexnav__script" aria-hidden="true">
                      {l.script}
                    </span>
                    <span className="indexnav__label">{l.label}</span>
                  </span>
                  <span className="indexnav__go" aria-hidden="true">
                    →
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <div className="indexnav__recent">
          <p className="indexnav__heading">Latest episodes</p>
          <ul>
            {EPISODES.slice(0, 3).map((ep) => (
              <li key={ep.no}>
                <button type="button" className="indexnav__ep" onClick={() => onOpenEpisode(ep.no)}>
                  <span>Ep {ep.no}</span>
                  <span>{ep.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="indexnav__foot">
          <p>
            {SHOW.name} · {SHOW.season}
          </p>
          <a href={`mailto:${SHOW.email}`}>{SHOW.email}</a>
        </div>
      </div>
    </dialog>
  );
}
