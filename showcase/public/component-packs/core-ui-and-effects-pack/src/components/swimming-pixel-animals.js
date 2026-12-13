import { define } from '../_kit.js';

/* 28 — Swimming pixel animals
   Three hand-built sprites — a fish, an axolotl and a turtle — move
   as one school on integer pixels. The pointer either scatters them
   or draws them in. */

export const meta = {
  slug: 'swimming-pixel-animals',
  name: 'Swimming pixel animals',
  group: '10 Website Effects',
  blurb: 'Pixel fish, an axolotl and a turtle drawn cell by cell on a canvas. They flee the pointer or swim toward it, and never land on a half pixel.',
  hint: 'wave the pointer, then switch to gather'
};

const html = `
<div class="gx-pa__stage" data-stage data-mode="flee" data-fleeing="0">
  <div class="gx-pa__bar">
    <span class="gx-pa__brand">TIDE POOL</span>
    <span class="gx-pa__read" data-read>SCHOOL 8 · FLEE</span>
    <button class="gx-pa__toggle" type="button" data-toggle aria-pressed="false">Gather</button>
  </div>
  <div class="gx-pa__frame" data-frame>
    <canvas class="gx-pa__canvas" data-canvas></canvas>
    <p class="gx-pa__hint" aria-hidden="true">move to stir the water</p>
  </div>
</div>
`;

const css = `
.gx-pa{position:relative;width:100%;height:100%;overflow:hidden;background:#06111A;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-pa *,.gx-pa *::before,.gx-pa *::after{box-sizing:border-box}
.gx-pa__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-pa__bar{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid rgba(226,238,250,.1)}
.gx-pa__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-pa__read{margin-left:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#35E0D0}
.gx-pa__toggle{appearance:none;border:1px solid rgba(53,224,208,.45);background:rgba(53,224,208,.1);color:#8FF3E9;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;text-transform:uppercase;
  padding:4px 8px;border-radius:2px;cursor:pointer}
.gx-pa__toggle[aria-pressed="true"]{background:#35E0D0;border-color:#35E0D0;color:#04120F}
.gx-pa__frame{position:relative;flex:1;min-height:0;cursor:crosshair;overflow:hidden}
.gx-pa__canvas{display:block;width:100%;height:100%;image-rendering:pixelated}
.gx-pa__hint{position:absolute;left:50%;bottom:9px;transform:translateX(-50%);margin:0;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.16em;text-transform:uppercase;
  color:rgba(233,239,246,.28);pointer-events:none}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#06111A] text-[#E9EFF6]" data-stage data-mode="flee" data-fleeing="0">
  <div class="flex items-center gap-2 border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">TIDE POOL</span>
    <span class="ml-auto font-mono text-[8px] tracking-[0.1em] text-[#35E0D0]" data-read>SCHOOL 8 · FLEE</span>
    <button class="rounded-sm border border-[rgba(53,224,208,0.45)] bg-[rgba(53,224,208,0.1)] px-2 py-1 font-mono text-[7.5px] uppercase tracking-[0.1em] text-[#8FF3E9]" type="button" data-toggle aria-pressed="false">Gather</button>
  </div>
  <div class="relative min-h-0 flex-1 cursor-crosshair overflow-hidden" data-frame>
    <canvas class="block h-full w-full [image-rendering:pixelated]" data-canvas></canvas>
    <p class="pointer-events-none absolute bottom-2 left-1/2 m-0 -translate-x-1/2 font-mono text-[7px] uppercase tracking-[0.16em] text-[rgba(233,239,246,0.28)]" aria-hidden="true">move to stir the water</p>
  </div>
</div>
`;

