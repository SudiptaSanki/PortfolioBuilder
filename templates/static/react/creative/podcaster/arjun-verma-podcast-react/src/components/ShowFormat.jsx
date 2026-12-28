import { FORMAT } from '../data/content.js';

export default function ShowFormat() {
  return (
    <section className="section section--format" id="format" aria-labelledby="format-title">
      <div className="shell">
        <header className="sechead" data-reveal>
          <span className="sechead__no">03</span>
          <span className="sechead__rule" aria-hidden="true" />
          <div className="sechead__title">
            <span className="sechead__script" aria-hidden="true">
              Format
            </span>
            <h2 className="sechead__caps" id="format-title">
              How the Show Runs
            </h2>
          </div>
          <p className="sechead__note">The short version, for producers, publicists and anyone booking a guest.</p>
        </header>

        <dl className="specs" data-reveal>
          {FORMAT.map(([term, value]) => (
            <div className="specs__row" key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
