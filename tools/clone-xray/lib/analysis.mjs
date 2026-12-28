// Clone X-Ray — Node-side analysis: palette classification, hover diff/classification/recipe,
// scroll-choreography analysis, audit merge, tokens.css builder.

import { colorRecord, publicColor, contrastRatio, hexOf, oklchOf, chromaOf } from './colors.mjs';

export function splitTop(str) {
  const out = [];
  let depth = 0, cur = '';
  for (const ch of String(str || '')) {
    if (ch === '(') depth++;
    else if (ch === ')') depth--;
    if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

const COLOR_RE = /rgba?\([^)]+\)|oklch\([^)]+\)|hsla?\([^)]+\)|#[0-9a-fA-F]{3,8}\b/g;

function colorsFromString(str) {
  if (!str) return [];
  return [...String(str).matchAll(COLOR_RE)].map((m) => m[0]);
}

// ───────────────────────────────────────────────────────── PALETTE
export function buildPalette(rawTokens) {
  const byHex = new Map();
  const touch = (value, category, count, area, samples) => {
    const rec = colorRecord(value);
    if (!rec) return;
    let e = byHex.get(rec.hex);
    if (!e) { e = { ...publicColor(rec), hexBase: rec.hex, categories: {}, count: 0, area: 0, opaqueArea: 0, samples: [], alphas: [] }; byHex.set(rec.hex, e); }
    e.categories[category] = (e.categories[category] || 0) + count;
    e.count += count;
    // Only opaque backgrounds count as painted surface area; gradient/shadow colours get a tiny weight
    // so a 3%-alpha white sheen over a huge section never outranks the real page ground.
    const weight = category === 'backgrounds' ? 1 : (category === 'gradients' || category === 'shadows') ? 0.02 : 0;
    e.area += area * weight;
    if (category === 'backgrounds' && rec.alpha >= 0.85) e.opaqueArea += area;
    if (!e.alphas.includes(rec.alpha)) e.alphas.push(rec.alpha);
    for (const s of samples || []) if (e.samples.length < 4 && !e.samples.includes(s)) e.samples.push(s);
    // prefer the fullest-alpha representative
    if (rec.alpha > e.alpha) { e.alpha = rec.alpha; e.rgb = rec.rgb; e.oklch = rec.oklch; e.chroma = rec.chroma; e.luminance = rec.luminance; }
  };
  for (const [cat, list] of Object.entries(rawTokens.colors)) {
    for (const it of list) {
      if (cat === 'gradients' || cat === 'shadows') {
        for (const c of colorsFromString(it.value)) touch(c, cat, it.count, it.area, it.samples);
      } else if (it.value.startsWith('IMAGE:')) {
        // background-image url — not a colour
      } else {
        touch(it.value, cat, it.count, it.area, it.samples);
      }
    }
  }
  const all = [...byHex.values()];
  const byArea = (a, b) => b.area - a.area || b.count - a.count;
  const bgList = all.filter((c) => c.categories.backgrounds && c.opaqueArea > 0).sort((a, b) => b.opaqueArea - a.opaqueArea || b.count - a.count);
  const textList = all.filter((c) => c.categories.text).sort((a, b) => b.count - a.count);
  const borderList = all.filter((c) => c.categories.borders).sort((a, b) => b.count - a.count);

  const roles = { surfaces: [], ink: [], accents: [], borders: [] };
  const used = new Set();
  const take = (arr, n, role) => { const out = []; for (const c of arr) { if (out.length >= n) break; if (used.has(c.hexBase) && role !== 'surface') continue; used.add(c.hexBase); c.role = role; out.push(c); } return out; };
  const isChromatic = (c) => c.chroma >= 0.065;

  if (bgList[0]) { bgList[0].role = 'bg'; used.add(bgList[0].hexBase); roles.bg = bgList[0]; }
  // Surfaces: painted backgrounds that are NOT really text colours in disguise (e.g. a huge light-coloured
  // hero backing that is mostly used as ink) and not chromatic accents.
  const surfacePool = bgList.filter((c) => c.role !== 'bg' && !isChromatic(c) && (c.categories.text || 0) < Math.max(6, (c.categories.backgrounds || 0) * 3));
  roles.surfaces = take(surfacePool, 4, 'surface');
  // Ink: text colours ranked by contrast against the page ground (primary ink = high-contrast reading colour),
  // taking the most-used candidates first. Neutrals are preferred over chromatic text colours.
  const bgLumRec = roles.bg ? colorRecord(roles.bg.rgb) : null;
  const contrastToBg = (hex) => { const r = colorRecord(hex); return r && bgLumRec ? contrastRatio(r._c, bgLumRec._c) : 1; };
  const inkPool = textList.filter((c) => c.hexBase !== roles.bg?.hexBase && (c.categories.text || 0) >= 1);
  const topInk = [...inkPool].sort((a, b) => b.count - a.count).slice(0, 7);
  const neutralTop = topInk.filter((c) => !isChromatic(c)).sort((a, b) => contrastToBg(b.hexBase) - contrastToBg(a.hexBase));
  const chromaTop = topInk.filter((c) => isChromatic(c)).sort((a, b) => contrastToBg(b.hexBase) - contrastToBg(a.hexBase));
  roles.ink = take(neutralTop, 3, 'ink');
  if (roles.ink.length < 2) roles.ink.push(...take(chromaTop, 2 - roles.ink.length, 'ink')); // chromatic text colours normally land in accents
  roles.borders = take(borderList.filter((c) => !isChromatic(c)), 3, 'border');
  roles.borders.push(...take(borderList.filter((c) => isChromatic(c)), 3 - roles.borders.length, 'border'));

  // Accents: chromatic colours not already assigned a surface/ink/border role, ranked by usage
  const accentCands = all.filter((c) => !c.role && c.chroma >= 0.065 && c.alpha > 0.5).sort((a, b) => (b.count * 1.0 + Math.log10(1 + b.area) * 2) - (a.count * 1.0 + Math.log10(1 + a.area) * 2));
  roles.accents = take(accentCands, 3, 'accent');
  // Fallback: pull the most chromatic used colours (e.g. an accent button whose colour doubles as a surface)
  if (!roles.accents.length) {
    const fallback = all.filter((c) => c.chroma >= 0.065 && c.alpha > 0.5 && c.role !== 'bg').sort((a, b) => b.chroma - a.chroma).slice(0, 3);
    for (const c of fallback) { if (!c.role || c.role === 'surface') { c.role = 'accent'; roles.accents.push(c); } }
  }

  const tokenName = (c) => {
    if (c.role === 'bg') return '--xray-bg';
    if (c.role === 'surface') return `--xray-surface-${roles.surfaces.indexOf(c) + 1}`;
    if (c.role === 'ink') return ['--xray-ink', '--xray-ink-muted', '--xray-ink-subtle', '--xray-ink-4'][roles.ink.indexOf(c)] || '--xray-ink-x';
    if (c.role === 'accent') return ['--xray-accent', '--xray-accent-2', '--xray-accent-3', '--xray-accent-4'][roles.accents.indexOf(c)] || '--xray-accent-x';
    if (c.role === 'border') return ['--xray-border', '--xray-border-strong', '--xray-border-3', '--xray-border-4'][roles.borders.indexOf(c)] || '--xray-border-x';
    return null;
  };

  const palette = all.sort((a, b) => (b.role ? 1 : 0) - (a.role ? 1 : 0) || byArea(a, b)).map((c) => {
    const n = parseInt(c.hexBase.slice(1), 16);
    const css = c.css || (c.alpha >= 0.999 ? c.hexBase : `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${(+c.alpha.toFixed(3))})`);
    return {
      token: c.token || tokenName(c), role: c.role || 'neutral', hex: c.hexBase, css, rgb: c.rgb, oklch: c.oklch, alpha: c.alpha, alphas: c.alphas.sort(),
      chroma: c.chroma, luminance: c.luminance, count: c.count, area: Math.round(c.area), opaqueArea: Math.round(c.opaqueArea || 0), categories: c.categories, samples: c.samples,
    };
  });

  // Contrast checks
  for (const c of [roles.bg, ...roles.surfaces, ...roles.ink, ...roles.accents, ...roles.borders]) {
    if (!c) continue;
    c.token = tokenName(c);
    const n = parseInt(c.hexBase.slice(1), 16);
    c.css = c.alpha >= 0.999 ? c.hexBase : `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${+c.alpha.toFixed(3)})`;
  }
  const bgRec = roles.bg ? colorRecord(roles.bg.rgb) : null;
  const contrast = [];
  if (bgRec) {
    for (const ink of roles.ink) {
      const rec = colorRecord(ink.rgb);
      contrast.push({ token: ink.token, hex: ink.hexBase, against: '--xray-bg', ratio: +contrastRatio(rec._c, bgRec._c).toFixed(2), passAA: contrastRatio(rec._c, bgRec._c) >= 4.5, passAAAlarge: contrastRatio(rec._c, bgRec._c) >= 3 });
    }
    for (const acc of roles.accents) {
      const rec = colorRecord(acc.rgb);
      contrast.push({ token: acc.token, hex: acc.hexBase, against: '--xray-bg', ratio: +contrastRatio(rec._c, bgRec._c).toFixed(2), passAA: contrastRatio(rec._c, bgRec._c) >= 4.5, passAAAlarge: contrastRatio(rec._c, bgRec._c) >= 3 });
    }
  }
  // Hero screenshot luminance (for canvas/text contrast sanity) is skipped intentionally.
  return { palette, roles, contrast, uniqueColors: all.length };
}

