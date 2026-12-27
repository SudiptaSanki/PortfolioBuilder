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
const sampler = loadTsModule('showcase/src/lib/showcaseSampler.ts');

describe('Studio Security: URL, CSS, Rawtext, and Key Sanitizers', () => {
  it('blocks dangerous protocols and SVG data URLs', () => {
    assert.equal(sanitize.sanitizeUrl('javascript:alert(1)', 'href'), '');
    assert.equal(sanitize.sanitizeUrl('  JaVaScRiPt:alert(1)', 'href'), '');
    assert.equal(sanitize.sanitizeUrl('vbscript:msgbox(1)', 'href'), '');
    assert.equal(sanitize.sanitizeUrl('data:text/html,<script>alert(1)</script>', 'href'), '');
    assert.equal(sanitize.sanitizeUrl('data:image/svg+xml;base64,PHN2Zz4=', 'src'), '');
    assert.equal(sanitize.sanitizeUrl('javascript:alert(1)', 'src'), '');
  });

  it('allows safe https, mailto, anchor, and bounded raster data URLs', () => {
    assert.equal(sanitize.sanitizeUrl('https://example.com/a.webp', 'src'), 'https://example.com/a.webp');
    assert.equal(sanitize.sanitizeUrl('mailto:hi@example.com', 'href'), 'mailto:hi@example.com');
    assert.equal(sanitize.sanitizeUrl('#work', 'href'), '#work');
    const tinyPng = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';
    assert.equal(sanitize.sanitizeUrl(tinyPng, 'src'), tinyPng);
    const hugePng = `data:image/png;base64,${'A'.repeat(3_000_000)}`;
    assert.equal(sanitize.sanitizeUrl(hugePng, 'src'), '');
  });

  it('escapes rawtext closing tags and blocks unsafe CSS values', () => {
    assert.ok(!sanitize.escapeRawtextClose('</script><script>x</script>').toLowerCase().includes('</script'));
    assert.ok(!sanitize.escapeRawtextClose('</style><style>x</style>').toLowerCase().includes('</style'));
    assert.equal(sanitize.sanitizeCssValue('expression(alert(1))'), '');
    assert.equal(sanitize.sanitizeCssValue('@import url(https://evil.test/x.css)'), '');
    assert.equal(sanitize.sanitizeCssValue('url(data:image/svg+xml;base64,abc)'), '');
    assert.equal(sanitize.sanitizeColorOrGradient('linear-gradient(90deg, #e7b86b, #f472b6)'), 'linear-gradient(90deg, #e7b86b, #f472b6)');
  });

  it('sanitizes favorite keys with spaces while stripping path/markup chars', () => {
    const cleaned = sanitize.sanitizeFavoriteNames([
      'Kora Analog Darkroom Studio',
      'bad/path/../name<script>',
      '',
      'Kora Analog Darkroom Studio',
    ]);
    assert.deepEqual(cleaned, ['Kora Analog Darkroom Studio', 'badpath.namescript']);
  });
});

