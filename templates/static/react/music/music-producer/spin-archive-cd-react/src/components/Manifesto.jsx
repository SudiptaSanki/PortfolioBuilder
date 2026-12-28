import { MANIFESTO } from '../data/albums.js';

export default function Manifesto() {
  return (
    <section id="manifesto" className="section manifesto" aria-labelledby="manifesto-title" data-section="manifesto">
      <div className="wrap">
        <div className="manifesto__head reveal">
          <p className="kicker">The label</p>
          <h2 id="manifesto-title" className="section-title manifesto__title">{MANIFESTO.heading}</h2>
        </div>

        <div className="manifesto__grid">
          <div className="manifesto__prose reveal">
            {MANIFESTO.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <div className="keeps">
              <h3 className="keeps__title">What we keep</h3>
              <ul className="keeps__list">
                {MANIFESTO.keeps.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="chain reveal" aria-labelledby="chain-title">
            <div className="chain__head">
              <h3 id="chain-title" className="chain__title">{MANIFESTO.chainHeading}</h3>
              <p className="chain__note">{MANIFESTO.chainNote}</p>
            </div>
            <ol className="chain__list" data-chain>
              {MANIFESTO.chain.map((s) => (
                <li key={s.name} className="chain__step">
                  <span className="chain__node" aria-hidden="true" />
                  <h4 className="chain__name">{s.name}</h4>
                  <p className="chain__text">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
