/* Borealis Railworks — transparent side-elevation cutouts for the six classes.
   Line drawings on a bare page: no plate, no background, no photograph. */

let n = 0;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function wheels(cx, cy, axles, r) {
  let out = '';
  const span = Math.min(84, 118 / Math.max(1, axles - 1));
  for (let i = 0; i < axles; i += 1) {
    const x = cx + (i - (axles - 1) / 2) * span;
    out += `<circle class="ln" cx="${x.toFixed(1)}" cy="${cy}" r="${r}"/>`;
    out += `<circle class="dim" cx="${x.toFixed(1)}" cy="${cy}" r="${(r * 0.42).toFixed(1)}"/>`;
    out += `<path class="dim" d="M${(x - r * 0.86).toFixed(1)} ${cy - 2} A${(r * 0.86).toFixed(1)} ${(r * 0.86).toFixed(1)} 0 0 1 ${(x + r * 0.86).toFixed(1)} ${cy - 2}"/>`;
  }
  return out;
}

function pantograph(x, baseY, height, cls = 'cy') {
  const top = baseY - height;
  const kneeX = x + 16;
  const kneeY = baseY - height * 0.58;
  return `
    <path class="${cls}" d="M${x - 12} ${baseY} h24 M${x - 12} ${baseY - 3} v6 M${x + 12} ${baseY - 3} v6"/>
    <path class="ln" d="M${x - 7} ${baseY} L${kneeX + 6} ${kneeY} L${x + 1} ${top}"/>
    <path class="ln" d="M${x + 7} ${baseY} L${kneeX + 2} ${kneeY}"/>
    <path class="${cls}" d="M${x - 9} ${top} h22"/>
    <path class="${cls}" d="M${x - 13} ${top + 3} l5 -3 M${x + 13} ${top + 3} l-5 -3"/>`;
}

