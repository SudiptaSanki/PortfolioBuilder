import { VOICES } from '../data/content.js';

export default function Voices() {
  return (
    <section className="section" id="voices" aria-labelledby="voices-title">
      <div className="section__inner">
        <div className="sec-head" data-reveal>
          <div>
            <span className="eyebrow">Voices</span>
            <h2 className="sec-head__title" id="voices-title">
              In their <em>words</em>
            </h2>
          </div>
          <p className="sec-head__intro">
            A few lines from founders and CEOs I have worked with, shared with their permission.
            Names and companies are used exactly as they asked.
          </p>
        </div>

        <div className="voices">
          {VOICES.map((v, i) => (
            <figure className="voice" key={v.name} data-reveal style={{ '--rd': i }}>
              <span className="voice__index" aria-hidden="true">
                V.0{i + 1}
              </span>
              <blockquote className="voice__quote">
                <p>{v.quote}</p>
              </blockquote>
              <figcaption className="voice__who">
                <span className="voice__name">{v.name}</span>
                <span className="voice__role">{v.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
