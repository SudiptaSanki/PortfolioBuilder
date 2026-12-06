/* Kestrel Press, foundry: the glyph architecture study. */

const glyphCanvas = document.getElementById('glyph-canvas');
const glyphTabs = Array.from(document.querySelectorAll('[data-glyph]'));
const weightInput = document.getElementById('glyph-weight');
const weightOut = document.getElementById('glyph-weight-out');
const layerInputs = Array.from(document.querySelectorAll('[data-layer]'));

const weights = [
  { value: 400, label: 'Regular' },
  { value: 500, label: 'Medium' },
  { value: 700, label: 'Bold' },
  { value: 900, label: 'Black' },
];

const glyphState = {
  glyph: 'a',
  weightIndex: 0,
  outline: true,
  construction: true,
  metrics: true,
};

/* Skeletons, hand-set in glyph-box coordinates: 0..1 across the ink box,
   0 at cap height and 1 at the descender line. */
const constructions = {
  a: [
    { t: 'line', x1: 0.88, y1: 0.05, x2: 0.88, y2: 0.99 },
    { t: 'ellipse', cx: 0.5, cy: 0.24, rx: 0.47, ry: 0.22 },
    { t: 'ellipse', cx: 0.5, cy: 0.73, rx: 0.47, ry: 0.25 },
  ],
  R: [
    { t: 'line', x1: 0.17, y1: 0.02, x2: 0.17, y2: 0.98 },
    { t: 'ellipse', cx: 0.5, cy: 0.35, rx: 0.47, ry: 0.33 },
    { t: 'line', x1: 0.44, y1: 0.5, x2: 0.84, y2: 0.98 },
  ],
  g: [
    { t: 'line', x1: 0.87, y1: 0.14, x2: 0.87, y2: 0.95 },
    { t: 'ellipse', cx: 0.48, cy: 0.28, rx: 0.45, ry: 0.27 },
    { t: 'line', x1: 0.87, y1: 0.95, x2: 0.62, y2: 1.0 },
  ],
  '&': [
    { t: 'ellipse', cx: 0.4, cy: 0.26, rx: 0.3, ry: 0.24 },
    { t: 'ellipse', cx: 0.58, cy: 0.7, rx: 0.3, ry: 0.28 },
    { t: 'line', x1: 0.28, y1: 0.28, x2: 0.72, y2: 0.76 },
  ],
};

