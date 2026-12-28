import { CONTACT, HERO } from '../data/content.js';
import { ArrowUpRight, Spark } from './Icons.jsx';

export default function Contact({ onOpenCoffee }) {
  return (
    <section id="contact" className="section section--contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-panel reveal">
          <span className="contact-orbit contact-orbit--a" aria-hidden="true" />
          <span className="contact-orbit contact-orbit--b" aria-hidden="true" />

          <div className="contact-main">
            <p className="section-index section-index--light">
              <span className="section-num">06</span>
              <span className="section-rule" aria-hidden="true" />
              <span>Contact</span>
            </p>
            <h2 id="contact-title" className="contact-title">
              Have a messy idea worth <span>making clear?</span>
            </h2>
            <p className="contact-copy">
              I'm booking a small number of 0→1 builds, design-engineering sprints and fractional product
              partnerships for 2027. Tell me what's tangled — I'll tell you how I'd untangle it.
            </p>

            <div className="contact-actions">
              <button type="button" className="btn btn--light btn--lg" onClick={onOpenCoffee}>
                Book a coffee chat <ArrowUpRight size={17} />
              </button>
              <a className="btn btn--outline-light btn--lg" href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </a>
            </div>

            <p className="contact-status">
              <span className="status-dot" aria-hidden="true" />
              {HERO.availability} <span className="contact-status__dot" aria-hidden="true" /> {CONTACT.response}
            </p>
          </div>

          <aside className="contact-side" aria-label="Good fit">
            <div className="contact-side__head">
              <Spark size={14} />
              <span>A good fit if you need</span>
            </div>
            <ul>
              {CONTACT.goodFit.map((item, i) => (
                <li key={item}>
                  <span className="contact-fit-n">0{i + 1}</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="contact-side__foot">
              <span className="contact-label">Where</span>
              <p>{CONTACT.location}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
