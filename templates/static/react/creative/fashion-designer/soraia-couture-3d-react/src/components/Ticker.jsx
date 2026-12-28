const ITEMS = [
  'SS26 — SUBSTRATE STUDIES',
  'COMPUTATIONAL KNITWEAR',
  'LIVE GLSL DRAPE',
  'HAND-LOOMED · GPU-DRAPED',
  'LISBON · PARIS · MILAN',
  'ZERO-WASTE PATTERN BLOCKS',
  'TRACEABLE YARN TO THE HERD',
  'BY APPOINTMENT ONLY'
];

export default function Ticker() {
  return (
    <div className="ticker" aria-hidden="true" data-ticker>
      <div className="ticker-track">
        {[0, 1].map((dup) => (
          <div className="ticker-group" key={dup}>
            {ITEMS.map((t) => (
              <span className="ticker-item" key={`${dup}-${t}`}>
                <i>✦</i>
                {t}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
