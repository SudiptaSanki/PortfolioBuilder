/* Kestrel Press, index: the kinetic broadsheet lines and the specimen plate
   that follows the library ledger. */

const motionOK = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------- kinetic specimen lines -- */
const stage = document.getElementById('hero-stage');
const lines = stage ? Array.from(stage.querySelectorAll('.spec-line')) : [];

if (stage && lines.length) {
  /* Split each line into characters, keeping spaces as text nodes so the line
     still measures and reads the same. */
  lines.forEach((line) => {
    const target = line.querySelector('[data-split]');
    if (!target) return;
    const text = target.textContent.trim();
    const meta = line.querySelector('.line-meta');
    line.setAttribute('aria-label', `${text} specimen${meta ? `, ${meta.textContent.trim()}` : ''}`);
    target.textContent = '';
    for (const char of text) {
      if (char === ' ') {
        target.appendChild(document.createTextNode('\u00a0'));
      } else {
        const span = document.createElement('span');
        span.className = 'char';
        span.textContent = char;
        target.appendChild(span);
      }
    }
  });

  const lineData = lines.map((line, index) => ({
    line,
    text: line.querySelector('.line-text'),
    chars: Array.from(line.querySelectorAll('.char')),
    factor: [0.7, 1, 0.82][index] || 0.85,
    centers: [],
  }));

  let pointerX = 0;
  let pointerY = 0;
  let lastX = 0;
  let lastY = 0;
  let lastTime = 0;
  let speed = 0;
  let tracking = 0;
  let running = false;
  let frame = null;

  function measure() {
    lineData.forEach((item) => {
      item.centers = item.chars.map((char) => {
        const r = char.getBoundingClientRect();
        return r.left + r.width / 2;
      });
    });
  }

  function tick(now) {
    frame = null;
    const dt = Math.min(48, now - (lastTime || now)) || 16;
    const decay = Math.pow(0.9, dt / 16);
    speed *= decay;
    tracking += (Math.min(0.04, speed * 0.0009) - tracking) * 0.22;

    const width = stage.getBoundingClientRect().width || 1;

    lineData.forEach((item) => {
      if (item.text) item.text.style.letterSpacing = `${(tracking * item.factor).toFixed(4)}em`;
      item.chars.forEach((char, i) => {
        if (!item.centers[i]) {
          char.style.transform = '';
          return;
        }
        const reach = 220;
        const distance = pointerX - item.centers[i];
        const falloff = Math.max(0, 1 - Math.abs(distance) / reach);
        const push = -Math.sign(distance || 1) * falloff * falloff * Math.min(6, speed * 0.09);
        char.style.transform = Math.abs(push) > 0.05 ? `translateX(${push.toFixed(2)}px)` : '';
      });
    });

    if (speed > 0.4 || tracking > 0.0006) {
      frame = requestAnimationFrame(tick);
    } else {
      running = false;
      lineData.forEach((item) => {
        if (item.text) item.text.style.letterSpacing = '0em';
        item.chars.forEach((char) => {
          char.style.transform = '';
        });
      });
      tracking = 0;
    }
  }

  function queue() {
    if (!running) {
      running = true;
      frame = requestAnimationFrame(tick);
    }
  }

  if (motionOK) {
    measure();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    window.addEventListener('resize', measure);

    stage.addEventListener('pointermove', (event) => {
      const now = performance.now();
      const dt = now - (lastTime || now - 16);
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      const distance = Math.hypot(dx, dy);
      speed = Math.min(90, (distance / Math.max(8, dt)) * 16);
      lastX = event.clientX;
      lastY = event.clientY;
      lastTime = now;
      pointerX = event.clientX;
      pointerY = event.clientY;
      void pointerY;
      queue();
    });

    stage.addEventListener('pointerleave', () => {
      speed = 0;
      pointerX = -1000;
      lastTime = performance.now();
      queue();
    });
  }
}

