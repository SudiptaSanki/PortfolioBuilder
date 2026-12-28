import { CLIENTS, EXPERIENCE, PROCESS, STUDIO } from '../data/content.js';
import Reveal from './Reveal.jsx';

/* Studio: the practice in plain words, how a commission runs, the years before it and the
   collaborators and talks around it. */
export default function StudioSection() {
  return (
    <section id="studio" className="section section--studio" aria-labelledby="studio-heading">
      <div className="col">
        <Reveal>
          <h2 id="studio-heading">Studio</h2>
          <p className="lede">{STUDIO.lede}</p>
        </Reveal>

        <div className="studio-grid">
          <Reveal className="studio-body">
            {STUDIO.paragraphs.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
            <p className="studio-avail">
              <span className="avail-dot" aria-hidden="true" />
              <span>{STUDIO.availability}.</span>
            </p>
            <a className="btn btn--solid" href="#contact">
              Start a commission
            </a>
          </Reveal>

          <Reveal className="studio-side" delay={70}>
            <h3>How a commission runs</h3>
            <ul className="process-list">
              {PROCESS.map((step) => (
                <li key={step.title}>
                  <h4>{step.title}</h4>
                  <p>{step.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="studio-history" delay={60}>
          <h3>Experience</h3>
          <ul className="timeline">
            {EXPERIENCE.map((row) => (
              <li key={row.years}>
                <span className="tl-years tnum">{row.years}</span>
                <span className="tl-role">{row.role}</span>
                <span className="tl-place">{row.place}</span>
              </li>
            ))}
          </ul>

          <h3>Collaborators and talks</h3>
          <p className="clients-text">{CLIENTS.text}</p>
          <ul className="talks">
            {CLIENTS.talks.map((talk) => (
              <li key={talk.year}>
                <span className="talk-year tnum">{talk.year}</span>
                <span>{talk.text}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
