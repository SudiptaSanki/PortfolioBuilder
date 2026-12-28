import { EPISODES } from '../data/content.js';

export default function EpisodeIndex({ onOpen }) {
  return (
    <section className="eps shell" id="episodes" aria-labelledby="episodes-title">
      <header className="sechead" data-reveal>
        <span className="eyebrow">
          <i>02</i> Episodes
        </span>
        <h2 className="sechead__title" id="episodes-title">
          The index<span aria-hidden="true">.</span>
        </h2>
        <p className="sechead__note">
          Six conversations from Season 4. Open a row for chapters, a transcript excerpt and a
          short preview tone made in your browser.
        </p>
      </header>

      <div className="ephead" aria-hidden="true">
        <span>Ep.</span>
        <span>Conversation</span>
        <span>Guest</span>
        <span>Length</span>
        <span>Aired</span>
        <span />
      </div>

      <ol className="eplist" data-reveal>
        {EPISODES.map((ep) => (
          <li key={ep.no} className="eplist__item">
            <button
              type="button"
              className="eprow"
              data-ep={ep.no}
              onClick={() => onOpen(ep.no)}
              aria-label={`Episode ${ep.no}: ${ep.title}, with ${ep.guest}. Open episode sheet.`}
            >
              <span className="eprow__no">EP.{ep.no}</span>
              <span className="eprow__title">{ep.title}</span>
              <span className="eprow__guest">{ep.guest}</span>
              <span className="eprow__dur">{ep.duration} min</span>
              <span className="eprow__date">{ep.date}</span>
              <span className="eprow__go" aria-hidden="true">
                →
              </span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
