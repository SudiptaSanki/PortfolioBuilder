/**
 * showcase/src/lib/codeCompilers.ts
 * Multi-framework compiler, token-authenticated sandbox canvas bridge,
 * responsive element-level CSS override compiler, and safe blob: sync helper.
 */

import {
  scopeCssToSection,
  type StudioBreakpoint,
  type StudioElementStyleOverride,
  type StudioSectionBlock,
} from './templateSectionExtractor';
import {
  escapeRawtextClose,
  sanitizeColorOrGradient,
  sanitizeToken,
  sanitizeUrl,
} from './studioSanitize';

export interface StudioThemePalette {
  id: string;
  name: string;
  bg: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
}

export const STUDIO_THEME_PRESETS: StudioThemePalette[] = [
  { id: 'obsidian-gold', name: 'Obsidian Gold', bg: '#09090b', surface: '#121217', text: '#f4f4f5', muted: '#a1a1aa', accent: '#e7b86b' },
  { id: 'slate-emerald', name: 'Slate Emerald', bg: '#0a0f0d', surface: '#111916', text: '#ecfdf5', muted: '#9ca3af', accent: '#34d399' },
  { id: 'paper-editorial', name: 'Paper Editorial', bg: '#faf8f5', surface: '#f0ece4', text: '#18181b', muted: '#52525b', accent: '#b45309' },
  { id: 'cyber-violet', name: 'Cyber Violet', bg: '#090812', surface: '#131124', text: '#f5f3ff', muted: '#a1a1aa', accent: '#a78bfa' },
  { id: 'cobalt-ink', name: 'Cobalt Ink', bg: '#080c14', surface: '#101827', text: '#f1f5f9', muted: '#94a3b8', accent: '#38bdf8' },
  { id: 'crimson-studio', name: 'Crimson Studio', bg: '#0c090a', surface: '#171113', text: '#fafafa', muted: '#a1a1aa', accent: '#f87171' },
];

export interface StudioPageDocument {
  title: string;
  palette: StudioThemePalette;
  blocks: StudioSectionBlock[];
  templateBaseStyles?: Record<string, string>;
  documentClasses?: Record<string, string>;
  customCss?: string;
  customJs?: string;
}

export type ExportFormatId =
  | 'html'
  | 'split'
  | 'tailwind'
  | 'react-tsx'
  | 'nextjs'
  | 'vue'
  | 'svelte';

export interface CompiledFormatOutput {
  format: ExportFormatId;
  label: string;
  filename: string;
  language: string;
  code: string;
  secondaryFiles?: Array<{ filename: string; language: string; code: string }>;
}

