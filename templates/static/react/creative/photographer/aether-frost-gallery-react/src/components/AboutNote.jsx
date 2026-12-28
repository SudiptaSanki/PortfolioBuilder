import { ABOUT } from '../data/site.js';

export default function AboutNote() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container section-grid">
        <header className="section-head section-head--left" data-reveal>
          <p className="eyebrow">{ABOUT.eyebrow}</p>
          <h2 id="about-title" className="section-title">
            {ABOUT.title}
          </h2>
          <dl className="about__facts">
            {ABOUT.facts.map(([key, value]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="about__body" data-reveal>
          {ABOUT.paragraphs.map((text, i) => (
            <p key={text.slice(0, 24)} className={i === 0 ? 'about__lead' : undefined}>
              {text}
            </p>
          ))}
          <p className="about__italic">
            <em>{ABOUT.italic}</em>
          </p>
        </div>
      </div>
    </section>
  );
}