/* ------------------------------------------------------ the specimen plate -- */
const canvas = document.getElementById('plate-canvas');
const caption = document.querySelector('[data-plate-caption]');
const plateLink = document.querySelector('[data-plate-link]');
const rows = Array.from(document.querySelectorAll('.ledger-row'));

const families = {
  grotesk: {
    name: 'Kestrel Grotesk',
    kind: 'Text',
    styles: '9 styles',
    year: '2021',
    id: 'kestrel-grotesk',
    font: 'display',
    weight: 400,
    glyphs: 'Aa',
    words: ['long reading', 'a steady column', '9 pt on newsprint'],
    metrics: { x: 480, cap: 706, desc: 208 },
  },
  siskin: {
    name: 'Siskin Variable',
    kind: 'Text',
    styles: '2 axes',
    year: '2026',
    id: 'siskin-variable',
    font: 'display',
    weight: 500,
    glyphs: 'Ss',
    words: ['one file', 'weight and width', 'beta, winter 2026'],
    metrics: { x: 492, cap: 714, desc: 196 },
  },
  quoin: {
    name: 'Quoin Display',
    kind: 'Display',
    styles: '4 styles',
    year: '2023',
    id: 'quoin-display',
    font: 'display',
    weight: 900,
    glyphs: 'Qd',
    words: ['field notes, 1974', 'covers and jackets', '64 point, tight'],
    metrics: { x: 504, cap: 720, desc: 176 },
  },
  mews: {
    name: 'Mews Poster',
    kind: 'Display',
    styles: '2 styles',
    year: '2025',
    id: 'mews-poster',
    font: 'display',
    weight: 900,
    glyphs: 'Mp',
    words: ['four metres', 'one line, one wall', 'no second weight'],
    metrics: { x: 520, cap: 736, desc: 150 },
  },
  reglet: {
    name: 'Reglet Condensed',
    kind: 'Display',
    styles: '3 styles',
    year: '2022',
    id: 'reglet-condensed',
    font: 'body',
    weight: 400,
    glyphs: 'Rg',
    words: ['narrow columns', 'timetables', 'ends a line early'],
    metrics: { x: 476, cap: 700, desc: 204 },
  },
  galley: {
    name: 'Galley Mono',
    kind: 'Mono',
    styles: '3 styles',
    year: '2024',
    id: 'galley-mono',
    font: 'mono',
    weight: 500,
    glyphs: 'Gm',
    words: ['captions', 'folios and measures', '0O 1l 5S'],
    metrics: { x: 468, cap: 690, desc: 212 },
  },
};

const fontStacks = {
  display: '"Apfel Grotezk", sans-serif',
  body: '"Switzer", sans-serif',
  mono: '"Commit Mono", monospace',
};

let activeFamily = 'grotesk';
let fadeToken = 0;

