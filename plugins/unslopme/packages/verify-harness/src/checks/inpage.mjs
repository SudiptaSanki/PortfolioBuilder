/**
 * Probes that run inside the page.
 *
 * Every function here is self-contained (no imports, no outer references) so it
 * can be serialised with `Function.prototype.toString` and evaluated in both
 * Playwright and Puppeteer with the same expression string.
 */

/** Build the expression string passed to `page.evaluate`. */
export function callExpression(fn, arg) {
  return `(async () => { const __fn = ${fn.toString()}; return await __fn(${
    arg === undefined ? 'undefined' : JSON.stringify(arg)
  }); })()`;
}

/* ------------------------------------------------------------------ basics */

export function metricsProbe() {
  const doc = document.documentElement;
  const body = document.body;
  return {
    innerWidth: window.innerWidth,
    innerHeight: window.innerHeight,
    clientWidth: doc.clientWidth,
    docScrollWidth: doc.scrollWidth,
    bodyScrollWidth: body ? body.scrollWidth : 0,
    docScrollHeight: doc.scrollHeight,
    url: location.href,
    title: document.title,
    lang: (doc.getAttribute('lang') || '').trim(),
    readyState: document.readyState
  };
}

/* -------------------------------------------------------- horizontal overflow */

export function overflowProbe(args) {
  const limit = (args && args.limit) || 8;
  const vw = window.innerWidth;
  const doc = document.documentElement;
  const body = document.body;
  const docWidth = doc.scrollWidth;

  function css(el) {
    if (!el || el.nodeType !== 1) return '';
    const parts = [];
    let node = el;
    let depth = 0;
    while (node && node.nodeType === 1 && depth < 4) {
      if (node.id && /^[A-Za-z][\w-]*$/.test(node.id)) {
        parts.unshift('#' + node.id);
        break;
      }
      let part = node.tagName.toLowerCase();
      const cls = (node.getAttribute('class') || '')
        .trim()
        .split(/\s+/)
        .filter((c) => /^[A-Za-z_-][\w-]*$/.test(c))
        .slice(0, 2);
      if (cls.length) part += '.' + cls.join('.');
      const parent = node.parentElement;
      if (parent) {
        const same = Array.prototype.filter.call(parent.children, (c) => c.tagName === node.tagName);
        if (same.length > 1) part += ':nth-of-type(' + (same.indexOf(node) + 1) + ')';
      }
      parts.unshift(part);
      node = node.parentElement;
      depth += 1;
    }
    return parts.join(' > ');
  }

  function clippedByAncestor(el) {
    let node = el.parentElement;
    let depth = 0;
    while (node && depth < 8) {
      const cs = getComputedStyle(node);
      if (cs.overflowX === 'hidden' || cs.overflowX === 'clip') return true;
      if (cs.overflowX === 'auto' || cs.overflowX === 'scroll') return true;
      node = node.parentElement;
      depth += 1;
    }
    return false;
  }

  const found = [];
  const all = document.querySelectorAll('body *');
  for (let i = 0; i < all.length; i += 1) {
    const el = all[i];
    const tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'LINK' || tag === 'META' || tag === 'NOSCRIPT' || tag === 'TEMPLATE') continue;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    const overRight = r.right - vw;
    const overLeft = -r.left;
    const over = Math.round(Math.max(overRight, overLeft, 0));
    if (over <= 1) continue;
    if (clippedByAncestor(el)) continue;
    found.push({
      selector: css(el),
      over,
      left: Math.round(r.left),
      right: Math.round(r.right),
      width: Math.round(r.width),
      text: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 48)
    });
    if (found.length >= 60) break;
  }
  found.sort((a, b) => b.over - a.over);
  return {
    viewportWidth: vw,
    docScrollWidth: docWidth,
    bodyScrollWidth: body ? body.scrollWidth : 0,
    overflow: Math.max(0, docWidth - vw),
    totalOffenders: found.length,
    offenders: found.slice(0, limit)
  };
}

/* -------------------------------------------------------------- media audit */

export function mediaProbe(args) {
  const limit = (args && args.limit) || 10;

  function css(el) {
    if (!el || el.nodeType !== 1) return '';
    const parts = [];
    let node = el;
    let depth = 0;
    while (node && node.nodeType === 1 && depth < 4) {
      if (node.id && /^[A-Za-z][\w-]*$/.test(node.id)) {
        parts.unshift('#' + node.id);
        break;
      }
      let part = node.tagName.toLowerCase();
      const cls = (node.getAttribute('class') || '')
        .trim()
        .split(/\s+/)
        .filter((c) => /^[A-Za-z_-][\w-]*$/.test(c))
        .slice(0, 2);
      if (cls.length) part += '.' + cls.join('.');
      parts.unshift(part);
      node = node.parentElement;
      depth += 1;
    }
    return parts.join(' > ');
  }

  const images = [];
  const broken = [];
  const pending = [];
  for (let i = 0; i < document.images.length; i += 1) {
    const img = document.images[i];
    const cs = getComputedStyle(img);
    const r = img.getBoundingClientRect();
    const visible = cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 1 && r.height > 1;
    const status = !img.complete ? 'pending' : img.naturalWidth > 0 ? 'ok' : 'broken';
    const entry = {
      src: String(img.currentSrc || img.src || '').slice(0, 160),
      status,
      complete: !!img.complete,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
      alt: img.getAttribute('alt'),
      visible,
      selector: css(img)
    };
    images.push(entry);
    if (status === 'broken' && visible) broken.push(entry);
    if (status === 'pending' && visible) pending.push(entry);
  }

  const emptySvgs = [];
  const svgs = document.querySelectorAll('svg');
  for (let i = 0; i < svgs.length; i += 1) {
    const svg = svgs[i];
    const cs = getComputedStyle(svg);
    const r = svg.getBoundingClientRect();
    const visible = cs.display !== 'none' && cs.visibility !== 'hidden' && (r.width > 1 || r.height > 1);
    if (!visible) continue;
    const geometry = svg.querySelector('path, circle, rect, line, polyline, polygon, ellipse, image, text, use, foreignObject');
    const text = (svg.textContent || '').trim();
    if (!geometry && !text) {
      emptySvgs.push({
        selector: css(svg),
        width: Math.round(r.width),
        height: Math.round(r.height),
        role: svg.getAttribute('role') || '',
        label: svg.getAttribute('aria-label') || ''
      });
      if (emptySvgs.length >= limit) break;
    }
  }

  return {
    images,
    brokenImages: broken.slice(0, limit),
    pendingImages: pending.slice(0, limit),
    imageCount: document.images.length,
    svgCount: svgs.length,
    emptySvgs
  };
}

