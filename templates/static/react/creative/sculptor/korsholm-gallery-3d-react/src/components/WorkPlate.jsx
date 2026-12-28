import { memo } from 'react';

// Korsholm catalogue plates — a single inline SVG drawing per work form.
// Every plate is 4:5 (zero-CLS), text-free, drawn in one ink line with the
// work's own material tone. No images, no network requests.

const INK = '#222325';

const TOTEM_STONES = (() => {
  const widths = [168, 154, 138, 120, 100, 78, 52];
  const heights = [78, 70, 64, 58, 52, 44, 36];
  const offs = [0, 6, -4, 8, 11, 5, 16];
  const out = [];
  let y = 396;
  let ox = 0;
  for (let i = 0; i < widths.length; i += 1) {
    ox += offs[i];
    const rx = widths[i] / 2;
    const ry = heights[i] / 2;
    out.push({ cx: 194 + ox, cy: y - ry, rx, ry });
    y -= heights[i] * 0.84;
  }
  return out;
})();

function FormMonolith({ tone }) {
  return (
    <g>
      <path
        d="M156 396 C150 338 176 306 168 256 C160 206 190 168 186 128 C184 110 196 96 210 96 C224 96 236 110 231 130 C224 172 250 210 240 256 C232 304 258 340 246 396 Z"
        fill={tone}
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M186 384 C190 336 200 304 196 256 C192 210 206 172 205 126" fill="none" stroke={INK} strokeWidth="1.1" opacity="0.55" />
      <path d="M222 388 C214 338 222 300 218 256 C214 212 228 172 218 130" fill="none" stroke={INK} strokeWidth="1.1" opacity="0.4" />
      <path d="M168 340 C172 352 178 362 184 370" fill="none" stroke="#fff" strokeWidth="1.2" opacity="0.5" />
    </g>
  );
}