function escapeHtmlText(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeAttr(str: string): string {
  return escapeHtmlText(str).replace(/"/g, '&quot;');
}

function safeNum(v: unknown, min = -2000, max = 4000): number | null {
  if (typeof v !== 'number' || !Number.isFinite(v)) return null;
  return Math.min(max, Math.max(min, Math.round(v * 100) / 100));
}

function safeElAttrId(raw: string): string {
  return String(raw || '').replace(/[^a-zA-Z0-9_-]/g, '');
}

export function serializeElementStyleDeclarations(ov: StudioElementStyleOverride): string {
  const decls: string[] = [];
  const left = safeNum(ov.left);
  const top = safeNum(ov.top);
  if (left !== null || top !== null) {
    decls.push('position: relative;');
    if (left !== null) decls.push(`left: ${left}px;`);
    if (top !== null) decls.push(`top: ${top}px;`);
  }
  const widthPx = safeNum(ov.widthPx, 20, 2400);
  if (widthPx !== null) {
    decls.push(`width: 100%; max-width: min(100%, ${widthPx}px);`);
  }
  const minHeightPx = safeNum(ov.minHeightPx, 0, 2400);
  if (minHeightPx !== null) decls.push(`min-height: ${minHeightPx}px;`);

  const pt = safeNum(ov.paddingTop, 0, 400);
  const pr = safeNum(ov.paddingRight, 0, 400);
  const pb = safeNum(ov.paddingBottom, 0, 400);
  const pl = safeNum(ov.paddingLeft, 0, 400);
  if (pt !== null) decls.push(`padding-top: ${pt}px;`);
  if (pr !== null) decls.push(`padding-right: ${pr}px;`);
  if (pb !== null) decls.push(`padding-bottom: ${pb}px;`);
  if (pl !== null) decls.push(`padding-left: ${pl}px;`);

  const mt = safeNum(ov.marginTop, -200, 400);
  const mr = safeNum(ov.marginRight, -200, 400);
  const mb = safeNum(ov.marginBottom, -200, 400);
  const ml = safeNum(ov.marginLeft, -200, 400);
  if (mt !== null) decls.push(`margin-top: ${mt}px;`);
  if (mr !== null) decls.push(`margin-right: ${mr}px;`);
  if (mb !== null) decls.push(`margin-bottom: ${mb}px;`);
  if (ml !== null) decls.push(`margin-left: ${ml}px;`);

  if (ov.display && ['block', 'flex', 'grid', 'inline-block'].includes(ov.display)) {
    decls.push(`display: ${ov.display};`);
  }
  if (ov.flexDirection && ['row', 'column'].includes(ov.flexDirection)) {
    decls.push(`flex-direction: ${ov.flexDirection};`);
  }
  if (ov.justifyContent && ['flex-start', 'center', 'flex-end', 'space-between'].includes(ov.justifyContent)) {
    decls.push(`justify-content: ${ov.justifyContent};`);
  }
  if (ov.alignItems && ['flex-start', 'center', 'flex-end', 'stretch'].includes(ov.alignItems)) {
    decls.push(`align-items: ${ov.alignItems};`);
  }
  const gapPx = safeNum(ov.gapPx, 0, 200);
  if (gapPx !== null) decls.push(`gap: ${gapPx}px;`);
  const gridCols = safeNum(ov.gridColumns, 1, 6);
  if (gridCols !== null) decls.push(`grid-template-columns: repeat(${Math.round(gridCols)}, minmax(0, 1fr));`);

  if (ov.textAlign && ['left', 'center', 'right', 'justify'].includes(ov.textAlign)) {
    decls.push(`text-align: ${ov.textAlign};`);
  }
  const fontSizePx = safeNum(ov.fontSizePx, 8, 180);
  if (fontSizePx !== null) decls.push(`font-size: ${fontSizePx}px;`);
  if (ov.fontWeight && ['400', '500', '600', '700', '800'].includes(ov.fontWeight)) {
    decls.push(`font-weight: ${ov.fontWeight};`);
  }
  const lineHeight = safeNum(ov.lineHeight, 0.8, 3.0);
  if (lineHeight !== null) decls.push(`line-height: ${lineHeight};`);

  const color = sanitizeColorOrGradient(ov.color);
  if (color) {
    if (/gradient\(/i.test(color)) {
      decls.push(`background-image: ${color}; -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;`);
    } else {
      decls.push(`color: ${color}; -webkit-text-fill-color: currentColor;`);
    }
  }
  const bg = sanitizeColorOrGradient(ov.background);
  if (bg) decls.push(`background: ${bg};`);

  const br = safeNum(ov.borderRadiusPx, 0, 200);
  if (br !== null) decls.push(`border-radius: ${br}px;`);

  return decls.join(' ');
}

export function compileBlockElementOverridesCss(block: StudioSectionBlock): string {
  if (!block.elementStyles) return '';
  const uid = safeElAttrId(block.uid);
  const baseRules: string[] = [];
  const tabletRules: string[] = [];
  const mobileRules: string[] = [];

  for (const [rawElId, bpMap] of Object.entries(block.elementStyles)) {
    const elId = safeElAttrId(rawElId);
    if (!elId || !bpMap) continue;
    const selector = `[data-pb-uid="${uid}"] [data-pb-el="${elId}"]`;
    const entries: Array<[StudioBreakpoint, string[]]> = [
      ['base', baseRules],
      ['tablet', tabletRules],
      ['mobile', mobileRules],
    ];
    for (const [bp, bucket] of entries) {
      const ov = bpMap[bp];
      if (!ov) continue;
      const decl = serializeElementStyleDeclarations(ov);
      if (decl) bucket.push(`${selector} { ${decl} }`);
    }
  }

  const out: string[] = [];
  if (baseRules.length) out.push(baseRules.join('\n'));
  if (tabletRules.length) out.push(`@media (max-width: 1024px) {\n  ${tabletRules.join('\n  ')}\n}`);
  if (mobileRules.length) out.push(`@media (max-width: 640px) {\n  ${mobileRules.join('\n  ')}\n}`);
  return out.join('\n\n');
}

export function compileBlockScopedCss(block: StudioSectionBlock): string {
  const scopeSelector = `[data-pb-uid="${safeElAttrId(block.uid)}"]`;
  const parts: string[] = [];

  if (block.css && block.css.trim()) {
    const scoped = scopeCssToSection(block.css, scopeSelector);
    if (scoped) parts.push(scoped);
  }

  const ov = block.overrides;
  if (ov) {
    const wrapperRules: string[] = [];
    const safeBg = sanitizeColorOrGradient(ov.bgColor);
    const safeText = sanitizeColorOrGradient(ov.textColor);
    const safeAccent = sanitizeColorOrGradient(ov.accentColor);
    if (safeBg) wrapperRules.push(`background-color: ${safeBg} !important;`);
    if (safeText) wrapperRules.push(`color: ${safeText} !important;`);
    if (safeAccent) wrapperRules.push(`--accent: ${safeAccent}; --pb-accent: ${safeAccent};`);
    const padY = safeNum(ov.paddingY, 0, 300);
    if (padY !== null) {
      wrapperRules.push(`padding-top: ${padY}px !important; padding-bottom: ${padY}px !important;`);
    }
    const radius = safeNum(ov.borderRadius, 0, 120);
    if (radius !== null) {
      wrapperRules.push(`border-radius: ${radius}px !important; overflow: hidden;`);
    }
    const scale = safeNum(ov.fontScale, 60, 180);
    if (scale !== null && scale !== 100) {
      wrapperRules.push(`font-size: ${scale}% !important;`);
    }

    if (wrapperRules.length > 0) {
      parts.push(`${scopeSelector} {\n  ${wrapperRules.join('\n  ')}\n}`);
    }
    if (safeText) {
      parts.push(`${scopeSelector} h1, ${scopeSelector} h2, ${scopeSelector} h3, ${scopeSelector} p, ${scopeSelector} a, ${scopeSelector} li { color: ${safeText}; }`);
    }
    if (safeAccent) {
      parts.push(`${scopeSelector} .pb-accent, ${scopeSelector} [data-pb-accent] { color: ${safeAccent} !important; }`);
      parts.push(`${scopeSelector} .pb-btn-primary { background-color: ${safeAccent} !important; border-color: ${safeAccent} !important; }`);
    }
  }

  const elCss = compileBlockElementOverridesCss(block);
  if (elCss) parts.push(elCss);

  return parts.join('\n\n');
}

export function stripEditorMarkupFromHtml(html: string): string {
  const input = String(html || '');
  // Depth-aware stripping for any element carrying data-pb-editor-ui (handles nested same-tag divs)
  let out = '';
  let idx = 0;
  const openRe = /<([a-z0-9-]+)\b[^>]*\bdata-pb-editor-ui\b[^>]*>/gi;
  let match: RegExpExecArray | null;
  while ((match = openRe.exec(input)) !== null) {
    out += input.slice(idx, match.index);
    const tag = match[1].toLowerCase();
    const isSelfClosing = /\/\s*>$/.test(match[0]);
    if (isSelfClosing) {
      idx = openRe.lastIndex;
      continue;
    }
    const scanRe = new RegExp(`<(\\/)?${tag}\\b[^>]*>`, 'gi');
    scanRe.lastIndex = openRe.lastIndex;
    let depth = 1;
    let sm: RegExpExecArray | null;
    while ((sm = scanRe.exec(input)) !== null) {
      if (sm[1]) {
        depth -= 1;
        if (depth === 0) {
          idx = scanRe.lastIndex;
          openRe.lastIndex = scanRe.lastIndex;
          break;
        }
      } else if (!/\/\s*>$/.test(sm[0])) {
        depth += 1;
      }
    }
    if (depth > 0) {
      idx = input.length;
      break;
    }
  }
  out += input.slice(idx);
  return out
    .replace(/\s+contenteditable=(["'])[^"']*\1/gi, '')
    .replace(/\s+contenteditable\b/gi, '')
    .replace(/\s+data-pb-edit-target=(["'])[^"']*\1/gi, '');
}

export function compileDocumentStylesCss(doc: StudioPageDocument): string {
  const pal = doc.palette || STUDIO_THEME_PRESETS[0];
  const bg = sanitizeColorOrGradient(pal.bg) || '#09090b';
  const surface = sanitizeColorOrGradient(pal.surface) || '#121217';
  const text = sanitizeColorOrGradient(pal.text) || '#f4f4f5';
  const muted = sanitizeColorOrGradient(pal.muted) || '#a1a1aa';
  const accent = sanitizeColorOrGradient(pal.accent) || '#e7b86b';

  const baseReset = `/* Portfolio Builder Visual Studio Compiled Styles */
:root {
  --pb-bg: ${bg};
  --pb-surface: ${surface};
  --pb-text: ${text};
  --pb-muted: ${muted};
  --pb-accent: ${accent};
  --bg: ${bg};
  --surface: ${surface};
  --fg: ${text};
  --text: ${text};
  --muted: ${muted};
  --accent: ${accent};
}
*, *::before, *::after { box-sizing: border-box; }
html, body {
  margin: 0;
  padding: 0;
  background-color: var(--pb-bg);
  color: var(--pb-text);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
img, svg, video { max-width: 100%; height: auto; }
.pb-studio-section { position: relative; width: 100%; }
`;

  // Hoist shared base CSS once per sourceTemplateId (prevents 338 KB font duplication per block)
  const hoistedParts: string[] = [];
  if (doc.templateBaseStyles) {
    for (const [srcId, cssText] of Object.entries(doc.templateBaseStyles)) {
      if (!cssText || !cssText.trim()) continue;
      const safeSrcId = safeElAttrId(srcId);
      const scoped = scopeCssToSection(cssText, `[data-pb-source="${safeSrcId}"]`);
      if (scoped) hoistedParts.push(`/* Shared base styles: ${safeSrcId} */\n${scoped}`);
    }
  }

  const blockCss = doc.blocks
    .map((b) => `/* Section: ${String(b.label || '').replace(/\*\//g, '')} (${safeElAttrId(b.uid)}) */\n${compileBlockScopedCss(b)}`)
    .join('\n\n');

  const custom = doc.customCss && doc.customCss.trim() ? `\n/* Custom CSS */\n${doc.customCss}\n` : '';
  return `${baseReset}\n${hoistedParts.join('\n\n')}\n\n${blockCss}${custom}`;
}

export function compileDocumentBodyHtml(doc: StudioPageDocument): string {
  if (doc.blocks.length === 0) {
    return `<section style="min-height:60vh;display:flex;align-items:center;justify-content:center;padding:48px 24px;text-align:center;">
  <div>
    <h1 style="margin:0 0 10px;font-size:28px;">Your canvas is ready</h1>
    <p style="margin:0;opacity:0.72;max-width:46ch;">Load any catalog template, insert components from Effects Shelf, or paste custom HTML/CSS/JS.</p>
  </div>
</section>`;
  }

  return doc.blocks
    .map((b) => {
      const uid = escapeAttr(safeElAttrId(b.uid));
      const srcAttr = b.sourceTemplateId ? ` data-pb-source="${escapeAttr(safeElAttrId(b.sourceTemplateId))}"` : '';
      const cls = b.sourceTemplateId && doc.documentClasses?.[b.sourceTemplateId]
        ? ` ${String(doc.documentClasses[b.sourceTemplateId]).replace(/[^a-zA-Z0-9 _-]/g, '')}`
        : '';
      const cleanHtml = stripEditorMarkupFromHtml(b.html);
      return `<div class="pb-studio-section${cls}" data-pb-uid="${uid}"${srcAttr} data-pb-label="${escapeAttr(b.label)}">\n${cleanHtml}\n</div>`;
    })
    .join('\n');
}

function collectExternalStylesheets(doc: StudioPageDocument): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const b of doc.blocks) {
    for (const url of b.externalStylesheets || []) {
      const safe = sanitizeUrl(url, 'stylesheet');
      if (safe && !seen.has(safe)) {
        seen.add(safe);
        out.push(safe);
      }
    }
  }
  return out;
}

export function compileDocumentCombinedJs(doc: StudioPageDocument): { classicJs: string; moduleJs: string } {
  const classicParts: string[] = [];
  const moduleParts: string[] = [];

  for (const b of doc.blocks) {
    if (!b.js || !b.js.trim()) continue;
    const safeUid = JSON.stringify(safeElAttrId(b.uid));
    const safeLabel = String(b.label || '').replace(/[\r\n]/g, ' ');
    if (b.jsModule) {
      moduleParts.push(`// Module section: ${safeLabel}\n${b.js}`);
    } else if (b.jsMode === 'scoped-root') {
      classicParts.push(
        `// Scoped component: ${safeLabel} (${safeElAttrId(b.uid)})\n(function () {\n  var nodes = document.querySelectorAll('.pb-studio-section');\n  var root = null;\n  for (var i = 0; i < nodes.length; i++) { if (nodes[i].getAttribute('data-pb-uid') === ${safeUid}) { root = nodes[i]; break; } }\n  if (!root) return;\n  try {\n${b.js}\n  } catch (err) { console.warn('Component script warning:', err); }\n})();`
      );
    } else {
      classicParts.push(
        `// Section: ${safeLabel} (${safeElAttrId(b.uid)})\ntry {\n${b.js}\n} catch (err) { console.warn('Section script warning:', err); }`
      );
    }
  }

  if (doc.customJs && doc.customJs.trim()) {
    classicParts.push(`// Custom JS\ntry {\n${doc.customJs}\n} catch (err) { console.warn('Custom script warning:', err); }`);
  }

  return {
    classicJs: classicParts.join('\n\n'),
    moduleJs: moduleParts.join('\n\n'),
  };
}

function buildInteractiveCanvasBridgeScript(bridgeToken: string): string {
  const safeTok = escapeRawtextClose(JSON.stringify(sanitizeToken(bridgeToken)));
  return `
<style id="pb-canvas-editor-chrome">
  .pb-studio-section {
    outline: 1px dashed rgba(231, 184, 107, 0.16);
    outline-offset: -1px;
    transition: outline-color 140ms ease;
  }
  .pb-studio-section:hover { outline: 1.5px solid rgba(231, 184, 107, 0.55); }
  .pb-studio-section.pb-selected { outline: 2px solid #e7b86b !important; outline-offset: -2px; }
  [data-pb-edit-target="1"] { outline: 2px solid #38bdf8 !important; outline-offset: 2px; border-radius: 3px; }
  #pb-editor-overlay {
    position: fixed; pointer-events: none; z-index: 2147483640;
    border: 1.5px solid #38bdf8; box-sizing: border-box; display: none;
  }
  #pb-editor-pill {
    position: absolute; top: -24px; left: 0; pointer-events: auto;
    display: inline-flex; align-items: center; gap: 6px;
    background: #0f172a; color: #f8fafc; border: 1px solid #38bdf8;
    font: 600 10px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
    padding: 4px 7px; border-radius: 4px; cursor: grab; white-space: nowrap;
  }
  #pb-editor-pill:active { cursor: grabbing; }
</style>
<style id="pb-live-overrides"></style>
<div id="pb-editor-overlay" data-pb-editor-ui="1">
  <div id="pb-editor-pill" data-pb-editor-ui="1" title="Drag to reposition element">
    <span id="pb-editor-dim">0 x 0 px</span>
  </div>
</div>
<script id="pb-canvas-editor-bridge">
(function () {
  var TOKEN = ${safeTok};
  var EDITABLE_TAGS = /^(H1|H2|H3|H4|H5|H6|P|SPAN|A|BUTTON|LI|BLOCKQUOTE|STRONG|EM|SMALL|LABEL|TD|TH|CAPTION|FIGCAPTION)$/;
  var overlay = document.getElementById('pb-editor-overlay');
  var pill = document.getElementById('pb-editor-pill');
  var dimLabel = document.getElementById('pb-editor-dim');
  var liveStyleEl = document.getElementById('pb-live-overrides');
  var activeSection = null;
  var activeEl = null;
  var elSeq = 1;

  function findSectionByUid(uid) {
    var nodes = document.querySelectorAll('.pb-studio-section');
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].getAttribute('data-pb-uid') === uid) return nodes[i];
    }
    return null;
  }

  function findElById(sectionEl, elId) {
    if (!sectionEl) return null;
    var nodes = sectionEl.querySelectorAll('[data-pb-el]');
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].getAttribute('data-pb-el') === elId) return nodes[i];
    }
    return null;
  }

  function sanitizeUrlClient(raw, kind) {
    if (typeof raw !== 'string') return '';
    var t = raw.trim();
    var c = t.replace(/[\\u0000-\\u0020\\u007f]/g, '').toLowerCase();
    if (!t || c.indexOf('javascript:') === 0 || c.indexOf('vbscript:') === 0 || c.indexOf('data:text/html') === 0 || c.indexOf('data:image/svg') === 0) return '';
    if (kind === 'href') {
      if (t.charAt(0) === '#' || c.indexOf('mailto:') === 0 || c.indexOf('tel:') === 0 || c.indexOf('https://') === 0 || c.indexOf('http://') === 0) return t;
      return '';
    }
    if (/^data:image\\/(png|jpeg|webp|gif|avif);base64,/i.test(t)) return t;
    if (c.indexOf('https://') === 0 || c.indexOf('http://') === 0) return t;
    return '';
  }

  function safeCssClient(raw) {
    if (typeof raw !== 'string') return '';
    var v = raw.trim();
    if (!v || /[;{}\\\\]|\\/\\*|\\*\\/|@import|expression\\s*\\(|url\\s*\\(|javascript:|vbscript:|data\\s*:\\s*text\\/html|data\\s*:\\s*image\\/svg/i.test(v)) return '';
    return v;
  }

  function updateOverlay() {
    if (!overlay || !activeEl || !document.body.contains(activeEl)) {
      if (overlay) overlay.style.display = 'none';
      return;
    }
    var r = activeEl.getBoundingClientRect();
    overlay.style.display = 'block';
    overlay.style.left = Math.max(0, r.left) + 'px';
    overlay.style.top = Math.max(0, r.top) + 'px';
    overlay.style.width = Math.max(4, r.width) + 'px';
    overlay.style.height = Math.max(4, r.height) + 'px';
    if (pill) pill.style.top = r.top < 28 ? (r.height + 4) + 'px' : '-24px';
    if (dimLabel) dimLabel.textContent = Math.round(r.width) + ' x ' + Math.round(r.height) + ' px';
  }

  function clearSelectedTargets() {
    document.querySelectorAll('[data-pb-edit-target="1"]').forEach(function (node) {
      node.removeAttribute('data-pb-edit-target');
      if (node.getAttribute('contenteditable') === 'true') node.removeAttribute('contenteditable');
    });
  }

  function snapshotSectionHtml(sectionEl) {
    var clone = sectionEl.cloneNode(true);
    clone.querySelectorAll('[data-pb-editor-ui]').forEach(function (n) { n.remove(); });
    clone.querySelectorAll('[contenteditable]').forEach(function (n) { n.removeAttribute('contenteditable'); });
    clone.querySelectorAll('[data-pb-edit-target]').forEach(function (n) { n.removeAttribute('data-pb-edit-target'); });
    return clone.innerHTML;
  }

  function ensureElId(el) {
    var existing = el.getAttribute('data-pb-el');
    if (existing) return existing;
    elSeq += 1;
    var nextId = 'el-' + elSeq + '-' + Math.random().toString(36).slice(2, 6);
    el.setAttribute('data-pb-el', nextId);
    return nextId;
  }

  function postToParent(payload) {
    payload.token = TOKEN;
    try { window.parent.postMessage(payload, '*'); } catch (err) {}
  }

  document.addEventListener('click', function (e) {
    var target = e.target;
    if (!target || !target.closest) return;
    if (target.closest('[data-pb-editor-ui]')) return;
    var anchor = target.closest('a');
    if (anchor) e.preventDefault();
    var sectionEl = target.closest('.pb-studio-section');
    if (!sectionEl) return;
    var uid = sectionEl.getAttribute('data-pb-uid');
    document.querySelectorAll('.pb-studio-section.pb-selected').forEach(function (s) {
      if (s !== sectionEl) s.classList.remove('pb-selected');
    });
    sectionEl.classList.add('pb-selected');

    var editableEl = target;
    if (!EDITABLE_TAGS.test(editableEl.tagName) && editableEl.tagName !== 'IMG') {
      var closestEditable = target.closest('a,button,h1,h2,h3,h4,h5,h6,p,li,span');
      if (closestEditable && sectionEl.contains(closestEditable)) editableEl = closestEditable;
    }
    clearSelectedTargets();
    var elId = ensureElId(editableEl);
    activeSection = sectionEl;
    activeEl = editableEl;
    editableEl.setAttribute('data-pb-edit-target', '1');
    if (EDITABLE_TAGS.test(editableEl.tagName)) {
      editableEl.setAttribute('contenteditable', 'true');
      try { editableEl.focus({ preventScroll: true }); } catch (err) {}
    }
    var rect = editableEl.getBoundingClientRect();
    var cs = window.getComputedStyle(editableEl);
    updateOverlay();

    postToParent({
      type: 'pb-canvas-select',
      uid: uid,
      elId: elId,
      tagName: editableEl.tagName,
      text: editableEl.innerText || '',
      html: snapshotSectionHtml(sectionEl),
      href: editableEl.getAttribute('href') || '',
      src: editableEl.getAttribute('src') || '',
      alt: editableEl.getAttribute('alt') || '',
      width: Math.round(rect.width),
      height: Math.round(rect.height),
      textAlign: cs.textAlign || 'left',
      fontSize: parseInt(cs.fontSize || '16', 10) || 16
    });
  }, true);

  document.addEventListener('input', function (e) {
    var el = e.target;
    if (!el || !el.closest) return;
    var sectionEl = el.closest('.pb-studio-section');
    if (!sectionEl) return;
    updateOverlay();
    postToParent({
      type: 'pb-canvas-inline-edit',
      uid: sectionEl.getAttribute('data-pb-uid'),
      html: snapshotSectionHtml(sectionEl)
    });
  }, true);

  window.addEventListener('scroll', updateOverlay, { passive: true });
  window.addEventListener('resize', updateOverlay, { passive: true });

  // Flow-preserving pointer drag from dimension grip
  if (pill) {
    pill.addEventListener('pointerdown', function (e) {
      if (!activeEl || !activeSection) return;
      e.preventDefault();
      e.stopPropagation();
      var startX = e.clientX;
      var startY = e.clientY;
      var cs = window.getComputedStyle(activeEl);
      var baseLeft = parseFloat(cs.left) || 0;
      var baseTop = parseFloat(cs.top) || 0;
      var elId = ensureElId(activeEl);
      var uid = activeSection.getAttribute('data-pb-uid');
      pill.setPointerCapture(e.pointerId);

      function onMove(ev) {
        var dx = Math.round(ev.clientX - startX);
        var dy = Math.round(ev.clientY - startY);
        activeEl.style.position = 'relative';
        activeEl.style.left = (baseLeft + dx) + 'px';
        activeEl.style.top = (baseTop + dy) + 'px';
        updateOverlay();
        postToParent({ type: 'pb-canvas-drag', uid: uid, elId: elId, left: Math.round(baseLeft + dx), top: Math.round(baseTop + dy) });
      }
      function onUp() {
        pill.removeEventListener('pointermove', onMove);
        pill.removeEventListener('pointerup', onUp);
      }
      pill.addEventListener('pointermove', onMove);
      pill.addEventListener('pointerup', onUp);
    });
  }

  window.addEventListener('message', function (ev) {
    if (ev.source !== window.parent) return;
    var d = ev.data;
    if (!d || typeof d !== 'object' || d.token !== TOKEN) return;

    if (d.type === 'pb-canvas-highlight' && d.uid) {
      document.querySelectorAll('.pb-studio-section.pb-selected').forEach(function (s) { s.classList.remove('pb-selected'); });
      var sec = findSectionByUid(String(d.uid));
      if (sec) sec.classList.add('pb-selected');
      return;
    }

    if (d.type === 'pb-patch-style' && typeof d.cssText === 'string' && liveStyleEl) {
      liveStyleEl.textContent = d.cssText.replace(/<\\/style/gi, '<\\\\/style');
      updateOverlay();
      return;
    }

    if (d.type === 'pb-canvas-patch-target' && d.uid) {
      var targetSection = findSectionByUid(String(d.uid));
      if (!targetSection) return;
      var editNode = (d.elId && findElById(targetSection, String(d.elId))) || targetSection.querySelector('[data-pb-edit-target="1"]');
      if (!editNode) return;
      if (typeof d.text === 'string' && editNode.tagName !== 'IMG') editNode.textContent = d.text;
      if (typeof d.href === 'string' && editNode.tagName === 'A') {
        var safeHref = sanitizeUrlClient(d.href, 'href');
        if (safeHref) editNode.setAttribute('href', safeHref);
      }
      if (typeof d.src === 'string' && editNode.tagName === 'IMG') {
        var safeSrc = sanitizeUrlClient(d.src, 'src');
        if (safeSrc) editNode.setAttribute('src', safeSrc);
      }
      if (typeof d.alt === 'string' && editNode.tagName === 'IMG') editNode.setAttribute('alt', d.alt);
      updateOverlay();
      postToParent({
        type: 'pb-canvas-inline-edit',
        uid: String(d.uid),
        html: snapshotSectionHtml(targetSection)
      });
      return;
    }

    if (d.type === 'pb-canvas-format-selection' && d.uid) {
      var fmtSec = findSectionByUid(String(d.uid));
      if (!fmtSec) return;
      var sel = window.getSelection();
      if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return;
      var range = sel.getRangeAt(0);
      if (!fmtSec.contains(range.commonAncestorContainer)) return;
      var span = document.createElement('span');
      span.className = 'pb-inline-span';
      if (d.bold) span.style.fontWeight = '700';
      if (d.italic) span.style.fontStyle = 'italic';
      if (d.underline) span.style.textDecoration = 'underline';
      var col = safeCssClient(d.color || '');
      if (col) {
        if (/gradient\\(/i.test(col)) {
          span.style.backgroundImage = col;
          span.style.webkitBackgroundClip = 'text';
          span.style.backgroundClip = 'text';
          span.style.webkitTextFillColor = 'transparent';
        } else {
          span.style.color = col;
          span.style.webkitTextFillColor = 'currentColor';
        }
      }
      try {
        span.appendChild(range.extractContents());
        range.insertNode(span);
        sel.removeAllRanges();
        updateOverlay();
        postToParent({
          type: 'pb-canvas-inline-edit',
          uid: String(d.uid),
          html: snapshotSectionHtml(fmtSec)
        });
      } catch (err) {}
    }
  });
})();
</script>`;
}

export function compileStandaloneHtml(
  doc: StudioPageDocument,
  opts: { interactiveCanvas?: boolean; bridgeToken?: string } = {}
): string {
  const externalLinksMarkup = collectExternalStylesheets(doc)
    .map((u) => `  <link rel="stylesheet" href="${escapeAttr(u)}" />`)
    .join('\n');

  const stylesCss = compileDocumentStylesCss(doc);
  const bodyHtml = compileDocumentBodyHtml(doc);
  const { classicJs, moduleJs } = compileDocumentCombinedJs(doc);
  const safeClassicJs = escapeRawtextClose(classicJs);
  const safeModuleJs = escapeRawtextClose(moduleJs);
  const safeStyleCss = escapeRawtextClose(stylesCss);

  const canvasBridge =
    opts.interactiveCanvas && opts.bridgeToken
      ? buildInteractiveCanvasBridgeScript(opts.bridgeToken)
      : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtmlText(doc.title || 'Portfolio Studio Build')}</title>
${externalLinksMarkup ? `${externalLinksMarkup}\n` : ''}  <style id="pb-compiled-styles">
${safeStyleCss}
  </style>
</head>
<body>
  <main id="pb-studio-root">
${bodyHtml}
  </main>
${safeClassicJs ? `  <script id="pb-compiled-scripts">\n${safeClassicJs}\n  </script>\n` : ''}${safeModuleJs ? `  <script type="module" id="pb-compiled-module">\n${safeModuleJs}\n  </script>\n` : ''}${canvasBridge}
</body>
</html>`;
}

function htmlToJsxMarkup(html: string): string {
  return stripEditorMarkupFromHtml(html)
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\bclass=/g, 'className=')
    .replace(/\bfor=/g, 'htmlFor=')
    .replace(/\btabindex=/gi, 'tabIndex=')
    .replace(/\breadonly\b/gi, 'readOnly')
    .replace(/\bmaxlength=/gi, 'maxLength=')
    .replace(/\bcolspan=/gi, 'colSpan=')
    .replace(/\browspan=/gi, 'rowSpan=')
    .replace(/\bstroke-width=/g, 'strokeWidth=')
    .replace(/\bstroke-linecap=/g, 'strokeLinecap=')
    .replace(/\bstroke-linejoin=/g, 'strokeLinejoin=')
    .replace(/\bfill-rule=/g, 'fillRule=')
    .replace(/\bclip-rule=/g, 'clipRule=')
    .replace(/\bstyle="([^"]*)"/g, (_m, cssText: string) => {
      const entries = cssText
        .split(';')
        .map((pair) => pair.trim())
        .filter(Boolean)
        .map((pair) => {
          const idx = pair.indexOf(':');
          if (idx === -1) return '';
          const rawProp = pair.slice(0, idx).trim();
          const val = pair.slice(idx + 1).trim().replace(/'/g, "\\'");
          if (!rawProp || rawProp.startsWith('-')) return `'${rawProp}': '${val}'`;
          const prop = rawProp.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
          return `${prop}: '${val}'`;
        })
        .filter(Boolean);
      return `style={{ ${entries.join(', ')} }}`;
    })
    .replace(/<(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)(\b[^>]*)?>/gi, (full, tag, attrs = '') => {
      if (full.trim().endsWith('/>')) return full;
      return `<${tag}${attrs} />`;
    });
}

function escapeTemplateLiteral(str: string): string {
  return str.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
}

export function compileForFormat(
  doc: StudioPageDocument,
  format: ExportFormatId
): CompiledFormatOutput {
  const safeStyles = escapeRawtextClose(compileDocumentStylesCss(doc));
  const bodyHtml = compileDocumentBodyHtml(doc);
  const { classicJs, moduleJs } = compileDocumentCombinedJs(doc);
  const combinedJs = escapeRawtextClose([classicJs, moduleJs].filter(Boolean).join('\n\n'));
  const extLinks = collectExternalStylesheets(doc)
    .map((u) => `  <link rel="stylesheet" href="${escapeAttr(u)}" />`)
    .join('\n');
  const title = doc.title || 'Portfolio Studio Build';

  if (format === 'html') {
    return {
      format: 'html',
      label: 'Standalone HTML',
      filename: 'portfolio.html',
      language: 'html',
      code: compileStandaloneHtml(doc),
    };
  }

  if (format === 'split') {
    const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtmlText(title)}</title>
${extLinks ? `${extLinks}\n` : ''}  <link rel="stylesheet" href="./styles.css" />
</head>
<body>
  <main id="pb-studio-root">
${bodyHtml}
  </main>
${classicJs ? '  <script src="./main.js" defer></script>\n' : ''}${moduleJs ? '  <script type="module" src="./module.js"></script>\n' : ''}</body>
</html>`;

    const secondaryFiles = [
      { filename: 'styles.css', language: 'css', code: compileDocumentStylesCss(doc) },
      { filename: 'main.js', language: 'javascript', code: classicJs || '// No classic JavaScript required.\n' },
    ];
    if (moduleJs) {
      secondaryFiles.push({ filename: 'module.js', language: 'javascript', code: moduleJs });
    }

    return {
      format: 'split',
      label: 'Split HTML / CSS / JS',
      filename: 'index.html',
      language: 'html',
      code: indexHtml,
      secondaryFiles,
    };
  }

  if (format === 'tailwind') {
    const pal = doc.palette || STUDIO_THEME_PRESETS[0];
    const tailwindCode = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtmlText(title)}</title>
${extLinks ? `${extLinks}\n` : ''}  <script src="https://cdn.tailwindcss.com"></script>
  <style type="text/tailwindcss">
    @theme {
      --color-bg: ${sanitizeColorOrGradient(pal.bg) || '#09090b'};
      --color-surface: ${sanitizeColorOrGradient(pal.surface) || '#121217'};
      --color-text: ${sanitizeColorOrGradient(pal.text) || '#f4f4f5'};
      --color-accent: ${sanitizeColorOrGradient(pal.accent) || '#e7b86b'};
    }
${safeStyles}
  </style>
</head>
<body class="min-h-screen antialiased">
  <main id="pb-studio-root" class="mx-auto w-full">
${bodyHtml}
  </main>
${combinedJs ? `  <script>\n${combinedJs}\n  </script>\n` : ''}</body>
</html>`;

    return {
      format: 'tailwind',
      label: 'Tailwind CSS',
      filename: 'portfolio-tailwind.html',
      language: 'html',
      code: tailwindCode,
    };
  }

  if (format === 'react-tsx') {
    const jsxBody = htmlToJsxMarkup(bodyHtml).split('\n').map((line) => `      ${line}`).join('\n');
    const reactCode = `import React, { useEffect } from 'react';

const PORTFOLIO_STYLES = \`
${escapeTemplateLiteral(compileDocumentStylesCss(doc))}
\`;

export default function PortfolioPage() {
${classicJs ? `  useEffect(() => {\n    ${classicJs.split('\n').join('\n    ')}\n  }, []);\n` : ''}  return (
    <>
      <style>{PORTFOLIO_STYLES}</style>
      <main id="pb-studio-root">
${jsxBody}
      </main>
    </>
  );
}
`;
    return {
      format: 'react-tsx',
      label: 'React (TSX)',
      filename: 'PortfolioPage.tsx',
      language: 'tsx',
      code: reactCode,
    };
  }

  if (format === 'nextjs') {
    const jsxBody = htmlToJsxMarkup(bodyHtml).split('\n').map((line) => `    ${line}`).join('\n');
    const nextCode = `'use client';

import React, { useEffect } from 'react';
import './styles.css';

export default function Page() {
${classicJs ? `  useEffect(() => {\n    ${classicJs.split('\n').join('\n    ')}\n  }, []);\n` : ''}  return (
    <main id="pb-studio-root">
${jsxBody}
    </main>
  );
}
`;
    return {
      format: 'nextjs',
      label: 'Next.js App Router',
      filename: 'app/page.tsx',
      language: 'tsx',
      code: nextCode,
      secondaryFiles: [
        { filename: 'app/styles.css', language: 'css', code: compileDocumentStylesCss(doc) },
      ],
    };
  }

  if (format === 'vue') {
    const safeVueJs = escapeRawtextClose(classicJs);
    const vueCode = `<script setup lang="ts">
${safeVueJs ? `import { onMounted } from 'vue';\n\nonMounted(() => {\n  ${safeVueJs.split('\n').join('\n  ')}\n});` : '// Static and CSS-powered portfolio template'}
</script>

<template>
  <main id="pb-studio-root">
${bodyHtml.split('\n').map((l) => `    ${l}`).join('\n')}
  </main>
</template>

<style>
${safeStyles}
</style>
`;
    return {
      format: 'vue',
      label: 'Vue 3 SFC',
      filename: 'PortfolioPage.vue',
      language: 'vue',
      code: vueCode,
    };
  }

  const safeSvelteJs = escapeRawtextClose(classicJs);
  const svelteCode = `<script>
${safeSvelteJs ? `  import { onMount } from 'svelte';\n\n  onMount(() => {\n    ${safeSvelteJs.split('\n').join('\n    ')}\n  });` : '  // Static and CSS-powered portfolio template'}
</script>

<main id="pb-studio-root">
${bodyHtml.split('\n').map((l) => `  ${l}`).join('\n')}
</main>

<style>
${safeStyles}
</style>
`;
  return {
    format: 'svelte',
    label: 'Svelte',
    filename: 'PortfolioPage.svelte',
    language: 'svelte',
    code: svelteCode,
  };
}
