// DITHER GATE — signature stage.
//
// A dual-pass Three.js r170 piece:
//   Pass 1  An interlocking torus knot and a faceted monolith are lit and
//           rendered into an offscreen WebGLRenderTarget.
//   Pass 2  A full-screen post shader reads that target twice:
//             - outside the gate: 4x4 Bayer ordered dither (5 ink levels)
//             - inside the gate: crisp glyph-cell ASCII from a glyph atlas
//           Rectangular portals open in hard frames, slide across the frame and
//           cut out. Two overlapping portals return the dither look (XOR).

import * as THREE from 'three';

const RAMP = ' .:-=+*#%@';
const RAMP_LEN = RAMP.length;

const MODE_INDEX = { split: 0, ascii: 1, dither: 2 };

const VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const FRAG = /* glsl */ `
precision highp float;

varying vec2 vUv;

uniform sampler2D tScene;
uniform sampler2D tAtlas;
uniform vec2 uRes;
uniform float uDpr;
uniform float uTime;
uniform float uMode;
uniform vec4 uPortalA;
uniform vec4 uPortalB;
uniform float uSeam;

uniform vec3 uBg;
uniform vec3 uChalk;
uniform vec3 uAcid;
uniform vec3 uViolet;

float b2(vec2 p) {
  p = floor(p);
  return fract(p.x * 0.5 + p.y * p.y * 0.75);
}

// Exact 4x4 Bayer thresholds in [0, 1), anchored to the pixel grid.
float bayer4(vec2 p) {
  return b2(p * 0.5) * 0.25 + b2(p);
}

vec3 srgb(vec3 c) {
  return pow(max(c, vec3(0.0)), vec3(0.4545));
}

float luma(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}

float sceneLuma(vec2 uv) {
  vec2 cuv = clamp(uv, vec2(0.0), vec2(1.0));
  return luma(srgb(texture2D(tScene, cuv).rgb));
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = px / uRes;

  // ---------------------------------------------------------------- dither
  float dCell = 6.0 * uDpr;
  vec2 dp = floor(px / dCell);
  vec2 duv = (dp + 0.5) * dCell / uRes;
  float ld = clamp((sceneLuma(duv) - 0.05) / 0.9, 0.0, 0.999);
  float q = floor(ld * 4.0 + bayer4(dp)) / 4.0;
  vec3 dcol = uBg;
  if (q > 0.875) {
    dcol = uChalk;
  } else if (q > 0.625) {
    dcol = mix(uViolet, uChalk, 0.6);
  } else if (q > 0.375) {
    dcol = uViolet * 0.84;
  } else if (q > 0.125) {
    dcol = mix(uBg, uViolet, 0.34);
  }

  // ------------------------------------------------------------------ ascii
  vec2 aCell = vec2(9.0, 15.0) * uDpr;
  vec2 ap = floor(px / aCell);
  vec2 auv = (ap + 0.5) * aCell / uRes;
  float la = sceneLuma(auv);
  float lx = sceneLuma(auv + vec2(aCell.x / uRes.x, 0.0));
  float ly = sceneLuma(auv + vec2(0.0, aCell.y / uRes.y));
  float edge = clamp((abs(lx - la) + abs(ly - la)) * 2.2, 0.0, 1.0);
  float laN = clamp((la - 0.05) / 0.86, 0.0, 0.999);
  float lev = clamp(0.105 + laN * 0.78 + edge * 0.5, 0.0, 0.999);
  float idx = floor(lev * 10.0);
  vec2 f = fract(px / aCell);
  float glyph = texture2D(tAtlas, vec2((idx + f.x) / 10.0, f.y)).a;
  glyph = smoothstep(0.3, 0.52, glyph);
  vec3 ink = mix(uChalk, uAcid, smoothstep(0.6, 0.9, laN * 0.8 + edge * 0.75));
  float dim = mix(0.44, 1.0, clamp(laN * 2.4 + edge, 0.0, 1.0));
  vec3 acol = mix(uBg, ink * dim, glyph);

  // --------------------------------------------------------------- portals
  vec2 pcA = uPortalA.xy * uRes;
  vec2 phA = uPortalA.zw * uRes;
  vec2 dA = abs(px - pcA);
  float eA = min(phA.x - dA.x, phA.y - dA.y);
  bool inA = phA.x * phA.y > 0.001 && eA > 0.0;

  vec2 pcB = uPortalB.xy * uRes;
  vec2 phB = uPortalB.zw * uRes;
  vec2 dB = abs(px - pcB);
  float eB = min(phB.x - dB.x, phB.y - dB.y);
  bool inB = phB.x * phB.y > 0.001 && eB > 0.0;

  bool asciiOn;
  float seam = 0.0;
  if (uMode < 0.5) {
    asciiOn = (inA != inB);
    float dEdge = 1e5;
    if (inA) dEdge = min(dEdge, eA);
    if (inB) dEdge = min(dEdge, eB);
    if (asciiOn && dEdge < uSeam * uDpr) seam = 1.0;
  } else if (uMode < 1.5) {
    asciiOn = true;
  } else {
    asciiOn = false;
  }

  vec3 col = asciiOn ? acol : dcol;
  col = mix(col, uAcid, seam);
  gl_FragColor = vec4(col, 1.0);
}
`;

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function makeAtlas() {
  const cw = 28;
  const ch = 44;
  const c = document.createElement('canvas');
  c.width = cw * RAMP_LEN;
  c.height = ch;
  const g = c.getContext('2d');
  g.clearRect(0, 0, c.width, c.height);
  g.font = '500 34px "IBM Plex Mono", ui-monospace, monospace';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#ffffff';
  for (let i = 0; i < RAMP_LEN; i++) {
    const chr = RAMP[i];
    if (chr === ' ') continue;
    g.fillText(chr, i * cw + cw / 2, ch / 2 + 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

export function createDitherStage({ canvas, stageEl, reducedMotion = false, mode = 'split', onReady }) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    depth: true,
    stencil: false,
    preserveDrawingBuffer: true,
    powerPreference: 'high-performance',
  });
  renderer.setClearColor(0x13161b, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;

  // ------------------------------------------------------------- 3D scene
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
  camera.position.set(0, 0, 6.2);

  const tiltGroup = new THREE.Group();
  const rig = new THREE.Group();
  tiltGroup.add(rig);
  scene.add(tiltGroup);

  const knotMat = new THREE.MeshStandardMaterial({
    color: 0xe6ecf4,
    roughness: 0.36,
    metalness: 0.06,
  });
  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.16, 0.34, 300, 44, 2, 3), knotMat);
  rig.add(knot);

  const coreMat = new THREE.MeshStandardMaterial({
    color: 0xb7a8ff,
    roughness: 0.3,
    metalness: 0.1,
    flatShading: true,
  });
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 1), coreMat);
  rig.add(core);

  // a slim orbit ring cuts a graphic circle around the knot
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x8f9bb0,
    roughness: 0.5,
    metalness: 0.1,
  });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.96, 0.022, 10, 140), ringMat);
  ring.rotation.x = Math.PI * 0.5;
  ring.rotation.y = 0.34;
  rig.add(ring);

  const key = new THREE.DirectionalLight(0xffffff, 3.0);
  key.position.set(-3.2, 4.2, 5.4);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0x9b7bff, 2.0);
  fill.position.set(4.6, -1.6, 3.2);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0x3cff8f, 2.4);
  rim.position.set(2.4, 3.4, -4.6);
  scene.add(rim);
  const back = new THREE.DirectionalLight(0x9b7bff, 1.6);
  back.position.set(-4.2, -2.6, -3.4);
  scene.add(back);
  const ambient = new THREE.AmbientLight(0x39415a, 1.0);
  scene.add(ambient);

  // ---------------------------------------------------------- render target
  const rt = new THREE.WebGLRenderTarget(640, 400, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    depthBuffer: true,
    stencilBuffer: false,
  });

  // ---------------------------------------------------------- post process
  const atlas = makeAtlas();
  const uniforms = {
    tScene: { value: rt.texture },
    tAtlas: { value: atlas },
    uRes: { value: new THREE.Vector2(1, 1) },
    uDpr: { value: 1 },
    uTime: { value: 0 },
    uMode: { value: MODE_INDEX[mode] ?? 0 },
    uPortalA: { value: new THREE.Vector4(0.5, 0.52, 0, 0) },
    uPortalB: { value: new THREE.Vector4(0.5, 0.5, 0, 0) },
    uSeam: { value: 2.5 },
    uBg: { value: new THREE.Vector3(0x13 / 255, 0x16 / 255, 0x1b / 255) },
    uChalk: { value: new THREE.Vector3(0xec / 255, 0xef / 255, 0xf3 / 255) },
    uAcid: { value: new THREE.Vector3(0x3c / 255, 0xff / 255, 0x8f / 255) },
    uViolet: { value: new THREE.Vector3(0x9b / 255, 0x7b / 255, 0xff / 255) },
  };
  const postScene = new THREE.Scene();
  const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const postMat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: VERT,
    fragmentShader: FRAG,
    depthTest: false,
    depthWrite: false,
  });
  postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat));

  // --------------------------------------------------------------- state
  let reduced = !!reducedMotion;
  let modeIndex = MODE_INDEX[mode] ?? 0;
  let disposed = false;
  let raf = 0;
  let started = performance.now();
  let last = started;
  let frames = 0;
  let visible = true;
  let W = 1;
  let H = 1;
  let aspect = 1;
  let dpr = 1;

  // Inspection portal (A) follows the pointer or drifts on a slow Lissajous.
  const pA = { x: 0.5, y: 0.52, tx: 0.5, ty: 0.52, hw: 0.155, hh: 0.27, open: 0, openT0: 0, openSteps: [0.06, 0.42, 0.74, 1] };
  // Roaming portal (B) opens in hard frames, holds, slides, cuts out.
  const pB = { active: false, state: 'idle', x: 0.5, y: 0.5, vx: 0, vy: 0, hw: 0.1, hh: 0.15, openX: 0, openY: 0, t0: 0, hold: 2600, nextAt: 0, seed: 20261226 };
  const ptr = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.52, hover: false, pinned: false };
  const drag = { on: false, sx: 0, sy: 0, tx: 0, ty: 0, cx: 0, cy: 0 };

  function randB() {
    pB.seed = (Math.imul(pB.seed, 1664525) + 1013904223) >>> 0;
    return pB.seed / 4294967296;
  }

  function sizeFor(a) {
    if (a >= 1.25) return { hw: 0.155, hh: 0.27 };
    if (a >= 0.9) return { hw: 0.24, hh: 0.24 };
    return { hw: 0.36, hh: 0.145 };
  }

  function applyLayout() {
    aspect = W / H;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    const sz = sizeFor(aspect);
    pA.hw = sz.hw;
    pA.hh = sz.hh;

    // Keep the form clear of the headline and header on every profile.
    // The trefoil's outer extent is R*1.5 + tube = 2.08 world units, so the
    // scale below sizes the whole knot against the 4.03-unit visible height.
    let sx = 1;
    let px = 0;
    let py = 0;
    if (aspect >= 1.25) {
      const ultra = aspect > 1.9;
      sx = ultra ? 0.62 : 0.68;
      px = ultra ? 0.8 : 0.86;
      py = ultra ? 0.1 : 0.2;
    } else if (aspect >= 0.9) {
      sx = 0.5;
      px = 0;
      py = 0.4;
    } else {
      sx = clamp(aspect / 1.15, 0.34, 0.44);
      px = 0;
      py = 0.56;
    }
    rig.scale.setScalar(sx);
    tiltGroup.position.set(px, py, 0);
  }

  function resize() {
    const rect = stageEl.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    W = w;
    H = h;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    uniforms.uRes.value.set(w * dpr, h * dpr);
    uniforms.uDpr.value = dpr;
    rt.setSize(Math.max(320, Math.floor(w * dpr * 0.5)), Math.max(200, Math.floor(h * dpr * 0.5)));
    applyLayout();
    if (reduced) renderOnce();
  }

  // ------------------------------------------------------------- pointer
  function uvFromEvent(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: clamp((e.clientX - rect.left) / rect.width, -0.2, 1.2),
      y: clamp(1 - (e.clientY - rect.top) / rect.height, -0.2, 1.2),
      inside: e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom,
      dx: (e.clientX - rect.left) / rect.width,
      dy: 1 - (e.clientY - rect.top) / rect.height,
    };
  }

  function onPointerMove(e) {
    if (e.pointerType === 'touch' && !drag.on) return;
    ptr.pinned = false;
    const p = uvFromEvent(e);
    if (p.inside) {
      ptr.hover = true;
      ptr.tx = clamp(p.x, 0, 1);
      ptr.ty = clamp(p.y, 0, 1);
    } else {
      ptr.hover = false;
    }
    if (drag.on) {
      ptr.tx = clamp(p.x, 0, 1);
      ptr.ty = clamp(p.y, 0, 1);
      const rect = canvas.getBoundingClientRect();
      drag.tx = clamp(((e.clientX - drag.sx) / rect.width) * 2.8, -1, 1);
      drag.ty = clamp(((e.clientY - drag.sy) / rect.height) * 2.8, -1, 1);
    }
  }

  function onPointerDown(e) {
    const p = uvFromEvent(e);
    if (e.pointerType === 'touch') {
      // Touch: move the gate to the tapped point and keep it there; never block page scroll.
      ptr.pinned = true;
      ptr.hover = true;
      ptr.tx = clamp(p.x, 0, 1);
      ptr.ty = clamp(p.y, 0, 1);
      return;
    }
    if (e.button !== 0 || !p.inside) return;
    drag.on = true;
    drag.sx = e.clientX;
    drag.sy = e.clientY;
    drag.tx = 0;
    drag.ty = 0;
    ptr.hover = true;
    ptr.tx = clamp(p.x, 0, 1);
    ptr.ty = clamp(p.y, 0, 1);
    canvas.classList.add('is-dragging');
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      /* noop */
    }
  }

  function endDrag() {
    if (!drag.on) return;
    drag.on = false;
    drag.tx = 0;
    drag.ty = 0;
    canvas.classList.remove('is-dragging');
  }

  function onPointerLeave() {
    if (ptr.pinned) return;
    ptr.hover = false;
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerup', endDrag, { passive: true });
  window.addEventListener('pointercancel', endDrag, { passive: true });
  canvas.addEventListener('pointerdown', onPointerDown, { passive: true });
  document.addEventListener('pointerleave', onPointerLeave, { passive: true });

  // -------------------------------------------------------- visibility
  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    },
    { rootMargin: '40px' }
  );
  io.observe(stageEl);

  const ro = new ResizeObserver(() => resize());
  ro.observe(stageEl);

  const onLost = (e) => {
    e.preventDefault();
    stageEl.dataset.lost = '1';
  };
  canvas.addEventListener('webglcontextlost', onLost, false);

  // ------------------------------------------------------------ update
  function updatePortals(t, dt, now) {
    // Inspection portal (A)
    const follow = drag.on ? 16 : ptr.hover ? 5.2 : 1;
    if (ptr.hover) {
      pA.tx = clamp(ptr.tx, 0, 1);
      pA.ty = clamp(ptr.ty, 0, 1);
    } else {
      pA.tx = 0.5 + 0.1 * Math.sin(t * 0.23) + 0.03 * Math.sin(t * 0.71);
      pA.ty = 0.52 + 0.08 * Math.sin(t * 0.19 + 1.2);
    }
    const kk = 1 - Math.exp(-dt * follow);
    pA.x += (pA.tx - pA.x) * kk;
    pA.y += (pA.ty - pA.y) * kk;
    pA.x = clamp(pA.x, pA.hw + 0.02, 1 - pA.hw - 0.02);
    pA.y = clamp(pA.y, pA.hh + 0.04, 1 - pA.hh - 0.02);

    // hard-frame open: 4 steps of vertical unfold on first paint
    if (pA.open < 1) {
      const e = Math.max(0, (now - pA.openT0) / 190);
      const step = Math.max(1, Math.min(4, Math.floor(e * 4) + 1));
      pA.open = pA.openSteps[step - 1];
      if (e >= 1) pA.open = 1;
    }

    // Roaming portal (B)
    if (!pB.active && pB.state === 'idle' && now >= pB.nextAt) {
      pB.active = true;
      pB.state = 'opening';
      pB.t0 = now;
      pB.x = 0.2 + randB() * 0.6;
      pB.y = 0.26 + randB() * 0.5;
      pB.hw = 0.07 + randB() * 0.045;
      pB.hh = 0.09 + randB() * 0.085;
      pB.vx = (randB() < 0.5 ? -1 : 1) * (0.016 + randB() * 0.03);
      pB.vy = (randB() < 0.5 ? -1 : 1) * (0.006 + randB() * 0.014);
      pB.hold = 2200 + randB() * 1300;
      pB.seed = (pB.seed * 1664525 + 1013904223) >>> 0;
    }
    if (pB.state === 'opening') {
      const e = Math.max(0, (now - pB.t0) / 170);
      const steps = [0.06, 0.4, 0.72, 1];
      const step = Math.max(1, Math.min(4, Math.floor(e * 4) + 1));
      pB.openX = 1;
      pB.openY = steps[step - 1];
      if (e >= 1) {
        pB.state = 'hold';
        pB.t0 = now;
        pB.openY = 1;
      }
    } else if (pB.state === 'hold') {
      pB.x += pB.vx * dt;
      pB.y += pB.vy * dt;
      if (pB.x < pB.hw + 0.03 || pB.x > 1 - pB.hw - 0.03) {
        pB.vx *= -1;
        pB.x = clamp(pB.x, pB.hw + 0.03, 1 - pB.hw - 0.03);
      }
      if (pB.y < pB.hh + 0.05 || pB.y > 1 - pB.hh - 0.03) {
        pB.vy *= -1;
        pB.y = clamp(pB.y, pB.hh + 0.05, 1 - pB.hh - 0.03);
      }
      if (now - pB.t0 > pB.hold) {
        pB.state = 'closing';
        pB.t0 = now;
      }
    } else if (pB.state === 'closing') {
      const e = Math.max(0, (now - pB.t0) / 110);
      const steps = [0.55, 0.24, 0];
      const step = Math.max(1, Math.min(3, Math.floor(e * 3) + 1));
      pB.openY = steps[step - 1];
      if (e >= 1) {
        pB.state = 'idle';
        pB.active = false;
        pB.openY = 0;
        pB.nextAt = now + 700 + randB() * 900;
      }
    }
  }

  function applyPointer(dt) {
    const k = 1 - Math.exp(-dt * 7);
    ptr.x += (ptr.tx - ptr.x) * k;
    ptr.y += (ptr.ty - ptr.y) * k;
    const kt = 1 - Math.exp(-dt * 5.5);
    drag.cx += (drag.tx - drag.cx) * kt;
    drag.cy += (drag.ty - drag.cy) * kt;
    tiltGroup.rotation.y = drag.cx * 0.5;
    tiltGroup.rotation.x = drag.cy * 0.38;
  }

  function pose(t) {
    knot.rotation.y = 0.5 + t * 0.24;
    knot.rotation.x = 0.42 + Math.sin(t * 0.21) * 0.1;
    knot.rotation.z = Math.sin(t * 0.13) * 0.14;
    core.rotation.y = -0.4 - t * 0.34;
    core.rotation.x = 0.3 + t * 0.19;
    ring.rotation.z = t * 0.07;
  }

  function pushUniforms(t) {
    uniforms.uTime.value = t;
    uniforms.uMode.value = modeIndex;
    const split = modeIndex === 0;
    const aOn = split;
    const aHw = pA.hw * (drag.on ? 1.08 : 1);
    const aHh = pA.hh * (drag.on ? 1.08 : 1) * pA.open;
    if (aOn) uniforms.uPortalA.value.set(pA.x, pA.y, aHw, aHh);
    else uniforms.uPortalA.value.set(pA.x, pA.y, 0, 0);
    if (split && !reduced && pB.active) {
      uniforms.uPortalB.value.set(pB.x, pB.y, pB.hw * pB.openX, pB.hh * pB.openY);
    } else {
      uniforms.uPortalB.value.set(pB.x, pB.y, 0, 0);
    }
    stageEl.dataset.portalX = pA.x.toFixed(3);
    stageEl.dataset.portalY = pA.y.toFixed(3);
    stageEl.dataset.tiltX = drag.cx.toFixed(3);
    stageEl.dataset.tiltY = drag.cy.toFixed(3);
    stageEl.dataset.portalOpen = pA.open.toFixed(2);
    stageEl.dataset.roam = pB.active ? pB.state : 'off';
  }

  function renderScene() {
    renderer.setRenderTarget(rt);
    renderer.clear();
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    renderer.render(postScene, postCam);
    frames += 1;
    stageEl.dataset.frames = String(frames);
  }

  let staticPoseDone = false;
  function renderOnce() {
    // Static, still frame for reduced motion.
    const t = 1.15;
    pose(t);
    if (!staticPoseDone) {
      pA.x = 0.5;
      pA.y = 0.52;
      pA.open = 1;
      staticPoseDone = true;
    }
    pB.active = false;
    pB.state = 'idle';
    drag.cx = 0;
    drag.cy = 0;
    tiltGroup.rotation.set(0, 0, 0);
    pushUniforms(t);
    renderScene();
  }

  function frame(now) {
    if (disposed || reduced) return;
    raf = requestAnimationFrame(frame);
    const t = (now - started) / 1000;
    const dt = clamp((now - last) / 1000, 0.001, 0.05);
    last = now;
    if (!visible || document.hidden) return;
    applyPointer(dt);
    updatePortals(t, dt, now);
    pose(t);
    pushUniforms(t);
    renderScene();
  }

  // -------------------------------------------------------------- controls
  resize();

  const startT = performance.now();
  pA.openT0 = startT;
  pA.open = reduced ? 1 : 0;
  pB.nextAt = startT + 1500;

  function loopOn() {
    cancelAnimationFrame(raf);
    started = performance.now();
    last = started;
    raf = requestAnimationFrame(frame);
  }

  if (reduced) {
    renderOnce();
  } else {
    loopOn();
  }

  stageEl.dataset.reduced = String(reduced);
  stageEl.dataset.mode = mode;
  stageEl.dataset.ready = '1';
  if (onReady) onReady();

  return {
    setMode(next) {
      modeIndex = MODE_INDEX[next] ?? 0;
      stageEl.dataset.mode = next;
      if (reduced) renderOnce();
    },
    setReduced(next) {
      if (reduced === next) return;
      reduced = next;
      stageEl.dataset.reduced = String(reduced);
      if (reduced) {
        cancelAnimationFrame(raf);
        raf = 0;
        renderOnce();
      } else {
        if (!staticPoseDone) {
          pA.open = 1;
          staticPoseDone = true;
        }
        pA.open = 1;
        pB.nextAt = performance.now() + 1200;
        loopOn();
      }
    },
    resize() {
      resize();
      if (reduced) renderOnce();
    },
    renderOnce,
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
      canvas.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('webglcontextlost', onLost);
      knot.geometry.dispose();
      core.geometry.dispose();
      ring.geometry.dispose();
      knotMat.dispose();
      coreMat.dispose();
      ringMat.dispose();
      postMat.dispose();
      atlas.dispose();
      rt.dispose();
      renderer.dispose();
    },
  };
}