// ───────────────────────────────────────────────────────── TYPOGRAPHY
export function typographySummary(tokens) {
  const roles = tokens.textRoles || {};
  const clean = {};
  for (const [k, v] of Object.entries(roles)) {
    const fam = v.family.split(',')[0].trim().replace(/^["']|["']$/g, '');
    const rec = colorRecord(v.color);
    clean[k] = { ...v, primaryFamily: fam, colorHex: rec ? rec.hex : '', colorOklch: rec ? rec.oklch : '', colorAlpha: rec ? rec.alpha : 1 };
  }
  const families = new Map();
  for (const [k, v] of Object.entries(clean)) {
    if (!families.has(v.primaryFamily)) families.set(v.primaryFamily, { family: v.primaryFamily, stack: v.family, roles: [], weights: new Set(), samples: 0 });
    const f = families.get(v.primaryFamily);
    f.roles.push(k); f.weights.add(v.weight);
    if (v.sample) f.samples++;
  }
  const fontFamilyList = [...families.values()].map((f) => ({ family: f.family, stack: f.stack, roles: f.roles, weights: [...f.weights] }));
  const display = clean.display || clean.h1 || null;
  const body = clean.body || clean.lead || null;
  return { roles: clean, families: fontFamilyList, pairing: { display: display ? display.primaryFamily : null, body: body ? body.primaryFamily : null }, loadedFonts: tokens.loadedFonts, familiesInUse: tokens.familiesInUse, scale: tokens.typographyScale };
}

// ───────────────────────────────────────────────────────── SHAPE / SPACE
const num = (v) => { const n = parseFloat(v); return Number.isFinite(n) ? n : 0; };

export function shapeSummary(tokens) {
  const spacing = (tokens.spacing || []).map((s) => ({ value: s.value, px: num(s.value), count: s.count, samples: s.samples })).filter((s) => s.px > 0);
  const pxValues = [...new Set(spacing.map((s) => s.px))].sort((a, b) => a - b);
  // derive a 4/8-based scale if applicable
  const base = pxValues.filter((v) => v > 0);
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  let step = 0;
  for (const v of base) step = step ? gcd(step, Math.round(v)) : Math.round(v);
  const radii = (tokens.radii || []).map((r) => ({ value: r.value, px: num(r.value), count: r.count, samples: r.samples }));
  return {
    spacingTop: spacing.slice(0, 16),
    spacingScale: pxValues.slice(0, 22),
    spacingStep: step > 0 && step <= 8 ? step : null,
    radii, concentric: tokens.concentric,
    shadows: tokens.shadows, backdropFilters: tokens.backdropFilters, grids: tokens.grids, maxWidths: tokens.maxWidths,
    customProperties: tokens.customProperties,
  };
}

// ───────────────────────────────────────────────────────── HOVER ANALYSIS
const PROP_ORDER = [
  'color', 'backgroundColor', 'backgroundImage', 'backgroundSize', 'backgroundPosition',
  'borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor',
  'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth', 'borderRadius',
  'transform', 'translate', 'scale', 'rotate', 'translateX', 'opacity', 'filter', 'backdropFilter', 'boxShadow', 'clipPath', 'maskImage',
  'letterSpacing', 'textDecorationLine', 'textDecorationColor', 'textUnderlineOffset', 'textDecorationThickness',
  'outlineColor', 'outlineWidth', 'outlineStyle', 'outlineOffset', 'padding', 'marginTop', 'width', 'height', 'zIndex', 'top', 'left', 'position', 'mixBlendMode', 'cursor',
];

function diffSection(rest, hover, { pseudo = false } = {}) {
  const out = {};
  const sideOf = (p) => p.match(/^border(Top|Right|Bottom|Left)Color$/)?.[1]?.toLowerCase();
  const borderVisible = (side) => [rest, hover].some((s) => parseFloat(s['border' + side[0].toUpperCase() + side.slice(1) + 'Width'] ?? 0) > 0 && (s['border' + side[0].toUpperCase() + side.slice(1) + 'Style'] ?? 'solid') !== 'none');
  const outlineVisible = [rest, hover].some((s) => (s.outlineStyle ?? 'none') !== 'none' && parseFloat(s.outlineWidth ?? 0) > 0);
  const decoVisible = [rest, hover].some((s) => s.textDecorationLine && s.textDecorationLine !== 'none');
  for (const p of PROP_ORDER) {
    if (rest[p] === undefined && hover[p] === undefined) continue;
    if (rest[p] === hover[p]) continue;
    // currentColor propagation noise: colour-only shifts on borders/outline/decoration that are not painted
    const side = sideOf(p);
    if (side && !borderVisible(side)) continue;
    if (/^outline/.test(p) && !outlineVisible) continue;
    if ((p === 'textDecorationColor' || p === 'textUnderlineOffset' || p === 'textDecorationThickness') && !decoVisible) continue;
    out[p] = { rest: rest[p], hover: hover[p] };
  }
  if (pseudo && rest.content !== hover.content && hover.content !== undefined && (rest.content !== 'none' || hover.content !== 'none')) out.content = { rest: rest.content, hover: hover.content };
  return out;
}

function parseMatrix(t) {
  if (!t || t === 'none') return null;
  let m = t.match(/^matrix\(([^)]+)\)$/);
  if (m) {
    const [a, b, c, d, e, f] = m[1].split(',').map(Number);
    return { a, b, c, d, e, f, tx: e, ty: f, sx: a, sy: d, rot: (Math.atan2(b, a) * 180) / Math.PI };
  }
  m = t.match(/^matrix3d\(([^)]+)\)$/);
  if (m) {
    const v = m[1].split(',').map(Number);
    return { a: v[0], b: v[1], c: v[4], d: v[5], e: v[12], f: v[13], tx: v[12], ty: v[13], sx: v[0], sy: v[5], rot: (Math.atan2(v[1], v[0]) * 180) / Math.PI };
  }
  return null;
}

