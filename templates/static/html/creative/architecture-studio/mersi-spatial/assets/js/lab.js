/* Mersi Spatial / motion lab: clip scrub, velocity skew, track engine, contrast audit. */
import { $, $$, clamp, boot } from './site.js';

boot();

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ==========================================================================
   01 CLIP SPLIT
   ========================================================================== */
const clipRange = $('[data-clip-range]');
if (clipRange) {
  const a = $('[data-clip-a]');
  const b = $('[data-clip-b]');
  const code = $('[data-clip-code]');
  const val = $('[data-clip-val]');
  const label = $('[data-clip-label]');
  const copy = $('[data-clip-copy]');
  const play = $('[data-clip-play]');
  let raf = 0;

  const paint = (v) => {
    const p = clamp(Math.round(v), 0, 100);
    a.style.clipPath = `inset(${p}% 0 0 0)`;
    b.style.clipPath = `inset(0 0 ${p}% 0)`;
    if (code) {
      code.textContent = `.clip-a { clip-path: inset(${p}% 0 0 0); }\n.clip-b { clip-path: inset(0 0 ${p}% 0); }`;
    }
    if (val) val.textContent = String(p);
    if (label) label.textContent = String(p);
    clipRange.value = String(p);
  };

  clipRange.addEventListener('input', () => paint(Number(clipRange.value)));
  paint(Number(clipRange.value));

  if (copy) {
    copy.addEventListener('click', async () => {
      const text = code.textContent;
      try {
        await navigator.clipboard.writeText(text);
        copy.textContent = 'Copied';
      } catch {
        copy.textContent = 'Select the code';
      }
      setTimeout(() => {
        copy.textContent = 'Copy CSS';
      }, 1600);
    });
  }

  if (play) {
    play.addEventListener('click', () => {
      if (raf) cancelAnimationFrame(raf);
      const duration = reduce ? 0 : 950;
      const start = performance.now();
      const from = Number(clipRange.value);
      const go = (now) => {
        const t = duration ? clamp((now - start) / duration, 0, 1) : 1;
        const eased = 1 - Math.pow(1 - t, 3);
        paint(from + (100 - from) * eased);
        if (t < 1) raf = requestAnimationFrame(go);
        else {
          paint(0);
          setTimeout(() => paint(62), 520);
        }
      };
      raf = requestAnimationFrame(go);
    });
  }
}

/* ==========================================================================
   02 VELOCITY SKEW
   ========================================================================== */
const skewStage = $('[data-skew-stage]');
if (skewStage) {
  const strip = $('[data-skew-track]');
  const out = $('[data-skew-val]');
  const code = $('[data-skew-code]');
  const gauge = $('[data-skew-gauge]');
  const toggle = $('[data-skew-toggle]');
  const range = $('[data-skew-range]');
  const strengthOut = $('[data-skew-strength]');
  let offset = 0;
  let startX = 0;
  let startOff = 0;
  let dragging = false;
  let vel = 0;
  let skew = 0;
  let enabled = true;
  let strength = 1;
  let raf = 0;

  const max = () => Math.max(0, strip.scrollWidth - skewStage.clientWidth);
  const apply = () => {
    strip.style.transform = `translate3d(${offset.toFixed(1)}px, 0, 0) skewX(${skew.toFixed(2)}deg)`;
    if (out) out.textContent = `${skew.toFixed(1)}°`;
    if (code) code.textContent = `translate3d(${offset.toFixed(0)}px, 0, 0)\nskewX(${skew.toFixed(2)}deg)`;
    if (gauge) gauge.style.width = `${clamp(50 + skew * 6, 2, 100)}%`;
  };

  const step = () => {
    if (!dragging) {
      offset = clamp(offset + vel, -max(), 0);
      vel *= 0.92;
      if (Math.abs(vel) < 0.06) vel = 0;
    }
    const targetSkew = enabled ? clamp(vel * 1.1 * strength, -3.2, 3.2) : 0;
    skew += (targetSkew - skew) * 0.18;
    if (Math.abs(skew) < 0.01) skew = 0;
    apply();
    if (dragging || vel !== 0 || skew !== 0) raf = requestAnimationFrame(step);
    else raf = 0;
  };
  const kick = () => {
    if (!raf) raf = requestAnimationFrame(step);
  };

  skewStage.addEventListener('pointerdown', (e) => {
    dragging = true;
    startX = e.clientX;
    startOff = offset;
    vel = 0;
    skewStage.setPointerCapture(e.pointerId);
    kick();
  });
  skewStage.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const next = startOff + (e.clientX - startX);
    const limited = clamp(next, -max() - 40, 40);
    vel = limited - offset;
    offset = clamp(next, -max(), 0);
    kick();
  });
  const end = (e) => {
    if (!dragging) return;
    dragging = false;
    try {
      skewStage.releasePointerCapture(e.pointerId);
    } catch {
      /* pointer already released */
    }
    kick();
  };
  skewStage.addEventListener('pointerup', end);
  skewStage.addEventListener('pointercancel', end);

  toggle.addEventListener('click', () => {
    enabled = !enabled;
    toggle.setAttribute('aria-checked', String(enabled));
    toggle.querySelector('span:last-child').textContent = enabled ? 'Skew on' : 'Skew off';
    kick();
  });
  range.addEventListener('input', () => {
    strength = Number(range.value) / 100;
    strengthOut.textContent = range.value;
    kick();
  });
  apply();
}