/* ----------------------------------------------------------- contrast audit */

export function contrastProbe(args) {
  const limit = (args && args.limit) || 8;

  function css(el) {
    if (!el || el.nodeType !== 1) return '';
    const parts = [];
    let node = el;
    let depth = 0;
    while (node && node.nodeType === 1 && depth < 4) {
      if (node.id && /^[A-Za-z][\w-]*$/.test(node.id)) {
        parts.unshift('#' + node.id);
        break;
      }
      let part = node.tagName.toLowerCase();
      const cls = (node.getAttribute('class') || '')
        .trim()
        .split(/\s+/)
        .filter((c) => /^[A-Za-z_-][\w-]*$/.test(c))
        .slice(0, 2);
      if (cls.length) part += '.' + cls.join('.');
      parts.unshift(part);
      node = node.parentElement;
      depth += 1;
    }
    return parts.join(' > ');
  }

  const parse = (str) => {
    const m = String(str || '').match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const parts = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
    if (parts.length < 3 || parts.some((n) => Number.isNaN(n))) return null;
    return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
  };
  const blend = (fg, bg) => ({
    r: fg.r * fg.a + bg.r * (1 - fg.a),
    g: fg.g * fg.a + bg.g * (1 - fg.a),
    b: fg.b * fg.a + bg.b * (1 - fg.a),
    a: 1
  });
  const luminance = (c) => {
    const f = (v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  };
  const ratioOf = (a, b) => {
    const l1 = luminance(a);
    const l2 = luminance(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  };
  const effectiveBackground = (el) => {
    let node = el;
    let acc = null;
    let steps = 0;
    let hasImage = false;
    while (node && steps < 14) {
      const cs = getComputedStyle(node);
      if (cs.backgroundImage && cs.backgroundImage !== 'none') hasImage = true;
      const c = parse(cs.backgroundColor);
      if (c && c.a > 0.004) {
        acc = acc ? blend(acc, c) : c;
        if (c.a >= 0.995) return { color: acc, hasImage };
      }
      node = node.parentElement;
      steps += 1;
    }
    if (!acc) acc = { r: 255, g: 255, b: 255, a: 1 };
    else if (acc.a < 1) acc = blend(acc, { r: 255, g: 255, b: 255, a: 1 });
    return { color: acc, hasImage };
  };

  const violations = [];
  let checked = 0;
  let skipped = 0;
  const elements = document.querySelectorAll('body *');
  for (let i = 0; i < elements.length; i += 1) {
    const el = elements[i];
    const tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'SVG' || tag === 'PATH' || tag === 'NOSCRIPT') continue;
    let hasOwnText = false;
    for (let n = 0; n < el.childNodes.length; n += 1) {
      const node = el.childNodes[n];
      if (node.nodeType === 3 && node.nodeValue && node.nodeValue.trim()) {
        hasOwnText = true;
        break;
      }
    }
    if (!hasOwnText) continue;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    const fontSize = parseFloat(cs.fontSize) || 0;
    if (fontSize < 1) continue;
    let opacity = 1;
    let node = el;
    let depth = 0;
    while (node && depth < 6) {
      opacity *= parseFloat(getComputedStyle(node).opacity);
      node = node.parentElement;
      depth += 1;
    }
    if (opacity < 0.5) continue;
    if (el.closest('[aria-hidden="true"]')) continue;
    const fill = cs.webkitTextFillColor || '';
    if (fill && /rgba\(0, 0, 0, 0\)/.test(fill)) {
      skipped += 1;
      continue;
    }
    const bg = effectiveBackground(el);
    if (bg.hasImage) {
      skipped += 1;
      continue;
    }
    let fg = parse(cs.color);
    if (!fg) {
      skipped += 1;
      continue;
    }
    if (fg.a < 1) fg = blend(fg, bg.color);
    checked += 1;
    const weight = parseInt(cs.fontWeight, 10) || 400;
    const large = fontSize >= 24 || (fontSize >= 18.66 && weight >= 700);
    const required = large ? 3 : 4.5;
    const ratio = ratioOf(fg, bg.color);
    if (ratio < required - 0.02) {
      violations.push({
        selector: css(el),
        text: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60),
        fontSize: Math.round(fontSize * 10) / 10,
        fontWeight: weight,
        foreground: 'rgb(' + Math.round(fg.r) + ', ' + Math.round(fg.g) + ', ' + Math.round(fg.b) + ')',
        background: 'rgb(' + Math.round(bg.color.r) + ', ' + Math.round(bg.color.g) + ', ' + Math.round(bg.color.b) + ')',
        ratio: Math.round(ratio * 100) / 100,
        required
      });
    }
  }
  violations.sort((a, b) => a.ratio - b.ratio);
  return {
    checked,
    skipped,
    totalViolations: violations.length,
    violations: violations.slice(0, limit)
  };
}

/* ------------------------------------------------------ structure / headings */

export function structureProbe() {
  const headings = [];
  const nodes = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
  for (let i = 0; i < nodes.length; i += 1) {
    const h = nodes[i];
    const cs = getComputedStyle(h);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    headings.push({
      level: Number(h.tagName.charAt(1)),
      text: (h.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 70)
    });
  }
  const count = (selector) => document.querySelectorAll(selector).length;
  return {
    title: (document.title || '').trim(),
    lang: (document.documentElement.getAttribute('lang') || '').trim(),
    h1Count: headings.filter((h) => h.level === 1).length,
    headings,
    landmarks: {
      main: count('main, [role="main"]'),
      nav: count('nav, [role="navigation"]'),
      header: count('header, [role="banner"]'),
      footer: count('footer, [role="contentinfo"]')
    }
  };
}

/* ------------------------------------------------------------ motion / reduce */

export function motionProbe() {
  const matches = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function css(el) {
    if (!el || el.nodeType !== 1) return '';
    let part = el.tagName.toLowerCase();
    if (el.id && /^[A-Za-z][\w-]*$/.test(el.id)) return '#' + el.id;
    const cls = (el.getAttribute('class') || '')
      .trim()
      .split(/\s+/)
      .filter((c) => /^[A-Za-z_-][\w-]*$/.test(c))
      .slice(0, 2);
    if (cls.length) part += '.' + cls.join('.');
    return part;
  }

  const samples = [];
  const animations = document.getAnimations ? document.getAnimations() : [];
  for (let i = 0; i < animations.length; i += 1) {
    const a = animations[i];
    let state = 'running';
    try {
      state = a.playState;
    } catch {
      /* ignore */
    }
    const target = a.effect && a.effect.target ? a.effect.target : null;
    if (state !== 'running') continue;
    samples.push({
      selector: target ? css(target) : '',
      name: String(a.animationName || (a.transitionProperty ? 'transition:' + a.transitionProperty : 'animation')),
      duration: a.effect && a.effect.getTiming ? Math.round(a.effect.getTiming().duration) : null
    });
    if (samples.length >= 12) break;
  }
  const stillAnimating = samples.length > 0 && matches;
  return {
    matches,
    totalAnimations: animations.length,
    runningCount: samples.length,
    samples,
    stillAnimating
  };
}