function isSubPixelTransform(rest, hover) {
  const r = parseMatrix(rest), h = parseMatrix(hover);
  if (!h) return false;
  if (!r) return Math.abs(h.tx) < 1.5 && Math.abs(h.ty) < 1.5 && Math.abs(h.sx - 1) < 0.004 && Math.abs(h.sy - 1) < 0.004 && Math.abs(h.rot) < 0.3;
  return Math.abs(h.tx - r.tx) < 1.5 && Math.abs(h.ty - r.ty) < 1.5 && Math.abs(h.sx / r.sx - 1) < 0.004 && Math.abs(h.sy / r.sy - 1) < 0.004 && Math.abs(h.rot - r.rot) < 0.3;
}

export function classifyHover(deltas) {
  const tags = new Set();
  const el = deltas.style || {};
  const add = (t) => tags.add(t);
  if (el.color) add('color-shift');
  if (el.backgroundColor) add('bg-fill');
  if (el.backgroundImage) add('bg-shift');
  if (el.backgroundSize || el.backgroundPosition) add('underline');
  if (el.boxShadow) add('shadow-glow');
  if (el.textDecorationLine || el.textDecorationColor) add('underline');
  if (el.transform || el.translate || el.scale || el.rotate) {
    if (el.transform && isSubPixelTransform(el.transform.rest, el.transform.hover) && !el.scale && !el.translate && !el.rotate) {
      // sub-pixel inline transform (typical of JS magnetic / pointer-follow helpers) — not a visual effect on its own
      add('pointer-micro-shift');
    } else {
      const r = parseMatrix(el.transform?.rest);
      const h = parseMatrix(el.transform?.hover);
      if (r && h) {
        const dy = h.ty - r.ty, dx = h.tx - r.tx;
        if (dy < -0.5) add('lift'); else if (dy > 0.5) add('press');
        const scaleRatio = Math.max(h.sx / r.sx, h.sy / r.sy);
        if (Math.abs(scaleRatio - 1) > 0.004) add(scaleRatio > 1 ? 'scale' : 'shrink');
        if (Math.abs(h.rot - r.rot) > 0.2) add('rotate');
        if (Math.abs(dx) > 0.5) add('slide');
      } else if (h) {
        if (h.ty < -0.5) add('lift');
        if (h.ty > 0.5) add('press');
        if (h.sx > 1.004 || h.sy > 1.004) add('scale');
        if (h.sx < 0.996 || h.sy < 0.996) add('shrink');
        if (Math.abs(h.rot) > 0.2) add('rotate');
        if (Math.abs(h.tx) > 0.5) add('slide');
      }
      if (el.scale) add(parseFloat(el.scale.hover) > parseFloat(el.scale.rest) ? 'scale' : 'shrink');
      if (el.translate) add('lift');
      if (el.rotate) add('rotate');
    }
  }
  if (el.filter) add(/blur\(/.test(String(el.filter.hover)) ? 'filter-blur' : 'filter');
  if (el.backdropFilter) add('filter-blur');
  if (el.clipPath) add('clip-wipe');
  if (el.opacity) add('fade');
  if (el.letterSpacing) add('tracking');
  if (el.outlineColor || el.outlineWidth || el.outlineStyle || el.outlineOffset) add('outline-ring');
  if (el.borderTopColor || el.borderRightColor || el.borderBottomColor || el.borderLeftColor || el.borderTopWidth || el.borderLeftWidth) add('border-shift');
  if (el.borderRadius) add('radius');
  if (el.maskImage) add('clip-wipe');
  if (el.width || el.height) add('layout-expand');
  if (el.padding || el.marginTop || el.top || el.left || el.position) add('layout-shift');
  const pseudoDelta = (pd) => {
    if (!pd || !Object.keys(pd).length) return false;
    let underline = false;
    if (pd.transform) {
      const r = parseMatrix(pd.transform.rest), h = parseMatrix(pd.transform.hover);
      const lineH = parseFloat((pd.height && (pd.height.hover !== 'auto' ? pd.height.hover : pd.height.rest)) || '99');
      if (r && h && Math.abs(r.sx) < 0.05 && h.sx > 0.9 && Math.abs(h.sx - h.sy) < 0.06 && lineH <= 4) underline = true;
      if (!r && h && Math.abs(h.sy - 1) < 0.06 && h.sx > 0.9 && lineH <= 4) underline = true;
    }
    if (underline) add('underline'); else add('pseudo-sweep');
    return true;
  };
  pseudoDelta(deltas.before);
  pseudoDelta(deltas.after);
  return [...tags];
}

export function parseTransitions(elStyle) {
  const props = splitTop(elStyle.transitionProperty || 'all');
  const durs = splitTop(elStyle.transitionDuration || '0s');
  const delays = splitTop(elStyle.transitionDelay || '0s');
  const eases = splitTop(elStyle.transitionTimingFunction || 'ease');
  const parseT = (t) => {
    t = String(t || '').trim();
    if (t.endsWith('ms')) return Math.round(parseFloat(t));
    if (t.endsWith('s')) return Math.round(parseFloat(t) * 1000);
    return 0;
  };
  const n = Math.max(props.length, durs.length);
  const out = [];
  for (let i = 0; i < n; i++) {
    const durationMs = parseT(durs[i % durs.length]);
    out.push({ property: props[i % props.length], durationMs, delayMs: parseT(delays[i % delays.length]), easing: eases[i % eases.length] || 'ease' });
  }
  return out.filter((t) => t.durationMs > 0);
}

const LONGHANDS = ['transform', 'translate', 'scale', 'rotate', 'opacity', 'filter', 'backdropFilter', 'boxShadow', 'clipPath', 'letterSpacing', 'textDecorationLine', 'backgroundImage', 'backgroundSize', 'backgroundPosition', 'padding', 'width', 'height', 'top', 'left', 'position', 'zIndex', 'mixBlendMode'];
export function transitionSettleMs(transitions) {
  if (!transitions || !transitions.length) return 320;
  let max = 0;
  for (const t of transitions) max = Math.max(max, t.durationMs + t.delayMs);
  return Math.min(Math.max(max + 140, 320), 1600);
}

export function analyzeHover({ rest, hover, meta, focus }) {
  const styleDeltas = diffSection(rest.style, hover.style);
  const beforeActive = rest.before.content !== 'none' || hover.before.content !== 'none';
  const afterActive = rest.after.content !== 'none' || hover.after.content !== 'none';
  const beforeDeltas = beforeActive ? diffSection(rest.before, hover.before, { pseudo: true }) : {};
  const afterDeltas = afterActive ? diffSection(rest.after, hover.after, { pseudo: true }) : {};
  pruneInheritedPseudo(beforeDeltas, styleDeltas);
  pruneInheritedPseudo(afterDeltas, styleDeltas);
  const deltas = { style: styleDeltas, before: beforeDeltas, after: afterDeltas };
  const effectTypes = classifyHover(deltas);
  const transitions = parseTransitions(rest.style);
  const pseudoTransitions = { before: beforeActive ? parseTransitions(rest.before) : [], after: afterActive ? parseTransitions(rest.after) : [] };
  const hasDelta = Object.keys(styleDeltas).length > 0 || Object.keys(beforeDeltas).length > 0 || Object.keys(afterDeltas).length > 0;
  return { effectTypes, deltas, transitions, pseudoTransitions, hasDelta, beforeActive, afterActive, settleMs: transitionSettleMs(transitions) };
}

// Turn captured style deltas into a copy-ready CSS recipe.
function matrixToCss(t) {
  if (!t || t === 'none') return 'none';
  const m = parseMatrix(t);
  if (!m) return t;
  const r = (n) => +(Math.round(n * 1000) / 1000);
  if (Math.abs(m.a - 1) < 1e-3 && Math.abs(m.d - 1) < 1e-3 && Math.abs(m.b) < 1e-3 && Math.abs(m.c) < 1e-3 && Math.abs(m.tx) < 0.01 && Math.abs(m.ty) < 0.01) return 'none';
  if (Math.abs(m.b) < 1e-3 && Math.abs(m.c) < 1e-3) {
    const parts = [];
    if (Math.abs(m.tx) > 0.01 || Math.abs(m.ty) > 0.01) parts.push(`translate(${r(m.tx)}px, ${r(m.ty)}px)`);
    if (Math.abs(m.a - 1) > 1e-3 || Math.abs(m.d - 1) > 1e-3) {
      if (Math.abs(m.d - 1) < 1e-3) parts.push(`scaleX(${r(m.a)})`);
      else if (Math.abs(m.a - 1) < 1e-3) parts.push(`scaleY(${r(m.d)})`);
      else if (Math.abs(m.a - m.d) < 1e-3) parts.push(`scale(${r(m.a)})`);
      else parts.push(`scale(${r(m.a)}, ${r(m.d)})`);
    }
    if (!parts.length) return 'none';
    return parts.join(' ');
  }
  return t;
}
const kebab = (p) => p.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());

