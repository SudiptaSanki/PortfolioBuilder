import { EDITIONS, EDITION_TYPES, FINISHES, money } from '../data/content.js';

export default function FramingSection() {
  return (
    <section id="framing" className="section section--alt" data-section="framing">
      <div className="wrap">
        <div className="sec-head">
          <h2>Framing, finishes and prices</h2>
          <p className="lede">
            Every edition can leave the studio three ways, in one of three finishes. Each option adds to the edition's
            base price, and the estimate in the configurator updates as you choose.
          </p>
        </div>

        <div className="type-grid">
          {EDITION_TYPES.map((t) => (
            <article key={t.id} className="panel type-card" data-type-card={t.id} style={{ '--trim': '#D6B47B' }}>
              <header className="type-card-head">
                <h3>{t.name}</h3>
                <span className="mono type-add">{t.add === 0 ? 'Included' : `+${money(t.add)}`}</span>
              </header>
              <p className="type-blurb">{t.blurb}</p>
              <ul className="tick-list">
                {t.includes.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <h3 className="sub-head">Finishes</h3>
        <div className="finish-grid">
          {FINISHES.map((f) => (
            <article key={f.id} className="panel finish-card" data-finish-card={f.id}>
              <span className={`swatch swatch--${f.swatch} swatch--lg`} aria-hidden="true" />
              <div className="finish-text">
                <h4>
                  {f.name}
                  <span className="mono finish-add">{f.add === 0 ? 'Included' : `+${money(f.add)}`}</span>
                </h4>
                <p>{f.blurb}</p>
              </div>
            </article>
          ))}
        </div>

        <h3 className="sub-head">Edition price list</h3>
        <div className="table-scroll">
          <table className="price-table">
            <caption className="sr-only">Base price of each edition in the three framing options, before finish adders</caption>
            <thead>
              <tr>
                <th scope="col">Edition</th>
                <th scope="col">Run</th>
                <th scope="col">Unframed</th>
                <th scope="col">Museum frame</th>
                <th scope="col">Slipcase set</th>
              </tr>
            </thead>
            <tbody>
              {EDITIONS.map((ed) => (
                <tr key={ed.id}>
                  <th scope="row">
                    <span className="mono price-serial">{ed.serial}</span> {ed.name}
                  </th>
                  <td className="mono">{ed.editionOf}</td>
                  <td className="mono">{money(ed.price)}</td>
                  <td className="mono">{money(ed.price + 140)}</td>
                  <td className="mono">{money(ed.price + 95)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="table-note">
          Finish adders: Standard holo is included, Brushed brass adds $35 and Obsidian matte adds $25. Prices are in US
          dollars and do not include import duty.
        </p>
      </div>
    </section>
  );
}
