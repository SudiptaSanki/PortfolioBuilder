/**
 * scripts/extract-search-profile.js
 * Deep Code-Verified Color, Tone, Aesthetic Style & Semantic Keyword Extractor.
 *
 * Inspects each template's actual HTML, CSS (including inline <style> blocks), JS,
 * typography, and metadata to derive:
 *  - Accurate palette (bg, fg, accent) supporting #hex, hsl(), hsla(), rgb(), rgba(), and var(--token)
 *  - Perceptual HSL color families & surface tones (dark, light, warm, cool, neon, pastel, monochrome, crimson, gold, cyan, etc.)
 *  - Multi-signal verified aesthetic styles (y2k-vaporwave, cyberpunk, retro-arcade, brutalist, editorial, minimalist, 3d-webgl, etc.)
 *  - Clean content keywords from headings and descriptions (zero CSS/HTML noise)
 */

const fs = require('fs');
const path = require('path');

function clamp(v, lo, hi) {
  return Math.min(hi, Math.max(lo, v));
}

function rgbToHex(r, g, b) {
  const toH = (n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0');
  return `#${toH(r)}${toH(g)}${toH(b)}`;
}

function hslToRgb(h, s, l) {
  const hn = (((h % 360) + 360) % 360) / 360;
  const sn = clamp(s, 0, 1);
  const ln = clamp(l, 0, 1);
  if (sn === 0) {
    const v = Math.round(ln * 255);
    return [v, v, v];
  }
  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;
  const hue2rgb = (t) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  return [
    Math.round(hue2rgb(hn + 1 / 3) * 255),
    Math.round(hue2rgb(hn) * 255),
    Math.round(hue2rgb(hn - 1 / 3) * 255),
  ];
}

function parseCssColor(raw) {
  if (!raw || typeof raw !== 'string') return '';
  const s = raw.trim().toLowerCase();

  // #rgb, #rrggbb, #rrggbbaa
  const hexM = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})\b/i);
  if (hexM) {
    const h = hexM[1];
    if (h.length === 3) return `#${h[0]}${h[0]}${h[1]}${h[1]}${h[2]}${h[2]}`;
    return `#${h.slice(0, 6)}`;
  }

  // hsl(H S% L%) or hsl(H, S%, L%) or hsla(...)
  const hslM = s.match(/^hsla?\(\s*(-?[\d.]+)(?:deg)?[\s,]+([\d.]+)%[\s,]+([\d.]+)%/i);
  if (hslM) {
    const [r, g, b] = hslToRgb(parseFloat(hslM[1]), parseFloat(hslM[2]) / 100, parseFloat(hslM[3]) / 100);
    return rgbToHex(r, g, b);
  }

  // rgb(R G B) or rgb(R, G, B) or rgba(...)
  const rgbM = s.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
  if (rgbM) {
    return rgbToHex(parseFloat(rgbM[1]), parseFloat(rgbM[2]), parseFloat(rgbM[3]));
  }

  const named = {
    black: '#000000',
    white: '#ffffff',
    ivory: '#fffff0',
    beige: '#f5f5dc',
    cream: '#fffdd0',
    navy: '#000080',
    crimson: '#dc143c',
    gold: '#ffd700',
    cyan: '#00ffff',
    magenta: '#ff00ff',
    teal: '#008080',
  };
  if (named[s]) return named[s];
  return '';
}

function hexToRgb(hex) {
  const clean = parseCssColor(hex);
  if (!clean) return null;
  return [
    parseInt(clean.slice(1, 3), 16),
    parseInt(clean.slice(3, 5), 16),
    parseInt(clean.slice(5, 7), 16),
  ];
}

function hexToHsl(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return { h: 0, s: 0, l: 0.1 };
  const r = rgb[0] / 255;
  const g = rgb[1] / 255;
  const b = rgb[2] / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
    else if (max === g) h = ((b - r) / d + 2) * 60;
    else h = ((r - g) / d + 4) * 60;
  }
  return { h, s, l };
}

function hexLuminance(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0.1;
  return 0.2126 * (rgb[0] / 255) + 0.7152 * (rgb[1] / 255) + 0.0722 * (rgb[2] / 255);
}

