import { EPISODES } from '../data/content.js';

export default function EpisodeIndex({ onOpen }) {
  return (
    <section className="section" id="episodes" aria-labelledby="episodes-title">
      <div className="shell">
        <header className="sechead" data-reveal>
          <span className="sechead__no">01</span>
          <span className="sechead__rule" aria-hidden="true" />
          <div className="sechead__title">
            <span className="sechead__script" aria-hidden="true">
              Conversations
            </span>
            <h2 className="sechead__caps" id="episodes-title">
              Episode Index
            </h2>
          </div>
          <p className="sechead__note">
            Six recent episodes. Open one for the notes, the chapters and a short preview.
          </p>
        </header>

        <div className="eplist" data-reveal>
          <div className="eplist__head" aria-hidden="true">
            <span>Ep</span>
            <span>Title</span>
            <span>Guest</span>
            <span>Length</span>
            <span>Date</span>
            <span />
          </div>
          {EPISODES.map((ep) => (
            <button
              key={ep.no}
              type="button"
              className="eprow"
              data-ep={ep.no}
              onClick={() => onOpen(ep.no)}
              aria-label={`Open episode ${ep.no}: ${ep.title}, with ${ep.guest}`}
            >
              <span className="eprow__no">{String(ep.no).padStart(2, '0')}</span>
              <span className="eprow__title">{ep.title}</span>
              <span className="eprow__guest">
                {ep.guest}
                <span className="eprow__role">{ep.role}</span>
              </span>
              <span className="eprow__meta">
                <span className="eprow__dur">{ep.duration} min</span>
                <span className="eprow__date">{ep.dateShort}</span>
              </span>
              <span className="eprow__go" aria-hidden="true">
                <svg viewBox="0 0 20 20" width="18" height="18">
                  <path d="M4 16 16 4M7 4h9v9" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
