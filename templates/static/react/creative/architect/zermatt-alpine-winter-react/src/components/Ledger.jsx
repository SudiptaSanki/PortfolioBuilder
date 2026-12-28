import { LEDGER } from '../data/content.js';
import { ArrowUpRight } from './Icons.jsx';

export default function Ledger() {
  return (
    <section className="ledger section" id="ledger" data-testid="ledger">
      <div className="wrap">
        <header className="sec-head sec-head--split">
          <div>
            <p className="kicker"><span>03</span> Altitude ledger</p>
            <h2 className="sec-title">Seven disciplines, 1,600 to 4,500 metres.</h2>
          </div>
          <p className="sec-lede">
            What we take on, the altitude band it lives in and the standard that keeps it standing. Every
            commission opens with a snow-load calculation in the lab below.
          </p>
        </header>

        <div className="ledger__table" role="table" aria-label="Studio capabilities by altitude band" data-testid="ledger-table">
          <div className="ledger__row ledger__row--head" role="row">
            <span role="columnheader">No.</span>
            <span role="columnheader">Discipline</span>
            <span role="columnheader">Altitude band</span>
            <span role="columnheader">Standard</span>
            <span role="columnheader">Design note</span>
          </div>
          {LEDGER.map((r) => (
            <div className="ledger__row reveal" role="row" key={r.no} data-testid="ledger-row">
              <span className="ledger__no" role="cell">{r.no}</span>
              <span className="ledger__service" role="cell">{r.service}</span>
              <span className="ledger__band" role="cell">{r.band}</span>
              <span className="ledger__std" role="cell">{r.standard}</span>
              <span className="ledger__note" role="cell">{r.note}</span>
            </div>
          ))}
        </div>

        <div className="ledger__foot">
          <p>
            Loads follow <b>SIA 261</b> and <b>EN 1991-1-3</b> with site-specific snow data from the SLF
            Intercantonal Measurement Network. Try the numbers yourself in the Snow-Load Lab.
          </p>
          <a className="btn btn--ghost btn--sm" href="#/lab" data-testid="ledger-to-lab">
            Open the Snow-Load Lab <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