export function buildHoverRecipe(entry) {
  const deltas = entry.deltas || { style: entry.styleDeltas || {}, before: entry.beforeDeltas || {}, after: entry.afterDeltas || {} };
  const st = deltas.style || {};
  const no = entry.effectNo || entry.i + 1;
  const selector = `.xray-hover-${no}`;
  const isFocus = entry.state === 'focus-visible';
  const stateSel = isFocus ? ':focus-visible' : ':hover';
  const tinyTransform = st.transform && isSubPixelTransform(st.transform.rest, st.transform.hover) && !st.scale && !st.translate && !st.rotate;

  const decl = (prop, val) => {
    if (val === undefined || val === null) return null;
    const s = String(val);
    if (s.length > 260) return `${prop}: ${s.slice(0, 240)}… /* truncated */;`;
    return `${prop}: ${s};`;
  };
  const hoverDecls = [];
  const push = (prop, val) => {
    const v = prop === 'transform' ? matrixToCss(val) : val;
    if (prop === 'transform' && v === 'none' && (!st.transform || st.transform.rest === 'none')) return;
    const d = decl(prop, v);
    if (d) hoverDecls.push(d);
  };
  // merge 4 border colours / widths when identical
  const bcols = ['borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor'];
  const changedB = bcols.filter((p) => st[p]);
  if (changedB.length) {
    const hv = new Set(changedB.map((p) => st[p].hover));
    if (changedB.length === 4 && hv.size === 1) push('border-color', [...hv][0]);
    else for (const p of changedB) push(kebab(p), st[p].hover);
  }
  const bw = ['borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth'].filter((p) => st[p]);
  if (bw.length) {
    const hv = new Set(bw.map((p) => st[p].hover));
    if (bw.length === 4 && hv.size === 1) push('border-width', [...hv][0]);
    else for (const p of bw) push(kebab(p), st[p].hover);
  }
  for (const p of PROP_ORDER) {
    if (bcols.includes(p) || bw.includes(p)) continue;
    if (p === 'transform' && tinyTransform) continue;
    if (st[p]) push(kebab(p), st[p].hover);
  }
  const layoutShift = hoverDecls.some((d) => /^(width|height|padding|top|left|position):/.test(d));
  const microNote = tinyTransform ? '/* note: the live target also applies a sub-pixel transform here from a pointer-follow (magnetic) script — ignored in this recipe. */' : '';

  // transition declaration: prefer captured transitions, restricted to changed longhands when possible
  const transitions = entry.transitions || [];
  let transitionCss = '';
  if (transitions.length) {
    const changedNames = new Set();
    for (const p of Object.keys(st)) changedNames.add(kebab(p));
    const fmt = (t) => `${t.property} ${t.durationMs}ms${t.delayMs ? ' ' + t.delayMs + 'ms' : ''} ${t.easing}`;
    const relevant = transitions.filter((t) => t.property === 'all' || changedNames.has(t.property) || LONGHANDS.map(kebab).includes(t.property));
    const use = (relevant.length ? relevant : transitions).slice(0, 6);
    transitionCss = `transition: ${use.map(fmt).join(', ')};`;
  } else if (hoverDecls.length) {
    const props = [...new Set(hoverDecls.map((d) => d.split(':')[0].trim()))].slice(0, 5);
    transitionCss = `transition: ${props.map((p) => `${p} 200ms cubic-bezier(0.2, 0.7, 0.2, 1)`).join(', ')}; /* synthesised — no transition was declared on the target */`;
  }

  const lines = [];
  lines.push(`/* Hover #${no} — ${JSON.stringify((entry.text || entry.selector || '').slice(0, 40))} · ${entry.selector} · ${entry.effectTypes.join(' + ') || 'state delta'} · ${transitions.length ? transitions.map((t) => t.durationMs + 'ms ' + t.easing).join(', ') : 'no transition'} */`);
  lines.push(`@media (hover: hover) {`);
  lines.push(`  ${selector} {`);
  if (transitionCss) lines.push(`    ${transitionCss}`);
  lines.push(`  }`);
  if (hoverDecls.length) {
    lines.push(`  ${selector}${stateSel} {`);
    for (const d of hoverDecls) lines.push(`    ${d}`);
    lines.push(`  }`);
  }
  // pseudo-elements (sweeps, underlines, glows)
  const pseudoBlock = (name, d) => {
    if (!d || !Object.keys(d).length) return;
    const base = [];
    const contentVal = d.content ? (d.content.rest !== 'none' ? d.content.rest : d.content.hover) : '""';
    base.push(`content: ${contentVal};`);
    base.push('position: absolute;'); // typical for sweep/underline pseudos — verify against the target
    for (const p of ['top', 'right', 'bottom', 'left', 'width', 'height', 'background-color', 'opacity', 'transform', 'transform-origin']) {
      const k = p === 'background-color' ? 'backgroundColor' : p === 'transform-origin' ? 'transformOrigin' : p;
      if (d[k] && d[k].rest !== 'auto' && d[k].rest !== 'none' && d[k].rest !== 'normal') base.push(`${p}: ${p === 'transform' ? matrixToCss(d[k].rest) : d[k].rest};`);
    }
    const pt = (entry.pseudoTransitions && entry.pseudoTransitions[name]) || [];
    if (pt.length) base.push(`transition: ${pt.slice(0, 4).map((t) => `${t.property} ${t.durationMs}ms${t.delayMs ? ' ' + t.delayMs + 'ms' : ''} ${t.easing}`).join(', ')};`);
    lines.push(`  ${selector}::${name} { ${base.join(' ')} }`);
    lines.push(`  ${selector}${stateSel}::${name} {`);
    for (const [p, v] of Object.entries(d)) {
      if (p === 'content') continue;
      let val = p === 'transform' ? matrixToCss(v.hover) : v.hover;
      if (p === 'transform' && val === 'none' && v.rest && v.rest !== 'none') {
        const rm = parseMatrix(v.rest);
        // an underline/sweep that ends at scaleX(1) comes back as an identity matrix — name it clearly
        val = rm && Math.abs(rm.d - 1) < 0.05 && Math.abs(rm.sx - 1) > 0.5 ? 'scaleX(1)' : (rm && Math.abs(rm.sx - 1) < 0.05 && Math.abs(rm.sy - 1) > 0.5 ? 'scaleY(1)' : 'none');
      }
      lines.push(`    ${kebab(p)}: ${val};`);
    }
    lines.push(`  }`);
  };
  pseudoBlock('before', deltas.before);
  pseudoBlock('after', deltas.after);
  lines.push(`}`);
  if (layoutShift) lines.push(`/* note: this effect also changes layout properties (width/height/padding/position) — prefer transform-based equivalents in a rebuild. */`);
  if (microNote) lines.push(microNote);
  return { selector, state: isFocus ? 'focus-visible' : 'hover', css: lines.join('\n'), layoutShift, hoverDecls };
}

