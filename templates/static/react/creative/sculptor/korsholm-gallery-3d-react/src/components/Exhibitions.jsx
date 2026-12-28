import { EXHIBITIONS } from '../data/site.js';

export default function Exhibitions() {
  const { now, upcoming, archive } = EXHIBITIONS;
  return (
    <section id="exhibitions" className="section exhibitions" data-reveal>
      <div className="section__head">
        <h2 className="section__title">Exhibitions</h2>
        <p className="section__lede">
          One show at a time in Hall I, with smaller presentations in Hall II. Entry is free to all of them.
        </p>
      </div>

      <div className="exh-block">
        <h3 className="exh-block__label">On view now</h3>
        {now.map((e) => (
          <article className="exh-now" key={e.id} data-exhibition={e.id}>
            <div className="exh-now__main">
              <p className="exh-now__kind">{e.kind}</p>
              <h4 className="exh-now__title">{e.title}</h4>
              <p className="exh-now__artists">{e.artists}</p>
              <p className="exh-now__note">{e.note}</p>
            </div>
            <div className="exh-now__side">
              <p className="exh-now__dates">{e.dates}</p>
              <p className="exh-now__rooms">{e.rooms}</p>
              <p className="exh-now__tag">On view</p>
            </div>
          </article>
        ))}
      </div>

      <div className="exh-block">
        <h3 className="exh-block__label">Coming up</h3>
        <ul className="exh-list">
          {upcoming.map((e) => (
            <li className="exh-row" key={e.id}>
              <div className="exh-row__title">
                <span className="exh-row__name">{e.title}</span>
                <span className="exh-row__kind">{e.kind}</span>
                <span className="exh-row__note">{e.note}</span>
              </div>
              <p className="exh-row__dates">{e.dates}</p>
              <p className="exh-row__rooms">{e.rooms}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="exh-block">
        <h3 className="exh-block__label">From the archive</h3>
        <ul className="exh-list exh-list--archive">
          {archive.map((e) => (
            <li className="exh-row exh-row--archive" key={e.title}>
              <div className="exh-row__title">
                <span className="exh-row__name">{e.title}</span>
                <span className="exh-row__kind">{e.kind}</span>
              </div>
              <p className="exh-row__dates">{e.dates}</p>
              <p className="exh-row__rooms">{e.rooms}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
