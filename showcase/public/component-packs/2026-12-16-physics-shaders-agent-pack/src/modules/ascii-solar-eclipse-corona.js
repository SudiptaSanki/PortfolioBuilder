import { define } from '../_kit.js';

/* 09 — ASCII solar eclipse corona
   An eclipse in type: the sun is a limb-darkened disc of dense glyphs, the
   moon is punched out of it, and the corona is a streamer field sampled on
   the angle — brighter and longer the deeper the occultation. Coverage is
   the real lens area of two intersecting circles, read out as a percentage. */

export const meta = {
  slug: 'ascii-solar-eclipse-corona',
  name: 'ASCII solar eclipse corona',
  group: 'ASCII & Kinetic Physics',
  blurb: 'The corona as a character field: dense glyphs for the limb-darkened disc, a punched-out moon, and streamers sampled on the angle so they flare as the coverage deepens. Coverage is the real lens area of two circles.',
  hint: 'move the moon · enter goes total'
};

const html = `
<div class="fx-ec" data-root>
  <canvas class="fx-ec__canvas" data-canvas aria-hidden="true"></canvas>
  <span class="fx-ec__edge" aria-hidden="true"></span>

  <div class="fx-ec__hud" aria-hidden="true">
    <span class="fx-ec__tag"><i></i>CORONA · ASCII</span>
    <span class="fx-ec__read" data-read>OCCULTATION 0%</span>
  </div>

  <div class="fx-ec__plate">
    <p class="fx-ec__name">Totality <em>in type</em></p>
    <p class="fx-ec__meta">STREAMERS 7 · LIMB 1.02 R</p>
  </div>

  <p class="fx-ec__hint">MOVE TO SLIDE THE MOON · ARROWS NUDGE · ENTER GOES TOTAL</p>
</div>
`;

const css = `
.fx-ec{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate}
.fx-ec,.fx-ec *,.fx-ec *::before,.fx-ec *::after{box-sizing:border-box}
.fx-ec__canvas{position:absolute;inset:0;display:block;width:100%;height:100%;cursor:crosshair;touch-action:none}
.fx-ec__edge{position:absolute;inset:0;pointer-events:none;z-index:2;
  background:radial-gradient(78% 74% at 52% 50%,transparent 40%,rgba(9,9,11,.72) 88%,rgba(9,9,11,.95) 100%)}
.fx-ec__hud{position:absolute;left:16px;right:16px;top:13px;z-index:4;display:flex;
  align-items:baseline;justify-content:space-between;gap:10px;pointer-events:none;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.15em;text-transform:uppercase}
.fx-ec__tag{display:inline-flex;align-items:center;gap:6px;color:#A1A1AA}
.fx-ec__tag i{width:5px;height:5px;border-radius:50%;background:#A855F7;box-shadow:0 0 7px #A855F7}
.fx-ec__read{color:#22D3EE;font-variant-numeric:tabular-nums}
.fx-ec__plate{position:absolute;left:16px;bottom:30px;z-index:5;pointer-events:none}
.fx-ec__name{margin:0;font-size:19px;letter-spacing:-.03em;font-weight:500;line-height:1}
.fx-ec__name em{font-style:normal;color:#A855F7}
.fx-ec__meta{margin:5px 0 0;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:7px;letter-spacing:.17em;color:#52525B;text-transform:uppercase}
.fx-ec__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:right;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none;z-index:4}
@container (max-width:430px){
  .fx-ec__hint{display:none}
  .fx-ec__read{font-size:7px}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#09090B] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <canvas class="fx-ec__canvas absolute inset-0 block h-full w-full cursor-crosshair [touch-action:none]" data-canvas aria-hidden="true"></canvas>
  <span class="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(78%_74%_at_52%_50%,transparent_40%,rgba(9,9,11,0.72)_88%,rgba(9,9,11,0.95)_100%)]" aria-hidden="true"></span>

  <div class="pointer-events-none absolute inset-x-4 top-3 z-[4] flex items-baseline justify-between gap-2.5 text-[8px] uppercase tracking-[0.15em]">
    <span class="inline-flex items-center gap-1.5 text-[#A1A1AA]"><i class="h-[5px] w-[5px] rounded-full bg-[#A855F7] shadow-[0_0_7px_#A855F7]"></i>CORONA · ASCII</span>
    <span class="text-[#22D3EE] [font-variant-numeric:tabular-nums]" data-read>OCCULTATION 0%</span>
  </div>

  <div class="pointer-events-none absolute bottom-[30px] left-4 z-[5]">
    <p class="m-0 text-[19px] font-medium leading-none tracking-[-0.03em]">Totality <em class="not-italic text-[#A855F7]">in type</em></p>
    <p class="mb-0 mt-1 text-[7px] uppercase tracking-[0.17em] text-[#52525B]">STREAMERS 7 · LIMB 1.02 R</p>
  </div>

  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[4] m-0 text-right text-[7px] tracking-[0.18em] text-[#52525B]">MOVE TO SLIDE THE MOON · ARROWS NUDGE · ENTER GOES TOTAL</p>
</div>
`;