/* ----------------------------------------------------------- keyboard / focus */

export function activeElementProbe() {
  const el = document.activeElement;
  if (!el || el === document.body || el === document.documentElement) {
    return { empty: true, tag: el ? el.tagName.toLowerCase() : 'none' };
  }
  const cs = getComputedStyle(el);
  const r = el.getBoundingClientRect();
  let focusVisible = false;
  try {
    focusVisible = el.matches(':focus-visible');
  } catch {
    focusVisible = false;
  }
  const outlineWidth = parseFloat(cs.outlineWidth) || 0;
  const hasOutline = outlineWidth > 0 && cs.outlineStyle !== 'none';
  const hasShadow = !!cs.boxShadow && cs.boxShadow !== 'none';
  const label =
    el.getAttribute('aria-label') ||
    (el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 48) ||
    el.getAttribute('name') ||
    el.getAttribute('type') ||
    '';
  return {
    empty: false,
    tag: el.tagName.toLowerCase(),
    id: el.id || '',
    role: el.getAttribute('role') || '',
    label,
    focusVisible,
    outlineWidth,
    outlineStyle: cs.outlineStyle,
    boxShadow: hasShadow,
    visibleIndicator: !!(focusVisible && (hasOutline || hasShadow)),
    inViewport: r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < window.innerHeight,
    signature: (() => {
      if (!el.hasAttribute('data-unslopme-focus')) {
        window.__unslopmeFocusSeq = (window.__unslopmeFocusSeq || 0) + 1;
        el.setAttribute('data-unslopme-focus', String(window.__unslopmeFocusSeq));
      }
      return el.tagName + '#' + el.getAttribute('data-unslopme-focus');
    })()
  };
}

/* -------------------------------------------------------------- interaction */

export function discoverProbe(args) {
  const max = (args && args.max) || 40;
  const pageOrigin = location.origin;

  function css(el) {
    if (!el || el.nodeType !== 1) return '';
    const parts = [];
    let node = el;
    let depth = 0;
    while (node && node.nodeType === 1 && depth < 4) {
      if (node.id && /^[A-Za-z][\w-]*$/.test(node.id)) {
        parts.unshift('#' + node.id);
        break;
      }
      let part = node.tagName.toLowerCase();
      const cls = (node.getAttribute('class') || '')
        .trim()
        .split(/\s+/)
        .filter((c) => /^[A-Za-z_-][\w-]*$/.test(c))
        .slice(0, 2);
      if (cls.length) part += '.' + cls.join('.');
      const parent = node.parentElement;
      if (parent) {
        const same = Array.prototype.filter.call(parent.children, (c) => c.tagName === node.tagName);
        if (same.length > 1) part += ':nth-of-type(' + (same.indexOf(node) + 1) + ')';
      }
      parts.unshift(part);
      node = node.parentElement;
      depth += 1;
    }
    return parts.join(' > ');
  }

  const selector =
    'button, [role="button"], [role="tab"], [role="menuitem"], [role="switch"], [role="checkbox"], [role="radio"], [role="slider"], [aria-expanded], [aria-haspopup], summary, input[type="range"], input[type="checkbox"], input[type="radio"], a[href]';

  const priority = {
    button: 0,
    disclosure: 0,
    tab: 1,
    toggle: 2,
    slider: 3,
    link: 4
  };

  const seen = new Set();
  const out = [];
  const skipped = { hidden: 0, disabled: 0, external: 0, submit: 0, download: 0, mailto: 0, destructive: 0 };
  const allowDestructive = !!(args && args.allowDestructive);
  const destructive = /\b(delete|remove|erase|destroy|wipe|pay|payment|purchase|checkout|buy now|place order|subscribe|unsubscribe|refund|transfer|withdraw|publish|deactivate|sign out|log out|reset password)\b/i;

  const nodes = document.querySelectorAll(selector);
  for (let i = 0; i < nodes.length; i += 1) {
    const el = nodes[i];
    if (seen.has(el)) continue;
    seen.add(el);
    if (el.disabled || el.getAttribute('aria-disabled') === 'true') {
      skipped.disabled += 1;
      continue;
    }
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0 || r.width < 2 || r.height < 2) {
      skipped.hidden += 1;
      continue;
    }
    if (el.closest('[inert]')) {
      skipped.hidden += 1;
      continue;
    }
    const tag = el.tagName.toLowerCase();
    const role = (el.getAttribute('role') || '').toLowerCase();
    const type = (el.getAttribute('type') || '').toLowerCase();
    let kind = 'button';
    let skipReason = '';

    if (tag === 'a') {
      const hrefAttr = el.getAttribute('href') || '';
      const href = el.href || '';
      if (hrefAttr.startsWith('mailto:') || hrefAttr.startsWith('tel:')) {
        skipped.mailto += 1;
        continue;
      }
      if (el.hasAttribute('download')) {
        skipped.download += 1;
        continue;
      }
      if (href && href !== '#' && !href.startsWith('#') && !href.startsWith(pageOrigin)) {
        try {
          const parsed = new URL(href);
          if (parsed.origin !== pageOrigin) {
            skipped.external += 1;
            continue;
          }
        } catch {
          skipped.external += 1;
          continue;
        }
      }
      kind = 'link';
    } else if (tag === 'input' && (type === 'checkbox' || type === 'radio')) {
      kind = 'toggle';
    } else if (tag === 'input' && type === 'range') {
      kind = 'slider';
    } else if (role === 'tab') {
      kind = 'tab';
    } else if (role === 'slider') {
      kind = 'slider';
    } else if (role === 'switch' || role === 'checkbox' || role === 'radio') {
      kind = 'toggle';
    } else if (el.hasAttribute('aria-expanded') || el.hasAttribute('aria-haspopup')) {
      kind = 'disclosure';
    }

    // Never click submit controls: they can send data or change server state.
    const form = el.closest('form');
    if (form && (type === 'submit' || (tag === 'button' && (!el.getAttribute('type') || el.getAttribute('type') === 'submit')))) {
      skipped.submit += 1;
      continue;
    }

    const label =
      el.getAttribute('aria-label') ||
      el.getAttribute('title') ||
      (el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 60) ||
      el.value ||
      (el.getAttribute('name') || '') ||
      tag;

    // Never press destructive-looking controls (delete, pay, unsubscribe…)
    // unless the caller opts in. A verification run must not spend data.
    if (!allowDestructive && destructive.test(String(label))) {
      skipped.destructive += 1;
      continue;
    }

    // A link pointing at the page it is already on cannot change anything.
    let selfLink = false;
    if (tag === 'a') {
      const hrefAttr = el.getAttribute('href') || '';
      if (!hrefAttr.includes('#')) {
        const normalize = (value) => {
          try {
            return new URL(value, location.href).href.replace(/\/+$/, '');
          } catch {
            return value;
          }
        };
        selfLink = normalize(hrefAttr || el.href) === normalize(location.href);
      }
    }

    out.push({
      kind,
      tag,
      role,
      label,
      selector: css(el),
      index: 0,
      selected: el.getAttribute('aria-selected') === 'true',
      expanded: el.getAttribute('aria-expanded'),
      selfLink
    });
  }

  // Stable index among matches of the same selector.
  const bySelector = new Map();
  for (const item of out) {
    const n = bySelector.get(item.selector) || 0;
    item.index = n;
    bySelector.set(item.selector, n + 1);
  }

  out.sort((a, b) => (priority[a.kind] ?? 9) - (priority[b.kind] ?? 9));
  return { candidates: out.slice(0, max), total: out.length, skipped };
}

