import { GUESTS } from '../data/content.js';

export default function Guests({ onOpen }) {
  return (
    <section className="guests shell" id="guests" aria-labelledby="guests-title">
      <header className="sechead" data-reveal>
        <span className="eyebrow">
          <i>03</i> Guests
        </span>
        <h2 className="sechead__title" id="guests-title">
          Who sat across the table<span aria-hidden="true">.</span>
        </h2>
        <p className="sechead__note">
          A cook, a violin maker, a night nurse, a type designer, a bat counter and an organizer.
          Each name opens the episode they came for.
        </p>
      </header>

      <ul className="guestlist" data-reveal>
        {GUESTS.map((g) => (
          <li key={g.name} className="guestlist__item">
            <button
              type="button"
              className="guest"
              data-guest={g.name}
              onClick={() => onOpen(g.episodeNo)}
              aria-label={`${g.name}, ${g.role}. Open episode ${g.episodeNo}, ${g.episodeTitle}.`}
            >
              <span className="guest__name">{g.name}</span>
              <span className="guest__role">{g.role}</span>
              <span className="guest__ep">
                EP.{g.episodeNo} <i aria-hidden="true">→</i>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