function drawGlyph() {
  if (!glyphCanvas) return;
  const ctx = glyphCanvas.getContext('2d');
  if (!ctx) return;

  const rect = glyphCanvas.getBoundingClientRect();
  const w = Math.max(280, rect.width);
  const h = Math.max(250, rect.height);
  const dpr = Math.min(2.5, window.devicePixelRatio || 1);
  glyphCanvas.width = Math.round(w * dpr);
  glyphCanvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const paper = '#f4f5f0';
  const ink = '#191a18';
  const soft = '#67695f';
  const grid = '#dfe2d7';
  const cobalt = '#1a3de8';
  const apricot = '#ff8c42';

  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, w, h);

  const weight = weights[glyphState.weightIndex];

  /* working grid */
  const cols = 16;
  const rows = 18;
  ctx.strokeStyle = grid;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i <= cols; i += 1) {
    const x = Math.round((w / cols) * i) + 0.5;
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
  }
  for (let i = 0; i <= rows; i += 1) {
    const y = Math.round((h / rows) * i) + 0.5;
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
  }
  ctx.stroke();

  const size = Math.min(w * 0.58, h * 0.6);
  const baseline = Math.round(h * 0.72);
  ctx.font = `${weight.value} ${size}px "Apfel Grotezk", sans-serif`;
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  const advance = ctx.measureText(glyphState.glyph).width;
  const originX = Math.round((w - advance) / 2);

  const capY = baseline - size * 0.712;
  const xY = baseline - size * 0.486;
  const descY = baseline + size * 0.208;
  /* each drawing box starts at the letter's own top: x-height for a and g,
     cap height for R and the ampersand, then runs to the baseline or descender */
  const glyphTops = { a: xY, R: capY, g: xY, '&': capY };
  const glyphBottoms = { a: baseline, R: baseline, g: descY, '&': baseline };
  const inkTop = glyphTops[glyphState.glyph] ?? capY;
  const inkBottom = glyphBottoms[glyphState.glyph] ?? baseline;
  const inkLeft = originX + advance * 0.03;
  const inkRight = originX + advance * 0.97;

  /* metrics */
  if (glyphState.metrics) {
    ctx.strokeStyle = cobalt;
    ctx.lineWidth = 1;
    ctx.beginPath();
    [capY, xY, baseline, descY].forEach((y) => {
      ctx.moveTo(0, Math.round(y) + 0.5);
      ctx.lineTo(w, Math.round(y) + 0.5);
    });
    ctx.moveTo(Math.round(originX) + 0.5, Math.round(inkTop) - 14);
    ctx.lineTo(Math.round(originX) + 0.5, Math.round(inkBottom) + 12);
    ctx.moveTo(Math.round(originX + advance) + 0.5, Math.round(inkTop) - 14);
    ctx.lineTo(Math.round(originX + advance) + 0.5, Math.round(inkBottom) + 12);
    ctx.stroke();

    ctx.fillStyle = cobalt;
    ctx.font = '500 10px "Commit Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('712 cap', w - 10, Math.round(capY) - 5);
    ctx.fillText('486 x', w - 10, Math.round(xY) - 5);
    ctx.fillText('208 desc', w - 10, Math.round(descY) - 5);
    ctx.fillText('baseline', w - 10, baseline - 5);
    ctx.textAlign = 'left';
    ctx.fillText(`${Math.round(advance)} advance`, Math.round(originX + advance) + 6, Math.round(inkBottom) + 22);
  }

  /* outline */
  if (glyphState.outline) {
    ctx.font = `${weight.value} ${size}px "Apfel Grotezk", sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = ink;
    ctx.fillText(glyphState.glyph, originX, baseline);
  }

  /* construction: stem axes, bowl circles and the leg, hand-set */
  if (glyphState.construction) {
    const shapes = constructions[glyphState.glyph] || [];
    const toX = (nx) => inkLeft + (inkRight - inkLeft) * nx;
    const toY = (ny) => inkTop + (inkBottom - inkTop) * ny;

    ctx.strokeStyle = apricot;
    ctx.fillStyle = apricot;
    ctx.lineWidth = 1.4;
    ctx.setLineDash([5, 4]);
    ctx.lineJoin = 'round';

    shapes.forEach((shape) => {
      if (shape.t === 'line') {
        ctx.beginPath();
        ctx.moveTo(toX(shape.x1), toY(shape.y1));
        ctx.lineTo(toX(shape.x2), toY(shape.y2));
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.ellipse(
          toX(shape.cx),
          toY(shape.cy),
          Math.abs(toX(shape.rx) - toX(0)),
          Math.abs(toY(shape.ry) - toY(0)),
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(toX(shape.cx), toY(shape.cy), 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.setLineDash([5, 4]);
      }
    });
    ctx.setLineDash([]);

    ctx.fillStyle = soft;
    ctx.font = '500 9.5px "Commit Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('construction, hand-set', 12, h - 14);
  }

  if (glyphCanvas) {
    glyphCanvas.setAttribute(
      'aria-label',
      `Study of the letter ${glyphState.glyph} at ${weight.label} weight, with ${[
        glyphState.outline ? 'outline' : '',
        glyphState.construction ? 'construction lines' : '',
        glyphState.metrics ? 'metrics' : '',
      ]
        .filter(Boolean)
        .join(', ')} shown over a working grid.`
    );
  }
}

if (glyphCanvas && glyphTabs.length) {
  glyphTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      glyphState.glyph = tab.dataset.glyph;
      glyphTabs.forEach((item) => item.setAttribute('aria-pressed', String(item === tab)));
      drawGlyph();
    });
  });

  if (weightInput) {
    weightInput.addEventListener('input', () => {
      glyphState.weightIndex = Number(weightInput.value);
      const weight = weights[glyphState.weightIndex];
      if (weightOut) weightOut.textContent = `${weight.label} ${weight.value}`;
      drawGlyph();
    });
  }

  layerInputs.forEach((input) => {
    input.addEventListener('change', () => {
      glyphState[input.dataset.layer] = input.checked;
      drawGlyph();
    });
  });

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawGlyph);
  drawGlyph();

  let timer = null;
  window.addEventListener('resize', () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(drawGlyph, 160);
  });
}
