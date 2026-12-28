import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

export default function ProcessPanel({ process, timetable }) {
  const [openKey, setOpenKey] = useState(process[0] ? process[0].key : null);
  return (
    <aside className="panel process-panel" data-panel="process" aria-label="Process, wheel and kiln cycle">
      <p className="panel-kicker">From the wire cutter &amp; ribs · bench notes</p>
      <h2 className="panel-title">Process, wheel &amp; kiln cycle</h2>
      <p className="panel-lead">
        From a wedged lump of Jeju clay to a sealed packing tag: six stages, two firings, one slow week of drying in
        between.
      </p>

      <ul className="tool-list">
        {process.map((step) => {
          const open = openKey === step.key;
          return (
            <li key={step.key} className={`tool-row${open ? ' is-open' : ''}`}>
              <button
                type="button"
                className="tool-head"
                aria-expanded={open}
                data-process={step.key}
                onClick={() => setOpenKey(open ? null : step.key)}
              >
                <span className="tool-name">{step.name}</span>
                <span className="tool-count">{step.items}</span>
                <span className="tool-chev" aria-hidden="true">
                  <ChevronRight size={18} strokeWidth={2} />
                </span>
              </button>
              <div className="tool-body">
                <div className="tool-body-in">
                  <p className="tool-detail">{step.detail}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <h3 className="panel-sub">Firing timetable · cone 06 → cone 10</h3>
      <div className="cycle-wrap">
        <table className="cycle-table">
          <thead>
            <tr>
              <th scope="col">Stage</th>
              <th scope="col">Range</th>
              <th scope="col">Time</th>
            </tr>
          </thead>
          <tbody>
            {timetable.map((r) => (
              <tr key={r[0] + r[1]}>
                <td>
                  <strong>{r[1]}</strong>
                  <span>{r[4]}</span>
                </td>
                <td className="cycle-num">{r[2]}</td>
                <td className="cycle-num">{r[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </aside>
  );
}
