import { EXPERIENCE, HERO_STATS } from '../lib/data';
import Emph from './Emph';
import SectionHead from './SectionHead';

export default function Experience() {
  return (
    <section className="section section--exp" id="experience" aria-labelledby="exp-title">
      <div className="section__inner">
        <SectionHead
          no="01"
          eyebrow="CAREER TIMELINE"
          id="exp-title"
          title="Eleven years of keeping distributed systems boring."
          lede="From 4,200 bare-metal hosts to a 14-region control plane. Each role lists its scope, dates and measured outcomes — not a list of responsibilities."
        />

        <ul className="exp-stats" aria-label="Career at a glance">
          {HERO_STATS.map((s, i) => (
            <li key={s.label} data-reveal style={{ '--d': `${i * 60}ms` }}>
              <span className="exp-stats__idx">0{i + 1}</span>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>

        <ol className="timeline">
          {EXPERIENCE.map((role, i) => (
            <li key={role.id} className="timeline__item" data-reveal style={{ '--d': `${i * 55}ms` }}>
              <article className="role" data-testid={role.id}>
                <div className="role__meta">
                  <p className="role__period">{role.period}</p>
                  <p className="role__index" aria-hidden="true">
                    R—0{i + 1}
                  </p>
                  <p className="role__location">{role.location}</p>
                </div>
                <div className="role__side">
                  <h3 className="role__company">{role.company}</h3>
                  <p className="role__title">{role.title}</p>
                  <p className="role__scope">{role.scope}</p>
                </div>
                <div className="role__body">
                  <p className="role__note">{role.note}</p>
                  <ul className="role__bullets">
                    {role.bullets.map((b, bi) => (
                      <li key={bi}>
                        <Emph text={b} />
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
