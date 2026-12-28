import { GUESTS } from '../lib/data';
import SectionHead from './SectionHead';

export default function Guests() {
  return (
    <section className="section guests-sec" id="guests" data-testid="guests">
      <div className="wrap">
        <SectionHead
          num="02"
          kicker="Notable guests"
          title={
            <>
              The <em>guest</em> book
            </>
          }
          note="One guest per episode, recorded in the room with Mara. Six of the people who have joined us so far."
        />
        <ul className="guest-grid">
          {GUESTS.map((g, i) => (
            <li
              key={g.name}
              className="guest-card"
              data-testid="guest-card"
              data-reveal
              style={{ '--d': `${i * 50}ms` }}
            >
              <span className="guest-card__no">EP {g.ep}</span>
              <span className="guest-card__name">{g.name}</span>
              <span className="guest-card__role">
                {g.role}, {g.place}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
