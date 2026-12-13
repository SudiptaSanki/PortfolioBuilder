/* Kurogane Forge — one blade drawing routine, reused on the bench and in the dialog */

const SHAPES = {
  gyuto:    { h: 76, belly: 26, tip: 'point', tipAt: 0.36, startX: 128, tipX: 378, droop: 9 },
  santoku:  { h: 86, belly: 20, tip: 'point', tipAt: 0.4,  startX: 128, tipX: 368, droop: 12 },
  nakiri:   { h: 92, belly: 7,  tip: 'flat',  startX: 124, tipX: 376, droop: 3 },
  sujihiki: { h: 54, belly: 15, tip: 'point', tipAt: 0.34, startX: 122, tipX: 384, droop: 7 },
  petty:    { h: 52, belly: 19, tip: 'point', tipAt: 0.36, startX: 140, tipX: 352, droop: 9 },
  honesuki: { h: 78, belly: 4,  tip: 'tri',   startX: 128, tipX: 372, droop: 5 },
  chuka:    { h: 98, belly: 8,  tip: 'flat',  startX: 120, tipX: 376, droop: 5 }
};

export function bladeSVG({ type = 'gyuto', id = 'b', halftone = true, label = '' } = {}) {
  const s = SHAPES[type] || SHAPES.gyuto;
  const ySpine = 108;
  const yEdge = ySpine + s.h;
  const dx = s.tipX - s.startX;

  const tipY = s.tip === 'point' ? ySpine + s.h * s.tipAt : ySpine + s.droop;
  const body = [];

  body.push(`M ${s.startX} ${ySpine}`);
  // spine: near-straight, dipping slightly toward the tip
  body.push(`C ${s.startX + dx * 0.5} ${ySpine - 3 + s.droop * 0.2}, ${s.startX + dx * 0.8} ${ySpine + s.droop * 0.55}, ${s.tipX} ${tipY}`);

  if (s.tip === 'flat') {
    // a squared front: nakiri and chūka end in a straight cut
    body.push(`L ${s.tipX} ${yEdge - 6}`);
    body.push(`C ${s.startX + dx * 0.82} ${yEdge + s.belly * 0.4}, ${s.startX + dx * 0.42} ${yEdge + s.belly}, ${s.startX} ${yEdge}`);
  } else if (s.tip === 'tri') {
    // the edge runs straight back from the tip to the heel
    body.push(`L ${s.startX + 4} ${yEdge}`);
    body.push(`Q ${s.startX - 2} ${yEdge}, ${s.startX} ${yEdge - 6}`);
  } else {
    body.push(`C ${s.tipX - dx * 0.1} ${yEdge - s.h * 0.26}, ${s.startX + dx * 0.62} ${yEdge + s.belly}, ${s.startX} ${yEdge}`);
  }
  body.push('Z');

  const blade = body.join(' ');
  const uid = `kg-${String(id).replace(/[^a-zA-Z0-9_-]/g, '')}`;

  // lamination: wavy bands parallel to the length, clipped to the blade
  const layers = [];
  for (let i = 1; i <= 8; i++) {
    const y = ySpine + (s.h * i) / 9;
    const amp = 2 + (i % 3) * 1.2;
    const steps = 26;
    const pts = [];
    for (let k = 0; k <= steps; k++) {
      const t = k / steps;
      const x = s.startX + dx * t;
      const yy = y + Math.sin(t * Math.PI * 2.2 + i * 1.7) * amp * (0.35 + t * 0.8) - s.droop * t * 0.5;
      pts.push(`${k === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yy.toFixed(1)}`);
    }
    layers.push(`<path d="${pts.join(' ')}" fill="none" stroke="${i % 2 ? 'rgba(11,15,26,0.22)' : 'rgba(247,250,253,0.55)'}" stroke-width="${i % 2 ? 0.9 : 1.4}" />`);
  }

  // hamon: the temper line just above the edge
  const hamon = [];
  for (let k = 0; k <= 30; k++) {
    const t = k / 30;
    const x = s.startX + 8 + (dx - 16) * t;
    const base = s.tip === 'tri'
      ? yEdge - 8 - t * (s.h - 14)
      : yEdge - 13 - Math.sin(t * Math.PI * 3 + 0.6) * 2.4 - t * 3;
    hamon.push(`${k === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${base.toFixed(1)}`);
  }

  const handleH = 27;
  const hy = ySpine + s.h * 0.46 - handleH / 2;
  const handle = `M 52 ${hy} L ${s.startX - 13} ${hy + 1} L ${s.startX - 13} ${hy + handleH - 1} L 54 ${hy + handleH - 2} Q 42 ${hy + handleH / 2} 52 ${hy} Z`;

  return `
<svg viewBox="0 0 400 250" role="${label ? 'img' : 'presentation'}" ${label ? `aria-label="${label}"` : 'aria-hidden="true"'}>
  <defs>
    <clipPath id="${uid}-clip"><path d="${blade}"/></clipPath>
    <pattern id="${uid}-ht" width="5" height="5" patternUnits="userSpaceOnUse">
      <circle cx="1.2" cy="1.2" r="1.05" fill="#0B0F1A" opacity="0.62"/>
      <circle cx="3.7" cy="3.7" r="0.85" fill="#0B0F1A" opacity="0.42"/>
    </pattern>
    <linearGradient id="${uid}-steel" x1="0" y1="0" x2="0.15" y2="1">
      <stop offset="0" stop-color="#EDF2F8"/>
      <stop offset="0.46" stop-color="#CBD6E3"/>
      <stop offset="1" stop-color="#A9B7C9"/>
    </linearGradient>
    <linearGradient id="${uid}-wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2a3a52"/>
      <stop offset="0.5" stop-color="#16202f"/>
      <stop offset="1" stop-color="#0d1522"/>
    </linearGradient>
  </defs>

  <ellipse cx="215" cy="${yEdge + 26}" rx="150" ry="6" fill="#0B0F1A" opacity="0.1"/>

  <g class="bv-blade">
    <path d="${blade}" fill="url(#${uid}-steel)"/>
    <g clip-path="url(#${uid}-clip)">${layers.join('')}</g>
    <path d="${hamon.join(' ')}" fill="none" stroke="rgba(11,15,26,0.32)" stroke-width="1.1" clip-path="url(#${uid}-clip)"/>
    <path d="${blade}" fill="none" stroke="#0B0F1A" stroke-opacity="0.5" stroke-width="1.1"/>
    <path d="M ${s.startX} ${ySpine} C ${s.startX + dx * 0.5} ${ySpine - 3 + s.droop * 0.2}, ${s.startX + dx * 0.8} ${ySpine + s.droop * 0.55}, ${s.tipX} ${tipY}" fill="none" stroke="#F6F9FC" stroke-opacity="0.75" stroke-width="0.9"/>
    ${halftone ? `<path class="blade-card__ht" d="${blade}" fill="url(#${uid}-ht)"/>` : ''}
  </g>

  <path d="${handle}" fill="url(#${uid}-wood)"/>
  <path d="${handle}" fill="none" stroke="#0B0F1A" stroke-opacity="0.7" stroke-width="1"/>
  <path d="M 64 ${hy + 4} L ${s.startX - 15} ${hy + 5}" stroke="#3A4C68" stroke-width="1.2" opacity="0.8"/>
  <circle cx="76" cy="${hy + handleH / 2}" r="2.5" fill="#8FA0B8"/>
  <circle cx="101" cy="${hy + handleH / 2}" r="2.5" fill="#8FA0B8"/>
  <circle cx="121" cy="${hy + handleH / 2}" r="2.5" fill="#8FA0B8"/>
  <path d="M ${s.startX - 13} ${hy} L ${s.startX - 3} ${hy + 2} L ${s.startX - 3} ${hy + handleH - 2} L ${s.startX - 13} ${hy + handleH}" fill="#C3CDDB" stroke="#0B0F1A" stroke-opacity="0.5" stroke-width="0.8"/>
</svg>`;
}
