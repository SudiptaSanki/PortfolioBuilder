// An original line diagram of the house yarn: two singles twisted into a
// two-ply, with a magnified twist bracket and the ply cross-section.
// The numbers are the real specs from the Spinning section, not decoration.

function helix(cx, amp, period, phase, y0 = 16, y1 = 320, step = 6) {
  let d = '';
  for (let y = y0; y <= y1; y += step) {
    const x = cx + amp * Math.sin((y / period) * Math.PI * 2 + phase);
    d += `${y === y0 ? 'M' : 'L'}${x.toFixed(1)} ${y}`;
  }
  return d;
}

export default function TwistDiagram() {
  const a = helix(108, 27, 60, 0);
  const b = helix(108, 27, 60, Math.PI);
  const ticks = [];
  for (let k = 0; k <= 5; k += 1) ticks.push(16 + k * 60);

  return (
    <figure className="twist" aria-labelledby="twist-cap">
      <svg
        className="twist__svg"
        viewBox="0 0 460 360"
        role="img"
        aria-label="Diagram: two wool singles twisted together five times to the inch into a two-ply yarn, with a cross-section of the two plies."
      >
        {/* magnified twist bracket */}
        <g stroke="rgba(237,241,245,0.34)" strokeWidth="1">
          <line x1="172" y1="16" x2="172" y2="316" />
          {ticks.map((y, i) => (
            <line key={i} x1="164" y1={y} x2="180" y2={y} />
          ))}
        </g>
        <text x="192" y="160" className="twist__label">
          5 twists
        </text>
        <text x="192" y="176" className="twist__label">
          to the inch
        </text>
        <text x="192" y="196" className="twist__sub">
          magnified
        </text>

        {/* the two singles */}
        <g transform="translate(4 4)" opacity="0.5">
          <path d={b} fill="none" stroke="#06090C" strokeWidth="19" strokeLinecap="round" />
          <path d={a} fill="none" stroke="#06090C" strokeWidth="19" strokeLinecap="round" />
        </g>
        <path d={b} fill="none" stroke="#D5E0EB" strokeWidth="15" strokeLinecap="round" />
        <path
          d={b}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.45"
          transform="translate(-3 -1)"
        />
        <path d={a} fill="none" stroke="#C42B2B" strokeWidth="15" strokeLinecap="round" />
        <path
          d={a}
          fill="none"
          stroke="#FFB9B4"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.5"
          transform="translate(-3 -1)"
        />

        {/* ply cross-section */}
        <g transform="translate(345 128)">
          <circle r="86" fill="none" stroke="rgba(237,241,245,0.1)" strokeDasharray="2 7" />
          <circle r="64" fill="rgba(237,241,245,0.045)" stroke="rgba(237,241,245,0.32)" strokeWidth="1" />
          <g>
            <circle cx="-21" cy="0" r="23" fill="#C42B2B" />
            <path
              d="M-35 -12 C -30 0 -26 8 -17 15 M -27 -19 C -22 -7 -18 1 -9 8 M -19 -14 C -15 -5 -12 0 -5 4"
              fill="none"
              stroke="#FFB9B4"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.55"
            />
          </g>
          <g>
            <circle cx="21" cy="0" r="23" fill="#DDE6EF" />
            <path
              d="M8 -12 C 13 0 17 8 26 15 M 16 -19 C 21 -7 25 1 34 8 M 24 -14 C 28 -5 31 0 38 4"
              fill="none"
              stroke="#8FA3B9"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.8"
            />
          </g>
          <text x="0" y="102" textAnchor="middle" className="twist__label">
            two plies, twisted S
          </text>
        </g>
      </svg>
      <figcaption id="twist-cap" className="twist__cap">
        Each single is spun to 28 Nm, then the two are folded together to 2/28 Nm. The twist is
        gentle on purpose, so the yarn keeps air between its fibres.
      </figcaption>
    </figure>
  );
}