describe('Template Section Extractor: Real Holt & Kora Benchmarks', () => {
  const holtDir = path.join(repoRoot, 'templates/static/html/creative/industrial-designer/holt-industrial-spatial-studio');
  const koraDir = path.join(repoRoot, 'templates/static/html/creative/photographer/kora-analog-darkroom-studio');

  it('resolves stylesheet-relative asset URLs and preserves CSS scoping on Holt', () => {
    const html = fs.readFileSync(path.join(holtDir, 'index.html'), 'utf8');
    const css = fs.readFileSync(path.join(holtDir, 'assets/css/main.css'), 'utf8');
    const cssBase = 'https://sudiptasanki.github.io/PortfolioBuilder/creative/industrial-designer/holt-industrial-spatial-studio/assets/css/';
    const rewrittenCss = extractor.rewriteRelativeAssetUrls(css, cssBase);
    const bundle = extractor.extractSectionsFromHtmlDocument(html, {
      templateId: 'holt-industrial-spatial-studio',
      templateName: 'Holt Industrial Spatial Studio',
      baseDirUrl: 'https://sudiptasanki.github.io/PortfolioBuilder/creative/industrial-designer/holt-industrial-spatial-studio/',
      extraCss: rewrittenCss,
      extraCssAlreadyRewritten: true,
    });
    assert.ok(bundle.sections.length >= 2);
    const scoped = extractor.scopeCssToSection(':root { --x: 1; } :is(h1, h2) { margin: 0; }', '[data-pb-uid="s1"]');
    assert.ok(scoped.includes('[data-pb-uid="s1"] :is(h1, h2)'));
    assert.ok(
      !rewrittenCss.includes('url("../img/') && !rewrittenCss.includes("url('../img/"),
      'Expected stylesheet-relative ../img/ URLs to be rewritten'
    );
    const sampleResolved = extractor.rewriteRelativeAssetUrls('background: url(../img/grain.png);', cssBase);
    assert.ok(sampleResolved.includes('/holt-industrial-spatial-studio/assets/img/grain.png'));
  });

  it('extracts Kora sections cleanly and escapes fallback metadata HTML', () => {
    const html = fs.readFileSync(path.join(koraDir, 'index.html'), 'utf8');
    const bundle = extractor.extractSectionsFromHtmlDocument(html, {
      templateId: 'kora-analog-darkroom-studio',
      templateName: 'Kora Analog Darkroom Studio',
      baseDirUrl: 'https://sudiptasanki.github.io/PortfolioBuilder/creative/photographer/kora-analog-darkroom-studio/',
    });
    assert.ok(bundle.sections.length >= 2);

    const fallback = extractor.buildFallbackSectionsFromMetadata({
      id: 'xss-test',
      name: '<img src=x onerror=alert(1)>',
      path: 'templates/static/html/xss-test',
    });
    assert.ok(!fallback.sections[0].html.includes('<img src=x'));
    assert.ok(fallback.sections[0].html.includes('&lt;img'));
  });
});

