import { STACK } from '../data/content.js';

/* 03 — Stack matrix. Five groups of tools with a four-dot level meter:
   four dots = daily tool, three = ships regularly. */
const LEVELS = ['', 'heard of it', 'familiar', 'working', 'core, daily'];

function Dots({ level, name }) {
  return (
    <span className="dots" aria-hidden="true">
      {[0, 1, 2, 3].map((k) => (
        <i key={k} className={k < level ? 'on' : ''} />
      ))}
      <span className="sr-only">
        {name}: {LEVELS[level]}
      </span>
    </span>
  );
}

export default function StackMatrix() {
  return (
    <section className="section stack" id="stack" aria-labelledby="stack-title">
      <div className="wrap">
        <header className="sec-head reveal">
          <p className="sec-eyebrow">
            <span>03</span> STACK
          </p>
          <div className="sec-head__row">
            <h2 id="stack-title" className="sec-title">
              Tools I reach for
            </h2>
            <p className="sec-side">Four dots means daily. Three means shipped regularly.</p>
          </div>
        </header>

        <div className="stack-grid reveal">
          {STACK.map((g) => (
            <div key={g.group} className="stack__group">
              <h3 className="stack__name">{g.group}</h3>
              <ul className="stack__list">
                {g.items.map(([name, , level]) => (
                  <li key={name} className="stack__item">
                    <span className="stack__tool">{name}</span>
                    <Dots level={level} name={name} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
