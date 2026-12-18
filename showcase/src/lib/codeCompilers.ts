/**
 * showcase/src/lib/codeCompilers.ts
 * Multi-framework compiler, live canvas editor bridge, and blob: tab generator
 * for Visual Page Studio.
 */

import {
  scopeCssToSection,
  type StudioSectionBlock,
} from './templateSectionExtractor';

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
  {
    id: 'obsidian-gold',
    name: 'Obsidian Gold',
    bg: '#09090b',
    surface: '#121217',
    text: '#f4f4f5',
    muted: '#a1a1aa',
    accent: '#e7b86b',
  },
  {
    id: 'slate-emerald',
    name: 'Slate Emerald',
    bg: '#0a0f0d',
    surface: '#111916',
    text: '#ecfdf5',
    muted: '#9ca3af',
    accent: '#34d399',
  },
  {
    id: 'paper-editorial',
    name: 'Paper Editorial',
    bg: '#faf8f5',
    surface: '#f0ece4',
    text: '#18181b',
    muted: '#52525b',
    accent: '#b45309',
  },
  {
    id: 'cyber-violet',
    name: 'Cyber Violet',
    bg: '#090812',
    surface: '#131124',
    text: '#f5f3ff',
    muted: '#a1a1aa',
    accent: '#a78bfa',
  },
  {
    id: 'cobalt-ink',
    name: 'Cobalt Ink',
    bg: '#080c14',
    surface: '#101827',
    text: '#f1f5f9',
    muted: '#94a3b8',
    accent: '#38bdf8',
  },
  {
    id: 'crimson-studio',
    name: 'Crimson Studio',
    bg: '#0c090a',
    surface: '#171113',
    text: '#fafafa',
    muted: '#a1a1aa',
    accent: '#f87171',
  },
];