// ───────────────────────────────────────────────────────── FOCUS DELTA
export function analyzeFocusDelta(rest, focusSnap) {
  const styleDeltas = diffSection(rest.style, focusSnap.style);
  const beforeDeltas = (rest.before.content !== 'none' || focusSnap.before.content !== 'none') ? diffSection(rest.before, focusSnap.before, { pseudo: true }) : {};
  const afterDeltas = (rest.after.content !== 'none' || focusSnap.after.content !== 'none') ? diffSection(rest.after, focusSnap.after, { pseudo: true }) : {};
  pruneInheritedPseudo(beforeDeltas, styleDeltas);
  pruneInheritedPseudo(afterDeltas, styleDeltas);
  const deltas = { style: styleDeltas, before: beforeDeltas, after: afterDeltas };
  const effectTypes = classifyHover(deltas);
  return { deltas, effectTypes, hasDelta: Object.keys(styleDeltas).length + Object.keys(beforeDeltas).length + Object.keys(afterDeltas).length > 0, styleDeltas, beforeDeltas, afterDeltas, transitions: parseTransitions(focusSnap.style), pseudoTransitions: { before: parseTransitions(rest.before), after: parseTransitions(rest.after) } };
}

// A pseudo-element inherits `color`, and border/outline/deco colours default to currentColor — drop those
// deltas when they merely mirror the element's own colour change.
function pruneInheritedPseudo(pd, sd) {
  if (!pd) return;
  for (const p of ['color', 'borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor', 'outlineColor', 'textDecorationColor']) {
    if (pd[p] && sd[p] && pd[p].hover === sd[p].hover) delete pd[p];
  }
}