describe('Code Compilers: Breakpoints, Scoped JS, Stripping, Rawtext & Next.js Export', () => {
  const doc = {
    title: 'Security </script><script>window.parent.__pbXss=9</script>',
    palette: compilers.STUDIO_THEME_PRESETS[0],
    blocks: [
      {
        uid: 'sec-1',
        kind: 'hero',
        label: 'Hero',
        html: '<section><h1 data-pb-el="el-1" contenteditable="true" data-pb-edit-target="1">Hello</h1><div data-pb-editor-ui="1"><span>100 x 40 px</span></div></section>',
        css: 'h1 { color: white; }',
        js: 'root.dataset.scoped = "yes";',
        jsMode: 'scoped-root',
        elementStyles: {
          'el-1': {
            base: { paddingTop: 24, textAlign: 'center' },
            tablet: { fontSizePx: 36 },
            mobile: { paddingTop: 12 },
          },
        },
      },
    ],
  };

  it('compiles responsive element override media queries and strips editor chrome', () => {
    const css = compilers.compileDocumentStylesCss(doc);
    assert.ok(css.includes('padding-top: 24px;'));
    assert.ok(css.includes('@media (max-width: 1024px)'));
    assert.ok(css.includes('font-size: 36px;'));
    assert.ok(css.includes('@media (max-width: 640px)'));
    assert.ok(css.includes('padding-top: 12px;'));

    const body = compilers.compileDocumentBodyHtml(doc);
    assert.ok(!body.includes('data-pb-editor-ui'));
    assert.ok(!body.includes('contenteditable'));
    assert.ok(!body.includes('data-pb-edit-target'));
  });

  it('wraps scoped-root scripts cleanly and emits Next.js app/styles.css instead of styled-jsx', () => {
    const js = compilers.compileDocumentCombinedJs(doc);
    assert.ok(js.classicJs.includes("getAttribute('data-pb-uid') === \"sec-1\""));
    assert.equal(js.moduleJs, '');

    const nextOut = compilers.compileForFormat(doc, 'nextjs');
    assert.ok(!nextOut.code.includes('<style jsx global>'));
    assert.ok(nextOut.secondaryFiles?.some((f) => f.filename.includes('styles.css')));

    const standalone = compilers.compileStandaloneHtml(doc, { interactiveCanvas: false });
    assert.ok(!standalone.includes('<script>window.parent.__pbXss=9</script>'));
  });

  it('escapes nested editor chrome, Vue/Svelte rawtext, %23 fragments, and blob shell titles', () => {
    const nested = compilers.stripEditorMarkupFromHtml(
      '<p>Keep</p><div data-pb-editor-ui="1"><div><span>10 x 10</span></div></div><p>After</p>'
    );
    assert.equal(nested, '<p>Keep</p><p>After</p>');

    const rawDoc = {
      title: 'x" onload="alert(1)',
      palette: compilers.STUDIO_THEME_PRESETS[0],
      blocks: [
        {
          uid: 's-raw',
          kind: 'hero',
          label: 'Raw',
          html: '<p>Hi</p>',
          css: '',
          js: 'const s = "</script><script>alert(1)</script>";',
        },
      ],
    };
    const vueOut = compilers.compileForFormat(rawDoc, 'vue');
    const svelteOut = compilers.compileForFormat(rawDoc, 'svelte');
    assert.ok(!vueOut.code.toLowerCase().includes('"</script>'));
    assert.ok(!svelteOut.code.toLowerCase().includes('"</script>'));

    const svgFrag = extractor.rewriteRelativeAssetUrls(
      'filter: url(%23n);',
      'https://example.com/assets/css/'
    );
    assert.equal(svgFrag, 'filter: url(%23n);');

    const shellSrc = fs.readFileSync(path.join(repoRoot, 'showcase/src/lib/studioBlobShell.ts'), 'utf8');
    assert.ok(shellSrc.includes('escapeHtml(title'));
    assert.ok(shellSrc.includes('html: latestHtml'));
  });
});

describe('Showcase Curation & Featured Registry', () => {
  const featured = JSON.parse(fs.readFileSync(path.join(repoRoot, 'registry/featured.json'), 'utf8'));

  it('includes Holt and Kora in heroIds and excludes flagged templates and genre-lab tag', () => {
    assert.ok(Array.isArray(featured.heroIds));
    assert.ok(featured.heroIds.includes('holt-industrial-spatial-studio'));
    assert.ok(featured.heroIds.includes('kora-analog-darkroom-studio'));

    for (const badId of [
      'game-developer-deep',
      'novelist-warm',
      '8-biome-3d-explorer',
      '3d-hologram-dev',
    ]) {
      assert.ok(!featured.heroIds.includes(badId), `${badId} must not be in heroIds`);
      assert.ok(featured.excludedFromShowcaseIds.includes(badId), `${badId} must be excluded`);
    }
    assert.ok(featured.excludedFromShowcaseTags.includes('genre-lab'));

    const mockList = [
      { id: 'holt-industrial-spatial-studio', tags: ['industrial'], registeredAt: '2026-12-10' },
      { id: '3d-hologram-dev', tags: ['3d'], registeredAt: '2026-12-10' },
      { id: 'sample-genre', tags: ['genre-lab'], registeredAt: '2026-12-10' },
    ];
    const buckets = sampler.partitionTemplatesByEra(mockList, {
      excludeIds: featured.excludedFromShowcaseIds,
      excludeTags: featured.excludedFromShowcaseTags,
    });
    const combined = [...buckets.latest, ...buckets['mid-journey'], ...buckets.classic].map((t) => t.id);
    assert.deepEqual(combined, ['holt-industrial-spatial-studio']);
  });
});