export function interactionProbe(args) {
  const phase = args.phase;
  const selector = args.selector;
  const index = args.index || 0;

  function css(el) {
    if (!el || el.nodeType !== 1) return '';
    const parts = [];
    let node = el;
    let depth = 0;
    while (node && node.nodeType === 1 && depth < 4) {
      if (node.id && /^[A-Za-z][\w-]*$/.test(node.id)) {
        parts.unshift('#' + node.id);
        break;
      }
      let part = node.tagName.toLowerCase();
      const cls = (node.getAttribute('class') || '')
        .trim()
        .split(/\s+/)
        .filter((c) => /^[A-Za-z_-][\w-]*$/.test(c))
        .slice(0, 2);
      if (cls.length) part += '.' + cls.join('.');
      parts.unshift(part);
      node = node.parentElement;
      depth += 1;
    }
    return parts.join(' > ');
  }

  function overlays() {
    const sels = [
      'dialog[open]',
      '[role="dialog"]',
      '[role="alertdialog"]',
      '[role="menu"]',
      '[role="listbox"]',
      '[aria-modal="true"]',
      '.modal',
      '.drawer',
      '.offcanvas',
      '.menu-panel',
      '[data-state="open"]'
    ];
    const seenEls = [];
    const result = [];
    for (const sel of sels) {
      let list = [];
      try {
        list = document.querySelectorAll(sel);
      } catch {
        list = [];
      }
      for (let i = 0; i < list.length; i += 1) {
        const el = list[i];
        if (seenEls.indexOf(el) !== -1) continue;
        seenEls.push(el);
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) continue;
        const r = el.getBoundingClientRect();
        if (r.width < 8 || r.height < 8) continue;
        const role = (el.getAttribute('role') || '').toLowerCase();
        const isDialog = el.tagName.toLowerCase() === 'dialog' || role === 'dialog' || role === 'alertdialog' || el.getAttribute('aria-modal') === 'true';
        result.push({
          kind: isDialog ? 'dialog' : 'menu',
          tag: el.tagName.toLowerCase(),
          role,
          cls: String(el.getAttribute('class') || '').slice(0, 60),
          selector: css(el)
        });
      }
    }
    return result;
  }

  function state(el) {
    const out = {};
    if (!el) return out;
    const attrs = ['aria-expanded', 'aria-selected', 'aria-pressed', 'aria-checked', 'aria-valuenow', 'open', 'hidden', 'data-state'];
    for (const name of attrs) {
      if (el.hasAttribute && el.hasAttribute(name)) out[name] = el.getAttribute(name);
    }
    if ('value' in el && el.value !== undefined) out.value = String(el.value);
    return out;
  }

  const els = document.querySelectorAll(selector);
  const el = els[Math.min(index, Math.max(els.length - 1, 0))] || null;

  if (phase === 'after') {
    const rec = window.__unslopmeRec || { count: 0, meaningful: 0, samples: [] };
    return {
      found: !!el,
      url: location.href,
      scrollY: window.scrollY,
      recCount: rec.count,
      recMeaningful: rec.meaningful,
      samples: rec.samples || [],
      opens: (window.__unslopme && window.__unslopme.opens) || 0,
      lastOpen: (window.__unslopme && window.__unslopme.lastOpen) || '',
      state: state(el),
      overlays: overlays()
    };
  }

  if (!el) return { found: false };

  if (window.__unslopmeMO) {
    try {
      window.__unslopmeMO.disconnect();
    } catch {
      /* ignore */
    }
  }
  window.__unslopmeRec = { count: 0, meaningful: 0, samples: [] };
  const target = el;
  const observer = new MutationObserver((records) => {
    for (const rec of records) {
      const t = rec.target;
      const tag = t && t.tagName ? t.tagName : '';
      if (tag === 'STYLE' || tag === 'SCRIPT' || tag === 'LINK') continue;
      window.__unslopmeRec.count += 1;
      let meaningful = false;
      if (rec.type === 'childList') {
        if ((rec.addedNodes && rec.addedNodes.length) || (rec.removedNodes && rec.removedNodes.length)) meaningful = true;
      } else if (rec.type === 'attributes') {
        const attr = rec.attributeName;
        if (attr === 'class' || attr === 'style') {
          const self = target === t || target.contains(t);
          if (!self) meaningful = true;
        } else {
          meaningful = true;
        }
      }
      if (meaningful) {
        window.__unslopmeRec.meaningful += 1;
        if (window.__unslopmeRec.samples.length < 6) {
          window.__unslopmeRec.samples.push({
            type: rec.type,
            attr: rec.attributeName || '',
            tag,
            cls: t && t.getAttribute ? String(t.getAttribute('class') || '').slice(0, 48) : ''
          });
        }
      }
    }
  });
  observer.observe(document.documentElement, { subtree: true, childList: true, attributes: true });
  window.__unslopmeMO = observer;
  window.__unslopme = window.__unslopme || { opens: 0, lastOpen: '', lastDialog: '' };
  window.__unslopme.opens = 0;
  window.__unslopme.lastOpen = '';

  // behavior:'instant' wins over CSS scroll-behavior:smooth so the element is
  // actually in the viewport by the time we measure and click it.
  el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
  void el.offsetWidth;
  const r = el.getBoundingClientRect();
  const cx = Math.round(Math.min(Math.max(r.left + r.width / 2, 1), window.innerWidth - 2));
  const cy = Math.round(Math.min(Math.max(r.top + r.height / 2, 1), window.innerHeight - 2));
  let hit = null;
  try {
    hit = document.elementFromPoint(cx, cy);
  } catch {
    hit = null;
  }
  const obstructed = hit !== null && !(hit === el || el.contains(hit));
  return {
    found: true,
    url: location.href,
    scrollY: window.scrollY,
    cx,
    cy,
    width: Math.round(r.width),
    height: Math.round(r.height),
    obstructed,
    hit: obstructed ? (hit ? hit.tagName.toLowerCase() + (hit.getAttribute('class') ? '.' + String(hit.getAttribute('class')).trim().split(/\s+/).slice(0, 2).join('.') : '') : 'none') : '',
    value: 'value' in el && el.value !== undefined ? String(el.value) : null,
    min: el.getAttribute ? el.getAttribute('min') : null,
    max: el.getAttribute ? el.getAttribute('max') : null,
    state: state(el),
    overlays: overlays()
  };
}

