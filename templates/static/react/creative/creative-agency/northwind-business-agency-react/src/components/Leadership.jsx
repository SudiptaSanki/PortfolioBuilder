import { LEADERS } from '../data/site.js';

export default function Leadership() {
  return (
    <section className="studio" id="studio" aria-labelledby="studio-title" data-testid="studio-section">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <p className="kicker">
            <span className="kicker__bar" aria-hidden="true" />
            Studio leadership
          </p>
          <div className="sec-head__row">
            <h2 className="sec-head__title" id="studio-title">
              Senior people,
              <br />
              on your project.
            </h2>
            <p className="sec-head__lede">
              Northwind stays deliberately small. The three people below lead every engagement —
              you will not be handed to a junior team after the pitch.
            </p>
          </div>
        </div>

        <div className="leaders" role="list">
          {LEADERS.map((l, i) => (
            <article className="leader" key={l.name} role="listitem" data-testid={`leader-${i}`}>
              <div className="leader__media">
                <img
                  src={l.img}
                  alt={l.alt}
                  width={l.w}
                  height={l.h}
                  style={{ objectPosition: l.pos }}
                  loading="lazy"
                  draggable="false"
                />
                <span className="leader__tag">{l.tag}</span>
              </div>
              <div className="leader__body">
                <h3 className="leader__name">{l.name}</h3>
                <p className="leader__role">{l.role}</p>
                <p className="leader__bio">{l.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