export function locoArt(loco) {
  n += 1;
  const id = `lh${n}`;
  const v = loco.art || {};
  const axles = v.axles || 3;
  const bodyY = 44;
  const bodyH = 30;
  const deckY = bodyY + bodyH;
  const wheelY = 106;
  const wheelR = v.wheelR || 13;
  const len = v.len || 206;
  const left = 190 - len / 2;
  const right = left + len;
  const rake = v.rake || 16;
  const pan = v.pan || 0;
  const plough = v.plough;
  const rack = v.rack;

  let s = `<defs><pattern id="${id}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <line x1="0" y1="0" x2="0" y2="5" stroke="rgba(140,161,179,.35)" stroke-width=".7"/></pattern></defs>`;

  /* rail + sleeper bed */
  s += `<rect x="8" y="126" width="364" height="10" fill="url(#${id})" stroke="none"/>`;
  s += `<path class="ln" d="M8 126h364"/>`;
  s += `<path class="dim" d="M8 140h364"/>`;
  s += `<path class="dim" d="M18 126v8 M58 126v8 M98 126v8 M138 126v8 M178 126v8 M218 126v8 M258 126v8 M298 126v8 M338 126v8"/>`;

  /* bogie frames */
  const frameW = axles > 3 ? len * 0.36 : len * 0.3;
  [left + len * 0.26, right - len * 0.26].forEach((cx) => {
    s += `<path class="ln" d="M${(cx - frameW / 2).toFixed(1)} 96 h${frameW.toFixed(1)} v9 h-${frameW.toFixed(1)} z"/>`;
    s += `<path class="dim" d="M${(cx - frameW / 2 + 6).toFixed(1)} 110 h${(frameW - 12).toFixed(1)}"/>`;
    s += `<path class="lm" d="M${(cx - frameW / 2 + 10).toFixed(1)} 114 v8"/>`;
    s += `<path class="lm" d="M${(cx + frameW / 2 - 10).toFixed(1)} 114 v8"/>`;
  });

  /* wheelsets: two bogies */
  s += wheels(left + len * 0.26, wheelY, Math.min(axles, 3), wheelR);
  s += wheels(right - len * 0.26, wheelY, Math.min(axles, 3), wheelR);

  if (rack) {
    s += `<path class="lm" d="M${(left + 20).toFixed(1)} 120 h18 l4 6 h-18 z"/>`;
    s += `<circle class="lm" cx="${(left + 28).toFixed(1)}" cy="114" r="7"/>`;
    s += `<path class="dim" d="M${(left + 14).toFixed(1)} 126 v-10 M${(left + 42).toFixed(1)} 126 v-10"/>`;
  }

  /* body shell with raked cab ends */
  s += `<path class="ln" d="M${left} ${deckY} L${(left + rake)} ${bodyY} L${right - rake} ${bodyY} L${right} ${deckY} Z"/>`;
  s += `<path class="dim" d="M${left + 10} ${bodyY + 7} H${right - 10}"/>`;

  /* cab windows */
  s += `<path class="ln" d="M${left + 6} ${bodyY + 4} l${rake - 6} -10 h16 l-2 12 z"/>`;
  s += `<path class="ln" d="M${right - 6} ${bodyY + 4} l-${rake - 6} -10 h-16 l2 12 z"/>`;

  /* livery band + data panels */
  s += `<path class="lm" d="M${left + rake - 4} ${deckY - 9} H${right - rake + 4}"/>`;
  s += `<path class="dim" d="M${(left + len * 0.42).toFixed(1)} ${bodyY + 5} v${bodyH - 14} M${(left + len * 0.5).toFixed(1)} ${bodyY + 5} v${bodyH - 14} M${(left + len * 0.58).toFixed(1)} ${bodyY + 5} v${bodyH - 14}"/>`;

  /* roof: insulators, fans, pantographs */
  s += `<path class="dim" d="M${left + rake + 8} ${bodyY} h${len - rake * 2 - 16}"/>`;
  const roofFans = v.fans || 3;
  for (let i = 0; i < roofFans; i += 1) {
    const x = left + len * 0.35 + i * (len * 0.12);
    s += `<rect class="dim" x="${x.toFixed(1)}" y="${bodyY - 5}" width="14" height="5" rx="1"/>`;
  }
  for (let i = 0; i < pan; i += 1) {
    s += pantograph(left + len * (pan === 1 ? 0.52 : 0.36 + i * 0.3), bodyY - 6, 24, 'cy');
  }

  /* snowplough + horn */
  if (plough) {
    s += `<path class="ln" d="M${left} ${deckY + 4} L${left - 16} ${deckY + 22} H${left + 4} z"/>`;
    s += `<path class="lm" d="M${left - 12} ${deckY + 20} H${left + 2}"/>`;
    s += `<path class="dim" d="M${left - 16} ${deckY + 22} v6 M${left + 4} ${deckY + 22} v6"/>`;
  }
  s += `<path class="dim" d="M${(right - 12).toFixed(1)} ${bodyY - 2} v-8"/>`;
  s += `<path class="${plough ? 'lm' : 'cy'}" d="M${(right - 16).toFixed(1)} ${bodyY - 10} h8"/>`;

  /* couplers */
  s += `<path class="dim" d="M${left} ${deckY - 8} h-8 v8 M${right} ${deckY - 8} h8 v8"/>`;

  /* dimensions */
  s += `<path class="dim" d="M${left} 30 H${right} M${left} 26 v8 M${right} 26 v8"/>`;
  s += `<text x="${left + len / 2 - 14}" y="25">${esc(loco.length || '')}</text>`;
  s += `<text x="10" y="20">SIDE ELEVATION · 1:80</text>`;
  s += `<text x="${340}" y="20" text-anchor="end">${esc(loco.id)}</text>`;
  s += `<text x="10" y="118">RUNNING GEAR</text>`;

  return `<svg class="art loco-art" viewBox="0 0 380 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(loco.name)} side elevation, line cutout" preserveAspectRatio="xMidYMid meet">${s}</svg>`;
}
