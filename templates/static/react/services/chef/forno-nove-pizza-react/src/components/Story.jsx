import { STORY } from '../data/site.js';

export default function Story() {
  const { photos, sourcing } = STORY;
  return (
    <section className="section story" id="story" aria-labelledby="story-title">
      <div className="container">
        <header className="section-head" data-reveal>
          <div>
            <p className="kicker">Chef &amp; sourcing</p>
            <h2 id="story-title" className="section-title">
              Naples in the dough, <em>oak in the fire</em>
            </h2>
          </div>
        </header>

        <div className="story-grid">
          <figure className="story-fig story-fig-a" data-curtain>
            <span className="curtain">
              <img
                src={photos.chef}
                alt="Chef Nico Ferraro stretching pizza dough on a floured steel bench"
                width="1300"
                height="866"
                loading="lazy"
                decoding="async"
              />
            </span>
            <figcaption>Nico Ferraro, stretching the day’s dough at the pass</figcaption>
          </figure>

          <div className="story-text" data-reveal>
            <p className="story-lead">
              Nico grew up two streets from the Sanità market in Naples and spent nine years in pizzerias there before
              opening Forno Nove in 2019.
            </p>
            <p>
              Every dough ball rests 72 hours in the cold room. The oven is a 3.2-tonne wood-fired stone hearth built by hand
              in Campania, then fired every afternoon with oak and beech until the floor reads 485°C on the infrared gauge.
            </p>
            <ul className="sourcing-list">
              {sourcing.map(([label, value]) => (
                <li key={label}>
                  <span>{label}</span>
                  {value}
                </li>
              ))}
            </ul>
          </div>

          <figure className="story-fig story-fig-b" data-curtain>
            <span className="curtain">
              <img
                src={photos.oven}
                alt="A pizza baking in the roaring wood-fired brick oven"
                width="1200"
                height="800"
                loading="lazy"
                decoding="async"
              />
            </span>
            <figcaption>Ninety seconds at 485°C — turned once, never twice</figcaption>
          </figure>

          <figure className="story-fig story-fig-c" data-curtain>
            <span className="curtain">
              <img
                src={photos.sourcing}
                alt="Fresh San Marzano tomatoes and basil on a pale stone bench"
                width="900"
                height="1350"
                loading="lazy"
                decoding="async"
              />
            </span>
            <figcaption>San Marzano DOP and basil, before the fire</figcaption>
          </figure>

          <div className="story-stats" data-reveal>
            <div className="story-stat">
              <strong>
                72<span>h</span>
              </strong>
              <span>cold ferment</span>
            </div>
            <div className="story-stat">
              <strong>
                485<span>°C</span>
              </strong>
              <span>stone floor</span>
            </div>
            <div className="story-stat">
              <strong>
                90<span>s</span>
              </strong>
              <span>in the fire</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
