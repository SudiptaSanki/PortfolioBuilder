import { EDITIONS, STUDIO, CRAFT_SPECS, NUMBERING, CARE_GUIDE, SHIPPING, STATUS_LABEL } from '../data/content.js';

export default function ProvenanceSection() {
  return (
    <section id="provenance" className="section" data-section="provenance">
      <div className="wrap">
        <div className="sec-head">
          <h2>Provenance and craft</h2>
          <p className="lede">
            How each card is built, numbered and cared for, from the aluminium core to the parcel that reaches you.
          </p>
        </div>

        <div className="prov-top">
          <div className="prov-block">
            <h3>Substrate and print</h3>
            <dl className="spec-list">
              {CRAFT_SPECS.map(([term, val]) => (
                <div key={term} className="spec-row">
                  <dt>{term}</dt>
                  <dd>{val}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="prov-block">
            <h3>Numbering and runs</h3>
            {NUMBERING.map((p) => (
              <p key={p.slice(0, 18)} className="prov-text">
                {p}
              </p>
            ))}
            <div className="table-scroll">
              <table className="run-table">
                <caption className="sr-only">Run size, remaining stock and numbering range for each edition</caption>
                <thead>
                  <tr>
                    <th scope="col">Edition</th>
                    <th scope="col">Run</th>
                    <th scope="col">Numbered</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {EDITIONS.map((ed) => (
                    <tr key={ed.id}>
                      <th scope="row">
                        <span className="mono price-serial">{ed.serial}</span> {ed.name}
                      </th>
                      <td className="mono">{ed.editionOf}</td>
                      <td className="mono">{ed.run}</td>
                      <td>
                        <span className={`status status--${ed.status}`}>{STATUS_LABEL[ed.status]}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="table-note">
              980 cards across the five editions. An edition is never reprinted once its run closes.
            </p>
          </div>
        </div>

        <div className="prov-bottom">
          <div className="prov-col">
            <h3>Studio and location</h3>
            <p className="prov-text">
              {STUDIO.address[0]}
              <br />
              {STUDIO.address[1]}
            </p>
            <p className="prov-text">{STUDIO.viewing}</p>
            <p className="prov-text">
              <a className="inline-link" href={`mailto:${STUDIO.email}`}>
                {STUDIO.email}
              </a>
            </p>
          </div>

          <div className="prov-col">
            <h3>Framing and care</h3>
            <ul className="care-list">
              {CARE_GUIDE.map((line) => (
                <li key={line.slice(0, 24)}>{line}</li>
              ))}
            </ul>
          </div>

          <div className="prov-col">
            <h3>Shipping and returns</h3>
            <dl className="ship-list">
              {SHIPPING.map((s) => (
                <div key={s.title}>
                  <dt>{s.title}</dt>
                  <dd>{s.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