function describeColorHex(hex, role = 'accent') {
  const { h, s, l } = hexToHsl(hex);
  const names = new Set();

  if (role === 'bg') {
    if (l < 0.14) {
      names.add('dark');
      names.add('black');
      if (l < 0.07) names.add('obsidian');
      if (s > 0.25 && h >= 200 && h <= 265) names.add('midnight');
      if (s > 0.25 && h >= 210 && h <= 255) names.add('navy');
      if (s > 0.25 && h >= 100 && h <= 165) names.add('forest');
      if (s > 0.25 && (h >= 330 || h <= 15)) names.add('burgundy');
      if (s > 0.25 && h >= 265 && h <= 315) names.add('purple');
      return Array.from(names);
    }
    if (l < 0.30) {
      names.add('dark');
      names.add('charcoal');
      if (s > 0.20 && h >= 195 && h <= 260) { names.add('navy'); names.add('blue'); }
      else if (s > 0.20 && h >= 100 && h <= 170) names.add('green');
      else if (s > 0.20 && h >= 15 && h <= 50) { names.add('brown'); names.add('warm'); }
      else if (s > 0.20 && h >= 260 && h <= 320) names.add('purple');
      return Array.from(names);
    }
    if (l > 0.78) {
      names.add('light');
      if (s < 0.08 && l > 0.94) names.add('white');
      else if (s < 0.14) { names.add('white'); names.add('ivory'); names.add('paper'); }
      else if (h >= 22 && h <= 58) { names.add('cream'); names.add('beige'); names.add('warm'); names.add('paper'); }
      else if (h >= 315 || h < 22) { names.add('pink'); names.add('blush'); names.add('pastel'); }
      else if (h >= 165 && h <= 245) { names.add('sky'); names.add('cool'); names.add('pastel'); }
      else if (h >= 75 && h <= 165) { names.add('mint'); names.add('sage'); names.add('pastel'); }
      else if (h >= 245 && h < 315) { names.add('lavender'); names.add('pastel'); }
      return Array.from(names);
    }
    // Mid-tone backgrounds
    if (s < 0.12) names.add('gray');
    else if (h >= 20 && h <= 55) { names.add('warm'); names.add('sand'); names.add('beige'); }
  }

  // Chromatic hue naming (accent or saturated bg)
  if (s < 0.10) {
    if (l > 0.80) names.add('silver');
    else if (l < 0.25) names.add('black');
    else names.add('gray');
    return Array.from(names);
  }

  if (h < 14 || h >= 346) {
    names.add('red');
    if (l < 0.45) names.add('crimson');
    if (l > 0.60 && s > 0.55) names.add('coral');
  } else if (h < 34) {
    names.add('orange');
    if (l < 0.52 && s < 0.72) names.add('terracotta');
    if (l < 0.42) { names.add('brown'); names.add('copper'); }
    if (s > 0.65 && l >= 0.48) names.add('coral');
  } else if (h < 54) {
    names.add('amber');
    names.add('gold');
    if (h >= 44) names.add('yellow');
    if (l < 0.42) names.add('bronze');
  } else if (h < 72) {
    names.add('yellow');
    if (h < 60 && s > 0.5) names.add('gold');
    if (h >= 64) names.add('lime');
  } else if (h < 105) {
    names.add('lime');
    names.add('green');
    if (s < 0.45) names.add('olive');
  } else if (h < 158) {
    names.add('green');
    if (s < 0.38) names.add('sage');
    else if (l > 0.62) names.add('mint');
    else names.add('emerald');
  } else if (h < 185) {
    names.add('teal');
    names.add('cyan');
    if (l > 0.55 && s > 0.6) names.add('aqua');
  } else if (h < 208) {
    names.add('cyan');
    names.add('sky');
    names.add('blue');
  } else if (h < 245) {
    names.add('blue');
    if (s > 0.55 && l < 0.58) names.add('cobalt');
    if (l < 0.35) names.add('navy');
    if (l > 0.62) names.add('sky');
  } else if (h < 275) {
    names.add('indigo');
    names.add('purple');
    if (h < 258) names.add('blue');
  } else if (h < 308) {
    names.add('purple');
    names.add('violet');
    if (h >= 292) names.add('magenta');
  } else {
    names.add('pink');
    if (h < 330 && s > 0.55) names.add('magenta');
    else names.add('rose');
  }

  return Array.from(names);
}