// ───────────────────────────────────────────────────────── SCROLL CHOREOGRAPHY
export function analyzeScroll(tracked, samples) {
  const els = new Map();
  for (const t of tracked.tracked) els.set(t.k, { ...t, series: [] });
  const ys = samples.map((s) => s.y);
  for (const s of samples) {
    for (const it of s.items) {
      const e = els.get(it.k);
      if (e) e.series.push({ y: s.y, transform: it.transform, opacity: +it.opacity, clipPath: it.clipPath, filter: it.filter, top: it.top, docTop: it.docTop, rectH: it.rectH });
    }
  }
  const changed = [], staticEls = [];
  for (const e of els.values()) {
    if (e.series.length < 2) continue;
    const s = e.series;
    const uniqT = new Set(s.map((p) => p.transform));
    const uniqC = new Set(s.map((p) => p.clipPath));
    const uniqF = new Set(s.map((p) => p.filter));
    const opMin = Math.min(...s.map((p) => p.opacity)), opMax = Math.max(...s.map((p) => p.opacity));
    const transformChanged = uniqT.size > 1;
    const clipChanged = uniqC.size > 1;
    const filterChanged = uniqF.size > 1;
    const opacityChanged = opMax - opMin > 0.04;
    const dySpan = ys[ys.length - 1] - ys[0];
    const topStart = s[0].top, topEnd = s[s.length - 1].top;
    const speed = dySpan > 50 ? +(((topEnd - topStart) / dySpan)).toFixed(2) : null; // -1 = normal document flow
    const topVals = s.map((p) => p.top);
    const pinned = e.position === 'sticky' || e.position === 'fixed';
    const classes = [];
    if (transformChanged) classes.push(pinned ? 'pinned-transform' : 'scroll-linked-transform');
    if (opacityChanged) classes.push(opMin < 0.2 && opMax > 0.85 ? 'opacity-reveal' : 'opacity-shift');
    if (clipChanged) classes.push('clip-reveal');
    if (filterChanged) classes.push('filter-shift');
    if (pinned) classes.push(e.position === 'sticky' ? 'sticky-pin' : 'fixed-layer');
    if (e.position === 'sticky') {
      const minTop = Math.min(...topVals), maxTop = Math.max(...topVals);
      e.pinRange = { topMin: minTop, topMax: maxTop, heldSamples: topVals.filter((t) => Math.abs(t - minTop) < 2).length };
    }
    if (!pinned && transformChanged && speed !== null && Math.abs(speed + 1) > 0.12) classes.push(`parallax(${speed < 0 ? '×' + Math.abs(speed).toFixed(2) : '×' + speed.toFixed(2)} speed)`);
    e.delta = {
      transformChanged, opacityChanged, opacityRange: [+opMin.toFixed(3), +opMax.toFixed(3)], clipChanged, filterChanged,
      speedVsScroll: speed, docTopStart: s[0].docTop, docTopEnd: s[s.length - 1].docTop, topRange: [Math.round(Math.min(...topVals)), Math.round(Math.max(...topVals))],
    };
    e.classes = classes;
    if (transformChanged || opacityChanged || clipChanged || filterChanged || classes.length) {
      e.series = s.map((p) => ({ y: p.y, t: p.transform === 'none' ? null : p.transform.slice(0, 74), o: p.opacity, c: p.clipPath === 'none' ? null : p.clipPath.slice(0, 50), f: p.filter === 'none' ? null : p.filter.slice(0, 44), top: p.top }));
      changed.push(e);
    } else staticEls.push({ k: e.k, selector: e.selector, reasons: e.reasons, position: e.position });
  }
  changed.sort((a, b) => b.classes.length - a.classes.length || a.k - b.k);
  return {
    scrollPositions: ys,
    trackedCount: tracked.tracked.length,
    candidateCount: tracked.candidates,
    changedCount: changed.length,
    changed: changed.slice(0, 30),
    static: staticEls.slice(0, 30),
    summary: {
      scrollLinkedTransform: changed.filter((e) => e.classes.includes('scroll-linked-transform')).length,
      parallax: changed.filter((e) => e.classes.some((c) => c.startsWith('parallax'))).length,
      opacityReveal: changed.filter((e) => e.classes.includes('opacity-reveal')).length,
      clipReveal: changed.filter((e) => e.classes.includes('clip-reveal')).length,
      sticky: changed.filter((e) => e.classes.includes('sticky-pin')).length,
      fixed: changed.filter((e) => e.classes.includes('fixed-layer')).length,
    },
  };
}