export function overlayProbe() {
  // Must produce the same selector strings as interactionProbe so overlays can
  // be matched before and after the Escape key press.
  function css(el) {
    if (!el || el.nodeType !== 1) return '';
    const parts = [];
    let node = el;
    let depth = 0;
    while (node && node.nodeType === 1 && depth < 4) {
      if (node.id && /^[A-Za-z][\w-]*$/.test(node.id)) {
        parts.unshift('#' + node.id);
        break;
      }
      let part = node.tagName.toLowerCase();
      const cls = (node.getAttribute('class') || '')
        .trim()
        .split(/\s+/)
        .filter((c) => /^[A-Za-z_-][\w-]*$/.test(c))
        .slice(0, 2);
      if (cls.length) part += '.' + cls.join('.');
      const parent = node.parentElement;
      if (parent) {
        const same = Array.prototype.filter.call(parent.children, (c) => c.tagName === node.tagName);
        if (same.length > 1) part += ':nth-of-type(' + (same.indexOf(node) + 1) + ')';
      }
      parts.unshift(part);
      node = node.parentElement;
      depth += 1;
    }
    return parts.join(' > ');
  }
  const sels = ['dialog[open]', '[role="dialog"]', '[role="alertdialog"]', '[role="menu"]', '[role="listbox"]', '[aria-modal="true"]', '.modal', '.drawer', '.offcanvas', '.menu-panel', '[data-state="open"]'];
  const seenEls = [];
  const result = [];
  for (const sel of sels) {
    let list = [];
    try {
      list = document.querySelectorAll(sel);
    } catch {
      list = [];
    }
    for (let i = 0; i < list.length; i += 1) {
      const el = list[i];
      if (seenEls.indexOf(el) !== -1) continue;
      seenEls.push(el);
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 8 || r.height < 8) continue;
      const role = (el.getAttribute('role') || '').toLowerCase();
      const isDialog = el.tagName.toLowerCase() === 'dialog' || role === 'dialog' || role === 'alertdialog' || el.getAttribute('aria-modal') === 'true';
      result.push({ kind: isDialog ? 'dialog' : 'menu', tag: el.tagName.toLowerCase(), role, selector: css(el) });
    }
  }
  return result;
}

/* ------------------------------------------------------------ clipped pills */

export function clippedProbe(args) {
  const limit = (args && args.limit) || 8;

  function css(el) {
    if (!el || el.nodeType !== 1) return '';
    const parts = [];
    let node = el;
    let depth = 0;
    while (node && node.nodeType === 1 && depth < 4) {
      if (node.id && /^[A-Za-z][\w-]*$/.test(node.id)) {
        parts.unshift('#' + node.id);
        break;
      }
      let part = node.tagName.toLowerCase();
      const cls = (node.getAttribute('class') || '')
        .trim()
        .split(/\s+/)
        .filter((c) => /^[A-Za-z_-][\w-]*$/.test(c))
        .slice(0, 2);
      if (cls.length) part += '.' + cls.join('.');
      parts.unshift(part);
      node = node.parentElement;
      depth += 1;
    }
    return parts.join(' > ');
  }

  const selector =
    'button, [role="button"], [role="tab"], [role="switch"], a[href], summary, input[type="button"], .pill, .chip, .tag, [class*="pill"], [class*="chip"], [class*="btn"]';
  const found = [];
  const seen = [];
  const nodes = document.querySelectorAll(selector);
  for (let i = 0; i < nodes.length; i += 1) {
    const el = nodes[i];
    if (seen.indexOf(el) !== -1) continue;
    seen.push(el);
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if (cs.display === 'none' || cs.visibility === 'hidden' || r.width < 2 || r.height < 2) continue;
    const text = (el.textContent || '').trim().replace(/\s+/g, ' ');
    if (!text) continue;
    const clipX = cs.overflowX === 'hidden' || cs.overflowX === 'clip';
    const clipY = cs.overflowY === 'hidden' || cs.overflowY === 'clip';
    const overflowX = el.scrollWidth - el.clientWidth;
    const overflowY = el.scrollHeight - el.clientHeight;
    if (!(clipX && overflowX > 1) && !(clipY && overflowY > 1)) continue;
    found.push({
      selector: css(el),
      label: (el.getAttribute('aria-label') || text).slice(0, 60),
      axis: clipX && overflowX > 1 ? 'horizontal' : 'vertical',
      overflow: Math.round((clipX && overflowX > 1 ? overflowX : overflowY) * 10) / 10,
      clientWidth: Math.round(el.clientWidth),
      scrollWidth: Math.round(el.scrollWidth),
      clientHeight: Math.round(el.clientHeight),
      scrollHeight: Math.round(el.scrollHeight),
      ellipsis: cs.textOverflow === 'ellipsis' && clipX && overflowX > 1,
      whiteSpace: cs.whiteSpace
    });
    if (found.length >= limit) break;
  }
  return { total: found.length, items: found };
}

/* ---------------------------------------------------------------- resources */

export function resourceProbe() {
  const entries = [];
  try {
    const list = performance.getEntriesByType('resource') || [];
    for (const entry of list) {
      const status = entry.responseStatus;
      if (typeof status === 'number' && status >= 400) {
        entries.push({ name: entry.name, initiatorType: entry.initiatorType, status });
      }
    }
  } catch {
    /* ignore */
  }
  return { failed: entries.slice(0, 20) };
}


