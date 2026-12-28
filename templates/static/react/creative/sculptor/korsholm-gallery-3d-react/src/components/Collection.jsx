import { useMemo, useState } from 'react';
import { CATEGORIES, COLLECTION_COPY, WORKS } from '../data/site.js';
import WorkPlate from './WorkPlate.jsx';

export default function Collection({ onOpenWork }) {
  const [filter, setFilter] = useState(CATEGORIES[0]);

  const shown = useMemo(
    () => (filter === CATEGORIES[0] ? WORKS : WORKS.filter((w) => w.category === filter)),
    [filter]
  );

  return (
    <section id="collection" className="section collection" data-reveal>
      <div className="section__head">
        <h2 className="section__title">{COLLECTION_COPY.title}</h2>
        <p className="section__lede">{COLLECTION_COPY.lede}</p>
      </div>

      <div className="filters" role="group" aria-label="Filter works by material">
        <div className="filters__row">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className={`filter${filter === c ? ' is-active' : ''}`}
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <p className="filters__count" aria-live="polite">
          {COLLECTION_COPY.countLabel(shown.length, WORKS.length)}
        </p>
      </div>

      <ul className="plates" data-filter={filter}>
        {shown.length === 0 && <li className="plates__empty">{COLLECTION_COPY.empty}</li>}
        {shown.map((w) => (
          <li className="plate" key={w.id} data-work={w.id} data-category={w.category}>
            <button
              type="button"
              className="plate__btn"
              onClick={() => onOpenWork(w.id)}
              aria-label={`Open exhibition sheet for ${w.title} by ${w.artist}, ${w.year}`}
            >
              <WorkPlate work={w} />
              <span className="plate__caption">
                <span className="plate__artist">{w.artist}</span>
                <span className="plate__title">{w.title}</span>
                <span className="plate__meta">
                  {w.year}, {w.materialsShort}
                </span>
                {w.status === 'On view' && <span className="plate__tag">On view in Hall I</span>}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