const twCss = `
.fx-ec__canvas{cursor:crosshair;touch-action:none}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = canvas.getContext('2d');

  let w = 0;
  let h = 0;
  let cw = 7;
  let ch = 10;
  let cols = 90;
  let rows = 42;
  let ox = 0.44;
  let oy = 0.18;
  let tox = 0.44;
  let toy = 0.18;
  let demo = true;
  let phase = 0;
  let frame = 0;
  let raf = 0;

  function overlap(d, r1, r2) {
    if (d >= r1 + r2) return 0;
    if (d <= Math.abs(r1 - r2)) return Math.PI * Math.min(r1, r2) * Math.min(r1, r2);
    const a1 = Math.acos(Math.max(-1, Math.min(1, (d * d + r1 * r1 - r2 * r2) / (2 * d * r1))));
    const a2 = Math.acos(Math.max(-1, Math.min(1, (d * d + r2 * r2 - r1 * r1) / (2 * d * r2))));
    return r1 * r1 * (a1 - Math.sin(2 * a1) / 2) + r2 * r2 * (a2 - Math.sin(2 * a2) / 2);
  }

  function hash(x, y) {
    const s = Math.sin(x * 91.7 + y * 47.3) * 43758.5453;
    return s - Math.floor(s);
  }

  function size() {
    w = root.clientWidth || 660;
    h = root.clientHeight || 432;
    ch = w < 420 ? 9 : 10;
    cw = Math.round(ch * 0.62);
    cols = Math.max(18, Math.floor(w / cw));
    rows = Math.max(12, Math.floor(h / ch));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    paint();
  }

  function paint() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#09090B';
    ctx.fillRect(0, 0, w, h);

    const sunX = w * 0.52;
    const sunY = h * 0.48;
    const R = Math.min(w, h) * 0.2;
    const moonX = sunX + ox * R;
    const moonY = sunY + oy * R;
    const Rm = R * 1.02;
    const d = Math.sqrt((moonX - sunX) * (moonX - sunX) + (moonY - sunY) * (moonY - sunY));
    const coverage = Math.min(1, overlap(d, R, Rm) / (Math.PI * R * R));

    ctx.font = '600 ' + Math.round(ch * 0.92) + 'px ui-monospace,Menlo,monospace';
    ctx.textBaseline = 'middle';

    for (let j = 0; j < rows; j += 1) {
      const sy = (j + 0.5) * ch;
      for (let i = 0; i < cols; i += 1) {
        const sx = (i + 0.5) * cw;
        const dsx = sx - sunX;
        const dsy = sy - sunY;
        const ds = Math.sqrt(dsx * dsx + dsy * dsy);
        if (ds > R * 2.9) continue;
        const dmx = sx - moonX;
        const dmy = sy - moonY;
        const dm = Math.sqrt(dmx * dmx + dmy * dmy);
        if (dm < Rm) continue;

        if (ds < R) {
          const r01 = ds / R;
          const grain = hash(i * 1.7, j * 2.3);
          if (grain < 0.04) continue;
          const limb = 1 - Math.pow(r01, 2.4) * 0.72;
          const glyph = limb > 0.74 ? '@' : limb > 0.56 ? '#' : limb > 0.36 ? '+' : '-';
          ctx.fillStyle = 'rgba(' + Math.round(120 + limb * 128) + ',' + Math.round(215 + limb * 38) + ',' + Math.round(232 + limb * 20) + ',' + (0.24 + limb * 0.68).toFixed(3) + ')';
          ctx.fillText(glyph, sx - cw * 0.3, sy);
          continue;
        }

        /* prominences: a bright rim just outside the limb */
        if (ds < R * 1.09 && coverage > 0.28) {
          const ang = Math.atan2(dsy, dsx);
          const prom = 0.5 + 0.5 * Math.sin(ang * 5 + phase * 1.4);
          if (prom > 0.9 && hash(i * 1.7, j * 2.3) > 0.35) {
            ctx.fillStyle = 'rgba(168,85,247,.9)';
            ctx.fillText('^', sx - cw * 0.3, sy);
            continue;
          }
        }

        /* corona streamers */
        const ang = Math.atan2(dsy, dsx);
        const lobe = 0.5 + 0.5 * Math.sin(ang * 6 + phase * 0.7) * Math.sin(ang * 2.7 - phase * 0.4 + 1.1);
        const fine = 0.5 + 0.5 * Math.sin(ang * 23 - phase * 1.5);
        const len = lobe * 0.74 + fine * 0.26;
        const reach = R * (1.04 + len * (0.9 + coverage * 2.4));
        if (ds > reach) continue;
        const fall = 1 - (ds - R) / Math.max(1, reach - R);
        const intensity = Math.min(0.98, Math.pow(fall, 1.5) * (0.35 + len * 0.8) * (0.35 + coverage * 1.5));
        const grain = hash(i * 3.1, j * 1.9);
        if (grain < intensity) {
          const shade = Math.min(1, intensity * 1.5);
          ctx.fillStyle = 'rgba(' + Math.round(120 + shade * 124) + ',' + Math.round(190 + shade * 54) + ',' + Math.round(230 + shade * 25) + ',' + (0.2 + shade * 0.7).toFixed(3) + ')';
          ctx.fillText(fall > 0.6 ? '*' : fall > 0.3 ? '+' : '.', sx - cw * 0.3, sy);
        }
      }
    }

    /* diamond ring at total cover */
    if (coverage > 0.965) {
      const ang = Math.atan2(-oy, -ox);
      const rx = sunX + Math.cos(ang) * R;
      const ry = sunY + Math.sin(ang) * R;
      const flare = ctx.createRadialGradient(rx, ry, 0, rx, ry, R * 0.9);
      flare.addColorStop(0, 'rgba(244,244,245,.55)');
      flare.addColorStop(0.35, 'rgba(34,211,238,.22)');
      flare.addColorStop(1, 'rgba(34,211,238,0)');
      ctx.fillStyle = flare;
      ctx.fillRect(rx - R, ry - R, R * 2, R * 2);
      ctx.fillStyle = 'rgba(255,255,255,.95)';
      ctx.font = '600 ' + Math.round(ch * 1.1) + 'px ui-monospace,Menlo,monospace';
      ctx.fillText('●', rx - cw * 0.5, ry);
    }

    read.textContent = 'OCCULTATION ' + Math.round(coverage * 100) + '%';
  }

  function aim(event) {
    const rect = root.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / Math.max(1, rect.width);
    const ny = (event.clientY - rect.top) / Math.max(1, rect.height);
    tox = Math.max(-2.6, Math.min(2.6, (nx - 0.52) * 5.4));
    toy = Math.max(-2.6, Math.min(2.6, (ny - 0.48) * 5.4));
    demo = false;
  }

  canvas.addEventListener('pointermove', aim, { signal });
  canvas.addEventListener('pointerdown', aim, { signal });
  canvas.addEventListener('pointerleave', () => { demo = true; }, { signal });

  root.addEventListener('keydown', (event) => {
    const stepSize = event.shiftKey ? 0.3 : 0.1;
    let used = true;
    if (event.key === 'ArrowLeft') tox -= stepSize;
    else if (event.key === 'ArrowRight') tox += stepSize;
    else if (event.key === 'ArrowUp') toy -= stepSize;
    else if (event.key === 'ArrowDown') toy += stepSize;
    else if (event.key === 'Enter' || event.key === ' ') { tox = 0; toy = 0; }
    else used = false;
    if (!used) return;
    event.preventDefault();
    demo = false;
    tox = Math.max(-2.6, Math.min(2.6, tox));
    toy = Math.max(-2.6, Math.min(2.6, toy));
    paint();
  });

  function tick() {
    frame += 1;
    if (!reduce) phase += 0.03;
    if (demo && !reduce) {
      tox = Math.cos(phase * 0.45) * 1.15;
      toy = Math.sin(phase * 0.72) * 0.5;
    }
    ox += (tox - ox) * 0.08;
    oy += (toy - oy) * 0.08;
    if (frame % 2 === 0 || reduce) paint();
    raf = window.requestAnimationFrame(tick);
  }

  if (window.ResizeObserver) {
    const ro = new window.ResizeObserver(size);
    ro.observe(root);
    signal.addEventListener('abort', () => ro.disconnect());
  } else {
    window.addEventListener('resize', size, { signal });
  }

  size();
  raf = window.requestAnimationFrame(tick);
  signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ec',
  componentName: 'AsciiEclipseCorona'
});

export const mount = component.mount;
export const code = component.code;
export default component;