export interface StudioPageDocument {
  title: string;
  palette: StudioThemePalette;
  blocks: StudioSectionBlock[];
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

export function compileBlockScopedCss(block: StudioSectionBlock): string {
  const scopeSelector = `[data-pb-uid="${block.uid}"]`;
  const parts: string[] = [];

  if (block.css && block.css.trim()) {
    const scoped = scopeCssToSection(block.css, scopeSelector);
    if (scoped) parts.push(scoped);
  }

  const ov = block.overrides;
  if (ov) {
    const wrapperRules: string[] = [];
    if (ov.bgColor) {
      wrapperRules.push(`background-color: ${ov.bgColor} !important;`);
    }
    if (ov.textColor) {
      wrapperRules.push(`color: ${ov.textColor} !important;`);
    }
    if (ov.accentColor) {
      wrapperRules.push(`--accent: ${ov.accentColor}; --pb-accent: ${ov.accentColor};`);
    }
    if (typeof ov.paddingY === 'number' && Number.isFinite(ov.paddingY)) {
      wrapperRules.push(`padding-top: ${ov.paddingY}px !important; padding-bottom: ${ov.paddingY}px !important;`);
    }
    if (typeof ov.borderRadius === 'number' && Number.isFinite(ov.borderRadius)) {
      wrapperRules.push(`border-radius: ${ov.borderRadius}px !important; overflow: hidden;`);
    }
    if (typeof ov.fontScale === 'number' && Number.isFinite(ov.fontScale) && ov.fontScale !== 100) {
      wrapperRules.push(`font-size: ${ov.fontScale}% !important;`);
    }

    if (wrapperRules.length > 0) {
      parts.push(`${scopeSelector} {\n  ${wrapperRules.join('\n  ')}\n}`);
    }
    if (ov.textColor) {
      parts.push(`${scopeSelector} h1, ${scopeSelector} h2, ${scopeSelector} h3, ${scopeSelector} p, ${scopeSelector} a, ${scopeSelector} li { color: ${ov.textColor}; }`);
    }
    if (ov.accentColor) {
      parts.push(`${scopeSelector} .pb-accent, ${scopeSelector} [data-pb-accent] { color: ${ov.accentColor} !important; }`);
      parts.push(`${scopeSelector} .pb-btn-primary { background-color: ${ov.accentColor} !important; border-color: ${ov.accentColor} !important; }`);
    }
  }

  return parts.join('\n\n');
}

export function compileDocumentStylesCss(doc: StudioPageDocument): string {
  const pal = doc.palette || STUDIO_THEME_PRESETS[0];
  const baseReset = `/* Portfolio Builder Visual Studio Compiled Styles */
:root {
  --pb-bg: ${pal.bg};
  --pb-surface: ${pal.surface};
  --pb-text: ${pal.text};
  --pb-muted: ${pal.muted};
  --pb-accent: ${pal.accent};
  --bg: ${pal.bg};
  --surface: ${pal.surface};
  --fg: ${pal.text};
  --text: ${pal.text};
  --muted: ${pal.muted};
  --accent: ${pal.accent};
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

  const blockCss = doc.blocks
    .map((b) => `/* Section: ${b.label.replace(/\*\//g, '')} (${b.uid}) */\n${compileBlockScopedCss(b)}`)
    .join('\n\n');

  const custom = doc.customCss && doc.customCss.trim() ? `\n/* Custom CSS */\n${doc.customCss}\n` : '';
  return `${baseReset}\n${blockCss}${custom}`;
}

export function compileDocumentBodyHtml(doc: StudioPageDocument): string {
  if (doc.blocks.length === 0) {
    return `<section style="min-height:60vh;display:flex;align-items:center;justify-content:center;padding:48px 24px;text-align:center;">
  <div>
    <h1 style="margin:0 0 10px;font-size:28px;">Your canvas is ready</h1>
    <p style="margin:0;opacity:0.72;max-width:46ch;">Add sections from any of the 917 templates or insert ready blocks from the left panel.</p>
  </div>
</section>`;
  }

  return doc.blocks
    .map(
      (b) =>
        `<div class="pb-studio-section" data-pb-uid="${escapeAttr(b.uid)}" data-pb-label="${escapeAttr(b.label)}">\n${b.html}\n</div>`
    )
    .join('\n');
}

export function compileDocumentCombinedJs(doc: StudioPageDocument): string {
  const parts: string[] = [];
  for (const b of doc.blocks) {
    if (b.js && b.js.trim()) {
      parts.push(`// Section: ${b.label} (${b.uid})\ntry {\n${b.js}\n} catch (err) { console.warn('Section script warning:', err); }`);
    }
  }
  if (doc.customJs && doc.customJs.trim()) {
    parts.push(`// Custom JS\ntry {\n${doc.customJs}\n} catch (err) { console.warn('Custom script warning:', err); }`);
  }
  return parts.join('\n\n');
}

