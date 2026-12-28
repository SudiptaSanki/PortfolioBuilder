import { ALSO_FLUENT, STACK } from '../lib/data';
import { PulseIcon } from './Icons';
import SectionHead from './SectionHead';

function slug(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export default function StackMatrix() {
  return (
    <section className="section section--stack" id="stack" aria-labelledby="stack-title">
      <div className="section__inner">
        <SectionHead
          no="02"
          eyebrow="TECHNICAL STACK & PROFICIENCY"
          id="stack-title"
          title="Depth where it matters. Working knowledge everywhere else."
          lede="Graded honestly: Expert means I have designed, debugged and carried the pager for it; Proficient ships daily with a reference open; Working reads and patches with review."
        />

        <div className="stack-legend" aria-hidden="true" data-reveal>
          <span>
            <i className="lg lg--5" /> Expert
          </span>
          <span>
            <i className="lg lg--4" /> Proficient
          </span>
          <span>
            <i className="lg lg--3" /> Working
          </span>
          <span className="stack-legend__meta">21 GRADED SKILLS / 4 DOMAINS</span>
        </div>

        <div className="stack-grid">
          {STACK.map((g, gi) => (
            <article
              className="stack-group"
              key={g.id}
              data-testid={g.id}
              data-reveal
              style={{ '--d': `${gi * 60}ms` }}
            >
              <header className="stack-group__head">
                <div>
                  <span className="stack-group__idx">{g.index}</span>
                  <h3 className="stack-group__title">{g.group}</h3>
                  <p className="stack-group__kick">{g.kicker}</p>
                </div>
                <span className="stack-group__count">{String(g.items.length).padStart(2, '0')} SKILLS</span>
              </header>
              <ul className="skills">
                {g.items.map((s) => (
                  <li
                    className="skill-row"
                    key={s.name}
                    data-level={s.level}
                    data-testid={`skill-${slug(s.name)}`}
                  >
                    <div className="skill-row__top">
                      <span className="skill-row__name">{s.name}</span>
                      <span className="skill-row__lvl">{s.label}</span>
                    </div>
                    <span
                      className="meter"
                      role="img"
                      aria-label={`${s.name}: ${s.label}, ${s.level} of 5`}
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <i key={n} className={n <= s.level ? 'on' : ''} />
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="stack-also" data-reveal>
          <p className="stack-also__k">
            <PulseIcon />
            <span>ALSO FLUENT IN</span>
          </p>
          <ul className="stack-also__list">
            {ALSO_FLUENT.map((tool) => (
              <li key={tool} className="chip">
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
