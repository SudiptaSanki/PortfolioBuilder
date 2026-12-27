import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  SLOP_INDICATORS,
  runSlopIndicators,
  getIndicator,
  indicatorIds,
  listIndicators,
  colorsInValue,
  utilityColor,
} from '../rules/slop-indicators.js';
import { loadProject } from '../lib/source.js';

const audit = (html, css = '') => loadProject({ html, css });

async function findingsFor(html, css = '') {
  const ctx = await audit(html, css);
  return runSlopIndicators(ctx);
}

async function idsFor(html, css = '') {
  return (await findingsFor(html, css)).map((finding) => finding.id);
}

describe('slop indicators: metadata', () => {
  it('ships exactly twenty indicators', () => {
    assert.equal(SLOP_INDICATORS.length, 20);
  });

  it('has unique ids', () => {
    const ids = indicatorIds();
    assert.equal(new Set(ids).size, ids.length);
  });

  it('weights sum to 100', () => {
    const total = SLOP_INDICATORS.reduce((sum, indicator) => sum + indicator.weight, 0);
    assert.equal(total, 100);
  });

  it('each indicator carries a description, fix, category, and detector', () => {
    for (const indicator of SLOP_INDICATORS) {
      assert.ok(indicator.id, 'id missing');
      assert.ok(indicator.title, `${indicator.id} title missing`);
      assert.ok(['color', 'layout', 'type', 'texture', 'copy'].includes(indicator.category), `${indicator.id} category`);
      assert.ok(['critical', 'high', 'medium', 'low'].includes(indicator.severity), `${indicator.id} severity`);
      assert.ok(indicator.description.length > 40, `${indicator.id} description too short`);
      assert.ok(indicator.fix.length > 20, `${indicator.id} fix too short`);
      assert.equal(typeof indicator.detect, 'function');
    }
  });

  it('looks up indicators by id', () => {
    assert.equal(getIndicator('split-hero').id, 'split-hero');
    assert.equal(getIndicator('nope'), null);
  });

  it('lists indicators without detector functions', () => {
    const list = listIndicators();
    assert.equal(list.length, 20);
    assert.equal('detect' in list[0], false);
  });
});

describe('slop indicators: every detector fires on its own pattern', () => {
  const cases = {
    'purple-indigo-gradient': ['<div class="hero"></div>', '.hero{background:linear-gradient(135deg,#6366f1,#a855f7)}'],
    'pure-black-canvas': ['<body></body>', 'body{background:#000000}'],
    'warm-cream-canvas': ['<div class="band"></div>', '.band{background:#faf6ee}'],
    'gradient-text-headline': [
      '<h1 class="title">Gradient</h1>',
      '.title{-webkit-background-clip:text;background-clip:text;background-image:linear-gradient(90deg,#0ea5e9,#22d3ee);color:transparent}',
    ],
    'washed-out-opacity': [
      '<div class="a"></div><div class="b"></div><div class="c"></div>',
      '.a{background:rgba(255,255,255,.06)}.b{border-color:rgba(255,255,255,.08)}.c{background:rgba(0,0,0,.04)}',
    ],
    'split-hero': [
      '<header class="hero"><div><h1>Split</h1><p>Copy</p></div><img src="shot.png" alt=""></header>',
      '.hero{display:grid;grid-template-columns:1fr 1fr}',
    ],
    'uniform-card-grid': [
      '<div class="grid"><article class="card"><img src="a.png" alt=""><h3>One</h3></article><article class="card"><img src="b.png" alt=""><h3>Two</h3></article><article class="card"><img src="c.png" alt=""><h3>Three</h3></article></div>',
      '',
    ],
    'pill-badge-eyebrow': [
      '<h1>Title</h1><span class="badge">New</span><span class="eyebrow">Platform</span><h2>Next</h2>',
      '',
    ],
    'bordered-container': [
      '<div class="a"></div><div class="b"></div><div class="c"></div>',
      '.a{border:1px solid #ccc;border-radius:8px}.b{border:1px solid #ccc;border-radius:8px}.c{border:1px solid #ccc;border-radius:8px}',
    ],
    'divider-overuse': ['<div></div><hr><hr><hr>', ''],
    'section-numbering': ['<h2>01. Alpha</h2><h2>02. Beta</h2>', ''],
    'ai-default-fonts': ['<p>Text</p>', 'body{font-family:Inter,sans-serif}'],
    'italic-display': ['<h1>One <em>word</em></h1><h2>Two <em>word</em></h2>', ''],
    'negative-kerning': ['<h1>Headline</h1>', 'h1{letter-spacing:-0.04em}'],
    'mono-overuse': [
      '<p class="one">1</p><p class="two">2</p><p class="three">3</p><p class="four">4</p>',
      '.one{font-family:"JetBrains Mono",monospace}.two{font-family:"JetBrains Mono",monospace}.three{font-family:"JetBrains Mono",monospace}.four{font-family:"JetBrains Mono",monospace}',
    ],
    'all-caps-tracked-label': [
      '<span class="kicker">One</span><span class="label">Two</span>',
      '.kicker{text-transform:uppercase;letter-spacing:0.12em}.label{text-transform:uppercase;letter-spacing:0.16em}',
    ],
    glassmorphism: ['<div class="card">Glass</div>', '.card{backdrop-filter:blur(14px);background:rgba(255,255,255,0.1)}'],
    'blob-cliche': ['<div class="blob"></div>', '.blob{border-radius:42% 58% 61% 39% / 45% 41% 59% 55%}'],
    'emoji-labels': ['<h2>🚀 Launch</h2>', ''],
    'placeholder-copy': ['<p>Lorem ipsum dolor sit amet, consectetur.</p>', ''],
  };

  for (const indicator of SLOP_INDICATORS) {
    it(`detects ${indicator.id}`, async () => {
      const [html, css] = cases[indicator.id];
      const ids = await idsFor(html, css);
      assert.ok(ids.includes(indicator.id), `expected ${indicator.id}, got ${ids.join(', ')}`);
    });
  }

  it('covers every indicator in the case table', () => {
    assert.deepEqual(Object.keys(cases).sort(), indicatorIds().sort());
  });
});