function buildInteractiveCanvasBridgeScript(): string {
  return `
<style id="pb-canvas-editor-chrome">
  .pb-studio-section {
    outline: 1px dashed rgba(231, 184, 107, 0.16);
    outline-offset: -1px;
    transition: outline-color 140ms ease;
  }
  .pb-studio-section:hover {
    outline: 1.5px solid rgba(231, 184, 107, 0.55);
  }
  .pb-studio-section.pb-selected {
    outline: 2px solid #e7b86b !important;
    outline-offset: -2px;
  }
  [data-pb-edit-target="1"] {
    outline: 2px solid #38bdf8 !important;
    outline-offset: 2px;
    border-radius: 4px;
  }
</style>
<script id="pb-canvas-editor-bridge">
(function () {
  var EDITABLE_TAGS = /^(H1|H2|H3|H4|H5|H6|P|SPAN|A|BUTTON|LI|BLOCKQUOTE|STRONG|EM|SMALL|LABEL|TD|TH|CAPTION|FIGCAPTION)$/;
  function clearSelectedTargets() {
    document.querySelectorAll('[data-pb-edit-target="1"]').forEach(function (node) {
      node.removeAttribute('data-pb-edit-target');
      if (node.getAttribute('contenteditable') === 'true') {
        node.removeAttribute('contenteditable');
      }
    });
  }
  function snapshotSectionHtml(sectionEl) {
    var clone = sectionEl.cloneNode(true);
    clone.querySelectorAll('[contenteditable]').forEach(function (n) { n.removeAttribute('contenteditable'); });
    clone.querySelectorAll('[data-pb-edit-target]').forEach(function (n) { n.removeAttribute('data-pb-edit-target'); });
    return clone.innerHTML;
  }
  document.addEventListener('click', function (e) {
    var target = e.target;
    if (!target || !target.closest) return;
    var anchor = target.closest('a');
    if (anchor) e.preventDefault();
    var sectionEl = target.closest('.pb-studio-section[data-pb-uid]');
    if (!sectionEl) return;
    var uid = sectionEl.getAttribute('data-pb-uid');
    document.querySelectorAll('.pb-studio-section.pb-selected').forEach(function (s) {
      if (s !== sectionEl) s.classList.remove('pb-selected');
    });
    sectionEl.classList.add('pb-selected');

    var editableEl = target;
    if (!EDITABLE_TAGS.test(editableEl.tagName) && editableEl.tagName !== 'IMG') {
      var closestEditable = target.closest('a,button,h1,h2,h3,h4,h5,h6,p,li,span');
      if (closestEditable && sectionEl.contains(closestEditable)) {
        editableEl = closestEditable;
      }
    }
    clearSelectedTargets();
    editableEl.setAttribute('data-pb-edit-target', '1');
    if (EDITABLE_TAGS.test(editableEl.tagName)) {
      editableEl.setAttribute('contenteditable', 'true');
      try { editableEl.focus({ preventScroll: true }); } catch (err) {}
    }
    try {
      window.parent.postMessage({
        type: 'pb-canvas-select',
        uid: uid,
        tagName: editableEl.tagName,
        text: editableEl.innerText || '',
        href: editableEl.getAttribute('href') || '',
        src: editableEl.getAttribute('src') || '',
        alt: editableEl.getAttribute('alt') || ''
      }, '*');
    } catch (err) {}
  }, true);

  document.addEventListener('input', function (e) {
    var el = e.target;
    if (!el || !el.closest) return;
    var sectionEl = el.closest('.pb-studio-section[data-pb-uid]');
    if (!sectionEl) return;
    var uid = sectionEl.getAttribute('data-pb-uid');
    try {
      window.parent.postMessage({
        type: 'pb-canvas-inline-edit',
        uid: uid,
        html: snapshotSectionHtml(sectionEl)
      }, '*');
    } catch (err) {}
  }, true);

  window.addEventListener('message', function (ev) {
    var d = ev.data;
    if (!d || typeof d !== 'object') return;
    if (d.type === 'pb-canvas-highlight' && d.uid) {
      document.querySelectorAll('.pb-studio-section.pb-selected').forEach(function (s) {
        s.classList.remove('pb-selected');
      });
      var sec = document.querySelector('.pb-studio-section[data-pb-uid="' + d.uid + '"]');
      if (sec) sec.classList.add('pb-selected');
      return;
    }
    if (d.type === 'pb-canvas-patch-target' && d.uid) {
      var targetSection = document.querySelector('.pb-studio-section[data-pb-uid="' + d.uid + '"]');
      if (!targetSection) return;
      var editNode = targetSection.querySelector('[data-pb-edit-target="1"]');
      if (!editNode) return;
      if (typeof d.text === 'string' && editNode.tagName !== 'IMG') {
        editNode.innerText = d.text;
      }
      if (typeof d.href === 'string' && editNode.tagName === 'A') {
        editNode.setAttribute('href', d.href);
      }
      if (typeof d.src === 'string' && editNode.tagName === 'IMG') {
        editNode.setAttribute('src', d.src);
      }
      if (typeof d.alt === 'string' && editNode.tagName === 'IMG') {
        editNode.setAttribute('alt', d.alt);
      }
      try {
        window.parent.postMessage({
          type: 'pb-canvas-inline-edit',
          uid: d.uid,
          html: snapshotSectionHtml(targetSection)
        }, '*');
      } catch (err) {}
    }
  });
})();
</script>`;
}