function drawPlate(key) {
  const family = families[key];
  if (!canvas || !family) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = Math.min(2.5, window.devicePixelRatio || 1);
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(240, rect.width);
  const h = Math.max(240, rect.height);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const bg = '#e8eae2';
  const ink = '#191a18';
  const soft = '#67695f';
  const cobalt = '#1a3de8';
  const grid = '#d3d6c9';

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const padX = Math.round(w * 0.075);
  const padY = Math.round(h * 0.055);

  /* baseline grid, drawn as a working plate */
  const step = Math.max(18, Math.round(h / 26));
  ctx.strokeStyle = grid;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let y = padY; y < h; y += step) {
    ctx.moveTo(0, Math.round(y) + 0.5);
    ctx.lineTo(w, Math.round(y) + 0.5);
  }
  ctx.stroke();

  const familyFont = fontStacks[family.font];
  const size = Math.round(Math.min(w * 0.46, h * 0.34));
  const baseline = Math.round(h * 0.62);

  /* a squeezed cut for Reglet, a mono cut for Galley */
  const squeeze = key === 'reglet' ? 0.78 : 1;
  ctx.save();
  ctx.translate(padX, baseline);
  ctx.scale(squeeze, 1);
  ctx.fillStyle = ink;
  ctx.font = `${family.weight} ${size}px ${familyFont}`;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(family.glyphs, 0, 0);
  ctx.restore();

  /* cap and x-height lines with small measurements */
  const capY = baseline - Math.round(size * 0.72);
  const xY = baseline - Math.round(size * 0.5);
  const lineEnd = w - padX * 0.55;

  ctx.strokeStyle = cobalt;
  ctx.lineWidth = 1;
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(padX, Math.round(capY) + 0.5);
  ctx.lineTo(lineEnd, Math.round(capY) + 0.5);
  ctx.moveTo(padX, Math.round(xY) + 0.5);
  ctx.lineTo(lineEnd, Math.round(xY) + 0.5);
  ctx.stroke();

  ctx.fillStyle = cobalt;
  ctx.font = `500 9px "Commit Mono", monospace`;
  ctx.textAlign = 'right';
  ctx.fillText('cap', lineEnd, Math.round(capY) - 4);
  ctx.fillText('x', lineEnd, Math.round(xY) - 4);
  ctx.textAlign = 'left';

  /* the words this family was cut for */
  ctx.fillStyle = ink;
  const wordSize = Math.max(13, Math.round(w * 0.032));
  ctx.font = `400 ${wordSize}px ${fontStacks.body}`;
  const wordTop = Math.round(h * 0.75);
  family.words.forEach((word, i) => {
    ctx.fillText(word, padX, wordTop + i * Math.round(wordSize * 1.72));
  });

  /* plate header and footer, set small */
  ctx.fillStyle = soft;
  ctx.font = `500 9.5px "Commit Mono", monospace`;
  ctx.fillText('KESTREL PRESS / PLATE', padX, padY + 4);
  ctx.textAlign = 'right';
  ctx.fillText(`x ${family.metrics.x} · cap ${family.metrics.cap} · desc ${family.metrics.desc}`, w - padX * 0.55, h - padY * 0.55);
  ctx.textAlign = 'left';

  ctx.strokeStyle = '#9ea294';
  ctx.beginPath();
  ctx.moveTo(padX, h - padY * 0.9);
  ctx.lineTo(w - padX * 0.55, h - padY * 0.9);
  ctx.stroke();
}

function updateCaption(key, withFade) {
  const family = families[key];
  if (!family) return;
  if (caption) {
    caption.innerHTML = `<strong>${family.name}</strong> · ${family.kind} · ${family.year}`;
  }
  if (plateLink) plateLink.href = `specimens.html#${family.id}`;
  if (canvas) {
    canvas.setAttribute(
      'aria-label',
      `Specimen plate for ${family.name}: a large ${family.glyphs} over a baseline grid, with words set for this family.`
    );
  }
  if (!withFade || !motionOK) {
    drawPlate(key);
    return;
  }
  fadeToken += 1;
  const token = fadeToken;
  canvas.style.transition = 'opacity 140ms linear';
  canvas.style.opacity = '0';
  window.setTimeout(() => {
    if (token !== fadeToken) return;
    drawPlate(key);
    canvas.style.opacity = '1';
  }, 140);
}

function selectRow(row, previewOnly) {
  const key = row.dataset.family;
  if (!key || !families[key]) return;
  if (!previewOnly) {
    activeFamily = key;
    rows.forEach((item) => item.setAttribute('aria-pressed', String(item === row)));
  }
  updateCaption(key, true);
}

if (canvas && rows.length) {
  rows.forEach((row) => {
    row.addEventListener('pointerenter', () => selectRow(row, true));
    row.addEventListener('focus', () => selectRow(row, true));
    row.addEventListener('click', () => selectRow(row, false));
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => updateCaption(activeFamily, false));
  } else {
    updateCaption(activeFamily, false);
  }

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => drawPlate(activeFamily), 180);
  });
}