/* ------------------------------------------------------------- hover delta */

export function hoverProbe(args) {
  const max = (args && args.max) || 8;
  const HOVER_PROPS = [
    'transform', 'translate', 'scale', 'rotate', 'background-color', 'background-image',
    'color', 'border-top-color', 'border-bottom-color', 'border-top-width', 'box-shadow',
    'opacity', 'filter', 'backdrop-filter', 'outline-color', 'outline-width',
    'text-decoration-line', 'text-decoration-color', 'letter-spacing', 'clip-path'
  ];
  function selectorOf(el) {
    if (!el || el.nodeType !== 1) return '';
    if (el.id && /^[A-Za-z][\w-]*$/.test(el.id)) return '#' + el.id;
    let part = el.tagName.toLowerCase();
    const cls = (el.getAttribute('class') || '')
      .trim()
      .split(/\s+/)
      .filter((c) => /^[A-Za-z_-][\w-]*$/.test(c))
      .slice(0, 2);
    if (cls.length) part += '.' + cls.join('.');
    if (el.getAttribute('data-unslopme-hover') != null) part += `[hover ${el.getAttribute('data-unslopme-hover')}]`;
    return part;
  }
  function stylesOf(el) {
    const styles = {};
    if (!el || el.nodeType !== 1) return styles;
    const cs = getComputedStyle(el);
    for (const prop of HOVER_PROPS) {
      let value = '';
      try {
        value = cs.getPropertyValue(prop);
      } catch {
        value = '';
      }
      if (value && value !== 'none' && value !== 'normal' && value !== 'auto' && value !== '0px') {
        styles[prop] = value;
      }
    }
    return styles;
  }
  function signatureOf(el) {
    const nodes = [el];
    const child = el.firstElementChild;
    const last = el.lastElementChild;
    const icon = el.querySelector('svg, img, i, span, strong, b');
    for (const node of [child, last, icon]) {
      if (node && !nodes.includes(node)) nodes.push(node);
    }
    return nodes.slice(0, 4).map((node, index) => ({
      part: index === 0 ? 'self' : node.tagName.toLowerCase() + (node.getAttribute('class') ? '.' + node.getAttribute('class').trim().split(/\s+/)[0] : ''),
      styles: stylesOf(node)
    }));
  }

  const viewportHeight = window.innerHeight;
  const all = Array.from(
    document.querySelectorAll(
      'a[href], button, [role="button"], [role="tab"], summary, [class*="card"], [class*="tile"], [data-hover]'
    )
  );

  const candidates = [];
  const seen = new Set();
  for (const el of all) {
    if (candidates.length >= max) break;
    if (seen.has(el)) continue;
    seen.add(el);
    if (el.disabled || el.getAttribute('aria-disabled') === 'true') continue;
    const tag = el.tagName.toLowerCase();
    if (tag === 'a' && el.getAttribute('href') === '#' && !el.getAttribute('role')) continue;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) continue;
    // A class containing "card" also matches layout grids such as `.cards`. Only
    // treat a non-native element as a control when it behaves like one.
    const native = tag === 'a' || tag === 'button' || tag === 'summary' ||
      ['button', 'tab', 'link'].includes(el.getAttribute('role') || '');
    if (!native) {
      const hasTabIndex = el.hasAttribute('tabindex');
      const tabIndex = hasTabIndex ? Number(el.getAttribute('tabindex')) : -1;
      const interactive = cs.cursor === 'pointer' || el.hasAttribute('onclick') ||
        (Number.isFinite(tabIndex) && tabIndex >= 0);
      if (!interactive) continue;
      // `.cards` is a grid, not a card. Require a class token that names a card.
      const cardish = (el.getAttribute('class') || '')
        .split(/\s+/)
        .some((token) => token === 'card' || /(^|[-_])card([-_]|$)/.test(token));
      if (!cardish) continue;
    }
    if (cs.pointerEvents === 'none') continue;
    const rect = el.getBoundingClientRect();
    if (rect.width < 8 || rect.height < 8) continue;
    if (rect.bottom < 0 || rect.top > viewportHeight * 3) continue;
    // Skip a control nested inside another candidate: the outer state covers it.
    if (el.parentElement && el.parentElement.closest('a[href], button, [role="button"], [role="tab"], [class*="card"]')) continue;
    const cx = Math.round(rect.left + rect.width / 2);
    const cy = Math.round(rect.top + rect.height / 2);
    const hit = document.elementFromPoint(Math.min(window.innerWidth - 1, Math.max(0, cx)), Math.min(window.innerHeight - 1, Math.max(0, cy)));
    if (hit && hit !== el && !el.contains(hit)) continue; // covered by an overlay at its own centre
    el.setAttribute('data-unslopme-hover', String(candidates.length));
    candidates.push({
      index: candidates.length,
      tag,
      role: el.getAttribute('role') || '',
      selector: selectorOf(el),
      label:
        (el.getAttribute('aria-label') || el.innerText || el.getAttribute('title') || '')
          .trim()
          .replace(/\s+/g, ' ')
          .slice(0, 60) || tag,
      cx,
      cy,
      width: Math.round(rect.width),
      height: Math.round(rect.height)
    });
  }

  return { total: all.length, candidates };
}