// ───────────────────────────────────────────────────────── AUDIT
export function buildAudit({ meta, anim, blueprint }) {
  const flags = [];
  const h = meta.media.height;
  const ratio = +(meta.scrollHeight / Math.max(1, h)).toFixed(2);
  const trap = ratio < 1.15 || /hidden|clip/.test(anim.scroll.htmlOverflowY);
  flags.push({
    id: 'scroll-trap', label: 'Scroll-trap check', severity: 'critical', pass: !trap, count: trap ? 1 : 0,
    detail: `Page height ${meta.scrollHeight}px = ${ratio}× viewport (${h}px); html overflow-y: ${anim.scroll.htmlOverflowY}; body overflow-y: ${anim.scroll.bodyOverflowY}; scroll-behavior: ${anim.scroll.htmlScrollBehavior}${anim.scroll.htmlSnap !== 'none' ? '; scroll-snap: ' + anim.scroll.htmlSnap : ''}`,
    samples: [],
  });
  const eb = blueprint.audit.allcapsEyebrows;
  flags.push({
    id: 'allcaps-eyebrows', label: 'ALL-CAPS eyebrows', severity: 'medium', pass: eb.length === 0, count: eb.length,
    detail: 'Small uppercase labels above headings (text-transform: uppercase, ≤15px, outside links/buttons). The playbook bans mechanical ALL-CAPS eyebrows.',
    samples: eb.slice(0, 8).map((x) => ({ selector: x.selector, text: x.text, meta: `${x.fontSize} · ls ${x.letterSpacing} · ${x.section}` })),
  });
  const dn = blueprint.audit.decorativeNumbering;
  flags.push({
    id: 'decorative-numbering', label: 'Decorative 01 / 02 / 03 numbering', severity: 'low', pass: dn.length === 0, count: dn.length,
    detail: 'Numbered labels detected (pure 2-digit markers or "01 — Label" patterns). Legitimate for sequential indexes; decorative on non-sequential lists.',
    samples: dn.slice(0, 8).map((x) => ({ selector: x.selector, text: x.text, meta: `${x.fontSize}${x.inLink ? ' · link' : ''} · ${x.section}` })),
  });
  const ar = blueprint.audit.arrowSpam;
  flags.push({
    id: 'arrow-spam', label: '→ / ↗ arrow spam', severity: 'low', pass: ar.arrowTotal === 0, count: ar.arrowTotal,
    detail: `Arrow glyphs in link/button labels: ${ar.arrowTotal} across ${ar.arrowLinks} controls; arrows anywhere in visible text: ${ar.arrowAnywhere}.`,
    samples: ar.samples.slice(0, 8).map((x) => ({ selector: x.selector, text: x.text, meta: 'glyphs ' + x.glyphs })),
  });
  const hov = anim.hoverRules;
  flags.push({
    id: 'hover-outside-hover-media', label: ':hover outside @media (hover: hover)', severity: 'medium', pass: hov.unwrapped.length === 0, count: hov.unwrapped.length,
    detail: `${hov.total} :hover rules parsed — ${hov.wrapped} wrapped in @media (hover: hover), ${hov.unwrapped.length} unwrapped.${anim.blockedSheets ? ` Coverage partial: ${anim.blockedSheets}/${anim.totalSheets} stylesheets blocked by CORS.` : ` Full coverage: all ${anim.sheets.length} stylesheets readable.`}`,
    samples: hov.unwrapped.slice(0, 8).map((x) => ({ selector: x.selector, text: x.value, meta: x.file })),
  });
  const im = blueprint.audit.imagesMissingAspect;
  flags.push({
    id: 'images-missing-aspect-ratio', label: 'Images missing aspect-ratio', severity: 'medium', pass: im.count === 0, count: im.count,
    detail: `${im.count} of ${im.total} img/video elements have neither a CSS aspect-ratio nor width/height attributes (CLS risk).`,
    samples: im.samples.slice(0, 8).map((x) => ({ selector: x.selector, text: `${x.rendered.w}×${x.rendered.h} · ${x.src || x.tag}`, meta: 'aspect-ratio: ' + (x.aspectRatioCss || 'auto') })),
  });
  const ei = anim.easeIn;
  flags.push({
    id: 'ease-in-opens', label: 'ease-in opens', severity: 'low', pass: ei.length === 0, count: ei.length,
    detail: `${ei.length} rule(s) use an ease-in or ease-in-like cubic-bezier (y1≈0, x2≈1) on transitions/animations. The craft rules ban ease-in on UI opens — use ease-out or a spring.`,
    samples: ei.slice(0, 8).map((x) => ({ selector: x.selector, text: x.timing, meta: x.file })),
  });
  const sz = anim.scaleZero;
  flags.push({
    id: 'scale-zero', label: 'scale(0) starts', severity: 'low', pass: sz.length === 0, count: sz.length,
    detail: `${sz.length} rule/keyframe/inline style uses scale(0) — banned for opens; start from scale(0.95)+opacity instead.`,
    samples: sz.slice(0, 8).map((x) => ({ selector: x.selector, text: x.value, meta: x.file })),
  });
  const info = [
    { id: 'reduced-motion', label: 'prefers-reduced-motion rules', value: anim.reducedMotionRules, note: anim.reducedMotionRules ? 'Motion fallback present.' : 'No reduced-motion fallback rules found.' },
    { id: 'focus-visible', label: ':focus-visible rules', value: anim.focusVisibleRules, note: anim.focusVisibleRules ? 'Keyboard focus styling present.' : 'No explicit :focus-visible styling found.' },
    { id: 'tap-highlight', label: '-webkit-tap-highlight-color rules', value: anim.tapHighlightRules, note: '' },
    { id: 'touch-targets', label: 'Controls under 44px', value: blueprint.audit.touchTargets.count, note: `${blueprint.audit.touchTargets.count} of ${blueprint.audit.touchTargets.total} interactive elements are smaller than 44×44px.`, samples: blueprint.audit.touchTargets.samples.slice(0, 6) },
    { id: 'text-wrap', label: 'text-wrap declarations', value: anim.textWrapRules, note: '' },
    { id: 'tabular-nums', label: 'tabular-nums declarations', value: anim.tabularRules, note: '' },
  ];
  const passed = flags.filter((f) => f.pass).length;
  return { flags, info, summary: { total: flags.length, passed, failed: flags.length - passed, score: Math.round((passed / flags.length) * 100) } };
}

