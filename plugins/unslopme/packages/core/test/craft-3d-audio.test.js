import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { craftChecklist, runCraftChecks, craftRuleIds, CRAFT_RULES } from '../rules/craft-3d-audio.js';
import { loadProject } from '../lib/source.js';

const check = async (sources, options) => {
  const ctx = await loadProject(sources);
  return runCraftChecks(ctx, options);
};
const ids = (findings) => findings.map((finding) => finding.id);

describe('craft checklist', () => {
  it('covers 3D, motion, audio, 2D craft, static UI, layout safety, interaction states and streaming layout', () => {
    const checklist = craftChecklist();
    assert.deepEqual(checklist.map((group) => group.area), ['3D', 'Motion', 'Audio', '2D craft', 'Static UI', 'Layout safety', 'Interaction states', 'Streaming layout']);
    assert.ok(checklist.every((group) => group.items.length >= 3));
  });

  it('mentions primitive characters, disposal, opt-in audio, and reduced motion', () => {
    const text = JSON.stringify(craftChecklist());
    assert.match(text, /scanned humans/);
    assert.match(text, /disposed/);
    assert.match(text, /opt-in/);
    assert.match(text, /prefers-reduced-motion/);
  });

  it('lists twelve craft rules with unique ids', () => {
    assert.equal(CRAFT_RULES.length, 20);
    assert.equal(new Set(craftRuleIds()).size, 20);
  });
});

describe('3D: primitive characters', () => {
  it('flags a sphere used as an avatar', async () => {
    const findings = await check({
      js: "const avatar = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 32), material);",
    });
    assert.ok(ids(findings).includes('primitive-character'));
  });

  it('flags a box character by file name', async () => {
    const findings = await check({
      files: [{ path: 'MascotModel.js', content: 'const head = new THREE.BoxGeometry(1, 1, 1);' }],
    });
    assert.ok(ids(findings).includes('primitive-character'));
  });

  it('leaves an abstract sphere alone', async () => {
    const findings = await check({ js: 'const globe = new THREE.Mesh(new THREE.SphereGeometry(2, 64, 64), material);' });
    assert.equal(ids(findings).includes('primitive-character'), false);
  });
});

describe('3D: WebGL lifecycle', () => {
  it('flags a renderer without dispose', async () => {
    const findings = await check({ js: 'const renderer = new THREE.WebGLRenderer(); const scene = new THREE.Scene();' });
    assert.ok(ids(findings).includes('webgl-disposal'));
  });

  it('flags a runaway animation loop', async () => {
    const findings = await check({
      js: 'const renderer = new THREE.WebGLRenderer();\nfunction tick(){ requestAnimationFrame(tick); }',
    });
    assert.ok(ids(findings).includes('webgl-disposal'));
  });

  it('passes a fully disposed scene', async () => {
    const findings = await check({
      js: `const renderer = new THREE.WebGLRenderer();
const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshBasicMaterial();
const scene = new THREE.Scene();
let frame = requestAnimationFrame(tick);
canvas.addEventListener('webglcontextlost', onLost);
function cleanup() {
  cancelAnimationFrame(frame);
  geometry.dispose();
  material.dispose();
  renderer.dispose();
}`,
    });
    assert.equal(ids(findings).includes('webgl-disposal'), false);
  });

  it('flags missing context-loss handling', async () => {
    const findings = await check({ js: 'const renderer = new THREE.WebGLRenderer(); renderer.dispose();' });
    assert.ok(ids(findings).includes('webgl-context-loss'));
  });

  it('accepts a context-loss handler', async () => {
    const findings = await check({
      js: "const renderer = new THREE.WebGLRenderer(); canvas.addEventListener('webglcontextlost', () => {}); renderer.dispose();",
    });
    assert.equal(ids(findings).includes('webgl-context-loss'), false);
  });
});

describe('audio', () => {
  it('flags an autoplaying audio element', async () => {
    const findings = await check({ html: '<audio src="theme.mp3" autoplay></audio>' });
    assert.ok(ids(findings).includes('audio-autoplay'));
  });

  it('accepts muted autoplay', async () => {
    const findings = await check({ html: '<video src="loop.mp4" autoplay muted></video>' });
    assert.equal(ids(findings).includes('audio-autoplay'), false);
  });

  it('flags an AudioContext without a visible toggle', async () => {
    const findings = await check({ js: 'const ctx = new AudioContext();' });
    assert.ok(ids(findings).includes('audio-autoplay'));
  });

  it('accepts an AudioContext when a sound toggle exists', async () => {
    const findings = await check({
      html: '<button type="button" data-sound-toggle>Sound off</button>',
      js: 'const ctx = new AudioContext();',
    });
    assert.equal(ids(findings).includes('audio-autoplay'), false);
  });
});

describe('motion', () => {
  it('flags keyframes without a reduced-motion guard', async () => {
    const findings = await check({ css: '@keyframes spin { to { transform: rotate(1turn); } } .a{animation:spin 2s linear infinite}' });
    assert.ok(ids(findings).includes('reduced-motion'));
  });

  it('accepts keyframes with a reduced-motion guard', async () => {
    const findings = await check({
      css: '@media (prefers-reduced-motion: no-preference){ @keyframes spin { to { transform: rotate(1turn); } } .a{animation:spin 2s linear infinite} }',
    });
    assert.equal(ids(findings).includes('reduced-motion'), false);
  });

  it('flags a render loop without a reduced-motion check', async () => {
    const findings = await check({ js: 'function loop(){ requestAnimationFrame(loop); } loop();' });
    assert.ok(ids(findings).includes('reduced-motion'));
  });

  it('returns nothing when there is no motion at all', async () => {
    const findings = await check({ html: '<p>Static page</p>', css: 'body{color:#111}' });
    assert.equal(ids(findings).includes('reduced-motion'), false);
  });
});

describe('canvas accessibility', () => {
  it('flags a bare canvas', async () => {
    const findings = await check({ html: '<canvas width="800" height="600"></canvas>' });
    assert.ok(ids(findings).includes('canvas-a11y'));
  });

  it('accepts a labelled canvas', async () => {
    const findings = await check({ html: '<canvas aria-label="Route map" role="img"></canvas>' });
    assert.equal(ids(findings).includes('canvas-a11y'), false);
  });

  it('accepts a decorative canvas', async () => {
    const findings = await check({ html: '<canvas aria-hidden="true"></canvas>' });
    assert.equal(ids(findings).includes('canvas-a11y'), false);
  });
});

describe('filters and robustness', () => {
  it('supports the only option', async () => {
    const findings = await check({ js: 'const ctx = new AudioContext(); const r = new THREE.WebGLRenderer();' }, { only: ['audio-autoplay'] });
    assert.deepEqual(ids(findings), ['audio-autoplay']);
  });

  it('returns [] for an empty project', async () => {
    const findings = await check({ html: '', js: '' });
    assert.deepEqual(findings, []);
  });

  it('never throws on malformed source', async () => {
    const findings = await check({ js: 'const ((((((((( ' , html: '<canvas' });
    assert.ok(Array.isArray(findings));
  });
});