const twCss = `
div[data-gx="swimming-pixel-animals"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const frame = root.querySelector('[data-frame]');
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const toggle = root.querySelector('[data-toggle]');
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  const signal = ac.signal;
  const SPRITES = {
    fish: {
      body: '#FF7BA8',
      dark: '#3B0C22',
      light: '#FFD3E2',
      map: { b: 'body', d: 'dark', l: 'light' },
      rows: [
        '...bbbb.....',
        '..bbbbbb.b..',
        '.bbdbbbbbbb.',
        '.bbbbbbbbbb.',
        '..bbbbbb.b..',
        '...bbbb.....'
      ]
    },
    axolotl: {
      body: '#FFA6C9',
      dark: '#5B1030',
      light: '#FFE1ED',
      map: { b: 'body', d: 'dark', l: 'light' },
      rows: [
        '..l......l..',
        '..ll....ll..',
        '.bbbbbbbbbb.',
        'bbdbbbbbbdbb',
        'bbbbbbbbbbbb',
        '.bbbbbbbbbb.',
        '..bb.bb.bb..',
        '...b.....b..'
      ]
    },
    turtle: {
      body: '#57D98A',
      dark: '#0C2A1A',
      light: '#B6F5CE',
      map: { b: 'body', d: 'dark', l: 'light' },
      rows: [
        '...lllll...',
        '..lbbbbbl..',
        '.bbdbbbbbb.',
        'lbbbbbbbbbl',
        '.bbbbbbbbb.',
        '..b.b.b.b..',
        '.b.......b.'
      ]
    }
  };

  let W = 0;
  let H = 0;
  let dpr = 1;
  let raf = 0;
  let alive = true;
  let mode = 'flee';
  let px = -999;
  let py = -999;
  let fleeing = 0;
  let t = 0;
  let lastDraw = 0;

  const kinds = ['fish', 'fish', 'fish', 'axolotl', 'turtle', 'fish', 'fish', 'turtle'];
  const animals = kinds.map((kind, i) => ({
    kind,
    x: 30 + Math.random() * 240,
    y: 40 + Math.random() * 130,
    vx: (Math.random() - 0.5) * 1.4,
    vy: (Math.random() - 0.5) * 0.8,
    phase: Math.random() * 6.28,
    flip: Math.random() > 0.5,
    scale: i % 3 === 0 ? 5 : 4
  }));
  const bubbles = [];
  for (let i = 0; i < 14; i += 1) {
    bubbles.push({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2, v: 0.15 + Math.random() * 0.3 });
  }

  function size() {
    const rect = frame.getBoundingClientRect();
    W = Math.max(1, Math.round(rect.width));
    H = Math.max(1, Math.round(rect.height));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;
  }

  function paint() {
    if (!alive) return;
    const stamp = performance.now();
    if (stamp - lastDraw < 28) { raf = window.requestAnimationFrame(paint); return; }
    lastDraw = stamp;
    t += 0.016;

    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0A2A3A');
    g.addColorStop(0.6, '#07202C');
    g.addColorStop(1, '#04141C');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(53,224,208,.06)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i += 1) {
      const y = (i + 1) * (H / 5);
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= W; x += 16) {
        ctx.lineTo(x, y + Math.sin(x * 0.03 + t + i) * 3);
      }
      ctx.stroke();
    }

    fleeing = 0;
    animals.forEach((animal) => {
      const sprite = SPRITES[animal.kind];
      if (px > -100) {
        const dx = animal.x - px;
        const dy = animal.y - py;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        if (dist < 90) {
          const push = (1 - dist / 90) * (mode === 'flee' ? 1.5 : -1.25);
          animal.vx += (dx / dist) * push * 0.5;
          animal.vy += (dy / dist) * push * 0.35;
          if (mode === 'flee') fleeing += 1;
        }
      }

      animal.vx += (W * 0.5 - animal.x) * 0.00045;
      animal.vy += (H * 0.5 - animal.y) * 0.0005;
      animal.vx += (Math.random() - 0.5) * 0.08;
      animal.vy += (Math.random() - 0.5) * 0.05;
      animal.vx *= 0.965;
      animal.vy *= 0.965;
      animal.vx = Math.max(-2.2, Math.min(2.2, animal.vx));
      animal.vy = Math.max(-1.4, Math.min(1.4, animal.vy));
      animal.x += animal.vx;
      animal.y += animal.vy + Math.sin(t * 2 + animal.phase) * 0.12;

      const w = sprite.rows[0].length * animal.scale;
      const h = sprite.rows.length * animal.scale;
      if (animal.x < w / 2) { animal.x = w / 2; animal.vx = Math.abs(animal.vx) * 0.6; }
      if (animal.x > W - w / 2) { animal.x = W - w / 2; animal.vx = -Math.abs(animal.vx) * 0.6; }
      if (animal.y < h / 2) { animal.y = h / 2; animal.vy = Math.abs(animal.vy) * 0.6; }
      if (animal.y > H - h / 2) { animal.y = H - h / 2; animal.vy = -Math.abs(animal.vy) * 0.6; }

      if (Math.abs(animal.vx) > 0.12) animal.flip = animal.vx < 0;

      ctx.save();
      ctx.translate(Math.round(animal.x), Math.round(animal.y));
      if (animal.flip) ctx.scale(-1, 1);
      sprite.rows.forEach((row, ry) => {
        for (let rx = 0; rx < row.length; rx += 1) {
          const ch = row[rx];
          if (ch === '.') continue;
          const key = sprite.map[ch];
          ctx.fillStyle = sprite[key];
          ctx.fillRect(
            Math.round(rx * animal.scale - w / 2),
            Math.round(ry * animal.scale - h / 2),
            animal.scale,
            animal.scale
          );
        }
      });
      ctx.restore();
    });

    bubbles.forEach((bubble) => {
      bubble.y -= bubble.v / 100;
      if (bubble.y < -0.05) {
        bubble.y = 1.05;
        bubble.x = Math.random();
      }
      ctx.strokeStyle = 'rgba(226,250,255,.28)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(bubble.x * W, bubble.y * H, bubble.r, 0, Math.PI * 2);
      ctx.stroke();
    });

    const lightG = ctx.createLinearGradient(0, 0, 0, H * 0.5);
    lightG.addColorStop(0, 'rgba(53,224,208,.10)');
    lightG.addColorStop(1, 'rgba(53,224,208,0)');
    ctx.fillStyle = lightG;
    ctx.fillRect(0, 0, W, H * 0.5);

    stage.dataset.fleeing = String(fleeing);
    read.textContent = 'SCHOOL ' + animals.length + ' · ' + mode.toUpperCase();
    raf = window.requestAnimationFrame(paint);
  }

  frame.addEventListener('pointermove', (event) => {
    const rect = frame.getBoundingClientRect();
    px = event.clientX - rect.left;
    py = event.clientY - rect.top;
  }, { signal });

  frame.addEventListener('pointerleave', () => {
    px = -999;
    py = -999;
  }, { signal });

  toggle.addEventListener('click', () => {
    mode = mode === 'flee' ? 'attract' : 'flee';
    toggle.textContent = mode === 'flee' ? 'Gather' : 'Scatter';
    toggle.setAttribute('aria-pressed', mode === 'attract' ? 'true' : 'false');
    stage.dataset.mode = mode;
  }, { signal });

  const observer = new ResizeObserver(size);
  observer.observe(frame);
  size();
  paint();

  return () => {
    alive = false;
    ac.abort();
    observer.disconnect();
    window.cancelAnimationFrame(raf);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-pa',
  componentName: 'SwimmingPixelAnimals'
});

export const mount = component.mount;
export const code = component.code;
export default component;