export function hoverSignatureProbe(args) {
  const options = args || {};
  const index = Number(options.index);
  const mode = options.mode || 'hover';
  const HOVER_PROPS = [
    'transform', 'translate', 'scale', 'rotate', 'background-color', 'background-image',
    'color', 'border-top-color', 'border-bottom-color', 'border-top-width', 'box-shadow',
    'opacity', 'filter', 'backdrop-filter', 'outline-color', 'outline-width',
    'text-decoration-line', 'text-decoration-color', 'letter-spacing', 'clip-path'
  ];
  function selectorOf(el) {
    if (!el || el.nodeType !== 1) return '';
    if (el.id && /^[A-Za-z][\w-]*$/.test(el.id)) return '#' + el.id;
    let part = el.tagName.toLowerCase();
    const cls = (el.getAttribute('class') || '')
      .trim()
      .split(/\s+/)
      .filter((c) => /^[A-Za-z_-][\w-]*$/.test(c))
      .slice(0, 2);
    if (cls.length) part += '.' + cls.join('.');
    if (el.getAttribute('data-unslopme-hover') != null) part += `[hover ${el.getAttribute('data-unslopme-hover')}]`;
    return part;
  }
  function stylesOf(el) {
    const styles = {};
    if (!el || el.nodeType !== 1) return styles;
    const cs = getComputedStyle(el);
    for (const prop of HOVER_PROPS) {
      let value = '';
      try {
        value = cs.getPropertyValue(prop);
      } catch {
        value = '';
      }
      if (value && value !== 'none' && value !== 'normal' && value !== 'auto' && value !== '0px') {
        styles[prop] = value;
      }
    }
    return styles;
  }
  function signatureOf(el) {
    const nodes = [el];
    const child = el.firstElementChild;
    const last = el.lastElementChild;
    const icon = el.querySelector('svg, img, i, span, strong, b');
    for (const node of [child, last, icon]) {
      if (node && !nodes.includes(node)) nodes.push(node);
    }
    return nodes.slice(0, 4).map((node, index) => ({
      part: index === 0 ? 'self' : node.tagName.toLowerCase() + (node.getAttribute('class') ? '.' + node.getAttribute('class').trim().split(/\s+/)[0] : ''),
      styles: stylesOf(node)
    }));
  }

  const el = document.querySelector(`[data-unslopme-hover="${index}"]`);
  if (!el) return { found: false };

  if (mode === 'rest') {
    try {
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    } catch {
      /* ignore */
    }
  }
  if (mode === 'focus') {
    try {
      el.focus({ preventScroll: true });
    } catch {
      /* ignore */
    }
  }

  const cs = getComputedStyle(el);
  return {
    found: true,
    mode,
    focused: document.activeElement === el,
    focusVisible: (() => {
      try {
        return el.matches(':focus-visible');
      } catch {
        return false;
      }
    })(),
    cursor: cs.cursor,
    parts: signatureOf(el)
  };
}

/* ------------------------------------------------------- layout stability */

/** Installed before navigation: records layout shifts and animation frames. */
export const STABILITY_INIT_SCRIPT = `
(() => {
  window.__unslopmeShift = { value: 0, entries: [] };
  try {
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.hadRecentInput) continue;
        window.__unslopmeShift.value += entry.value;
        window.__unslopmeShift.entries.push({
          value: Math.round(entry.value * 10000) / 10000,
          sources: (entry.sources || []).slice(0, 3).map((source) => {
            const node = source.node;
            if (!node) return '';
            const name = node.nodeName || '';
            if (node.id) return name + '#' + node.id;
            const cls = typeof node.className === 'string' ? node.className.trim().split(/\s+/)[0] : '';
            return cls ? name + '.' + cls : name;
          })
        });
      }
    });
    observer.observe({ type: 'layout-shift', buffered: true });
  } catch (error) { /* older engine */ }
  window.__unslopmeFrames = 0;
  const raf = window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : null;
  if (raf) {
    window.requestAnimationFrame = function (callback) {
      return raf(function (time) {
        window.__unslopmeFrames += 1;
        return callback(time);
      });
    };
  }
})();
`;

export function stabilityProbe(args) {
  const options = args || {};
  function labelOf(el) {
    if (!el || el.nodeType !== 1) return '';
    if (el.id && /^[A-Za-z][\w-]*$/.test(el.id)) return '#' + el.id;
    let part = el.tagName.toLowerCase();
    const cls = (el.getAttribute('class') || '')
      .trim()
      .split(/\s+/)
      .filter((c) => /^[A-Za-z_-][\w-]*$/.test(c))
      .slice(0, 2);
    if (cls.length) part += '.' + cls.join('.');
    return part;
  }
  const shift = window.__unslopmeShift || { value: 0, entries: [] };
  const selectors = [
    '[aria-live]', '[role="log"]', '[role="status"]', '[role="feed"]',
    '[class*="stream"]', '[class*="feed"]', '[class*="messages"]', '[class*="results"]', '[data-stream]'
  ];
  const streamContainers = [];
  const seen = new Set();
  for (const selector of selectors) {
    for (const el of Array.from(document.querySelectorAll(selector))) {
      if (seen.has(el)) continue;
      seen.add(el);
      const cs = getComputedStyle(el);
      // An overlay live region (toast, drawer status) does not shift the page.
      if (cs.position === 'fixed' || cs.position === 'absolute' || cs.position === 'sticky') continue;
      if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) continue;
      const minHeight = parseFloat(cs.minHeight) || 0;
      const height = el.getBoundingClientRect().height;
      const aspect = cs.aspectRatio && cs.aspectRatio !== 'auto';
      const contain = /size|layout|content|strict|paint/.test(cs.contain || '');
      const intrinsic = (cs.containIntrinsicSize || '').trim();
      const contentVisibility = cs.contentVisibility && cs.contentVisibility !== 'visible';
      const reserved = minHeight >= 24 || aspect || contain || (intrinsic && intrinsic !== 'none') || contentVisibility;
      const text = (el.textContent || '').trim();
      const childCount = el.children.length;
      streamContainers.push({
        selector: labelOf(el),
        role: el.getAttribute('role') || '',
        live: el.getAttribute('aria-live') || '',
        height: Math.round(height),
        minHeight: Math.round(minHeight),
        reserved,
        childCount,
        textLength: text.length,
        empty: childCount === 0 && text.length === 0
      });
      if (streamContainers.length >= (options.limit || 8)) break;
    }
    if (streamContainers.length >= (options.limit || 8)) break;
  }
  const uncontained = streamContainers.filter((item) => !item.reserved && item.empty);

  return {
    cls: Math.round((shift.value || 0) * 10000) / 10000,
    shifts: (shift.entries || []).sort((a, b) => b.value - a.value).slice(0, 5),
    streamContainers,
    uncontained,
    frames: window.__unslopmeFrames || 0,
    canvasCount: document.querySelectorAll('canvas').length,
    visibleCanvas: Array.from(document.querySelectorAll('canvas')).some((canvas) => {
      const rect = canvas.getBoundingClientRect();
      return rect.width > 4 && rect.height > 4;
    })
  };
}

export function resetFrameProbe() {
  window.__unslopmeFrames = 0;
  return true;
}

/* ------------------------------------------- v1.4.0 touch targets (44px) */