/* ==========================================================================
   03 PINNED TRACK
   ========================================================================== */
const tb = $('[data-tbench]');
if (tb) {
  const track = $('[data-tb-track]');
  const xOut = $('[data-tb-read]');
  const pct = $('[data-tb-pct]');
  const code = $('[data-tb-code]');
  const play = $('[data-tb-play]');
  const reset = $('[data-tb-reset]');
  let raf = 0;

  const paint = () => {
    const scrollable = Math.max(1, tb.scrollHeight - tb.clientHeight);
    const p = clamp(tb.scrollTop / scrollable, 0, 1);
    const max = Math.max(0, track.scrollWidth - tb.clientWidth);
    const x = p * max;
    track.style.transform = `translate3d(${-x.toFixed(1)}px, 0, 0)`;
    if (xOut) xOut.textContent = `translate3d(${-x.toFixed(0)}px, 0, 0)`;
    if (code) code.textContent = `translate3d(${-x.toFixed(0)}px, 0, 0)\nprogress ${(p * 100).toFixed(0)}%`;
    if (pct) pct.textContent = String(Math.round(p * 100)).padStart(2, '0');
  };
  tb.addEventListener('scroll', paint, { passive: true });
  paint();

  if (play) {
    play.addEventListener('click', () => {
      if (raf) cancelAnimationFrame(raf);
      const max = tb.scrollHeight - tb.clientHeight;
      const duration = reduce ? 0 : 4200;
      const start = performance.now();
      const from = tb.scrollTop;
      const to = from > max * 0.6 ? 0 : max;
      const go = (now) => {
        const t = duration ? clamp((now - start) / duration, 0, 1) : 1;
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        tb.scrollTop = from + (to - from) * eased;
        paint();
        if (t < 1) raf = requestAnimationFrame(go);
      };
      raf = requestAnimationFrame(go);
    });
  }
  if (reset) {
    reset.addEventListener('click', () => {
      if (raf) cancelAnimationFrame(raf);
      tb.scrollTop = 0;
      paint();
    });
  }
}

/* ==========================================================================
   04 CONTRAST AUDIT
   ========================================================================== */
const colorDefs = [
  ['Cobalt', '--cobalt'],
  ['Cobalt 2', '--cobalt-2'],
  ['Slate', '--slate'],
  ['Slate 2', '--slate-2'],
  ['Ice', '--ice'],
  ['Ice 2', '--ice-2'],
  ['Lime', '--lime'],
  ['Coral', '--coral'],
  ['Coral 2', '--coral-2'],
  ['White', null]
];