describe('slop indicators: precision', () => {
  it('returns no design findings for a clean page', async () => {
    const ids = await idsFor(`<!doctype html><html><head><style>
      body{background:#0d1117;color:#e8eef6;font-family:"Switzer",sans-serif}
      .hero{display:grid;grid-template-columns:minmax(0,720px);justify-content:center;text-align:center}
      .hero h1{letter-spacing:-0.01em}
    </style></head><body><section class="hero"><h1>Invoices that match the trip</h1><p>Import a manifest, check the rate, then send the invoice.</p></section></body></html>`);
    assert.deepEqual(ids, []);
  });

  it('does not flag black text as a pure-black canvas', async () => {
    const ids = await idsFor('<p>Text</p>', 'body{background:#ffffff;color:#000000}');
    assert.equal(ids.includes('pure-black-canvas'), false);
  });

  it('does not flag an ivory ink as a cream canvas', async () => {
    const ids = await idsFor('<p>Text</p>', 'body{background:#0d1117;color:#faf6ee}');
    assert.equal(ids.includes('warm-cream-canvas'), false);
  });

  it('does not flag a two-column layout outside the hero', async () => {
    const ids = await idsFor(
      '<header><h1>Title</h1></header><section class="stats"><div><p>One</p></div><div><p>Two</p></div></section>',
      '.stats{display:grid;grid-template-columns:1fr 1fr}',
    );
    assert.equal(ids.includes('split-hero'), false);
  });

  it('does not flag a hero with two columns and no media', async () => {
    const ids = await idsFor(
      '<header class="hero"><div><h1>Title</h1></div><div><p>Copy only</p></div></header>',
      '.hero{display:grid;grid-template-columns:1fr 1fr}',
    );
    assert.equal(ids.includes('split-hero'), false);
  });

  it('needs three cards before calling a grid uniform', async () => {
    const ids = await idsFor(
      '<div><article class="card"><img src="a.png" alt=""><h3>One</h3></article><article class="card"><img src="b.png" alt=""><h3>Two</h3></article></div>',
    );
    assert.equal(ids.includes('uniform-card-grid'), false);
  });

  it('needs two labels before flagging pills', async () => {
    const ids = await idsFor('<h1>Title</h1><span class="badge">New</span>');
    assert.equal(ids.includes('pill-badge-eyebrow'), false);
  });

  it('needs three low-alpha fills before flagging washed-out colour', async () => {
    const ids = await idsFor('<div class="a"></div><div class="b"></div>', '.a{background:rgba(255,255,255,.06)}.b{background:rgba(255,255,255,.08)}');
    assert.equal(ids.includes('washed-out-opacity'), false);
  });

  it('ignores letter spacing above the slop threshold', async () => {
    const ids = await idsFor('<h1>Title</h1>', 'h1{letter-spacing:-0.01em}.kicker{letter-spacing:0.02em}');
    assert.equal(ids.includes('negative-kerning'), false);
  });

  it('ignores a single mono declaration', async () => {
    const ids = await idsFor('<p>Text</p>', 'code{font-family:"JetBrains Mono",monospace}');
    assert.equal(ids.includes('mono-overuse'), false);
  });

  it('ignores emoji outside interface labels', async () => {
    const ids = await idsFor('<p aria-hidden="true">🚀</p>', '');
    assert.equal(ids.includes('emoji-labels'), false);
  });
});