export function touchTargetProbe(args) {
  const options = args || {};
  const limit = options.limit || 8;
  const min = options.min || 44;

  function labelOf(el) {
    if (!el || el.nodeType !== 1) return '';
    if (el.id && /^[A-Za-z][\w-]*$/.test(el.id)) return '#' + el.id;
    let part = el.tagName.toLowerCase();
    const cls = (el.getAttribute('class') || '')
      .trim()
      .split(/\s+/)
      .filter((c) => /^[A-Za-z_-][\w-]*$/.test(c))
      .slice(0, 2);
    if (cls.length) part += '.' + cls.join('.');
    return part;
  }

  function visible(target, source) {
    for (const el of [target, source]) {
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) continue;
      const cs = getComputedStyle(el);
      if (cs.visibility === 'hidden' || cs.display === 'none' || Number(cs.opacity) === 0) continue;
      return true;
    }
    return false;
  }

  const selector =
    'a[href], button, input:not([type="hidden"]), select, textarea, summary, [role="button"], [role="tab"], [role="switch"], [role="slider"], [role="checkbox"], [role="menuitem"]';
  const seen = new Set();
  const controls = [];
  const violations = [];

  for (const el of Array.from(document.querySelectorAll(selector))) {
    let target = el;
    if (el.matches('input[type="checkbox"], input[type="radio"]')) {
      let label = el.closest('label');
      if (!label && el.id) {
        try {
          label = document.querySelector('label[for="' + (window.CSS && CSS.escape ? CSS.escape(el.id) : el.id) + '"]');
        } catch (error) {
          label = null;
        }
      }
      if (label) target = label;
    }
    if (seen.has(target)) continue;
    seen.add(target);
    if (el.closest('[hidden], [inert], [aria-hidden="true"]')) continue;
    if (!visible(target, el)) continue;
    if (el.tagName === 'A') {
      const cs = getComputedStyle(el);
      const inNav = el.closest('nav, header, footer, [role="navigation"], [role="tablist"], [class*="btn"], [class*="button"], [class*="cta"]');
      if (!inNav && cs.display === 'inline') continue;
    }
    const rect = target.getBoundingClientRect();
    if (rect.bottom <= 0) continue;
    const entry = {
      selector: labelOf(target),
      label: (target.getAttribute('aria-label') || target.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 32),
      width: Math.round(rect.width),
      height: Math.round(rect.height)
    };
    controls.push(entry);
    if (entry.width < min - 0.5 || entry.height < min - 0.5) violations.push(entry);
  }

  return {
    min,
    checked: controls.length,
    total: violations.length,
    controls: controls.slice(0, 40),
    violations: violations.slice(0, limit)
  };
}

/* ------------------------------------------ v1.4.0 CSSOM craft inspection */

export function cssomCraftProbe(args) {
  const options = args || {};
  const limit = options.limit || 8;
  const HOVER_MEDIA = /(?:any-)?hover\s*:\s*hover/i;
  const hoverOutside = [];
  const easeIn = [];
  const scaleZero = [];
  const slowTransitions = [];
  const overscroll = [];
  let timedSelectors = 0;
  let sheets = 0;
  let accessible = 0;
  let blocked = 0;
  let ruleCount = 0;

  function push(list, entry, cap) {
    if (list.length < cap) list.push(entry);
  }

  function maxSeconds(value) {
    let max = 0;
    for (const part of String(value || '').split(',')) {
      const token = part.trim();
      const match = /^(-?\d*\.?\d+)(ms|s)$/i.exec(token);
      if (!match) continue;
      const seconds = match[2].toLowerCase() === 'ms' ? Number(match[1]) / 1000 : Number(match[1]);
      if (Number.isFinite(seconds) && seconds > max) max = seconds;
    }
    return max;
  }

  function walk(rules, inHover) {
    for (const rule of Array.from(rules || [])) {
      ruleCount += 1;
      const isGrouping = rule.cssRules && rule.selectorText === undefined && !rule.keyText;
      if (isGrouping) {
        const isMedia = rule.media !== undefined || /MediaRule/.test((rule.constructor && rule.constructor.name) || '');
        const query = isMedia ? (rule.conditionText || (rule.media && rule.media.mediaText) || '') : '';
        walk(rule.cssRules, inHover || (isMedia && HOVER_MEDIA.test(query)));
        continue;
      }
      if (!rule.selectorText || !rule.style) continue;
      const selector = String(rule.selectorText);
      const short = selector.slice(0, 90);
      if (/:hover\b/.test(selector) && !inHover) push(hoverOutside, { selector: short }, limit * 2);
      const style = rule.style;
      const timing = [style.transition, style.transitionTimingFunction, style.animation, style.animationTimingFunction]
        .filter(Boolean)
        .join(' ; ');
      if (/(?:^|[\s,(])ease-in(?![\w-])/i.test(timing)) {
        push(easeIn, { selector: short, value: timing.replace(/\s+/g, ' ').slice(0, 80) }, limit * 2);
      }
      if (style.transform && /scale\(\s*0(?:\.0+)?\s*[,)]/i.test(style.transform)) {
        push(scaleZero, { selector: short, value: style.transform.slice(0, 80) }, limit * 2);
      }
      const duration = maxSeconds(style.transitionDuration);
      const delay = maxSeconds(style.transitionDelay);
      if (duration > 0) timedSelectors += 1;
      if (duration > 0.7) push(slowTransitions, { selector: short, value: 'transition ' + duration.toFixed(2) + 's (> 0.7s)' }, limit * 2);
      if (delay > 0.25) push(slowTransitions, { selector: short, value: 'transition-delay ' + delay.toFixed(2) + 's (> 0.25s)' }, limit * 2);
      const behavior = [style.overscrollBehavior, style.overscrollBehaviorX, style.overscrollBehaviorY].filter(Boolean).join(' ');
      if (/contain/i.test(behavior) && /dialog|drawer|modal|sheet|overlay|popover/i.test(selector)) push(overscroll, short, 12);
    }
  }

  for (const sheet of Array.from(document.styleSheets)) {
    sheets += 1;
    let rules = null;
    try {
      rules = sheet.cssRules;
      accessible += 1;
    } catch (error) {
      blocked += 1;
      continue;
    }
    walk(rules, false);
  }

  const dialogs = document.querySelectorAll('dialog, [role="dialog"], [role="alertdialog"], [aria-modal="true"]').length;
  return {
    sheets,
    accessible,
    blocked,
    ruleCount,
    hoverOutside: hoverOutside.slice(0, limit),
    hoverOutsideTotal: hoverOutside.length,
    easeIn: easeIn.slice(0, limit),
    easeInTotal: easeIn.length,
    scaleZero: scaleZero.slice(0, limit),
    scaleZeroTotal: scaleZero.length,
    slowTransitions: slowTransitions.slice(0, limit),
    slowTransitionsTotal: slowTransitions.length,
    timedSelectors,
    dialogs,
    dialogContained: overscroll.length > 0,
    overscrollSelectors: Array.from(new Set(overscroll)).slice(0, 6)
  };
}