const styles = getComputedStyle(document.documentElement);
const colorHex = (varName) => (varName ? styles.getPropertyValue(varName).trim() : '#ffffff');

const lin = (c) => {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
};
const lum = (hex) => {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((x) => x + x).join('') : h;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
};
const ratio = (a, b) => {
  const x = lum(a);
  const y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
const verdict = (r) => {
  if (r >= 7) return { label: 'AAA', cls: 'badge--aaa' };
  if (r >= 4.5) return { label: 'AA', cls: 'badge--aa' };
  if (r >= 3) return { label: 'AA large', cls: 'badge--large' };
  return { label: 'Fail', cls: 'badge--fail' };
};

const pairs = [
  ['--cobalt', '--ice-2', 'Body ink on paper'],
  ['--ice', '--cobalt', 'Ink on deep cobalt'],
  ['--cobalt', '--lime', 'Ink on lime chip'],
  ['--ice', '--slate', 'Ink on mid cobalt'],
  ['--white', '--coral-2', 'Button label on coral'],
  ['--cobalt', '--coral', 'Ink on signal coral'],
  ['--cobalt', '--slate-2', 'Ink on ice blue'],
  ['--slate-2', '--cobalt', 'Secondary on cobalt'],
  ['--ice', '--coral-2', 'Ice on coral, large only'],
  ['--white', '--coral', 'White on coral, large only'],
  ['--cobalt-2', '--lime', 'Ink on lime, dark variant'],
  ['--slate', '--ice-2', 'Muted ink on paper']
];

const rows = $('[data-contrast-rows]');
if (rows) {
  rows.innerHTML = pairs
    .map(([fg, bg, use]) => {
      const f = colorHex(fg === '--white' ? null : fg);
      const b = colorHex(bg);
      const r = ratio(f, b);
      const v = verdict(r);
      const fgLabel = colorDefs.find(([, vr]) => vr === fg)?.[0] || 'White';
      const bgLabel = colorDefs.find(([, vr]) => vr === bg)?.[0] || 'Paper';
      return `<tr>
        <td>
          <span class="swatch"><i style="background:${b}"></i><i style="background:${f}"></i>${use}</span>
          <div class="mono" style="font-size:8.5px;letter-spacing:.08em;opacity:.62;margin-top:3px">${fgLabel} on ${bgLabel}</div>
        </td>
        <td><span class="ratio">${r.toFixed(2)}:1</span></td>
        <td><span class="badge ${v.cls}">${v.label}</span></td>
      </tr>`;
    })
    .join('');
}

const fgSel = $('[data-fg]');
const bgSel = $('[data-bg]');
const preview = $('[data-preview]');
const vOut = $('[data-verdict]');

if (fgSel && bgSel) {
  const options = colorDefs
    .map(([name, vr], i) => `<option value="${vr || '--white'}"${i === 0 ? ' selected' : ''}>${name} / ${colorHex(vr)}</option>`)
    .join('');
  fgSel.innerHTML = options;
  bgSel.innerHTML = colorDefs
    .map(([name, vr], i) => `<option value="${vr || '--white'}"${i === 5 ? ' selected' : ''}>${name} / ${colorHex(vr)}</option>`)
    .join('');

  const update = () => {
    const f = colorHex(fgSel.value === '--white' ? null : fgSel.value);
    const b = colorHex(bgSel.value === '--white' ? null : bgSel.value);
    const r = ratio(f, b);
    const v = verdict(r);
    preview.style.background = b;
    preview.style.color = f;
    $('[data-preview-big]', preview).style.color = f;
    $('[data-preview-small]', preview).style.color = f;
    const pass = r >= 4.5 ? 'passes AA for body text' : r >= 3 ? 'passes AA for text at 24 px and above' : 'fails AA at every size';
    vOut.innerHTML = `<span class="badge ${v.cls}">${v.label}</span> ${r.toFixed(2)}:1 / ${pass}`;
  };
  fgSel.addEventListener('change', update);
  bgSel.addEventListener('change', update);
  update();
}
