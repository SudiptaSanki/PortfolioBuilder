import { GUESTS } from '../data/content.js';

export default function Guests({ onOpen }) {
  return (
    <section className="section section--guests" id="guests" aria-labelledby="guests-title">
      <div className="shell">
        <header className="sechead" data-reveal>
          <span className="sechead__no">02</span>
          <span className="sechead__rule" aria-hidden="true" />
          <div className="sechead__title">
            <span className="sechead__script" aria-hidden="true">
              Guests
            </span>
            <h2 className="sechead__caps" id="guests-title">
              Who Sat Down
            </h2>
          </div>
          <p className="sechead__note">Recent guests. Pick a name to hear the episode they came for.</p>
        </header>

        <ul className="guestlist" data-reveal>
          {GUESTS.map((g) => (
            <li key={g.ep}>
              <button
                type="button"
                className="guest"
                onClick={() => onOpen(g.ep)}
                aria-label={`${g.name}, ${g.role}. Open episode ${g.ep}.`}
              >
                <span className="guest__name">{g.name}</span>
                <span className="guest__role">{g.role}</span>
                <span className="guest__note">{g.note}</span>
                <span className="guest__ep">Ep {g.ep}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
