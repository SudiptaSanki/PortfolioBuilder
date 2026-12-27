const ITEMS = [
  'Consensus',
  'Log replication',
  'Tail latency',
  'Causal clocks',
  'Quorum 3 / 5',
  'Deterministic simulation',
  'Fallacies × 8',
  'CRDTs',
  'CS-411 · Autumn 2026',
  'Room C4.12'
];

export default function Ticker() {
  const run = ITEMS.map((t, i) => (
    <span key={i} className="ticker__item">
      {t}
      <i aria-hidden="true">◆</i>
    </span>
  ));
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        <div className="ticker__group">{run}</div>
        <div className="ticker__group">{run}</div>
      </div>
    </div>
  );
}