// ───────────────────────────────────────────────────────── TOKENS.CSS
export function buildTokensCss({ meta, palette, typography, shape, animations, audit }) {
  const L = [];
  const comment = (s) => L.push(`  /* ${s} */`);
  const varLine = (name, value, note) => L.push(`  ${name}: ${value};${note ? ' /* ' + note + ' */' : ''}`);
  L.push(`/* Clone X-Ray — extracted design tokens`);
  L.push(`   Target: ${meta.url}`);
  L.push(`   Title:  ${meta.title}`);
  L.push(`   Run:    ${meta.extractedAt} · desktop ${meta.media.width}×${meta.media.height}`);
  L.push(`   Note:   values are computed-style extracts for study; rebuild under original branding, copy and media. */`);
  L.push(':root {');
  if (palette.roles.bg) { comment('Surfaces'); varLine('--xray-bg', palette.roles.bg.css || palette.roles.bg.hex, `${palette.roles.bg.oklch} · ${palette.roles.bg.count} uses`); }
  palette.roles.surfaces.forEach((c, i) => varLine(`--xray-surface-${i + 1}`, c.css || c.hex, `${c.oklch} · ${c.count} uses`));
  if (palette.roles.ink.length) {
    comment('Text');
    const names = ['--xray-ink', '--xray-ink-muted', '--xray-ink-subtle', '--xray-ink-4'];
    palette.roles.ink.forEach((c, i) => varLine(names[i], c.css || c.hex, `${c.oklch}${c.alphas.some((a) => a < 0.999) ? ' · includes alpha variants' : ''} · ${c.count} uses`));
  }
  if (palette.roles.accents.length) {
    comment('Accents');
    const names = ['--xray-accent', '--xray-accent-2', '--xray-accent-3', '--xray-accent-4'];
    palette.roles.accents.forEach((c, i) => varLine(names[i], c.css || c.hex, `${c.oklch} · chroma ${c.chroma} · ${c.count} uses`));
  }
  if (palette.roles.borders.length) {
    comment('Borders & hairlines');
    const names = ['--xray-border', '--xray-border-strong', '--xray-border-3', '--xray-border-4'];
    palette.roles.borders.forEach((c, i) => varLine(names[i], c.css || c.hex, `${c.oklch} · ${c.count} uses`));
  }
  comment('Typography — families');
  for (const f of typography.families) {
    const v = f.family.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    varLine(`--xray-font-${v}`, f.stack, `roles: ${f.roles.join(', ')}`);
  }
  comment('Typography — roles (size / line-height / weight / tracking)');
  for (const [k, r] of Object.entries(typography.roles)) {
    L.push(`  --xray-type-${k}: ${r.weight} ${r.size}/${r.lineHeight} ${r.family};`);
    L.push(`  --xray-type-${k}-tracking: ${r.letterSpacing};`);
  }
  if (shape.radii.length) {
    comment('Radii');
    shape.radii.slice(0, 8).forEach((r, i) => varLine(`--xray-radius-${i + 1}`, r.value, `${r.count} uses`));
  }
  if (shape.spacingTop.length) {
    comment('Spacing (padding / gap values by frequency)');
    shape.spacingTop.slice(0, 12).forEach((s, i) => varLine(`--xray-space-${i + 1}`, s.value, `${s.count} uses`));
  }
  if (shape.shadows.length) {
    comment('Shadows');
    shape.shadows.slice(0, 6).forEach((s, i) => varLine(`--xray-shadow-${i + 1}`, s.value.replace(/\*\//g, ''), `${s.count} uses`));
  }
  if (shape.backdropFilters.length) {
    comment('Backdrop filters');
    shape.backdropFilters.slice(0, 4).forEach((s, i) => varLine(`--xray-backdrop-${i + 1}`, s.value, `${s.count} uses`));
  }
  // Easing + durations from hover/transition inventory
  const eases = new Map(), durs = new Map();
  const allTrans = [...animations.inventory.transitions];
  for (const t of allTrans) {
    for (const e of splitTop(t.easing)) if (e && e !== 'ease') eases.set(e, (eases.get(e) || 0) + 1);
    for (const d of splitTop(t.duration)) if (d && d !== '0s') durs.set(d, (durs.get(d) || 0) + 1);
  }
  if (eases.size || durs.size) {
    comment('Motion — easing & duration vocabulary observed in computed transitions');
    [...eases.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6).forEach(([e, n], i) => varLine(`--xray-ease-${i + 1}`, e, `${n} uses`));
    [...durs.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6).forEach(([d, n], i) => varLine(`--xray-dur-${i + 1}`, d, `${n} uses`));
  }
  if (animations.keyframes.length) {
    comment('Keyframe animation names (definitions appended below)');
    animations.keyframes.slice(0, 12).forEach((k, i) => varLine(`--xray-anim-${i + 1}`, k.name, k.source));
  }
  L.push('}');
  if (animations.keyframes.length) {
    L.push('');
    L.push('/* ── Extracted @keyframes (verbatim CSSOM) ───────────────────────────── */');
    for (const k of animations.keyframes) {
      L.push('');
      L.push(`/* source: ${k.source} */`);
      L.push(k.cssText);
    }
  }
  return L.join('\n') + '\n';
}
