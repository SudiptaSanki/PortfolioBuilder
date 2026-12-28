/**
 * Rose-copper hairline tracking threads + tiny coordinate ticks (after the reference
 * editorial frames). Two layouts: a wide 1440x900 frame and a narrow 390x844 frame.
 * Each group carries a --d depth so the lines drift gently against the portrait when
 * the pointer moves (--px / --py are set on .hero by Hero.jsx).
 */
export default function Threads() {
  return (
    <>
      <svg
        className="threads threads--wide"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        {/* frame-left to the script word */}
        <g className="t-group" data-depth="8" style={{ '--d': 8 }}>
          <path className="t-dim" d="M56 152 L56 238 L252 238" />
          <circle className="halo" cx="252" cy="238" r="6" />
          <circle className="node" cx="252" cy="238" r="2.3" />
          <circle className="node" cx="56" cy="238" r="2" />
          <text x="66" y="230">x 056 · y 238</text>
        </g>

        {/* right frame return */}
        <g className="t-group" style={{ '--d': 14 }}>
          <path className="t-dim" d="M1384 138 L1384 206 L1216 206" />
          <circle className="halo" cx="1216" cy="206" r="6" />
          <circle className="node" cx="1216" cy="206" r="2.3" />
          <text x="1228" y="198">x 1216 · y 206</text>
        </g>

        {/* dashed thread from the script into her shoulder */}
        <g className="t-group" style={{ '--d': 20 }}>
          <path className="t-soft" d="M652 330 L836 372" />
          <circle className="halo" cx="836" cy="372" r="6" />
          <circle className="node" cx="836" cy="372" r="2.4" />
          <circle className="node" cx="652" cy="330" r="2.2" />
        </g>

        {/* lower-left tracking turn */}
        <g className="t-group" style={{ '--d': 12 }}>
          <path className="t-dim" d="M56 690 L190 690 L190 792 L356 792" />
          <circle className="node" cx="190" cy="690" r="2" />
          <circle className="halo" cx="356" cy="792" r="6" />
          <circle className="node" cx="356" cy="792" r="2.3" />
          <text x="66" y="682">x 190 · y 690</text>
        </g>
      </svg>

      <svg
        className="threads threads--narrow"
        viewBox="0 0 390 844"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        <g className="t-group" style={{ '--d': 8 }}>
          <path className="t-dim" d="M16 118 L16 176 L52 176" />
          <circle className="node" cx="52" cy="176" r="2" />
        </g>
        <g className="t-group" style={{ '--d': 14 }}>
          <path className="t-dim" d="M374 104 L374 164 L338 164" />
          <circle className="halo" cx="338" cy="164" r="5" />
          <circle className="node" cx="338" cy="164" r="2" />
        </g>
        <g className="t-group" style={{ '--d': 18 }}>
          <path className="t-soft" d="M64 300 L146 330" />
          <circle className="node" cx="146" cy="330" r="2.2" />
          <circle className="node" cx="64" cy="300" r="2" />
        </g>
        <g className="t-group" style={{ '--d': 10 }}>
          <path className="t-dim" d="M16 672 L66 672 L66 742 L112 742" />
          <circle className="node" cx="66" cy="672" r="2" />
          <circle className="node" cx="112" cy="742" r="2" />
        </g>
      </svg>
    </>
  );
}
