import { Flame, Wind } from 'lucide-react';

export default function GlazePanel({ state, glazes, log, onSelect, onKiln }) {
  const { tileIndex, kiln } = state;
  const g = glazes[tileIndex] || glazes[0];
  const swatch = kiln ? g.colorRed : g.colorOx;
  const maxParts = Math.max(...g.recipe.map(([, v]) => v));
  return (
    <aside className="panel glaze-panel" data-panel="glazes" aria-label="Glaze chemistry and firing log">
      <p className="panel-kicker">Glaze test-tile board · G-01 — G-12</p>
      <h2 className="panel-title">Glaze chemistry &amp; firing log</h2>
      <p className="panel-lead">
        Twelve tiles tested this season. Pick a tile to read its recipe and notes — then flip the kiln from oxidation to
        reduction and watch the same glaze change colour.
      </p>

      <div className="kiln-switch" role="group" aria-label="Kiln atmosphere">
        <button
          type="button"
          className={`kiln-opt${!kiln ? ' is-on' : ''}`}
          aria-pressed={!kiln}
          data-kiln="ox"
          onClick={() => { if (kiln) onKiln(); }}
        >
          <Wind size={16} strokeWidth={1.9} aria-hidden="true" />
          <span>
            <strong>Oxidation</strong>
            <em>neutral studio air</em>
          </span>
        </button>
        <button
          type="button"
          className={`kiln-opt kiln-opt--red${kiln ? ' is-on' : ''}`}
          aria-pressed={kiln}
          data-kiln="red"
          onClick={() => { if (!kiln) onKiln(); }}
        >
          <Flame size={16} strokeWidth={1.9} aria-hidden="true" />
          <span>
            <strong>Reduction</strong>
            <em>smoky, oxygen-starved</em>
          </span>
        </button>
      </div>

      <div className="tile-strip" role="group" aria-label="Test tiles">
        {glazes.map((gz, i) => {
          const on = i === tileIndex;
          return (
            <button
              key={gz.id}
              type="button"
              className={`tile-chip${on ? ' is-on' : ''}`}
              style={{ '--chip': kiln ? gz.colorRed : gz.colorOx }}
              aria-pressed={on}
              aria-label={`Tile ${gz.code}: ${gz.name}`}
              title={`${gz.code} · ${gz.name}`}
              data-tile={i}
              onClick={() => onSelect(i)}
            >
              <span className="tile-dot" aria-hidden="true" />
              <span className="tile-code">{gz.code}</span>
            </button>
          );
        })}
      </div>

      <div className="glaze-card" data-glaze-card>
        <div className="glaze-head">
          <span className="glaze-swatch" style={{ background: swatch }} aria-hidden="true" />
          <div>
            <p className="glaze-code">{g.code} · {g.cone} · {kiln ? 'Reduction' : 'Oxidation'} view</p>
            <h3 className="glaze-name">{g.name}</h3>
            <p className="glaze-family">{g.family} · {g.surface}</p>
          </div>
        </div>

        <h4 className="glaze-sub">Batch recipe · parts by weight</h4>
        <ul className="recipe-list">
          {g.recipe.map(([mat, parts]) => (
            <li key={mat} className="recipe-row">
              <span className="recipe-name">{mat}</span>
              <span className="recipe-bar" aria-hidden="true">
                <span style={{ width: `${Math.round((parts / maxParts) * 100)}%` }} />
              </span>
              <span className="recipe-num">{parts}</span>
            </li>
          ))}
        </ul>

        <p className="glaze-notes">{g.notes}</p>
        <p className="glaze-fire">{g.firing}</p>
      </div>

      <h3 className="panel-sub">Kiln firing log</h3>
      <ul className="log-list">
        {log.map((l) => (
          <li key={l.date + l.cone} className="log-row">
            <span className="log-date">{l.date}</span>
            <div>
              <p className="log-cone">{l.cone} — {l.kiln}</p>
              <p className="log-load">{l.load}</p>
              <p className="log-result">{l.result}</p>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}