function readTemplateSources(templateDir) {
  let html = '';
  let css = '';
  let js = '';
  if (!templateDir || !fs.existsSync(templateDir)) return { html, css, js };

  const idxPath = path.join(templateDir, 'index.html');
  if (fs.existsSync(idxPath)) {
    try {
      html = fs.readFileSync(idxPath, 'utf8').slice(0, 48000);
      for (const sm of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
        if (css.length < 36000) css += '\n' + sm[1].slice(0, 18000);
      }
      for (const jm of html.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)) {
        if (js.length < 24000) js += '\n' + jm[1].slice(0, 12000);
      }
    } catch {
      // Ignore unreadable html
    }
  }

  const cssCandidates = [
    'style.css', 'styles.css', 'main.css', 'app.css',
    path.join('css', 'style.css'), path.join('css', 'styles.css'), path.join('css', 'main.css'),
    path.join('styles', 'base.css'), path.join('styles', 'main.css'), path.join('styles', 'style.css'),
    path.join('assets', 'css', 'main.css'), path.join('assets', 'css', 'base.css'), path.join('assets', 'css', 'style.css'),
    path.join('src', 'styles', 'main.css'), path.join('src', 'index.css'), path.join('src', 'App.css'),
  ];
  const seen = new Set();
  for (const rel of cssCandidates) {
    const fp = path.join(templateDir, rel);
    if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
      seen.add(fp);
      try {
        if (css.length < 40000) css += '\n' + fs.readFileSync(fp, 'utf8').slice(0, 20000);
      } catch {
        // Ignore
      }
    }
  }

  // Also grab any top-level .css / .js files not yet seen
  try {
    for (const entry of fs.readdirSync(templateDir, { withFileTypes: true })) {
      if (!entry.isFile()) continue;
      if (/\.min\.js$/i.test(entry.name)) continue;
      const fp = path.join(templateDir, entry.name);
      if (seen.has(fp)) continue;
      if (/\.css$/i.test(entry.name) && css.length < 40000) {
        css += '\n' + fs.readFileSync(fp, 'utf8').slice(0, 14000);
      } else if (/\.(js|mjs)$/i.test(entry.name) && js.length < 24000) {
        js += '\n' + fs.readFileSync(fp, 'utf8').slice(0, 12000);
      }
    }
  } catch {
    // Ignore
  }

  return { html, css, js };
}