describe('slop indicators: targeted behaviour', () => {
  it('detects a split hero built from responsive utilities', async () => {
    const ids = await idsFor('<header class="hero grid lg:grid-cols-2"><div><h1>Title</h1></div><img src="x.png" alt=""></header>');
    assert.ok(ids.includes('split-hero'));
  });

  it('detects Tailwind purple gradient utilities', async () => {
    const ids = await idsFor('<div class="bg-gradient-to-r from-indigo-500 to-purple-600"></div>');
    assert.ok(ids.includes('purple-indigo-gradient'));
  });

  it('detects purple background utilities without a gradient', async () => {
    const ids = await idsFor('<div class="bg-violet-600"></div>');
    assert.ok(ids.includes('purple-indigo-gradient'));
  });

  it('detects cream arbitrary values', async () => {
    const ids = await idsFor('<div class="bg-[#faf6ee]"></div>');
    assert.ok(ids.includes('warm-cream-canvas'));
  });

  it('detects the Inter Google Fonts link', async () => {
    const ids = await idsFor(
      '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Space+Grotesk" rel="stylesheet"><p>Text</p>',
    );
    assert.ok(ids.includes('ai-default-fonts'));
  });

  it('detects Geist and Instrument Serif', async () => {
    const ids = await idsFor('<p>Text</p>', 'body{font-family:Geist,sans-serif}h1{font-family:"Instrument Serif",serif}');
    assert.ok(ids.includes('ai-default-fonts'));
  });

  it('detects next/font imports', async () => {
    const ctx = await audit('<p>Text</p>', '');
    ctx.allFiles.push({ label: 'app/layout.js', relPath: 'app/layout.js', kind: 'script', content: "import { Inter } from 'next/font/google';", lineStarts: [0], lineOffset: 0, contentLength: 0 });
    const findings = runSlopIndicators(ctx);
    assert.ok(findings.some((finding) => finding.id === 'ai-default-fonts'));
  });

  it('escalates repeated findings with more evidence', async () => {
    const findings = await findingsFor(
      '<header class="hero"><div><h1>One</h1></div><img src="a.png" alt=""></header><header class="hero"><div><h1>Two</h1></div><img src="b.png" alt=""></header>',
      '.hero{display:grid;grid-template-columns:1fr 1fr}',
    );
    const split = findings.find((finding) => finding.id === 'split-hero');
    assert.equal(split.count, 2);
    assert.ok(split.evidence.length >= 2);
  });

  it('supports only and ignore filters', async () => {
    const ctx = await audit('<div class="bg-black"></div>', 'body{background:#000}');
    const only = runSlopIndicators(ctx, { only: ['pure-black-canvas'] });
    assert.deepEqual(only.map((finding) => finding.id), ['pure-black-canvas']);
    const ignored = runSlopIndicators(ctx, { ignore: ['pure-black-canvas'] });
    assert.equal(ignored.some((finding) => finding.id === 'pure-black-canvas'), false);
  });

  it('returns [] when the context has no markup or styles', async () => {
    const ctx = await audit('', '');
    assert.deepEqual(runSlopIndicators(ctx), []);
  });
});

describe('colour helpers', () => {
  it('reads colours from gradient values', () => {
    const colors = colorsInValue('linear-gradient(135deg, #6366f1 0%, rgb(168, 85, 247) 55%, hsl(320 80% 60%) 100%)');
    assert.equal(colors.length, 3);
    assert.equal(colors[0].hex, '#6366f1');
  });

  it('ignores url payloads', () => {
    assert.equal(colorsInValue('url(#fff)').length, 0);
  });

  it('maps Tailwind background utilities', () => {
    assert.equal(utilityColor('bg-black').hex, '#000000');
    assert.equal(utilityColor('bg-white').hex, '#ffffff');
    assert.equal(utilityColor('md:bg-indigo-500').hex, '#6366f1');
    assert.equal(utilityColor('bg-[#faf6ee]').hex, '#faf6ee');
    assert.equal(utilityColor('bg-transparent'), null);
    assert.equal(utilityColor('text-white'), null);
  });
});