function buildLiveBlobChannelScript(channelName: string): string {
  const safeChannel = channelName.replace(/[^a-zA-Z0-9_-]/g, '');
  return `
<script id="pb-blob-live-sync">
(function () {
  if (typeof BroadcastChannel === 'undefined') return;
  try {
    var ch = new BroadcastChannel('${safeChannel}');
    ch.addEventListener('message', function (ev) {
      var d = ev.data;
      if (!d || d.type !== 'pb-blob-sync') return;
      if (typeof d.title === 'string') document.title = d.title;
      var styleEl = document.getElementById('pb-compiled-styles');
      if (styleEl && typeof d.stylesCss === 'string') styleEl.textContent = d.stylesCss;
      var rootEl = document.getElementById('pb-studio-root');
      if (rootEl && typeof d.bodyHtml === 'string') rootEl.innerHTML = d.bodyHtml;
    });
  } catch (err) {}
})();
</script>`;
}

export function compileStandaloneHtml(
  doc: StudioPageDocument,
  opts: { liveBlobChannel?: string; interactiveCanvas?: boolean } = {}
): string {
  const extLinksSet = new Set<string>();
  for (const b of doc.blocks) {
    for (const url of b.externalStylesheets || []) {
      if (url) extLinksSet.add(url);
    }
  }
  const externalLinksMarkup = Array.from(extLinksSet)
    .map((u) => `  <link rel="stylesheet" href="${escapeAttr(u)}" />`)
    .join('\n');

  const stylesCss = compileDocumentStylesCss(doc);
  const bodyHtml = compileDocumentBodyHtml(doc);
  const combinedJs = compileDocumentCombinedJs(doc);
  const safeScriptJs = combinedJs.replace(/<\/script>/gi, '<\\/script>');
  const safeStyleCss = stylesCss.replace(/<\/style>/gi, '<\\/style>');

  const canvasBridge = opts.interactiveCanvas ? buildInteractiveCanvasBridgeScript() : '';
  const blobBridge = opts.liveBlobChannel ? buildLiveBlobChannelScript(opts.liveBlobChannel) : '';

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
${safeScriptJs ? `  <script id="pb-compiled-scripts">\n${safeScriptJs}\n  </script>\n` : ''}${canvasBridge}${blobBridge}
</body>
</html>`;
}

function htmlToJsxMarkup(html: string): string {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\bclass=/g, 'className=')
    .replace(/\bfor=/g, 'htmlFor=')
    .replace(/\btabindex=/gi, 'tabIndex=')
    .replace(/\breadonly\b/gi, 'readOnly')
    .replace(/\bmaxlength=/gi, 'maxLength=')
    .replace(/\bcolspan=/gi, 'colSpan=')
    .replace(/\browspan=/gi, 'rowSpan=')
    .replace(/\bcontenteditable=/gi, 'contentEditable=')
    .replace(/\bstroke-width=/g, 'strokeWidth=')
    .replace(/\bstroke-linecap=/g, 'strokeLinecap=')
    .replace(/\bstroke-linejoin=/g, 'strokeLinejoin=')
    .replace(/\bfill-rule=/g, 'fillRule=')
    .replace(/\bclip-rule=/g, 'clipRule=')
    // Neutralize inline HTML style="..." strings safely into JSX comment note if complex, or convert simple ones
    .replace(/\bstyle="([^"]*)"/g, (_m, cssText: string) => {
      const entries = cssText
        .split(';')
        .map((pair) => pair.trim())
        .filter(Boolean)
        .map((pair) => {
          const idx = pair.indexOf(':');
          if (idx === -1) return '';
          const prop = pair
            .slice(0, idx)
            .trim()
            .replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
          const val = pair.slice(idx + 1).trim().replace(/'/g, "\\'");
          if (!prop || prop.startsWith('-')) return `'${pair.slice(0, idx).trim()}': '${val}'`;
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
  const safeStyles = compileDocumentStylesCss(doc);
  const bodyHtml = compileDocumentBodyHtml(doc);
  const combinedJs = compileDocumentCombinedJs(doc);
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
  <link rel="stylesheet" href="./styles.css" />
</head>
<body>
  <main id="pb-studio-root">
${bodyHtml}
  </main>
${combinedJs ? '  <script src="./main.js" defer></script>\n' : ''}</body>
</html>`;

    return {
      format: 'split',
      label: 'Split HTML / CSS / JS',
      filename: 'index.html',
      language: 'html',
      code: indexHtml,
      secondaryFiles: [
        { filename: 'styles.css', language: 'css', code: safeStyles },
        { filename: 'main.js', language: 'javascript', code: combinedJs || '// No custom JavaScript required.\n' },
      ],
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
  <script src="https://cdn.tailwindcss.com"></script>
  <style type="text/tailwindcss">
    @theme {
      --color-bg: ${pal.bg};
      --color-surface: ${pal.surface};
      --color-text: ${pal.text};
      --color-accent: ${pal.accent};
    }
${safeStyles}
  </style>
</head>
<body class="min-h-screen bg-[${pal.bg}] text-[${pal.text}] antialiased selection:bg-[${pal.accent}] selection:text-black">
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
    const jsxBody = htmlToJsxMarkup(bodyHtml)
      .split('\n')
      .map((line) => `      ${line}`)
      .join('\n');

    const reactCode = `import React, { useEffect } from 'react';

const PORTFOLIO_STYLES = \`
${escapeTemplateLiteral(safeStyles)}
\`;

export default function PortfolioPage() {
${
  combinedJs
    ? `  useEffect(() => {\n    ${combinedJs.split('\n').join('\n    ')}\n  }, []);\n`
    : ''
}  return (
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
    const jsxBody = htmlToJsxMarkup(bodyHtml)
      .split('\n')
      .map((line) => `      ${line}`)
      .join('\n');

    const nextCode = `'use client';

import React, { useEffect } from 'react';

const PORTFOLIO_STYLES = \`
${escapeTemplateLiteral(safeStyles)}
\`;

export default function Page() {
${
  combinedJs
    ? `  useEffect(() => {\n    ${combinedJs.split('\n').join('\n    ')}\n  }, []);\n`
    : ''
}  return (
    <>
      <style jsx global>{\`\${PORTFOLIO_STYLES}\`}</style>
      <main id="pb-studio-root">
${jsxBody}
      </main>
    </>
  );
}
`;

    return {
      format: 'nextjs',
      label: 'Next.js App Router',
      filename: 'app/page.tsx',
      language: 'tsx',
      code: nextCode,
    };
  }

  if (format === 'vue') {
    const vueCode = `<script setup lang="ts">
${
  combinedJs
    ? `import { onMounted } from 'vue';\n\nonMounted(() => {\n  ${combinedJs.split('\n').join('\n  ')}\n});`
    : '// Static and CSS-powered portfolio template'
}
</script>

<template>
  <main id="pb-studio-root">
${bodyHtml
  .split('\n')
  .map((l) => `    ${l}`)
  .join('\n')}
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

  const svelteCode = `<script>
${
  combinedJs
    ? `  import { onMount } from 'svelte';\n\n  onMount(() => {\n    ${combinedJs.split('\n').join('\n    ')}\n  });`
    : '  // Static and CSS-powered portfolio template'
}
</script>

<main id="pb-studio-root">
${bodyHtml
  .split('\n')
  .map((l) => `  ${l}`)
  .join('\n')}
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
