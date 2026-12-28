import { FORMAT_ROWS } from '../data/content.js';

export default function ShowFormat() {
  return (
    <section className="format shell" id="format" aria-labelledby="format-title">
      <div className="format__grid">
        <header className="sechead" data-reveal>
          <span className="eyebrow">
            <i>04</i> The format
          </span>
          <h2 className="sechead__title" id="format-title">
            How the hour is built<span aria-hidden="true">.</span>
          </h2>
          <p className="sechead__note">
            The rules are short on purpose. They have not changed since the first episode, and they
            are printed on the back of the studio door.
          </p>
        </header>

        <dl className="specs" data-reveal>
          {FORMAT_ROWS.map(([term, def]) => (
            <div className="specs__row" key={term}>
              <dt>{term}</dt>
              <dd>{def}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
