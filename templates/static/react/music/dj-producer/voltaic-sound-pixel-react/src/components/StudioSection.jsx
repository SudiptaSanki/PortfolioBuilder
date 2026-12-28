import { ClipboardList, Radio, SlidersHorizontal } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { STUDIO } from '../data/content.js';

const STEP_ICONS = [ClipboardList, SlidersHorizontal, Radio];

export default function StudioSection({ reduced }) {
  return (
    <section id="studio" className="section studio-section" aria-labelledby="studio-heading">
      <div className="wrap">
        <Reveal className="section-head" reduced={reduced}>
          <div className="section-head-text">
            <h2 id="studio-heading">{STUDIO.heading}</h2>
            <p className="section-lede">Based in Lisbon and Seoul, working across Europe and Asia.</p>
          </div>
          <p className="section-hint">The same five people from first drawing to load-out.</p>
        </Reveal>

        <div className="studio-grid">
          <Reveal className="studio-story" reduced={reduced}>
            {STUDIO.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>

          <Reveal className="studio-crew" delay={80} reduced={reduced}>
            <h3 className="sub-heading">{STUDIO.crewHeading}</h3>
            <ul className="crew-list">
              {STUDIO.crew.map((person) => (
                <li key={person.name} className="crew-row">
                  <div className="crew-top">
                    <span className="crew-name">{person.name}</span>
                    <span className="crew-role">{person.role}</span>
                  </div>
                  <p className="crew-line">{person.line}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="process-wrap" delay={60} reduced={reduced}>
          <h3 className="sub-heading">{STUDIO.processHeading}</h3>
          <ol className="process-list">
            {STUDIO.process.map((step, i) => {
              const Icon = STEP_ICONS[i] || ClipboardList;
              return (
                <li key={step.title} className="process-step">
                  <span className={`process-icon process-icon--${i + 1}`} aria-hidden="true">
                    <Icon size={20} strokeWidth={1.5} />
                  </span>
                  <h4 className="process-title">{step.title}</h4>
                  <p className="process-body">{step.body}</p>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
