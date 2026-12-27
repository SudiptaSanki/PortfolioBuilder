const ITEMS = [
  '35mm · 2.39:1',
  '24 fps · 180° shutter',
  'Tungsten 3200K',
  'Anamorphic cyan 5600K',
  'Halation & hard keys',
  'Twelve seminars',
  'Autumn 2026 · Week 12',
  'Lumen Academy · Room F3.08'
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
