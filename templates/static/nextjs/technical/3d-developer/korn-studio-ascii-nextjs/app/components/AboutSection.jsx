import { PRINCIPLES, SITE } from '../lib/content';

export default function AboutSection() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="wrap">
        <div className="about-grid">
          <div className="about-left">
            <h2 id="about-title" className="sec-title">
              About
            </h2>
            <p className="about-lede">Small studio, long engagements.</p>
            <p className="about-text">
              Korn Studio is an eleven-person design and engineering studio in Copenhagen and Oslo.
              We work with independent brands in fashion, objects and homeware, usually a few at a
              time and always from first sketch to launch.
            </p>
            <p className="about-text">
              We like quiet sites that sell well, type that behaves, and code the next person can
              read. Most of our work is still on our clients’ screens years after launch, which is
              the only award we keep track of.
            </p>
            <dl className="about-facts">
              <div>
                <dt>Founded</dt>
                <dd>{SITE.founded}</dd>
              </div>
              <div>
                <dt>Studios</dt>
                <dd>Copenhagen, Oslo</dd>
              </div>
              <div>
                <dt>People</dt>
                <dd>{SITE.people}</dd>
              </div>
              <div>
                <dt>Stores shipped</dt>
                <dd>{SITE.stores}</dd>
              </div>
            </dl>
          </div>

          <div className="about-right">
            <h3 className="principles-title">Principles</h3>
            <ul className="principles">
              {PRINCIPLES.map((p) => (
                <li key={p.title} className="principle">
                  <h4 className="principle-title">{p.title}</h4>
                  <p className="principle-text">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
