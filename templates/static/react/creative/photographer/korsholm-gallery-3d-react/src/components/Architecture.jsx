import { HALL_NOTES } from '../data/site.js';

// A quiet section drawing of Hall I: the room shell, the skylight slot, the
// eight concrete fins and the bands of sun landing on floor and back wall.
// Pure SVG — no telemetry, no scale stamp, just four plain labels.
function SectionDrawing() {
  const ink = '#222325';
  const accent = '#2E5E53';
  const fins = [0, 1, 2, 3, 4, 5, 6, 7];
  return (
    <svg className="section-drawing" viewBox="0 0 640 380" role="img" aria-labelledby="section-drawing-title" preserveAspectRatio="xMidYMid meet">
      <title id="section-drawing-title">Section through Hall I with skylight, concrete fins and four plinths</title>
      <rect x="0" y="0" width="640" height="380" fill="#EFEBE4" />
      {/* room shell */}
      <path d="M56 326 L56 58 L250 58 M390 58 L584 58 L584 326" fill="none" stroke={ink} strokeWidth="2" />
      <line x1="56" y1="326" x2="584" y2="326" stroke={ink} strokeWidth="2" />
      {/* wall hatch (back wall shown as a cut band) */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1={64 + i * 12} y1="66" x2={64 + i * 12 + 20} y2="86" stroke={ink} strokeWidth="1" opacity="0.22" />
      ))}
      {/* skylight well */}
      <path d="M250 58 L262 34 L378 34 L390 58" fill="none" stroke={ink} strokeWidth="1.5" />
      <line x1="262" y1="34" x2="378" y2="34" stroke={accent} strokeWidth="2" />
      {/* concrete fins */}
      {fins.map((i) => {
        const x = 262 + 13 + i * 15.2;
        return <rect key={i} x={x} y="46" width="5" height="32" fill={ink} opacity="0.72" />;
      })}
      {/* sun rays fanning from the slot to a band of light on the floor */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const x0 = 274 + i * 16.5;
        const x1 = 150 + i * 52;
        return <line key={i} x1={x0} y1="64" x2={x1} y2="322" stroke={accent} strokeWidth="1.1" opacity={0.52 - i * 0.035} />;
      })}
      <rect x="150" y="322" width="316" height="4.5" fill={accent} opacity="0.16" />
      {/* four plinths with sculptures */}
      {[
        { x: 150, h: 64, k: 'monolith' },
        { x: 300, h: 56, k: 'ring' },
        { x: 408, h: 36, k: 'totem' },
        { x: 512, h: 60, k: 'wave' }
      ].map((p) => (
        <g key={p.k}>
          <rect x={p.x - 26} y={326 - p.h} width="52" height={p.h} fill="none" stroke={ink} strokeWidth="1.5" />
          <rect x={p.x - 26} y={326 - p.h} width="52" height={p.h} fill={ink} opacity="0.07" />
          {p.k === 'monolith' && (
            <path d={`M${p.x - 12} ${326 - p.h} C${p.x - 16} ${326 - p.h - 44} ${p.x + 14} ${326 - p.h - 60} ${p.x + 4} ${326 - p.h - 96} C${p.x + 8} ${326 - p.h - 110} ${p.x + 16} ${326 - p.h - 110} ${p.x + 14} ${326 - p.h - 90}`} fill="none" stroke={ink} strokeWidth="1.5" />
          )}
          {p.k === 'ring' && (
            <path d={`M${p.x - 24} ${326 - p.h - 4} A26 26 0 1 1 ${p.x + 24} ${326 - p.h - 4}`} fill="none" stroke={ink} strokeWidth="5" />
          )}
          {p.k === 'totem' && (
            <g fill="none" stroke={ink} strokeWidth="1.4">
              <ellipse cx={p.x} cy={326 - p.h - 9} rx="18" ry="9" />
              <ellipse cx={p.x + 2} cy={326 - p.h - 26} rx="14" ry="8" />
              <ellipse cx={p.x + 4} cy={326 - p.h - 41} rx="10" ry="7" />
              <ellipse cx={p.x + 6} cy={326 - p.h - 54} rx="6" ry="5" />
            </g>
          )}
          {p.k === 'wave' && (
            <path d={`M${p.x - 6} ${326 - p.h} C${p.x - 22} ${326 - p.h - 36} ${p.x + 16} ${326 - p.h - 52} ${p.x + 2} ${326 - p.h - 86} C${p.x - 4} ${326 - p.h - 104} ${p.x + 14} ${326 - p.h - 108} ${p.x + 12} ${326 - p.h - 92}`} fill="none" stroke={ink} strokeWidth="1.5" />
          )}
        </g>
      ))}
      {/* labels + leaders */}
      <g fontFamily="'IBM Plex Mono', monospace" fontSize="10.5" fill={ink} opacity="0.72">
        <text x="252" y="20">skylight slot</text>
        <line x1="320" y1="24" x2="320" y2="32" stroke={ink} strokeWidth="0.8" />
        <text x="430" y="70">concrete fins</text>
        <line x1="426" y1="66" x2="386" y2="56" stroke={ink} strokeWidth="0.8" />
        <text x="70" y="104">lime-washed limestone</text>
        <text x="70" y="348">poured concrete floor</text>
      </g>
    </svg>
  );
}

export default function Architecture() {
  const { title, paragraphs, notes } = HALL_NOTES;
  return (
    <section id="hall-notes" className="section notes" data-reveal>
      <div className="notes__grid">
        <div className="notes__text">
          <h2 className="section__title">{title}</h2>
          {paragraphs.map((p) => (
            <p className="notes__p" key={p.slice(0, 24)}>
              {p}
            </p>
          ))}
        </div>
        <figure className="notes__figure">
          <SectionDrawing />
          <figcaption>
            Section through Hall I, looking east. Sun enters between the concrete fins and lands on the floor and the back wall; the four plinths stand in its path.
          </figcaption>
        </figure>
      </div>

      <ul className="notes__list">
        {notes.map((n) => (
          <li className="notes__item" key={n.title}>
            <h3>{n.title}</h3>
            <p>{n.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
