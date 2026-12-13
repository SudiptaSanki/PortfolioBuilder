const { describe, it, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { fingerprintDirectory, compareFingerprints, findTopMatches } = require('../scripts/similarity/deterministic');

const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'pb-sim-test-'));

after(() => {
  try {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  } catch {
    // Ignore Windows cleanup lock
  }
});

function writeFixture(dirName, files) {
  const abs = path.join(tmpRoot, dirName);
  fs.mkdirSync(abs, { recursive: true });
  for (const [rel, content] of Object.entries(files)) {
    const full = path.join(abs, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content, 'utf8');
  }
  return abs;
}

const BASE_HTML = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Architect Studio</title><link rel="stylesheet" href="./style.css"></head>
<body>
  <header class="site-header"><nav class="nav-links"><a href="#work">Work</a><a href="#about">About</a></nav></header>
  <main class="page-main">
    <section class="hero-band"><h1>Spatial Architecture</h1><p class="lead">Minimal residential studios.</p></section>
    <section class="project-grid"><article class="card"><h2>House 01</h2></article><article class="card"><h2>House 02</h2></article></section>
  </main>
  <footer class="site-footer"><p>Contact</p></footer>
  <script src="./app.js"></script>
</body>
</html>`;

const BASE_CSS = `:root {
  --bg: #0b0b0e;
  --fg: #f4f4f5;
  --accent: #e7b86b;
}
.site-header { display: flex; justify-content: space-between; position: sticky; top: 0; }
.hero-band { padding: 6rem 2rem; font-family: 'Inter', sans-serif; background: #0b0b0e; color: #f4f4f5; }
.project-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 2rem; }
.card { border: 1px solid rgba(255,255,255,0.1); padding: 1.5rem; }
.site-footer { padding: 3rem 2rem; }`;

const RESKIN_CSS = `:root {
  --bg: #faf7f2;
  --fg: #1b1917;
  --accent: #0f766e;
}
.site-header { display: flex; justify-content: space-between; position: sticky; top: 0; }
.hero-band { padding: 6rem 2rem; font-family: 'Fraunces', serif; background: #faf7f2; color: #1b1917; }
.project-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 2rem; }
.card { border: 1px solid rgba(0,0,0,0.12); padding: 1.5rem; }
.site-footer { padding: 3rem 2rem; }`;

const BASE_JS = `const io = new IntersectionObserver(() => {}); window.addEventListener('pointermove', () => {});`;

describe('Layer 1 Deterministic Duplicate & Reskin Detection', () => {
  it('flags exact code copies with 1.0 similarity and exactCode=true', () => {
    const dirA = writeFixture('base-a', { 'index.html': BASE_HTML, 'style.css': BASE_CSS, 'app.js': BASE_JS });
    const dirB = writeFixture('clone-b', { 'index.html': BASE_HTML, 'style.css': BASE_CSS, 'app.js': BASE_JS });

    const fpA = fingerprintDirectory({ id: 'base-a', kind: 'template', name: 'Architect Dark', absDir: dirA }, tmpRoot);
    const fpB = fingerprintDirectory({ id: 'clone-b', kind: 'template', name: 'Architect Copy', absDir: dirB }, tmpRoot);
    const cmp = compareFingerprints(fpA, fpB);

    assert.equal(cmp.exactCode, true);
    assert.equal(cmp.score, 1.0);
  });

  it('catches palette-and-font-only reskins deterministically despite different colors and typography', () => {
    const dirA = writeFixture('layout-dark', { 'index.html': BASE_HTML, 'style.css': BASE_CSS, 'app.js': BASE_JS });
    const dirB = writeFixture('layout-light', { 'index.html': BASE_HTML, 'style.css': RESKIN_CSS, 'app.js': BASE_JS });

    const fpA = fingerprintDirectory({ id: 'layout-dark', kind: 'template', name: 'Architect Dark', absDir: dirA }, tmpRoot);
    const fpB = fingerprintDirectory({ id: 'layout-light', kind: 'template', name: 'Architect Light', absDir: dirB }, tmpRoot);
    const cmp = compareFingerprints(fpA, fpB);

    assert.equal(cmp.exactCode, false);
    assert.equal(cmp.exactDom, true);
    assert.equal(cmp.exactCss, true);
    assert.ok(cmp.score >= 0.90, `Expected palette reskin score >= 0.90, got ${cmp.score}`);
  });

  it('scores genuinely distinct templates well below the duplicate threshold', () => {
    const dirA = writeFixture('distinct-a', { 'index.html': BASE_HTML, 'style.css': BASE_CSS, 'app.js': BASE_JS });
    const dirC = writeFixture('distinct-c', {
      'index.html': `<!doctype html><html><body><canvas id="gl"></canvas><aside class="hud"><button id="mute">Audio</button><dialog id="info"><table><tr><td>Shader</td></tr></table></dialog></aside><script src="./scene.js"></script></body></html>`,
      'style.css': `canvas#gl { position: fixed; inset: 0; } .hud { position: fixed; bottom: 1rem; right: 1rem; backdrop-filter: blur(12px); }`,
      'scene.js': `const ctx = new AudioContext(); const gl = document.getElementById('gl').getContext('webgl2'); requestAnimationFrame(() => {});`,
    });

    const fpA = fingerprintDirectory({ id: 'distinct-a', kind: 'template', name: 'Architect Studio', category: 'creative', absDir: dirA }, tmpRoot);
    const fpC = fingerprintDirectory({ id: 'distinct-c', kind: 'template', name: '3D Audio Visualizer', category: 'technical', absDir: dirC }, tmpRoot);
    const cmp = compareFingerprints(fpA, fpC);

    assert.equal(cmp.exactCode, false);
    assert.ok(cmp.score < 0.35, `Expected distinct template score < 0.35, got ${cmp.score}`);
  });

  it('never false-positives two metadata-only directories with zero code files', () => {
    const emptyA = writeFixture('empty-a', { 'template.json': '{"id":"empty-a"}' });
    const emptyB = writeFixture('empty-b', { 'template.json': '{"id":"empty-b"}' });

    const fpA = fingerprintDirectory({ id: 'empty-a', kind: 'template', name: 'Next Corporate', absDir: emptyA }, tmpRoot);
    const fpB = fingerprintDirectory({ id: 'empty-b', kind: 'template', name: 'React Neon', absDir: emptyB }, tmpRoot);
    const cmp = compareFingerprints(fpA, fpB);

    assert.equal(fpA.codeHash, '');
    assert.equal(cmp.exactCode, false);
    assert.ok(cmp.score < 0.5, `Empty directories should not be flagged as duplicates, got ${cmp.score}`);
    const matches = findTopMatches(fpA, [fpA, fpB], 3);
    assert.equal(matches.length, 0);
  });
});