function FormRing({ tone }) {
  const cx = 200;
  const cy = 336;
  const Ro = 120;
  const Ri = 82;
  const a0 = (150 * Math.PI) / 180;
  const a1 = (390 * Math.PI) / 180;
  const P = (r, a) => `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
  const d = `M${P(Ro, a0)} A${Ro} ${Ro} 0 1 1 ${P(Ro, a1)} L${P(Ri, a1)} A${Ri} ${Ri} 0 1 0 ${P(Ri, a0)} Z`;
  const dimples = [175, 210, 245, 280, 315, 350];
  const mid = (Ro + Ri) / 2;
  return (
    <g>
      <path d={d} fill={tone} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      {dimples.map((deg) => {
        const a = (deg * Math.PI) / 180;
        return (
          <circle
            key={deg}
            cx={cx +Math.cos(a) * mid}
            cy={cy + Math.sin(a) * mid}
            r={deg === 280 ? 8 : 6.2}
            fill="rgba(27,28,30,0.4)"
            stroke={INK}
            strokeWidth="1"
            opacity="0.85"
          />
        );
      })}
      <path
        d={`M${P(Ro - 12, (196 * Math.PI) / 180)} A${Ro - 12} ${Ro - 12} 0 0 1 ${P(Ro - 12, (248 * Math.PI) / 180)}`}
        fill="none"
        stroke="#fff"
        strokeWidth="1.3"
        opacity="0.45"
      />
    </g>
  );
}

function FormTotem({ tone }) {
  return (
    <g>
      {TOTEM_STONES.map((s, i) => (
        <g key={i}>
          <ellipse cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry} fill={tone} stroke={INK} strokeWidth="1.5" />
          <path
            d={`M${s.cx - s.rx * 0.62} ${s.cy - s.ry * 0.28} Q${s.cx} ${s.cy - s.ry * 0.92} ${s.cx + s.rx * 0.56} ${s.cy - s.ry * 0.42}`}
            fill="none"
            stroke="#fff"
            strokeWidth="1.2"
            opacity="0.5"
          />
        </g>
      ))}
    </g>
  );
}

function FormWave({ tone, transform }) {
  return (
    <g transform={transform}>
      <path
        d="M150 396 C132 352 170 324 174 290 C178 250 226 240 224 202 C222 164 176 152 168 122 C164 104 178 92 194 96 C210 100 216 116 208 132 C202 156 250 172 252 204 C254 242 204 254 206 290 C208 324 250 348 242 396 Z"
        fill={tone}
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M214 384 C204 344 218 318 220 292 C222 260 238 234 230 198 C224 176 196 162 186 134" fill="none" stroke={INK} strokeWidth="1.1" opacity="0.5" />
      <path d="M186 204 C188 224 194 238 204 246" fill="none" stroke="#fff" strokeWidth="1.3" opacity="0.6" />
    </g>
  );
}

function FormBowl({ tone }) {
  return (
    <g>
      <ellipse cx="200" cy="212" rx="72" ry="20" fill="rgba(27,28,30,0.25)" stroke={INK} strokeWidth="1.5" />
      <path
        d="M128 212 C126 298 158 372 200 382 C242 372 274 298 272 212 C252 256 148 256 128 212 Z"
        fill={tone}
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M150 270 C158 316 176 348 198 362" fill="none" stroke="#fff" strokeWidth="1.3" opacity="0.55" />
      <path d="M244 262 C240 300 228 330 212 350" fill="none" stroke={INK} strokeWidth="1" opacity="0.35" />
    </g>
  );
}

function FormOrb({ tone }) {
  return (
    <g>
      <path
        d="M108 292 C108 216 150 156 200 156 C250 156 292 216 292 292 C292 348 252 382 200 382 C148 382 108 348 108 292 Z"
        fill={tone}
        stroke={INK}
        strokeWidth="1.6"
      />
      <path d="M200 156 C180 220 188 304 214 378" fill="none" stroke={INK} strokeWidth="1.2" opacity="0.6" />
      <path d="M138 250 C146 214 168 186 196 172" fill="none" stroke="#fff" strokeWidth="1.4" opacity="0.55" />
      <path d="M248 212 C268 240 274 276 268 310" fill="none" stroke={INK} strokeWidth="1" opacity="0.35" />
    </g>
  );
}

function FormArch({ tone }) {
  return (
    <g>
      <path
        d="M128 396 L128 240 A72 72 0 0 1 272 240 L272 396 L230 396 L230 244 A30 30 0 0 0 170 244 L170 396 Z"
        fill={tone}
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M146 388 L146 244 A54 54 0 0 1 180 195" fill="none" stroke="#fff" strokeWidth="1.3" opacity="0.45" />
      <path d="M230 300 L272 292" fill="none" stroke={INK} strokeWidth="1" opacity="0.4" />
    </g>
  );
}

function FormSlab({ tone }) {
  return (
    <g>
      <path d="M136 396 L130 204 L262 184 L276 396 Z" fill={tone} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M262 184 L276 396 L246 396 L236 196 Z" fill="rgba(255,255,255,0.35)" stroke={INK} strokeWidth="1.1" />
      <path d="M158 232 L160 380 M184 224 L184 384 M212 212 L212 220" fill="none" stroke={INK} strokeWidth="1" opacity="0.4" />
      <path d="M174 196 L250 186" fill="none" stroke="#fff" strokeWidth="1.3" opacity="0.6" />
    </g>
  );
}

function FormWeight({ tone }) {
  return (
    <g>
      <path
        d="M124 330 C118 262 150 210 200 208 C252 206 286 262 278 330 C272 374 238 396 200 396 C160 396 130 374 124 330 Z"
        fill={tone}
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M126 318 C160 342 240 342 276 316" fill="none" stroke={INK} strokeWidth="1.4" opacity="0.75" />
      <path d="M128 332 C162 356 238 356 274 330" fill="none" stroke={INK} strokeWidth="1.1" opacity="0.5" />
      <path d="M156 288 C160 258 176 234 200 224" fill="none" stroke="#fff" strokeWidth="1.3" opacity="0.45" />
      <circle cx="204" cy="212" r="10" fill="none" stroke={INK} strokeWidth="1.4" />
    </g>
  );
}

const FORMS = {
  monolith: FormMonolith,
  ring: FormRing,
  totem: FormTotem,
  wave: FormWave,
  bowl: FormBowl,
  orb: FormOrb,
  arch: FormArch,
  slab: FormSlab,
  weight: FormWeight,
  fold: (p) => <FormWave {...p} transform="translate(214 396) scale(0.82) translate(-200 -396)" />
};

function WorkPlate({ work }) {
  const Form = FORMS[work.form] || FormMonolith;
  const tone = work.tone || '#D6CFC2';
  return (
    <span className="work-plate">
      <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Catalogue drawing: ${work.title}`} focusable="false">
        <rect width="400" height="500" fill="#E5E0D6" />
        <rect x="0" y="0" width="400" height="396" fill="#EBE6DD" />
        <line x1="0" y1="396" x2="400" y2="396" stroke={INK} strokeWidth="1" opacity="0.28" />
        <ellipse cx="204" cy="401" rx="104" ry="11" fill="rgba(27,28,30,0.16)" />
        <Form tone={tone} />
      </svg>
    </span>
  );
}

export default memo(WorkPlate);
