import { PROCESS } from '../data/site.js';

export default function Process() {
  return (
    <section className="process" id="process" aria-labelledby="process-title" data-testid="process-section">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <p className="kicker">
            <span className="kicker__bar" aria-hidden="true" />
            How we work
          </p>
          <div className="sec-head__row">
            <h2 className="sec-head__title" id="process-title">
              Four steps from
              <br />
              brief to shipped.
            </h2>
            <p className="sec-head__lede">
              No black boxes and no forty-slide handoffs. You see working design and code every
              week, and every phase ends with something you can use.
            </p>
          </div>
        </div>

        <ol className="steps">
          {PROCESS.map((s, i) => (
            <li className="step" key={s.no} data-testid={`step-${i}`} data-reveal style={{ '--i': i }}>
              <span className="step__rail" aria-hidden="true" />
              <div className="step__node">
                <span className="step__no">{s.no}</span>
              </div>
              <p className="step__when">{s.when}</p>
              <h3 className="step__name">{s.name}</h3>
              <p className="step__text">{s.text}</p>
              <p className="step__out">
                <span>Out</span> {s.out}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