function extractPaletteFromCode(css, html, data, fallbackAccent) {
  const vars = new Map();
  // Capture CSS custom properties with #hex, hsl(), hsla(), rgb(), rgba()
  const varRe = /(--[a-zA-Z0-9_-]+)\s*:\s*([^;{}]+);/g;
  let m;
  while ((m = varRe.exec(css)) !== null) {
    const name = m[1].toLowerCase();
    const val = parseCssColor(m[2]);
    if (val && !vars.has(name)) {
      vars.set(name, val);
    }
  }

  const resolveTokenOrColor = (expr) => {
    if (!expr) return '';
    const vRef = expr.match(/var\(\s*(--[a-zA-Z0-9_-]+)/i);
    if (vRef) return vars.get(vRef[1].toLowerCase()) || '';
    return parseCssColor(expr);
  };

  let bg = parseCssColor(data.palette?.bg || '');
  let fg = parseCssColor(data.palette?.fg || '');
  let accent = parseCssColor(data.palette?.accent || '');
  let secondaryAccent = '';

  // 1. Resolve directly from body / html rule first (highest truth!)
  const bodyBlocks = css.match(/(?:^|[}\s])(?:body|html)\s*\{[^}]+\}/gi) || [];
  for (const blk of bodyBlocks) {
    if (!bg) {
      const bm = blk.match(/background(?:-color)?\s*:\s*([^;!}]+)/i);
      if (bm) {
        const c = resolveTokenOrColor(bm[1]);
        if (c) bg = c;
      }
    }
    if (!fg) {
      const cm = blk.match(/(?:^|[;\s{])color\s*:\s*([^;!}]+)/i);
      if (cm) {
        const c = resolveTokenOrColor(cm[1]);
        if (c) fg = c;
      }
    }
  }

  // 2. Fallback to well-known :root tokens
  const bgKeys = ['--bg', '--bg-0', '--bg-1', '--bg-primary', '--color-bg', '--page-bg', '--ground', '--void', '--paper', '--cream', '--canvas', '--surface', '--surface-0', '--c-bg', '--base'];
  const fgKeys = ['--text', '--ink', '--fg', '--text-primary', '--color-text', '--ink-1', '--fg-primary', '--c-text', '--c-ink'];
  const accKeys = ['--acc', '--accent', '--accent-1', '--primary', '--brand', '--highlight', '--gold', '--brass', '--mag', '--magenta', '--cyan', '--neon', '--lime', '--coral', '--ember', '--crimson', '--emerald', '--teal', '--violet', '--cobalt', '--orange', '--pink', '--c-accent'];
  const acc2Keys = ['--acc2', '--accent-2', '--accent2', '--secondary', '--cyan', '--teal', '--mag', '--gold'];

  if (!bg) {
    for (const k of bgKeys) {
      if (vars.has(k)) { bg = vars.get(k); break; }
    }
  }
  if (!bg) {
    const themeColorMatch =
      html.match(/<meta[^>]+name=["']theme-color["'][^>]+content=["']([^"']+)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']theme-color["']/i);
    if (themeColorMatch) bg = parseCssColor(themeColorMatch[1]);
  }
  if (!fg) {
    for (const k of fgKeys) {
      if (vars.has(k)) { fg = vars.get(k); break; }
    }
  }
  if (!accent) {
    for (const k of accKeys) {
      if (vars.has(k)) { accent = vars.get(k); break; }
    }
  }
  // If still no accent, pick the most chromatic (saturated) :root color distinct from bg/fg
  if (!accent && vars.size > 0) {
    let bestHex = '';
    let bestSat = 0.22;
    for (const [k, hex] of vars.entries()) {
      if (hex === bg || hex === fg) continue;
      if (/border|line|mute|dim|shadow|bg|surface|panel/.test(k)) continue;
      const { s, l } = hexToHsl(hex);
      if (s > bestSat && l >= 0.22 && l <= 0.82) {
        bestSat = s;
        bestHex = hex;
      }
    }
    if (bestHex) accent = bestHex;
  }

  for (const k of acc2Keys) {
    const c = vars.get(k);
    if (c && c !== accent && c !== bg && c !== fg) {
      const { s } = hexToHsl(c);
      if (s >= 0.25) {
        secondaryAccent = c;
        break;
      }
    }
  }

  // Fallback defaults with safe contrast
  bg = bg || '#131318';
  const bgLum = hexLuminance(bg);
  const isLight = bgLum > 0.45;
  if (!fg || Math.abs(bgLum - hexLuminance(fg)) < 0.25) {
    fg = isLight ? '#18181b' : '#f4f4f5';
  }
  accent = accent || fallbackAccent || '#6c7af7';

  return { bg, fg, accent, secondaryAccent, rootVarCount: vars.size };
}

function decodeText(str) {
  return String(str || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&mdash;|&#8212;/g, ' ')
    .replace(/&ndash;|&#8211;/g, ' ')
    .replace(/&middot;/g, ' ')
    .replace(/&rsquo;|&lsquo;|&quot;/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/\s+/g, ' ')
    .trim();
}

const KEYWORD_STOPWORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'into', 'your', 'our', 'are', 'was',
  'were', 'have', 'has', 'had', 'not', 'but', 'all', 'can', 'will', 'more', 'about', 'work',
  'works', 'selected', 'projects', 'project', 'contact', 'home', 'services', 'service', 'menu',
  'portfolio', 'template', 'website', 'site', 'page', 'html', 'css', 'core', 'static', 'index',
  'version', 'edition', 'short', 'things', 'made', 'get', 'touch', 'view', 'explore', 'featured',
  'custom', 'system', 'layout', 'design', 'studio', 'modern', 'clean', 'crafted', 'built',
]);

function extractContentKeywords(html, data) {
  const parts = [];
  const titleM = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (titleM) parts.push(decodeText(titleM[1]));
  const descM = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i);
  if (descM) parts.push(decodeText(descM[1]));
  const h1M = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  if (h1M) parts.push(decodeText(h1M[1]));

  let h2Count = 0;
  for (const hm of html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)) {
    if (h2Count++ >= 6) break;
    parts.push(decodeText(hm[1]));
  }
  if (data.theme) parts.push(data.theme);
  if (data.description) parts.push(data.description);

  const tokens = new Set();
  for (const seg of parts) {
    const words = seg
      .toLowerCase()
      .replace(/[^a-z0-9+#-]+/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 3 && w.length <= 24 && !KEYWORD_STOPWORDS.has(w) && !/^\d+$/.test(w));
    for (const w of words) {
      tokens.add(w);
      if (tokens.size >= 18) break;
    }
    if (tokens.size >= 18) break;
  }
  return Array.from(tokens);
}

/**
 * High-precision, evidence-verified visual & aesthetic style detector.
 * Requires explicit metadata confirmation OR strong multi-signal CSS/HTML/JS evidence
 * so noisy single properties (e.g., one blurred navbar) never spam 500 unrelated templates.
 */
function detectVerifiedStyles({ data, html, css, js, palette }) {
  const styles = new Set();
  const identityText = [data.id, data.name, data.role, data.category, data.subCategory, data.theme]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  const metaText = [
    identityText,
    data.description,
    (data.tags || []).join(' '),
    (data.libraries || []).join(' '),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  const cssLower = css.toLowerCase();
  const codeCombined = `${html}\n${css}\n${js}`.toLowerCase();
  const bgHsl = hexToHsl(palette.bg);
  const accHsl = hexToHsl(palette.accent);
  const acc2Hsl = palette.secondaryAccent ? hexToHsl(palette.secondaryAccent) : null;

  const isDarkBg = bgHsl.l < 0.28;
  const isLightBg = bgHsl.l > 0.72;
  const isNeonAccent = isDarkBg && accHsl.s >= 0.78 && accHsl.l >= 0.44 && accHsl.l <= 0.72;

  const hasExplicitCyber = /cyberpunk|dystopian|\bcyber\b|\bglitch\b|matrix|synthwave/.test(identityText);
  const hasRetroIdentity = /\bretro\b|arcade|8-?bit|16-?bit|chiptune|\bpixel\b|\bcrt\b|scanline|synthwave|outrun|vhs|cassette/.test(identityText);

  // 1. Y2K / Vaporwave / Holographic / Frutiger Aero (strict precision)
  const hasExplicitY2k =
    /\by2k\b|vaporwave|frutiger\s*aero|windows\s*9[58]|win9[58]|geocities|acid\s*graph/.test(metaText) ||
    /\by2k\b|vaporwave|frutiger\s*aero/.test(html.toLowerCase());
  const hasHologramChrome = /hologram|holographic|iridescent|chrome\s*prism/.test(identityText);
  const hasMagentaCyanVapor =
    isDarkBg &&
    (hasExplicitCyber || hasRetroIdentity || /gaming|streamer|vr\b|3d\b|synth/.test(identityText)) &&
    ((accHsl.h >= 295 && accHsl.h <= 355 && accHsl.s >= 0.72) || (acc2Hsl && acc2Hsl.h >= 295 && acc2Hsl.h <= 355 && acc2Hsl.s >= 0.65)) &&
    ((accHsl.h >= 165 && accHsl.h <= 205 && accHsl.s >= 0.62) || (acc2Hsl && acc2Hsl.h >= 165 && acc2Hsl.h <= 205 && acc2Hsl.s >= 0.6));
  if (hasExplicitY2k || hasHologramChrome || hasMagentaCyanVapor) {
    styles.add('y2k-vaporwave');
    if (hasHologramChrome) styles.add('holographic');
  }

  // 2. Cyberpunk / Neon / Glitch (requires dark mode or explicit cyberpunk/dystopian identity)
  const hasGlitchCss = /glitch|scanline|rgb-split|chromatic/.test(cssLower);
  if (hasExplicitCyber || (isDarkBg && (/\bneon\b|sci-?fi|\bhud\b/.test(identityText) || (isNeonAccent && hasGlitchCss)))) {
    styles.add('cyberpunk');
  }
  if (isNeonAccent || (isDarkBg && /\bneon\b/.test(identityText))) {
    styles.add('neon');
  }

  // 3. Retro / Arcade / Pixel / CRT / Vintage / Analog
  const hasPixelFont = /press\s*start\s*2p|vt323|silkscreen|pixelify/.test(codeCombined);
  if (hasRetroIdentity || hasPixelFont) {
    styles.add('retro-arcade');
  }
  if (/vintage|analog|vinyl|70s|80s|90s|16mm|35mm|darkroom|typewriter|letterpress|cassette|polaroid/.test(identityText)) {
    styles.add('vintage');
  }

  // 4. Brutalist / Neo-Brutalist / Swiss / Bauhaus
  const hasBrutalIdentity = /brutalist|neo-?brutal|swiss\s*grid|bauhaus|monolith|concrete\s*brutal/.test(identityText);
  const hasHardShadow = /box-shadow\s*:\s*[3-9]px\s+[3-9]px\s+0(?:px)?\s+(?:#|rgb|var)/.test(cssLower);
  const hasHeavyBorder = /border\s*:\s*[2-4]px\s+solid/.test(cssLower);
  const isGenreLab = (data.tags || []).includes('genre-lab');
  if (hasBrutalIdentity || (!isGenreLab && hasHardShadow && hasHeavyBorder)) {
    styles.add('brutalist');
  }
  if (/\bswiss\b|bauhaus/.test(identityText)) {
    styles.add('swiss');
  }

  // 5. Terminal / CLI / Monospace Technical
  const hasTermIdentity = /terminal|\bcli\b|command\s*line|bloomberg|console|shell|hacker|telemetry|devops|cybersecurity|sysadmin/.test(identityText);
  const bodyMono = /body\s*\{[^}]*font-family\s*:[^;]*(?:mono|jetbrains|fira\s*code|space\s*mono|ibm\s*plex\s*mono|courier)/i.test(css);
  if (hasTermIdentity || (isDarkBg && bodyMono && !isGenreLab)) {
    styles.add('terminal-cli');
  }

  // 6. 3D / WebGL / Shaders / Spatial / Isometric
  const has3dIdentity = /\b3d\b|webgl|shader|glsl|three\.?js|spatial|isometric|hologram|\bvr\b/.test(identityText);
  const has3dCode = /three(?:\.min|\.module)?\.js|webglrenderer|getcontext\(\s*['"]webgl|gl_fragcolor|orbitcontrols/.test(codeCombined);
  if (has3dIdentity || has3dCode) {
    styles.add('3d-webgl');
  }

  // 7. Glassmorphism (strict: explicit glass identity OR >= 4 blur rules with translucent white cards)
  const blurMatches = cssLower.match(/backdrop-filter\s*:\s*blur\(/g) || [];
  const hasGlassSurface = /rgba\(\s*255\s*,\s*255\s*,\s*255\s*,\s*0?\.(?:0[4-9]|1\d|2\d)\s*\)/.test(cssLower);
  if (/glassmorph|frosted\s*glass|\bglass\b/.test(identityText) || (blurMatches.length >= 4 && hasGlassSurface)) {
    styles.add('glassmorphism');
  }

  // 8. Editorial / Magazine / Monograph / Print Typography
  if (/editorial|magazine|monograph|broadsheet|newspaper|journal|publication|author|writer|journalist|copywriter|book/.test(identityText)) {
    styles.add('editorial');
  }

  // 9. Minimalist / Clean / Zen / Monochrome
  const isMonoPalette = bgHsl.s < 0.08 && accHsl.s < 0.14;
  if (/minimal|minimalist|\bzen\b|\bclean\b|nordic|scandinavian|monochrome|alabaster|\bmono\b/.test(identityText) || isMonoPalette) {
    styles.add('minimalist');
  }

  // 10. Luxury / Atelier / Boutique / Fine Craft
  if (/luxury|atelier|bespoke|estate|haute|watchmaker|jewel|perfume|champagne|gilded|boutique|fine\s*dining|sommelier|couture/.test(identityText)) {
    styles.add('luxury');
  }

  // 11. Bento / Masonry Grid
  if (/\bbento\b|masonry/.test(identityText) || /\.works-bento\b|\.bento-grid\b/.test(cssLower)) {
    styles.add('bento');
  }

  // 12. Kinetic Motion / GSAP / Interactive Canvas
  if (/gsap|scrolltrigger|lenis|kinetic|parallax/.test(identityText) || /scrolltrigger|gsap\.to|gsap\.from/.test(codeCombined)) {
    styles.add('kinetic-motion');
  }
  if ((data.tags || []).includes('canvas-interactive') || /getcontext\(\s*['"]2d['"]\s*\)/.test(codeCombined)) {
    styles.add('canvas-interactive');
  }

  // 13. Organic / Botanical / Handcrafted / Artisan
  if (/botanical|organic|ceramic|artisan|wabi|floral|florist|bakery|coffee|roaster|apothecary|terracotta|timber|luthier|woodwork|herbal|ayurveda|biophilic/.test(identityText)) {
    styles.add('organic-craft');
  }

  // 14. Photography / Film / Cinema / Darkroom
  if (/photograph|darkroom|16mm|35mm|cinematograph|filmmaker|film\s*director|colorist|lens|shutter|camera|photojournal/.test(identityText)) {
    styles.add('photo-film');
  }

  // 15. Audio / Music / Interactive Sound
  if (data.category === 'music' || /music|sound|synth|vinyl|podcast|composer|\bdj\b|foley|acoustic|chiptune|orchestra|band|guitar|piano/.test(identityText)) {
    styles.add('audio-interactive');
  }

  // 16. Corporate / SaaS / Startup / Fintech / Dashboard
  if (data.category === 'business' || data.category === 'startup' || /corporate|enterprise|saas|fintech|dashboard|analytics|startup|venture|advisor|consultant|executive|agency|b2b|platform/.test(identityText)) {
    styles.add('corporate-saas');
  }

  // 17. Comic / Graffiti / Collage / Grunge / Street
  if (/\bcomic\b|\bmanga\b|graffiti|spray\s*can|scrapbook|collage|\bgrunge\b|\bpunk\b|halftone|street\s*art|\bmural\b|\bzine\b/.test(identityText)) {
    styles.add('comic-zine');
  }

  // 18. Cultural / Festival / Heritage
  if (data.category === 'festival' || /festival|puja|heritage|traditional|folk|classical|temple|rangoli|kathak/.test(identityText)) {
    styles.add('cultural-heritage');
  }

  return Array.from(styles);
}

function extractSearchProfile(templateDir, data, fallbackAccent) {
  const { html, css, js } = readTemplateSources(templateDir);
  const paletteInfo = extractPaletteFromCode(css, html, data, fallbackAccent);
  const palette = { bg: paletteInfo.bg, fg: paletteInfo.fg, accent: paletteInfo.accent };

  // Extract headline if missing
  let headline = data.headline || '';
  if (!headline && html) {
    const h1Match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    const h1Text = h1Match ? decodeText(h1Match[1]) : '';
    const titleText = titleMatch ? decodeText(titleMatch[1]) : '';
    if (h1Text && h1Text.length >= 6 && h1Text.length <= 85 && !/sr-only/i.test(h1Match[0])) {
      headline = h1Text;
    } else if (titleText) {
      headline = titleText.slice(0, 80);
    }
  }
  headline = headline || data.name || '';

  // Compute perceptual colors & tone
  const bgLum = hexLuminance(palette.bg);
  const tone = bgLum < 0.25 ? 'dark' : bgLum > 0.65 ? 'light' : 'mid';
  const colorSet = new Set([tone]);

  for (const c of describeColorHex(palette.bg, 'bg')) colorSet.add(c);
  for (const c of describeColorHex(palette.accent, 'accent')) colorSet.add(c);
  if (paletteInfo.secondaryAccent) {
    for (const c of describeColorHex(paletteInfo.secondaryAccent, 'accent')) colorSet.add(c);
  }

  const bgHsl = hexToHsl(palette.bg);
  const accHsl = hexToHsl(palette.accent);
  if (bgHsl.s < 0.09 && accHsl.s < 0.14) colorSet.add('monochrome');
  if (tone === 'dark' && accHsl.s >= 0.78 && accHsl.l >= 0.44 && accHsl.l <= 0.72) colorSet.add('neon');
  if (tone === 'light' && accHsl.s >= 0.20 && accHsl.s <= 0.62 && accHsl.l >= 0.55) colorSet.add('pastel');
  if ((bgHsl.h >= 15 && bgHsl.h <= 62 && bgHsl.s > 0.12) || (accHsl.h >= 10 && accHsl.h <= 58 && accHsl.s > 0.35)) {
    colorSet.add('warm');
  }
  if ((bgHsl.h >= 175 && bgHsl.h <= 260 && bgHsl.s > 0.12) || (accHsl.h >= 170 && accHsl.h <= 255 && accHsl.s > 0.35)) {
    colorSet.add('cool');
  }

  const styles = detectVerifiedStyles({ data, html, css, js, palette: paletteInfo });
  const keywords = extractContentKeywords(html, data);

  return {
    palette,
    headline,
    searchProfile: {
      tone,
      colors: Array.from(colorSet),
      styles,
      keywords,
    },
  };
}

module.exports = {
  extractSearchProfile,
  parseCssColor,
  hexToHsl,
  hexLuminance,
  describeColorHex,
};
