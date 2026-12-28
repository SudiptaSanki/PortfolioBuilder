import SplitReveal from './SplitReveal.jsx';
import { ABOUT, PHOTOS } from '../data/content.js';

export default function About() {
  return (
    <section id="about" className="section section--about" aria-labelledby="about-title">
      <div className="container">
        <div className="section-head reveal">
          <p className="section-index">
            <span className="section-num">01</span>
            <span className="section-rule" aria-hidden="true" />
            <span>About</span>
          </p>
          <SplitReveal
            as="h2"
            id="about-title"
            className="section-title"
            step={9}
            segments={[
              { text: 'I like the moment a product stops feeling new and ' },
              { text: 'starts feeling right.', accent: true }
            ]}
          />
        </div>

        <div className="about-grid">
          <div className="about-copy reveal">
            {ABOUT.story.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            <p className="about-sign">{ABOUT.signature}</p>

            <dl className="about-stats" aria-label="Quick facts">
              {ABOUT.stats.map((stat) => (
                <div key={stat.label} className="about-stat">
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="about-photo reveal">
            <div className="photo-frame">
              <img
                src={PHOTOS.about}
                alt="Rohan's studio desk with a laptop, notebook and blue desk lamp against a striped wall"
                width="1400"
                height="931"
                loading="lazy"
                decoding="async"
              />
              <span className="photo-corner photo-corner--tl" aria-hidden="true" />
              <span className="photo-corner photo-corner--br" aria-hidden="true" />
              <span className="photo-stamp" aria-hidden="true">
                Studio, 08:40 IST
              </span>
            </div>
            <figcaption>
              <span className="pulse-dot pulse-dot--cyan" aria-hidden="true" />
              {ABOUT.photoCaption}
            </figcaption>
          </figure>
        </div>

        <div className="principles" aria-label="Three working principles">
          {ABOUT.principles.map((p, i) => (
            <article key={p.n} className="principle reveal" style={{ '--d': `${i * 70}ms` }}>
              <span className="principle-n">{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
