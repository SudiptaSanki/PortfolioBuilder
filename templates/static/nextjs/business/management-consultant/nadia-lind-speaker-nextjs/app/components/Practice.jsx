import { PRACTICE } from '../lib/data';
import SectionHead from './SectionHead';

export default function Practice() {
  return (
    <section className="section practice" id="practice" data-testid="practice">
      <div className="wrap">
        <SectionHead kicker={PRACTICE.kicker} script={PRACTICE.script} caps={PRACTICE.caps} />
        <p className="practice__lead" data-reveal>
          {PRACTICE.lead}
        </p>
        <div className="practice__grid">
          <div className="practice__body" data-reveal>
            {PRACTICE.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <dl className="practice__facts" data-reveal>
            {PRACTICE.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
