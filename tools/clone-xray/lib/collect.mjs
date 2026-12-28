// Clone X-Ray — page-side collection scripts (run inside Chromium via page.evaluate).
// Every exported function is self-contained: Playwright serializes its source into the page.
// Shared helpers are installed once on window.__xray by installHelpers().

export function installHelpers() {
  const X = (window.__xray = window.__xray || {});
  X.sel = (el) => {
    if (!el || !el.tagName) return '';
    let s = el.tagName.toLowerCase();
    if (el.id && !/^\d/.test(el.id) && el.id.length < 40) s += '#' + el.id;
    const cls = [...(el.classList || [])].filter((c) => c && !/^(css-|sc-|jsx-|svelte-|astro-)/.test(c) && !/^(active|open|is-|has-|in-|on-)/.test(c)).slice(0, 2);
    if (cls.length) s += '.' + cls.join('.');
    return s;
  };
  X.path = (el) => {
    const parts = [];
    let n = el, d = 0;
    while (n && n.nodeType === 1 && d < 4 && n !== document.body && n !== document.documentElement) {
      parts.unshift(X.sel(n));
      n = n.parentElement;
      d++;
    }
    return parts.join(' > ');
  };
  X.text = (el) => ((el && (el.innerText || el.textContent) ? el.innerText || el.textContent : '').trim().replace(/\s+/g, ' ')).slice(0, 90);
  X.ownText = (el) => [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(' ').replace(/\s+/g, ' ').trim();
  X.visible = (el) => {
    if (!el || el.nodeType !== 1) return false;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0.5 && r.height > 0.5;
  };
  X.shortSrc = (u) => {
    if (!u) return '';
    if (u.startsWith('data:')) return u.slice(0, 26) + '…(' + Math.round(u.length / 1024) + 'KB)';
    try { const x = new URL(u, location.href); return x.pathname.split('/').pop() || x.hostname; } catch { return u.slice(0, 60); }
  };
  X.sectionOf = (el) => {
    const sec = el.closest('section, header, footer, nav, main, article, aside, [role="region"]');
    if (!sec) return '(page)';
    const h = sec.querySelector('h1,h2,h3,h4,h5,h6');
    const t = h ? X.text(h).slice(0, 40) : '';
    return (sec.id ? '#' + sec.id : X.sel(sec)) + (t ? ' — ' + t : '');
  };
  X.media = {
    hover: matchMedia('(hover: hover)').matches,
    anyHover: matchMedia('(any-hover: hover)').matches,
    pointerFine: matchMedia('(pointer: fine)').matches,
    reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
    dark: matchMedia('(prefers-color-scheme: dark)').matches,
    width: innerWidth,
    height: innerHeight,
  };
  X.splitTop = (str) => {
    // split on commas outside parentheses
    const out = [];
    let depth = 0, cur = '';
    for (const ch of str || '') {
      if (ch === '(') depth++;
      else if (ch === ')') depth--;
      if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; } else cur += ch;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  };
  return true;
}

export function collectMeta() {
  const X = window.__xray;
  const desc = document.querySelector('meta[name="description"]')?.content || '';
  const gen = document.querySelector('meta[name="generator"]')?.content || '';
  return {
    url: location.href,
    title: document.title,
    description: desc.slice(0, 240),
    generator: gen,
    lang: document.documentElement.lang || '',
    charset: document.characterSet,
    viewportMeta: document.querySelector('meta[name="viewport"]')?.content || '',
    scrollHeight: document.documentElement.scrollHeight,
    scrollWidth: document.documentElement.scrollWidth,
    domNodes: document.querySelectorAll('*').length,
    titleElement: document.querySelector('h1') ? X.text(document.querySelector('h1')).slice(0, 80) : '',
    media: X.media,
    dpr: devicePixelRatio,
    ua: navigator.userAgent,
    themeColor: document.querySelector('meta[name="theme-color"]')?.content || '',
  };
}

// ─────────────────────────────────────────────────────────────── TOKENS
export function collectTokens() {
  const X = window.__xray;
  const SKIP = new Set(['script','style','noscript','template','link','meta','br','wbr','source','path','circle','rect','line','polygon','polyline','ellipse','defs','clippath','stop','use','g','symbol','title','desc','fegaussianblur','feoffset','feblend','feintensity','fecolormatrix','filter','lineargradient','radialgradient','mask','pattern','textpath','tspan']);
  const TEXTY = new Set(['h1','h2','h3','h4','h5','h6','p','a','button','li','label','span','small','strong','em','blockquote','figcaption','input','textarea','select','summary','td','th','dt','dd','time','address','mark','kbd','code','abbr','cite']);
  const els = [...document.querySelectorAll('body *')].slice(0, 9000);
  const bg = new Map(), text = new Map(), border = new Map(), shadow = new Map(), gradients = new Map();
  const spacing = new Map(), radii = new Map(), shadows = new Map(), backdrops = new Map(), grids = new Map(), maxWidths = new Map();
  const fontSizes = new Map();
  const add = (map, key, area, sel) => {
    if (!key) return;
    let e = map.get(key);
    if (!e) { e = { value: key, count: 0, area: 0, samples: [] }; map.set(key, e); }
    e.count++; e.area += area;
    if (e.samples.length < 4 && !e.samples.includes(sel)) e.samples.push(sel);
  };
  const addv = (map, v, sel) => {
    if (!v || v === '0px' || v === 'normal' || v === 'auto' || v === 'none') return;
    let e = map.get(v);
    if (!e) { e = { value: v, count: 0, samples: [] }; map.set(v, e); }
    e.count++;
    if (e.samples.length < 3 && !e.samples.includes(sel)) e.samples.push(sel);
  };

  let visible = 0;
  for (const el of els) {
    const tag = el.tagName.toLowerCase();
    if (SKIP.has(tag)) continue;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    const r = el.getBoundingClientRect();
    if (r.width < 0.5 || r.height < 0.5) continue;
    visible++;
    const area = Math.round(r.width * r.height);
    const sel = X.sel(el);

    if (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)') add(bg, cs.backgroundColor, area, sel);
    if (cs.backgroundImage && cs.backgroundImage !== 'none' && /gradient\(/.test(cs.backgroundImage)) add(gradients, cs.backgroundImage.slice(0, 260), area, sel);
    if (cs.backgroundImage && cs.backgroundImage !== 'none' && /url\(/.test(cs.backgroundImage)) add(bg, 'IMAGE:' + cs.backgroundImage.slice(0, 90), area, sel);

    const ownText = X.ownText(el);
    if (ownText && (TEXTY.has(tag) || ownText.length > 0)) add(text, cs.color, area, sel);

    for (const side of ['Top', 'Right', 'Bottom', 'Left']) {
      const wpx = parseFloat(cs['border' + side + 'Width']);
      const st = cs['border' + side + 'Style'];
      if (wpx > 0 && st !== 'none' && st !== 'hidden') add(border, cs['border' + side + 'Color'], area, sel);
    }
    if (parseFloat(cs.outlineWidth) > 0 && cs.outlineStyle !== 'none') add(border, cs.outlineColor, area, sel);
    if (cs.boxShadow && cs.boxShadow !== 'none') { add(shadow, cs.boxShadow, area, sel); addv(shadows, cs.boxShadow, sel); }
    if (cs.textShadow && cs.textShadow !== 'none') addv(shadows, 'text-shadow: ' + cs.textShadow, sel);

    for (const p of (cs.padding || '').split(' ')) addv(spacing, p, sel);
    if (cs.gap && cs.gap !== 'normal') for (const g of cs.gap.split(' ')) addv(spacing, g, sel);
    if (cs.rowGap && cs.rowGap !== 'normal') addv(spacing, cs.rowGap, sel);

    if (cs.borderRadius && cs.borderRadius !== '0px') addv(radii, cs.borderRadius, sel);
    if (cs.backdropFilter && cs.backdropFilter !== 'none') addv(backdrops, cs.backdropFilter, sel);
    if (cs.maxWidth && cs.maxWidth !== 'none') addv(maxWidths, cs.maxWidth, sel);
    if (cs.display.includes('grid') && cs.gridTemplateColumns && cs.gridTemplateColumns !== 'none') {
      const parts = cs.gridTemplateColumns.trim().split(/\s+/);
      let pattern = cs.gridTemplateColumns.slice(0, 90);
      if (parts.length > 1 && parts.every((p) => /px$/.test(p))) {
        const nums = parts.map(parseFloat);
        const avg = nums.reduce((a, b) => a + b, 0) / nums.length;
        if (Math.max(...nums) - Math.min(...nums) <= 2) pattern = `repeat(${parts.length}, ~${Math.round(avg)}px @1440)`;
      }
      addv(grids, pattern + '  [' + parts.length + ' tracks]', sel);
    }
    if (ownText) addv(fontSizes, cs.fontSize + ' / ' + cs.fontWeight, sel);
  }

  // Typography roles
  const role = (el) => {
    if (!el) return null;
    const cs = getComputedStyle(el);
    return {
      tag: el.tagName.toLowerCase(), selector: X.sel(el), sample: X.text(el).slice(0, 46),
      family: cs.fontFamily, size: cs.fontSize, weight: cs.fontWeight, lineHeight: cs.lineHeight,
      letterSpacing: cs.letterSpacing, textTransform: cs.textTransform, fontStyle: cs.fontStyle,
      color: cs.color, fontVariationSettings: cs.fontVariationSettings && cs.fontVariationSettings !== 'normal' ? cs.fontVariationSettings.slice(0, 60) : '',
      w: Math.round(el.getBoundingClientRect().width),
    };
  };
  const vis = (sel) => [...document.querySelectorAll(sel)].filter((e) => X.visible(e));
  // display = largest visible text element
  let displayEl = null, displaySize = 0;
  for (const el of els) {
    if (SKIP.has(el.tagName.toLowerCase()) || !X.visible(el)) continue;
    const t = X.ownText(el);
    if (t.length < 2) continue;
    const cs = getComputedStyle(el);
    if (!TEXTY.has(el.tagName.toLowerCase()) && el.children.length) continue;
    const fs = parseFloat(cs.fontSize) || 0;
    if (fs > displaySize) { displaySize = fs; displayEl = el; }
  }
  const pEls = vis('p, li').filter((e) => X.text(e).length > 10);
  const pFreq = new Map();
  for (const p of pEls) { const cs = getComputedStyle(p); const k = cs.fontSize + '|' + cs.fontWeight + '|' + cs.fontFamily; if (!pFreq.has(k)) pFreq.set(k, { n: 0, el: p }); pFreq.get(k).n++; }
  const bodyEl = [...pFreq.values()].sort((a, b) => b.n - a.n)[0]?.el || null;
  const leadEl = pEls.map((e) => ({ e, fs: parseFloat(getComputedStyle(e).fontSize) })).sort((a, b) => b.fs - a.fs)[0]?.e || null;
  const btnCandidates = [...document.querySelectorAll('button, a[class*="btn"], a[class*="button"], [role="button"], .btn, .button, a[class*="cta"]')].filter((e) => X.visible(e) && X.text(e));
  const primaryBtn = btnCandidates.map((e) => { const cs = getComputedStyle(e); return { e, score: (cs.backgroundColor !== 'rgba(0, 0, 0, 0)' ? 2 : 0) + (parseFloat(cs.borderRadius) > 0 ? 1 : 0) }; }).sort((a, b) => b.score - a.score)[0]?.e || btnCandidates[0] || null;
  const monoEl = els.find((e) => { const cs = getComputedStyle(e); return X.ownText(e).length > 3 && /mono|courier|consolas|menlo/i.test(cs.fontFamily) && X.visible(e); });
  const eyebrowEl = els.find((e) => { if (!X.visible(e)) return false; const cs = getComputedStyle(e); const t = X.ownText(e); return cs.textTransform === 'uppercase' && parseFloat(cs.fontSize) <= 15 && t.length >= 2 && t.length <= 40 && /[a-z]/i.test(t); });
  const smallEls = els.filter((e) => { const cs = getComputedStyle(e); const t = X.ownText(e); const fs = parseFloat(cs.fontSize); return X.visible(e) && t.length > 3 && fs > 0 && fs <= 13.6 && (TEXTY.has(e.tagName.toLowerCase()) || e.children.length === 0); });
  const smallEl = [...smallEls].sort((a, b) => parseFloat(getComputedStyle(a).fontSize) - parseFloat(getComputedStyle(b).fontSize))[0] || null;
  const h1 = vis('h1')[0] || null, h2 = vis('h2')[0] || null, h3 = vis('h3')[0] || null, h4 = vis('h4')[0] || null;
  const navEl = vis('header a, nav a').filter((e) => X.text(e).length > 1)[1] || vis('header a, nav a')[0] || null;
  const capEl = vis('figcaption, [class*="caption"]')[0] || null;
  const quoteEl = vis('blockquote')[0] || null;

  const roleDefs = {
    display: displayEl, h1, h2, h3, h4, lead: leadEl, body: bodyEl, button: primaryBtn, nav: navEl,
    eyebrow: eyebrowEl, caption: capEl, small: smallEl, mono: monoEl, quote: quoteEl,
  };
  const textRoles = {};
  for (const [k, el] of Object.entries(roleDefs)) { const r = el ? role(el) : null; if (r) textRoles[k] = r; }

  // Loaded fonts
  const fontFaces = [];
  const seenFont = new Set();
  try {
    for (const f of document.fonts) {
      const k = f.family + '|' + f.weight + '|' + f.style;
      if (seenFont.has(k)) continue;
      seenFont.add(k);
      fontFaces.push({ family: f.family.replace(/^["']|["']$/g, ''), weight: f.weight, style: f.style, status: f.status, stretch: f.stretch });
    }
  } catch {}

  // Visually loaded font families from computed styles
  const familyUse = new Map();
  for (const el of els) {
    if (!X.visible(el)) continue;
    const t = X.ownText(el);
    if (!t) continue;
    const fam = getComputedStyle(el).fontFamily.split(',')[0].trim().replace(/^["']|["']$/g, '');
    familyUse.set(fam, (familyUse.get(fam) || 0) + 1);
  }

  // Custom properties (enumerated from root computed style — includes registered/declared vars)
  const customProperties = [];
  for (const node of [document.documentElement, document.body]) {
    const cs = getComputedStyle(node);
    for (let i = 0; i < cs.length; i++) {
      const n = cs[i];
      if (n.startsWith('--')) customProperties.push({ name: n, value: cs.getPropertyValue(n).trim().slice(0, 120) });
    }
  }

  // Concentric radius check: parent/child both rounded, even padding <= 24 → outer ≈ inner + padding + border
  const concentric = { pairsChecked: 0, matches: 0, samples: [] };
  for (const el of els) {
    const cs = getComputedStyle(el);
    const rad = parseFloat(cs.borderTopLeftRadius);
    if (!rad) continue;
    for (const child of el.children) {
      const ccs = getComputedStyle(child);
      const crad = parseFloat(ccs.borderTopLeftRadius);
      if (!crad) continue;
      const pad = parseFloat(cs.paddingTop);
      if (!(pad > 0 && pad <= 24)) continue;
      const bw = parseFloat(cs.borderTopWidth) || 0;
      const padOk = Math.abs(parseFloat(cs.paddingLeft) - pad) <= 1;
      concentric.pairsChecked++;
      const delta = Math.abs(rad - (crad + pad + bw));
      if (delta <= 1.01) {
        concentric.matches++;
        if (concentric.samples.length < 10) concentric.samples.push({ outer: rad, inner: crad, padding: pad, border: bw, delta: +delta.toFixed(2), outerSel: X.sel(el), innerSel: X.sel(child) });
      }
    }
  }

  const arr = (m, n = 18) => [...m.values()].sort((a, b) => (b.area || 0) - (a.area || 0) || b.count - a.count).slice(0, n);
  const arrc = (m, n = 18) => [...m.values()].sort((a, b) => b.count - a.count).slice(0, n);

  return {
    visibleElements: visible,
    colors: { backgrounds: arr(bg, 16), text: arr(text, 14), borders: arr(border, 12), shadows: arr(shadow, 10), gradients: arr(gradients, 10) },
    textRoles,
    loadedFonts: fontFaces,
    familiesInUse: [...familyUse.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12).map(([family, count]) => ({ family, count })),
    typographyScale: arrc(fontSizes, 20),
    spacing: arrc(spacing, 22),
    radii: arrc(radii, 14),
    concentric,
    shadows: arrc(shadows, 12),
    backdropFilters: arrc(backdrops, 8),
    grids: arrc(grids, 10),
    maxWidths: arrc(maxWidths, 10),
    customProperties: customProperties.slice(0, 60),
  };
}

// ────────────────────────────────────────────────────────── ANIMATIONS (base)
export function collectAnimationsBase() {
  const X = window.__xray;
  const out = {
    sheets: [], keyframes: [], fontFaces: [], mediaQueries: {},
    hoverRules: { total: 0, wrapped: 0, unwrapped: [] },
    easeIn: [], scaleZero: [], gridDecls: [], cssVars: [],
    reducedMotionRules: 0, focusVisibleRules: 0, tapHighlightRules: 0, textWrapRules: 0, tabularRules: 0,
    atLayerCount: 0, accessibleRuleCount: 0, blockedSheets: 0, totalSheets: document.styleSheets.length,
  };
  const shortHref = (h) => { if (!h) return 'inline'; try { return new URL(h).pathname.split('/').pop() || h; } catch { return h; } };
  const splitTop = X.splitTop;
  const easeInLike = (timing) => {
    for (const token of splitTop(timing || '')) {
      const t = token.trim().toLowerCase();
      if (t === 'ease-in') return true;
      const m = t.match(/^cubic-bezier\(\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\)$/);
      if (m) { const [x1, y1, x2, y2] = m.slice(1).map(Number); if (y1 <= 0.06 && x1 <= 0.55 && x2 >= 0.85 && y2 >= 0.85) return true; }
      if (t === 'steps(' ) continue;
    }
    return false;
  };
  const scaleZeroIn = (text) => /(?:^|[;\s])scale\(\s*0(?:\.0+)?(?:\s*[,)])/.test(text || '') || /(?:^|[;\s])scale\s*:\s*0(?:\.0+)?\s*(?:;|$)/.test(text || '');
  const mediaHasHover = (media) => media.some((m) => /hover\s*:\s*hover/i.test(m));
  const mediaHasReduced = (media) => media.some((m) => /prefers-reduced-motion/i.test(m));

  const seenKf = new Set();
  const seenFont = new Set();
  const q = (v) => (v || '').replace(/\s+/g, ' ').trim();

  const walk = (rules, ctx, href) => {
    for (const r of rules) {
      const ctor = r.constructor && r.constructor.name || '';
      if (ctor === 'CSSMediaRule') {
        const cond = q(r.conditionText || (r.media && r.media.mediaText) || '');
        out.mediaQueries[cond] = (out.mediaQueries[cond] || 0) + 1;
        walk(r.cssRules, { ...ctx, media: [...ctx.media, cond] }, href);
        continue;
      }
      if (ctor === 'CSSImportRule') {
        try { if (r.styleSheet) walk(r.styleSheet.cssRules, { ...ctx, media: r.media && r.media.mediaText ? [...ctx.media, q(r.media.mediaText)] : ctx.media }, href); } catch { out.blockedSheets++; }
        continue;
      }
      if (ctor === 'CSSSupportsRule' || ctor === 'CSSLayerBlockRule' || ctor === 'CSSContainerRule' || ctor === 'CSSScopeRule' || ctor === 'CSSStartingStyleRule' || ctor === 'CSSLayerStatementRule') {
        if (ctor === 'CSSLayerBlockRule') out.atLayerCount++;
        if (r.cssRules) walk(r.cssRules, ctx, href);
        continue;
      }
      if (ctor === 'CSSKeyframesRule') {
        const key = (href || '') + '::' + r.name;
        if (!seenKf.has(key)) {
          seenKf.add(key);
          out.keyframes.push({ name: r.name, cssText: (r.cssText || '').slice(0, 3500), source: shortHref(href) });
        }
        continue;
      }
      if (ctor === 'CSSFontFaceRule') {
        const st = r.style;
        const fam = (st.getPropertyValue('font-family') || '').replace(/^["']|["']$/g, '').trim();
        const srcRaw = st.getPropertyValue('src') || '';
        const urls = [...srcRaw.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map((m) => { const u = m[1]; if (u.startsWith('data:')) return 'data:' + (u.match(/^data:[^;,]+/)?.[0] || '') + '…(' + Math.round(u.length / 1024) + 'KB)'; try { return new URL(u, location.href).pathname.split('/').pop(); } catch { return u.slice(0, 50); } });
        const k = fam + '|' + st.getPropertyValue('font-weight') + '|' + st.getPropertyValue('font-style');
        if (fam && !seenFont.has(k)) {
          seenFont.add(k);
          out.fontFaces.push({ family: fam, weight: st.getPropertyValue('font-weight') || '400', style: st.getPropertyValue('font-style') || 'normal', display: st.getPropertyValue('font-display') || '', unicodeRange: (st.getPropertyValue('unicode-range') || '').slice(0, 60), sources: urls.slice(0, 4), href: shortHref(href) });
        }
        continue;
      }
      if (ctor === 'CSSStyleRule') {
        const sel = r.selectorText || '';
        const st = r.style;
        if (sel.includes(':hover')) {
          out.hoverRules.total++;
          if (mediaHasHover(ctx.media)) out.hoverRules.wrapped++;
          else if (out.hoverRules.unwrapped.length < 40) out.hoverRules.unwrapped.push({ selector: sel.slice(0, 160), value: q(st.cssText).slice(0, 180), file: shortHref(href) });
        }
        if (mediaHasReduced(ctx.media)) out.reducedMotionRules++;
        if (sel.includes(':focus-visible')) out.focusVisibleRules++;
        if (st.getPropertyValue('-webkit-tap-highlight-color')) out.tapHighlightRules++;
        if (st.getPropertyValue('text-wrap')) out.textWrapRules++;
        if (st.getPropertyValue('font-variant-numeric') && /tabular/.test(st.getPropertyValue('font-variant-numeric'))) out.tabularRules++;

        for (const prop of ['transitionTimingFunction', 'animationTimingFunction']) {
          const v = st[prop];
          if (v && easeInLike(v) && out.easeIn.length < 30) out.easeIn.push({ selector: sel.slice(0, 140), timing: v.slice(0, 100), file: shortHref(href) });
        }
        const transShorthand = st.getPropertyValue('transition');
        if (transShorthand && /(?:^|[\s,])ease-in(?:\s|,|$)/.test(transShorthand) && out.easeIn.length < 30) out.easeIn.push({ selector: sel.slice(0, 140), timing: transShorthand.slice(0, 120), file: shortHref(href) });
        const tf = st.getPropertyValue('transform') + ';' + st.getPropertyValue('scale') + ';' + (st.getPropertyValue('animation-name') || '');
        if (scaleZeroIn(tf) && out.scaleZero.length < 30) out.scaleZero.push({ selector: sel.slice(0, 140), value: q(st.getPropertyValue('transform') || 'scale:' + st.getPropertyValue('scale')).slice(0, 120), file: shortHref(href) });
        if (st.getPropertyValue('grid-template-columns') && out.gridDecls.length < 40) out.gridDecls.push({ selector: sel.slice(0, 100), value: st.getPropertyValue('grid-template-columns').slice(0, 100), file: shortHref(href) });
        if (st.getPropertyValue('background-attachment') === 'fixed' || (/background\s*:/.test(st.cssText || '') && /fixed/.test(st.cssText || '')) && out.fixedBg == null && st.getPropertyValue('background-attachment') === 'fixed') out.fixedBg = { selector: sel.slice(0, 120), value: 'fixed', file: shortHref(href) };
        if (/:root|(?:^|,|\s)html(?:$|[\s,.])|(?:^|,)\s*body\s*$/.test(sel)) {
          for (let i = 0; i < st.length; i++) {
            const n = st[i];
            if (n.startsWith('--') && out.cssVars.length < 80) out.cssVars.push({ name: n, value: st.getPropertyValue(n).trim().slice(0, 100), selector: sel.slice(0, 40), file: shortHref(href) });
          }
        }
        if (r.cssRules && r.cssRules.length) walk(r.cssRules, { ...ctx, nestedIn: sel.slice(0, 60) }, href);
        continue;
      }
      // CSSNestedDeclarations and friends
      if (r.cssRules && r.cssRules.length) walk(r.cssRules, ctx, href);
    }
  };

  for (const sheet of document.styleSheets) {
    const href = sheet.href || null;
    const rec = { href, file: shortHref(href), media: sheet.media && sheet.media.mediaText ? q(sheet.media.mediaText) : '' };
    try {
      const rules = sheet.cssRules;
      rec.rules = rules.length;
      rec.accessible = true;
      out.accessibleRuleCount += rules.length;
      walk(rules, { media: [] }, href);
    } catch (e) {
      rec.rules = 0;
      rec.accessible = false;
      rec.error = e.name || 'SecurityError (cross-origin stylesheet)';
      out.blockedSheets++;
    }
    out.sheets.push(rec);
  }
  if (!out.fixedBg) out.fixedBg = null;

  // Inline style attributes carrying transform: scale(0)
  for (const el of document.querySelectorAll('[style*="scale(0"], [style*="scale: 0"], [style*="scale:0"]')) {
    if (out.scaleZero.length >= 30) break;
    out.scaleZero.push({ selector: X.sel(el), value: (el.getAttribute('style') || '').slice(0, 120), file: 'inline style' });
  }
  for (const k of out.keyframes) {
    if (scaleZeroIn(k.cssText) && out.scaleZero.length < 30) out.scaleZero.push({ selector: '@keyframes ' + k.name, value: (k.cssText.match(/scale[^;]{0,40}/) || [''])[0].slice(0, 80), file: k.source });
  }

  // Runtime web animations
  out.webAnimations = [];
  try {
    const anims = document.getAnimations ? document.getAnimations() : [];
    for (const a of anims.slice(0, 80)) {
      const t = a.effect && a.effect.getTiming ? a.effect.getTiming() : {};
      const tgt = a.effect && a.effect.target;
      let kfs = [];
      try {
        if (a.effect && a.effect.getKeyframes) {
          kfs = a.effect.getKeyframes().slice(0, 9).map((k) => {
            const o = { offset: k.offset, easing: k.easing };
            for (const p of ['transform', 'opacity', 'color', 'backgroundColor', 'filter', 'clipPath', 'boxShadow', 'translate', 'scale', 'rotate', 'width', 'height', 'backgroundPosition', 'strokeDashoffset']) if (k[p] !== undefined) o[p] = k[p];
            return o;
          });
        }
      } catch {}
      out.webAnimations.push({
        type: a.constructor.name, name: a.animationName || a.transitionProperty || null,
        playState: a.playState, durationMs: typeof t.duration === 'number' ? t.duration : null, delayMs: t.delay || 0,
        iterations: t.iterations === Infinity ? 'infinite' : t.iterations, direction: t.direction, fill: t.fill, easing: t.easing,
        target: tgt && tgt.tagName ? X.sel(tgt) : null, targetText: tgt && tgt.tagName ? X.text(tgt).slice(0, 40) : null,
        pseudo: a.effect && a.effect.pseudoElement || null, keyframes: kfs,
      });
    }
  } catch {}

  // Element motion inventory
  const inv = { transitions: [], animations: [], willChange: [], backdropFilter: [], mixBlendMode: [], filters: [], clipPath: [], stickyFixed: [], pointer: 0, cursorUrl: [], grab: 0, pointerCursor: 0 };
  let pointerCursor = 0;
  const all = [...document.querySelectorAll('body *')].slice(0, 9000);
  for (const el of all) {
    const tag = el.tagName.toLowerCase();
    if (['script', 'style', 'noscript', 'template', 'link', 'meta'].includes(tag)) continue;
    const cs = getComputedStyle(el);
    if (cs.display === 'none') continue;
    const sel = X.sel(el);
    const txt = X.text(el).slice(0, 42);
    const dur = cs.transitionDuration;
    if (cs.transitionProperty !== 'none' && dur && !/^0s(, 0s)*$/.test(dur) && inv.transitions.length < 36) {
      inv.transitions.push({ selector: sel, text: txt, property: cs.transitionProperty.slice(0, 80), duration: dur, delay: cs.transitionDelay, easing: cs.transitionTimingFunction.slice(0, 120) });
    }
    if (cs.animationName !== 'none' && inv.animations.length < 36) {
      inv.animations.push({ selector: sel, text: txt, name: cs.animationName.slice(0, 80), duration: cs.animationDuration, delay: cs.animationDelay, easing: cs.animationTimingFunction.slice(0, 80), iterations: cs.animationIterationCount, direction: cs.animationDirection, fill: cs.animationFillMode });
    }
    if (cs.willChange !== 'auto' && inv.willChange.length < 24) inv.willChange.push({ selector: sel, value: cs.willChange });
    if (cs.backdropFilter !== 'none' && inv.backdropFilter.length < 20) inv.backdropFilter.push({ selector: sel, value: cs.backdropFilter.slice(0, 90), text: txt });
    if (cs.mixBlendMode !== 'normal' && inv.mixBlendMode.length < 20) inv.mixBlendMode.push({ selector: sel, value: cs.mixBlendMode });
    if (cs.filter !== 'none' && inv.filters.length < 20) inv.filters.push({ selector: sel, value: cs.filter.slice(0, 90) });
    if (cs.clipPath !== 'none' && inv.clipPath.length < 20) inv.clipPath.push({ selector: sel, value: cs.clipPath.slice(0, 90) });
    if ((cs.position === 'sticky' || cs.position === 'fixed') && inv.stickyFixed.length < 30) inv.stickyFixed.push({ selector: sel, position: cs.position, top: cs.top, zIndex: cs.zIndex, text: txt });
    if (cs.cursor === 'pointer') pointerCursor++;
    if (cs.cursor === 'grab' || cs.cursor === 'grabbing') inv.grab++;
    if (/url\(/.test(cs.cursor) || cs.cursor === 'none') { if (inv.cursorUrl.length < 12) inv.cursorUrl.push({ selector: sel, value: cs.cursor.slice(0, 80) }); }
  }
  inv.pointerCursor = pointerCursor;
  out.inventory = inv;
  out.fixedBackground = out.fixedBg;
  delete out.fixedBg;
  out.scroll = {
    htmlScrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    bodyScrollBehavior: getComputedStyle(document.body).scrollBehavior,
    htmlSnap: getComputedStyle(document.documentElement).scrollSnapType,
    htmlOverflowY: getComputedStyle(document.documentElement).overflowY,
    bodyOverflowY: getComputedStyle(document.body).overflowY,
    htmlOverflowX: getComputedStyle(document.documentElement).overflowX,
    htmlCursor: getComputedStyle(document.documentElement).cursor,
    bodyCursor: getComputedStyle(document.body).cursor,
    tapHighlight: getComputedStyle(document.body).webkitTapHighlightColor || '',
  };

  // Canvas / video / svg / cursor / preloaders
  out.canvas = [...document.querySelectorAll('canvas')].map((c) => {
    let kind = 'unknown';
    try {
      if (c instanceof WebGL2RenderingContext) kind = 'webgl2';
      else if (c instanceof WebGLRenderingContext) kind = 'webgl';
      else if (c.getContext && c.getContext('2d')) kind = '2d';
    } catch {}
    const r = c.getBoundingClientRect();
    return { selector: X.sel(c), w: c.width, h: c.height, cssW: Math.round(r.width), cssH: Math.round(r.height), context: kind, docY: Math.round(r.top + scrollY) };
  });
  out.video = [...document.querySelectorAll('video')].map((v) => ({ selector: X.sel(v), src: X.shortSrc(v.currentSrc || v.src), autoplay: v.autoplay, loop: v.loop, muted: v.muted, playsInline: v.playsInline, paused: v.paused, duration: isFinite(v.duration) ? +v.duration.toFixed(1) : null, w: v.videoWidth, h: v.videoHeight }));
  out.svg = {
    count: document.querySelectorAll('svg').length,
    smilAnimations: document.querySelectorAll('svg animate, svg animateTransform, svg animateMotion, svg set').length,
    cssAnimatedSvg: [...document.querySelectorAll('svg *')].filter((e) => { const cs = getComputedStyle(e); return cs.animationName !== 'none'; }).length,
  };
  const preRe = /preload|loader|loading|splash|intro|curtain|overlay|gate/i;
  out.preloaders = [...document.querySelectorAll('[class],[id]')].filter((e) => preRe.test((e.id || '') + ' ' + (typeof e.className === 'string' ? e.className : ''))).slice(0, 40).map((e) => {
    const cs = getComputedStyle(e); const r = e.getBoundingClientRect();
    return { selector: X.sel(e), text: X.text(e).slice(0, 40), display: cs.display, opacity: cs.opacity, position: cs.position, covers: r.width >= innerWidth * 0.9 && r.height >= innerHeight * 0.9, animation: cs.animationName };
  }).filter((p) => p.covers || p.position === 'fixed' || p.position === 'sticky').slice(0, 10);

  // Library / framework signatures
  const libs = [];
  const addLib = (name, evidence, confidence = 'high') => { if (!libs.some((l) => l.name === name)) libs.push({ name, evidence, confidence }); };
  const W = window;
  if (W.gsap || W.TweenMax || W.TweenLite) addLib('GSAP', 'window.gsap' + (W.ScrollTrigger ? ' + ScrollTrigger' : ''));
  if (W.ScrollTrigger || W.ScrollTrigger?.version) addLib('GSAP ScrollTrigger', 'window.ScrollTrigger');
  if (W.Lenis || W.__lenis || document.documentElement.classList.contains('lenis')) addLib('Lenis smooth scroll', 'window.Lenis / html.lenis');
  if (W.THREE) addLib('Three.js', 'window.THREE');
  if (W.lottie || W.bodymovin) addLib('Lottie', 'window.lottie');
  if (W.anime) addLib('anime.js', 'window.anime');
  if (W.AOS) addLib('AOS', 'window.AOS');
  if (W.Swiper) addLib('Swiper', 'window.Swiper');
  if (W.gsap === undefined && document.querySelector('[data-gsap], [class*="gsap"]')) addLib('GSAP-like markup', 'DOM markers', 'low');
  if (document.querySelector('[data-aos]')) addLib('AOS', '[data-aos] attributes');
  if (W.jQuery || W.$?.fn?.jquery) addLib('jQuery', 'window.jQuery');
  if (W.Alpine) addLib('Alpine.js', 'window.Alpine');
  if (W.barba) addLib('Barba.js', 'window.barba');
  if (W.matter) addLib('Matter.js', 'window.matter');
  if (W.p5) addLib('p5.js', 'window.p5');
  if (W.PIXI) addLib('PixiJS', 'window.PIXI');
  if (W.__NEXT_DATA__ || document.querySelector('#__next') || [...document.scripts].some((s) => /\/_next\//.test(s.src || ''))) addLib('Next.js', '__NEXT_DATA__ / /_next/ bundles');
  if (W.React || document.querySelector('[data-reactroot], #root[data-react]') || [...document.scripts].some((s) => /react/.test(s.src || ''))) addLib('React', 'React globals/chunks');
  if (W.__VUE__ || W.Vue || document.querySelector('[data-v-app]')) addLib('Vue', '__VUE__ / [data-v-app]');
  if (W.__svelte || document.querySelector('[class*="svelte-"]')) addLib('Svelte', 'svelte class hashes');
  if (document.querySelector('[data-framer-name], [data-framer-appear-id], [class*="framer-"]')) addLib('Framer Motion / Framer site', '[data-framer-*] markers');
  if (document.querySelector('[data-astro-cid]')) addLib('Astro', '[data-astro-cid]');
  if (document.querySelector('[ng-version]')) addLib('Angular', '[ng-version]');
  if (W.ember || W.Ember) addLib('Ember', 'window.Ember');
  if (document.querySelector('[data-wf-page], html.w-mod-js')) addLib('Webflow', 'w-mod-js / data-wf-page');
  if (document.querySelector('[data-elementor]')) addLib('Elementor', 'data-elementor');
  if (W.Shopify) addLib('Shopify', 'window.Shopify');
  if (W.wp || document.querySelector('link[href*="/wp-content/"]')) addLib('WordPress', 'wp-content assets');
  // Tailwind fingerprint: --tw- vars or utility class patterns
  const hasTwVars = out.cssVars.some((v) => v.name.startsWith('--tw-')) || (() => { const cs = getComputedStyle(document.body); for (let i = 0; i < cs.length; i++) if (cs[i].startsWith('--tw-')) return true; return false; })();
  const twClass = [...document.querySelectorAll('[class]')].slice(0, 2500).some((e) => typeof e.className === 'string' && /\b(?:flex|grid|hidden|relative|absolute|items-center|justify-between|gap-\d|px-\d|py-\d|text-(?:sm|lg|xl|xs)|rounded-(?:lg|xl|md|full)|tracking-(?:tight|wide))\b/.test(e.className) && (e.className.match(/\b(?:sm|md|lg|xl|2xl):/g) || []).length > 0);
  if (hasTwVars || twClass) addLib('Tailwind CSS', hasTwVars ? '--tw-* custom properties' : 'responsive utility classes');
  // Vite / bundler fingerprint
  const scriptSrcs = [...document.scripts].map((s) => s.src).filter((u) => u && !/codesandbox\.io/.test(u));
  if (scriptSrcs.some((s) => /\/assets\/index-[\w-]+\.(?:js|mjs)/.test(s))) addLib('Vite bundle', 'assets/index-[hash].js');
  if (scriptSrcs.some((s) => /\/assets\/.*\.js/.test(s)) && out.sheets.some((s) => /assets\/.*\.css/.test(s.href || ''))) addLib('Vite-style build', 'assets/*.js + assets/*.css');
  const res = performance.getEntriesByType ? performance.getEntriesByType('resource').map((r) => r.name).filter((n) => !/codesandbox\.io/.test(n)) : [];
  const libPatterns = [[/gsap|ScrollTrigger/i, 'GSAP'], [/lenis/i, 'Lenis'], [/three(\.module)?(\.min)?\.js|three@/i, 'Three.js'], [/lottie/i, 'Lottie'], [/motion\.dev|framer-motion/i, 'Framer Motion'], [/swiper/i, 'Swiper'], [/aos(\.min)?\.js/i, 'AOS'], [/barba/i, 'Barba.js'], [/locomotive-scroll/i, 'Locomotive Scroll'], [/rellax/i, 'Rellax']];
  for (const [re, name] of libPatterns) { const hit = res.find((n) => re.test(n)); if (hit) addLib(name, 'resource: ' + hit.split('/').pop().slice(0, 60)); }
  out.libraries = libs;
  out.resources = { scripts: scriptSrcs.map((s) => X.shortSrc(s)).slice(0, 24), scriptsTotal: scriptSrcs.length, css: document.styleSheets.length, images: document.querySelectorAll('img').length, externalHosts: [...new Set(res.map((n) => { try { return new URL(n).hostname; } catch { return ''; } }).filter((h) => h && h !== location.hostname && !/codesandbox/.test(h)))].slice(0, 12) };
  out.media = X.media;
  return out;
}

// ────────────────────────────────────────────────────────────── BLUEPRINT
export function collectBlueprint() {
  const X = window.__xray;
  const vw = innerWidth, vh = innerHeight;
  const docH = document.documentElement.scrollHeight;
  const y0 = scrollY;
  const csOf = (el) => getComputedStyle(el);

  const sections = [];
  const secEls = [...document.querySelectorAll('header, nav, main, footer, section, article, aside, [role="banner"], [role="main"], [role="contentinfo"], [role="navigation"], [role="region"]')];
  for (const el of secEls.slice(0, 80)) {
    const cs = csOf(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    const r = el.getBoundingClientRect();
    if (r.height < 8) continue;
    const tag = el.tagName.toLowerCase();
    const headings = [...el.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter((h) => X.visible(h)).slice(0, 10).map((h) => ({ level: +h.tagName[1], text: X.text(h).slice(0, 70) }));
    const ownH = tag === 'h1' || tag === 'h2' || tag === 'h3';
    const heading = headings[0] ? headings[0].text : '';
    const inter = [...el.querySelectorAll('a, button, [role="button"]')].filter((e) => X.visible(e));
    const ctaEls = inter.filter((e) => { const c = csOf(e); return c.backgroundColor !== 'rgba(0, 0, 0, 0)' || parseFloat(c.borderTopWidth) > 0 || /btn|button|cta|pill/i.test(typeof e.className === 'string' ? e.className : ''); });
    const media = [...el.querySelectorAll('img, video, canvas')].filter((m) => X.visible(m)).slice(0, 12).map((m) => {
      const mr = m.getBoundingClientRect();
      const t = m.tagName.toLowerCase();
      return { tag: t, rendered: { w: Math.round(mr.width), h: Math.round(mr.height) }, ratio: +(mr.width / Math.max(1, mr.height)).toFixed(2), intrinsic: t === 'img' && m.naturalWidth ? { w: m.naturalWidth, h: m.naturalHeight } : (t === 'video' && m.videoWidth ? { w: m.videoWidth, h: m.videoHeight } : null), aspectRatioCss: csOf(m).aspectRatio, alt: t === 'img' ? (m.getAttribute('alt') || '') : undefined };
    });
    const isNestedInSame = (() => { const p = el.parentElement && el.parentElement.closest('section, header, footer, nav, main, article'); return p ? X.sel(p) : ''; })();
    sections.push({
      kind: tag + (el.getAttribute('role') ? '[' + el.getAttribute('role') + ']' : ''),
      selector: X.sel(el), path: X.path(el), parent: isNestedInSame,
      label: heading || el.getAttribute('aria-label') || el.id || X.sel(el),
      top: Math.round(r.top + y0), height: Math.round(r.height), width: Math.round(r.width),
      headings: headings.map((h) => 'h' + h.level + ': ' + h.text),
      headingCount: headings.length,
      ctaCount: ctaEls.length, ctaLabels: ctaEls.slice(0, 6).map((e) => X.text(e).slice(0, 32)),
      linkCount: inter.filter((e) => e.tagName === 'A').length,
      mediaCount: media.length, media: media.slice(0, 6),
      bg: cs.backgroundColor, bgImage: cs.backgroundImage && cs.backgroundImage !== 'none' ? cs.backgroundImage.slice(0, 80) : '',
      padding: cs.padding, textAlign: cs.textAlign, layout: cs.display + (cs.display.includes('grid') ? ' / cols ' + cs.gridTemplateColumns.split(' ').length : cs.display.includes('flex') ? ' / ' + cs.flexDirection : ''),
      textSample: X.text(el).slice(0, 70),
    });
  }
  // drop duplicated containers where header/nav/footer equals a section (rare) — keep all, UI can filter.

  const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].slice(0, 80).map((h) => {
    const cs = csOf(h); const r = h.getBoundingClientRect();
    return { level: +h.tagName[1], tag: h.tagName.toLowerCase(), text: X.text(h).slice(0, 80), selector: X.sel(h), fontSize: cs.fontSize, fontWeight: cs.fontWeight, color: cs.color, docY: Math.round(r.top + y0), visible: X.visible(h) };
  });

  // Media global inventory
  const mediaList = [...document.querySelectorAll('img, video, canvas, iframe, picture')].slice(0, 120).map((m) => {
    const cs = csOf(m); const r = m.getBoundingClientRect(); const t = m.tagName.toLowerCase();
    const attrs = m.hasAttribute('width') && m.hasAttribute('height');
    const ar = cs.aspectRatio && cs.aspectRatio !== 'auto';
    return {
      tag: t, selector: X.sel(m), docY: Math.round(r.top + y0), rendered: { w: Math.round(r.width), h: Math.round(r.height) }, ratio: +(r.width / Math.max(1, r.height)).toFixed(2),
      natural: t === 'img' && m.naturalWidth ? { w: m.naturalWidth, h: m.naturalHeight } : (t === 'video' && m.videoWidth ? { w: m.videoWidth, h: m.videoHeight } : null),
      aspectRatioCss: cs.aspectRatio, hasCssAspect: ar, hasAttrs: attrs, alt: t === 'img' ? (m.getAttribute('alt') || '') : undefined,
      src: t === 'img' ? X.shortSrc(m.currentSrc || m.src) : t === 'video' ? X.shortSrc(m.currentSrc || m.src) : undefined, loading: m.getAttribute('loading') || '', objectFit: cs.objectFit,
    };
  });
  const imgsMissingAspect = mediaList.filter((m) => (m.tag === 'img' || m.tag === 'video') && m.rendered.w > 0 && !m.hasCssAspect && !m.hasAttrs);

  // Audit: ALL-CAPS eyebrows
  const SKIP = new Set(['script', 'style', 'noscript', 'template', 'link', 'meta', 'br', 'svg', 'path', 'title']);
  const els = [...document.querySelectorAll('body *')].slice(0, 9000);
  const eyebrows = [], numbering = [], arrows = [];
  const arrowRe = /[→↗↘⇒➔➜⟶⇢↑←↩]/g;
  let arrowTotal = 0, arrowLinks = 0;
  let arrowSamples = [];
  for (const el of els) {
    const tag = el.tagName.toLowerCase();
    if (SKIP.has(tag)) continue;
    const cs = csOf(el);
    if (cs.display === 'none') continue;
    const own = X.ownText(el);
    const inBtn = !!el.closest('a, button, [role="button"]');
    if (own && cs.textTransform === 'uppercase' && parseFloat(cs.fontSize) <= 15 && own.length >= 2 && own.length <= 60 && /[a-z\u00c0-\u024f]/i.test(own) && !inBtn) {
      if (eyebrows.length < 16) eyebrows.push({ selector: X.sel(el), path: X.path(el), text: own.slice(0, 48), fontSize: cs.fontSize, letterSpacing: cs.letterSpacing, fontWeight: cs.fontWeight, section: X.sectionOf(el) });
    }
    if (own && own.length <= 70 && own.length >= 1) {
      // Pure index markers: 01, 02, (03), 1., 12. — or zero-padded two-digit prefixes followed by a dash/slash/dot: "01 — Story"
      const isPureNum = /^(?:\(0\d\)|0\d|[1-9]\d?[.)])$/.test(own) && !/\d:\d/.test(own);
      const isPrefixed = /^(?:0\d|\d{2})\s*[—–·/]\s*[A-Za-z\u00c0-\u024f]/.test(own) && !/\d:\d/.test(own) && !/\bhr\b|\bmin\b/i.test(own);
      const fs = parseFloat(cs.fontSize);
      if ((isPureNum || isPrefixed) && (fs <= 30 || /^h[1-3]$/.test(tag)) && el.children.length === 0) {
        if (numbering.length < 16) numbering.push({ selector: X.sel(el), text: own.slice(0, 40), tag, fontSize: cs.fontSize, inLink: inBtn, section: X.sectionOf(el) });
      }
    }
    if (tag === 'a' || tag === 'button' || el.getAttribute('role') === 'button') {
      const txt = X.text(el);
      const m = txt.match(arrowRe);
      if (m) { arrowTotal += m.length; arrowLinks++; if (arrowSamples.length < 12) arrowSamples.push({ selector: X.sel(el), text: txt.slice(0, 44), glyphs: m.join('') }); }
    }
  }
  // Also catch arrows anywhere in visible text (not just interactive)
  let arrowAnywhere = 0;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const p = node.parentElement;
    if (!p || SKIP.has(p.tagName.toLowerCase())) continue;
    const cs = getComputedStyle(p);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    const m = node.textContent.match(arrowRe);
    if (m) arrowAnywhere += m.length;
  }

  // Touch targets
  const smallTargets = [];
  const interEls = [...document.querySelectorAll('a[href], button, [role="button"], summary, input:not([type="hidden"]), select')].filter((e) => X.visible(e));
  let interactiveCount = interEls.length;
  for (const e of interEls) {
    const r = e.getBoundingClientRect();
    if ((r.width < 44 || r.height < 44) && r.width > 0) { if (smallTargets.length < 14) smallTargets.push({ selector: X.sel(e), text: X.text(e).slice(0, 30), w: Math.round(r.width), h: Math.round(r.height) }); }
  }
  const smallTargetCount = interEls.filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.width < 44 || r.height < 44); }).length;

  // Layout extras
  const maxW = new Map();
  for (const el of els.slice(0, 4000)) {
    const cs = csOf(el); if (cs.maxWidth && cs.maxWidth !== 'none' && cs.maxWidth !== '100%') maxW.set(cs.maxWidth, (maxW.get(cs.maxWidth) || 0) + 1);
  }
  const heroHeading = headings.find((h) => h.level === 1) || headings[0] || null;

  return {
    sections,
    headings,
    heroHeading,
    mediaList,
    counts: { sections: sections.length, headings: headings.length, images: document.querySelectorAll('img').length, videos: document.querySelectorAll('video').length, canvases: document.querySelectorAll('canvas').length, interactive: interactiveCount, forms: document.querySelectorAll('form').length, buttons: document.querySelectorAll('button').length, links: document.querySelectorAll('a[href]').length, svgs: document.querySelectorAll('svg').length },
    audit: {
      allcapsEyebrows: eyebrows,
      decorativeNumbering: numbering,
      arrowSpam: { arrowTotal, arrowLinks, arrowAnywhere, samples: arrowSamples },
      imagesMissingAspect: { count: imgsMissingAspect.length, total: mediaList.filter((m) => m.tag === 'img' || m.tag === 'video').length, samples: imgsMissingAspect.slice(0, 12) },
      touchTargets: { count: smallTargetCount, total: interactiveCount, samples: smallTargets },
    },
    layout: { maxWidths: [...maxW.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([v, n]) => ({ value: v, count: n })), bodyBg: csOf(document.body).backgroundColor, htmlBg: csOf(document.documentElement).backgroundColor },
  };
}

// ─────────────────────────────────────────────────────────────── HOVER
export function discoverInteractives(max) {
  const X = window.__xray;
  for (const old of document.querySelectorAll('[data-xray-hover]')) old.removeAttribute('data-xray-hover');
  const seen = new Set();
  const candSel = 'a[href], button, [role="button"], [role="link"], [role="tab"], [role="menuitem"], summary, input[type="submit"], input[type="button"], [class*="btn"], [class*="card"], [class*="tile"], [class*="chip"], [class*="pill"], [class*="tab"]';
  const cands = [];
  let order = 0;
  for (const el of document.querySelectorAll(candSel)) {
    if (seen.has(el)) continue;
    const tag = el.tagName.toLowerCase();
    const semantic = tag === 'a' || tag === 'button' || ['button', 'link', 'tab', 'menuitem'].includes(el.getAttribute('role'));
    // Skip non-semantic container descendants (e.g. .case-card__art inside .case-card): the outer candidate already owns the hover state.
    if (!semantic) {
      let anc = el.parentElement, inside = false;
      while (anc && anc !== document.body) { if (seen.has(anc)) { inside = true; break; } anc = anc.parentElement; }
      if (inside) continue;
    }
    seen.add(el);
    if (!X.visible(el)) continue;
    const cs = getComputedStyle(el);
    if (cs.pointerEvents === 'none') continue;
    const r = el.getBoundingClientRect();
    if (r.width < 8 || r.height < 8) continue;
    if (r.width * r.height > innerWidth * innerHeight * 1.3) continue;
    const txt = X.text(el);
    if (!txt && !el.querySelector('img,svg,picture,video,canvas') && cs.backgroundColor === 'rgba(0, 0, 0, 0)' && parseFloat(cs.borderTopWidth) === 0) continue;
    const inView = r.top >= 0 && r.bottom <= innerHeight;
    const nearFold = r.top < innerHeight * 1.15 && r.bottom > 0;
    let score = 0;
    if (inView) score += 3; else if (nearFold) score += 2;
    if (['a', 'button'].includes(tag) || ['button', 'link', 'tab'].includes(el.getAttribute('role'))) score += 2;
    if (txt) score += 1;
    if (cs.cursor === 'pointer') score += 1;
    if (r.width * r.height > 6000) score += 1;
    if (r.width < 44 && r.height < 44) score -= 1;
    const cls = [...el.classList].filter((c) => !/^(css-|sc-|jsx-)/.test(c)).slice(0, 2).join('.');
    const sig = tag + (el.id ? '#' + el.id : '') + '.' + cls;
    cands.push({ el, order: order++, score, sig, txt, r, tag, inView });
  }
  // Diversity: max 2 per signature, prefer higher score; then take top `max` keeping at least a few in-view items
  cands.sort((a, b) => b.score - a.score || a.order - b.order);
  const perSig = new Map();
  const chosen = [];
  for (const c of cands) {
    if (chosen.length >= max) break;
    const n = perSig.get(c.sig) || 0;
    if (n >= 3) continue;
    perSig.set(c.sig, n + 1);
    chosen.push(c);
  }
  // Order chosen by document order for stable numbering
  chosen.sort((a, b) => a.order - b.order);
  const out = [];
  chosen.forEach((c, i) => {
    c.el.setAttribute('data-xray-hover', String(i));
    const r = c.el.getBoundingClientRect();
    out.push({
      i, tag: c.tag, selector: X.sel(c.el), path: X.path(c.el), sig: c.sig, text: c.txt.slice(0, 56),
      rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }, docY: Math.round(r.top + scrollY),
      inFirstViewport: c.inView, section: X.sectionOf(c.el), cursor: getComputedStyle(c.el).cursor,
    });
  });
  return { discovered: cands.length, selected: out };
}

export function snapshotHoverState(id) {
  const X = window.__xray;
  const el = document.querySelector(`[data-xray-hover="${id}"]`);
  if (!el) return null;
  const pick = (cs) => ({
    color: cs.color, backgroundColor: cs.backgroundColor, backgroundImage: cs.backgroundImage, backgroundSize: cs.backgroundSize, backgroundPosition: cs.backgroundPosition,
    borderTopColor: cs.borderTopColor, borderRightColor: cs.borderRightColor, borderBottomColor: cs.borderBottomColor, borderLeftColor: cs.borderLeftColor,
    borderTopWidth: cs.borderTopWidth, borderRightWidth: cs.borderRightWidth, borderBottomWidth: cs.borderBottomWidth, borderLeftWidth: cs.borderLeftWidth,
    borderTopStyle: cs.borderTopStyle, borderRightStyle: cs.borderRightStyle, borderBottomStyle: cs.borderBottomStyle, borderLeftStyle: cs.borderLeftStyle,
    borderRadius: cs.borderRadius, borderTopLeftRadius: cs.borderTopLeftRadius,
    transform: cs.transform, translate: cs.translate, scale: cs.scale, rotate: cs.rotate,
    opacity: cs.opacity, filter: cs.filter, backdropFilter: cs.backdropFilter, boxShadow: cs.boxShadow, clipPath: cs.clipPath, maskImage: cs.maskImage !== 'none' ? cs.maskImage.slice(0, 80) : 'none',
    letterSpacing: cs.letterSpacing, textDecorationLine: cs.textDecorationLine, textDecorationColor: cs.textDecorationColor, textUnderlineOffset: cs.textUnderlineOffset, textDecorationThickness: cs.textDecorationThickness,
    outlineColor: cs.outlineColor, outlineWidth: cs.outlineWidth, outlineStyle: cs.outlineStyle, outlineOffset: cs.outlineOffset,
    padding: cs.padding, marginTop: cs.marginTop, width: cs.width, height: cs.height, zIndex: cs.zIndex, mixBlendMode: cs.mixBlendMode, cursor: cs.cursor,
    transition: cs.transition, transitionProperty: cs.transitionProperty, transitionDuration: cs.transitionDuration, transitionDelay: cs.transitionDelay, transitionTimingFunction: cs.transitionTimingFunction,
    animationName: cs.animationName, animationDuration: cs.animationDuration, content: cs.content, display: cs.display, visibility: cs.visibility, position: cs.position, top: cs.top, left: cs.left, inset: cs.inset,
    transformOrigin: cs.transformOrigin, colorScheme: cs.colorScheme,
  });
  const r = el.getBoundingClientRect();
  return {
    rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
    docScroll: Math.round(scrollY), vw: innerWidth, vh: innerHeight,
    style: pick(getComputedStyle(el)),
    before: pick(getComputedStyle(el, '::before')),
    after: pick(getComputedStyle(el, '::after')),
    hovered: el.matches(':hover'), focused: document.activeElement === el, focusVisible: el.matches(':focus-visible'),
  };
}

export function scrollElementIntoCenter(id) {
  const el = document.querySelector(`[data-xray-hover="${id}"]`);
  if (!el) return null;
  el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
  const r = el.getBoundingClientRect();
  return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), scrollY: Math.round(scrollY) };
}

// Scroll the target into a position where the pointer can actually reach it, then wait for the page
// to settle (sticky heroes, accordions and scroll-reveals move after an instant jump).
// Prefers no scrolling at all when the element is already visible and hit-testable.
export async function prepareHoverTarget(id) {
  const el = document.querySelector(`[data-xray-hover="${id}"]`);
  if (!el) return null;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const frames = async () => { await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); await wait(90); };
  const pointFor = (r) => {
    const x = Math.min(innerWidth - 3, Math.max(3, r.left + r.width / 2));
    const top = Math.max(r.top, 0), bot = Math.min(r.bottom, innerHeight);
    const y = bot - top > 20 ? Math.min(innerHeight - 3, Math.max(3, (top + bot) / 2)) : Math.min(innerHeight - 3, Math.max(3, r.top + r.height / 2));
    return { x, y };
  };
  const hitAt = () => {
    const p = pointFor(el.getBoundingClientRect());
    const top = document.elementFromPoint(p.x, p.y);
    return !!top && (top === el || el.contains(top) || top.contains(el));
  };
  const visibleEnough = () => {
    const r = el.getBoundingClientRect();
    const visH = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
    const visW = Math.min(r.right, innerWidth) - Math.max(r.left, 0);
    return visH >= Math.min(r.height, 36) * 0.8 && visW >= Math.min(r.width, 36) * 0.8;
  };
  if (!(hitAt() && visibleEnough())) {
    const r0 = el.getBoundingClientRect();
    const absTop = r0.top + scrollY;
    const H = innerHeight;
    const maxY = Math.max(0, document.documentElement.scrollHeight - H);
    const targets = [0, Math.round(absTop + r0.height / 2 - H / 2), Math.round(absTop - H * 0.3), Math.round(absTop - H * 0.62), Math.round(absTop - 90)];
    for (const ty of targets) {
      window.scrollTo({ top: Math.max(0, Math.min(maxY, ty)), left: 0, behavior: 'instant' });
      await frames();
      if (hitAt() && visibleEnough()) break;
    }
    if (!(hitAt() && visibleEnough())) {
      el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
      await frames();
    }
  }
  const r = el.getBoundingClientRect();
  return { x: r.x, y: r.y, w: r.width, h: r.height, vw: innerWidth, vh: innerHeight, scrollY: Math.round(scrollY), hit: hitAt(), visible: visibleEnough(), point: pointFor(r) };
}

// Focus via real keyboard Tab traversal from the top so :focus-visible matches.
export function focusByKeyboard(id, maxTabs = 40) {
  return (async () => {
    const el = document.querySelector(`[data-xray-hover="${id}"]`);
    if (!el) return { ok: false, reason: 'missing' };
    document.documentElement.focus?.();
    if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
    return { ok: true };
  })();
}

// ───────────────────────────────────────────────────────── SCROLL TRACKING
export function markScrollTracked(limit = 44) {
  const X = window.__xray;
  for (const old of document.querySelectorAll('[data-xray-track]')) old.removeAttribute('data-xray-track');
  const els = [...document.querySelectorAll('body *')].slice(0, 9000);
  const cands = [];
  let order = 0;
  for (const el of els) {
    const tag = el.tagName.toLowerCase();
    if (['script', 'style', 'noscript', 'template', 'link', 'meta', 'path', 'circle', 'rect', 'line', 'polygon', 'polyline', 'stop', 'defs', 'clippath', 'g', 'symbol', 'use', 'br', 'source'].includes(tag)) continue;
    const cs = getComputedStyle(el);
    if (cs.display === 'none') continue;
    const reasons = [];
    if (cs.transform !== 'none') reasons.push('transform');
    if (cs.opacity !== '1') reasons.push('opacity');
    if (cs.filter !== 'none') reasons.push('filter');
    if (cs.clipPath !== 'none') reasons.push('clip-path');
    if (cs.willChange !== 'auto' && /transform|opacity|filter|clip/.test(cs.willChange)) reasons.push('will-change:' + cs.willChange);
    if (cs.transitionProperty !== 'none' && /transform|opacity|filter|clip/.test(cs.transitionProperty) && !/^0s(, 0s)*$/.test(cs.transitionDuration)) reasons.push('transition');
    if (cs.animationName !== 'none') reasons.push('animation');
    if (cs.position === 'sticky' || cs.position === 'fixed') reasons.push(cs.position);
    if (['canvas', 'video'].includes(tag)) reasons.push(tag);
    if (/parallax|reveal|fade|slide|zoom|stagger|animate/i.test(typeof el.className === 'string' ? el.className : '')) reasons.push('class-hint');
    if (tag === 'img' && cs.objectPosition && cs.objectPosition !== '50% 50%') reasons.push('object-position');
    if (!reasons.length) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    if (r.width * r.height > innerWidth * innerHeight * 6) continue; // skip page wrappers
    let score = reasons.length * 2 + (r.width * r.height > 8000 ? 1 : 0) + (cs.willChange !== 'auto' ? 2 : 0) + (cs.position === 'sticky' ? 4 : 0);
    if (reasons.length === 1 && reasons[0] === 'opacity') score -= 1;
    cands.push({ el, score, reasons, order: order++, r });
  }
  cands.sort((a, b) => b.score - a.score || a.order - b.order);
  const chosen = cands.slice(0, limit);
  const out = chosen.map((c, k) => {
    c.el.setAttribute('data-xray-track', String(k));
    const cs = getComputedStyle(c.el);
    return { k, selector: X.sel(c.el), path: X.path(c.el), text: X.text(c.el).slice(0, 40), reasons: c.reasons, position: cs.position, section: X.sectionOf(c.el), w: Math.round(c.r.width), h: Math.round(c.r.height), candidates: cands.length };
  });
  return { candidates: cands.length, tracked: out };
}

export function measureScrollTracked() {
  const X = window.__xray;
  const out = { y: Math.round(scrollY), items: [] };
  for (const el of document.querySelectorAll('[data-xray-track]')) {
    const k = +el.getAttribute('data-xray-track');
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    out.items.push({ k, transform: cs.transform, opacity: cs.opacity, clipPath: cs.clipPath === 'none' ? 'none' : cs.clipPath.slice(0, 80), filter: cs.filter === 'none' ? 'none' : cs.filter.slice(0, 70), top: Math.round(r.top * 10) / 10, docTop: Math.round((r.top + scrollY) * 10) / 10, left: Math.round(r.left), rectH: Math.round(r.height), position: cs.position });
  }
  return out;
}

// Video currentTime sampler (scrub hint)
export function sampleVideos() {
  return [...document.querySelectorAll('video')].map((v, i) => ({ i, t: v.currentTime, paused: v.paused, readyState: v.readyState }));
}

// Scroll helper that bypasses CSS smooth-scroll for deterministic sampling
export function jumpTo(y) {
  window.scrollTo({ top: y, left: 0, behavior: 'instant' });
  return Math.round(window.scrollY);
}
