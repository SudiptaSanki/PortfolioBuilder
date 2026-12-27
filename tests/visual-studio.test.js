const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const repoRoot = path.resolve(__dirname, '..');
const ts = require(path.join(repoRoot, 'showcase', 'node_modules', 'typescript'));

function loadTsModule(relPath, customRequire) {
  const fullPath = path.join(repoRoot, relPath);
  const src = fs.readFileSync(fullPath, 'utf8');
  const transpiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  });
  const mod = { exports: {} };
  const fn = new vm.Script(
    `(function(exports, require, module, __filename, __dirname) {\n${transpiled.outputText}\n})`,
    { filename: fullPath }
  ).runInThisContext();
  fn(mod.exports, customRequire || require, mod, fullPath, path.dirname(fullPath));
  return mod.exports;
}

const sanitize = loadTsModule('showcase/src/lib/studioSanitize.ts');
const extractor = loadTsModule('showcase/src/lib/templateSectionExtractor.ts', (id) => {
  if (id === './studioSanitize' || id === '@/lib/studioSanitize') return sanitize;
  return require(id);
});
const compilers = loadTsModule('showcase/src/lib/codeCompilers.ts', (id) => {
  if (id === './studioSanitize' || id === '@/lib/studioSanitize') return sanitize;
  if (id === './templateSectionExtractor' || id === '@/lib/templateSectionExtractor') {
    return extractor;
  }
  return require(id);
});

describe('Visual Page Studio: Template Section Extractor & Multi-Framework Compilers', () => {
  const sampleHtmlPath = path.join(
    repoRoot,
    'templates/static/html/agriculture/bio-farmer/algae-glow/index.html'
  );
  const rawHtml = fs.readFileSync(sampleHtmlPath, 'utf8');

  const extracted = extractor.extractSectionsFromHtmlDocument(rawHtml, {
    templateId: 'algae-glow',
    templateName: 'Algae Glow',
    baseDirUrl:
      'https://sudiptasanki.github.io/PortfolioBuilder/agriculture/bio-farmer/algae-glow/',
  });

  const doc = {
    title: 'Algae Glow Studio Remix',
    palette: compilers.STUDIO_THEME_PRESETS[0],
    blocks: extracted.sections,
  };

  it('extracts modular sections from real template HTML documents', () => {
    assert.ok(
      extracted.sections.length >= 2,
      `Expected >= 2 sections, got ${extracted.sections.length}`
    );
    assert.ok(extracted.sections[0].uid.startsWith('tpl-'));
    assert.ok(extracted.sections[0].label.length > 0);
  });

  it('scopes global selectors cleanly under section attribute selectors', () => {
    const scopedCss = extractor.scopeCssToSection(
      ':root { --a: 1; } body { color: #fff; } .card { padding: 12px; }',
      '[data-pb-uid="sec-1"]'
    );
    assert.ok(scopedCss.includes('[data-pb-uid="sec-1"] { --a: 1; }'));
    assert.ok(scopedCss.includes('[data-pb-uid="sec-1"] { color: #fff; }'));
    assert.ok(scopedCss.includes('[data-pb-uid="sec-1"] .card { padding: 12px; }'));
  });

  it('compiles standalone HTML with token-authenticated interactive canvas bridge', () => {
    const standaloneInteractive = compilers.compileStandaloneHtml(doc, {
      interactiveCanvas: true,
      bridgeToken: 'tok_test_123',
    });
    assert.equal(standaloneInteractive.includes('id="pb-canvas-editor-bridge"'), true);
    assert.equal(standaloneInteractive.includes('"tok_test_123"'), true);
    assert.equal(standaloneInteractive.includes('id="pb-studio-root"'), true);

    const standaloneClean = compilers.compileStandaloneHtml(doc, {
      interactiveCanvas: false,
    });
    assert.equal(standaloneClean.includes('id="pb-canvas-editor-bridge"'), false);
    assert.equal(standaloneClean.includes('BroadcastChannel'), false);
  });

  it('compiles all 7 export formats cleanly', () => {
    const htmlOut = compilers.compileForFormat(doc, 'html');
    const splitOut = compilers.compileForFormat(doc, 'split');
    const twOut = compilers.compileForFormat(doc, 'tailwind');
    const reactOut = compilers.compileForFormat(doc, 'react-tsx');
    const nextOut = compilers.compileForFormat(doc, 'nextjs');
    const vueOut = compilers.compileForFormat(doc, 'vue');
    const svelteOut = compilers.compileForFormat(doc, 'svelte');

    assert.ok(htmlOut.code.includes('<!DOCTYPE html>'));
    assert.ok(splitOut.code.includes('./styles.css'));
    assert.equal(splitOut.secondaryFiles.length, 2);
    assert.ok(twOut.code.includes('cdn.tailwindcss.com'));
    assert.ok(reactOut.code.includes('export default function PortfolioPage'));
    assert.ok(nextOut.code.includes("'use client';"));
    assert.ok(nextOut.code.includes('export default function Page()'));
    assert.ok(vueOut.code.includes('<script setup lang="ts">'));
    assert.ok(svelteOut.code.includes('<main id="pb-studio-root">'));
  });
});
