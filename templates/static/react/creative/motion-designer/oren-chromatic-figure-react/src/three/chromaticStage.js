// Oren Halvorsen · Kinetic Figure — RGB halftone chromatic figure stage.
//
// One Three.js scene on a fixed, full-viewport canvas behind the page:
//   - LeePerrySmith head scan (CC BY 3.0, Infinite Realities) centred and scaled
//   - custom ShaderMaterial: sculptural lighting -> tone -> three offset
//     halftone dot screens (red / green / blue) that separate at grazing
//     angles and on fast scroll, then settle back into register at rest
//   - pointer tilt + scroll chapter pose (yaw / pitch / drift) with
//     frame-rate-independent damping
//   - prefers-reduced-motion: one static frame, no loop, no listeners
//   - WebGL missing: caller shows the CSS halftone fallback
//
// Debug state is mirrored on the canvas dataset so the Playwright harness can
// read it without a private API: data-ready, data-mode, data-frames, data-yaw.

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import modelUrl from '../assets/LeePerrySmith.glb?url';

const VERT = /* glsl */ `
  varying vec3 vNormalW;
  varying vec3 vViewW;
  varying float vObjY;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewW = normalize(cameraPosition - world.xyz);
    vObjY = position.y;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const FRAG = /* glsl */ `
  precision highp float;

  uniform float uCell;      // CSS pixels per halftone cell
  uniform float uDpr;       // device pixel ratio
  uniform vec2  uDisp;      // RGB separation vector, in cell units
  uniform float uExposure;

  varying vec3 vNormalW;
  varying vec3 vViewW;
  varying float vObjY;

  const vec3 CHROMA_R = vec3(1.00, 0.19, 0.30);
  const vec3 CHROMA_G = vec3(0.20, 0.93, 0.55);
  const vec3 CHROMA_B = vec3(0.24, 0.47, 1.00);

  float screenDot(vec2 q, float radius, float aa) {
    vec2 f = fract(q) - 0.5;
    float d = length(f);
    return 1.0 - smoothstep(radius - aa, radius + aa, d);
  }

  void main() {
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(vViewW);

    // Three coloured lights: warm red from the left, green from the front right,
    // blue from above and behind. Each channel keeps its own dot radius, so the
    // face shifts from ember to leaf to cyan the way a real chromatic rig does.
    float lR = clamp(dot(N, normalize(vec3(-0.86, 0.46, 0.5))) * 0.5 + 0.5, 0.0, 1.0);
    float lG = clamp(dot(N, normalize(vec3(0.72, 0.04, 0.78))) * 0.5 + 0.5, 0.0, 1.0);
    float lB = clamp(dot(N, normalize(vec3(0.12, 0.92, -0.22))) * 0.5 + 0.5, 0.0, 1.0);
    float shade = 0.46 + 0.54 * (clamp(dot(N, normalize(vec3(-0.5, 0.62, 0.8))) * 0.5 + 0.5, 0.0, 1.0));
    float fres = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.8);

    float toneR = (0.05 + 0.64 * smoothstep(0.24, 1.0, lR) + 0.17 * smoothstep(0.36, 1.0, lB)) * shade + fres * 0.36;
    float toneG = (0.05 + 0.62 * smoothstep(0.24, 1.0, lG) + 0.15 * smoothstep(0.36, 1.0, lB)) * shade + fres * 0.3;
    float toneB = (0.05 + 0.6 * smoothstep(0.28, 1.0, lB) + 0.22 * smoothstep(0.28, 1.0, lG)) * shade + fres * 0.52;

    // Dissolve the cut base of the bust into the void (object-space y, model units).
    float baseFade = smoothstep(-3.96, -2.35, vObjY);
    float fade = mix(0.05, 1.0, baseFade);

    vec3 tone = clamp(vec3(toneR, toneG, toneB) * fade * uExposure, 0.0, 1.0);
    tone = smoothstep(vec3(0.012), vec3(0.96), tone);
    vec3 radius = sqrt(tone) * 0.44;

    // Three rotated screen-space dot grids (offset-print rosette): red 21 deg,
    // green 51 deg, blue 81 deg, so the channels never sit on one another.
    float aR = 0.3665;
    float aG = 0.8901;
    float aB = 1.4137;
    mat2 RR = mat2(cos(aR), -sin(aR), sin(aR), cos(aR));
    mat2 RG = mat2(cos(aG), -sin(aG), sin(aG), cos(aG));
    mat2 RB = mat2(cos(aB), -sin(aB), sin(aB), cos(aB));
    vec2 p = gl_FragCoord.xy / max(1.0, uCell * uDpr);

    // Separation grows toward grazing angles, like a lens splitting an edge.
    vec2 disp = uDisp * (0.55 + fres * 1.35);

    vec2 qR = RR * (p + disp);
    vec2 qG = RG * (p + disp * 0.45);
    vec2 qB = RB * (p - disp);

    float dG = length(fract(qG) - 0.5);
    float aa = max(fwidth(dG) * 0.8, 0.015);

    float mR = screenDot(qR, radius.r, aa);
    float mG = screenDot(qG, radius.g, aa);
    float mB = screenDot(qB, radius.b, aa);

    vec3 col = CHROMA_R * mR + CHROMA_G * mG + CHROMA_B * mB;

    // Quiet body tone between dots so the silhouette holds in shadow.
    float body = dot(tone, vec3(0.34, 0.4, 0.26));
    col += vec3(0.72, 0.78, 0.92) * (body * body * 0.06);

    // A narrow specular glint on brow and cheekbone.
    float spec = pow(clamp(dot(N, normalize(normalize(vec3(-0.5, 0.62, 0.8)) + V)), 0.0, 1.0), 30.0);
    col += vec3(1.0, 0.97, 0.95) * spec * 0.32 * step(0.04, body);

    gl_FragColor = vec4(col, 1.0);
  }
`;

// Pose keyframes along the scroll runway: hero -> chapter 1 -> 2 -> 3.
const KEYS = [
  { yaw: -0.5, pitch: 0.035, roll: -0.02, dx: 0.0, dy: 0.0, scale: 1.0 },
  { yaw: -0.82, pitch: 0.015, roll: -0.06, dx: -0.34, dy: 0.02, scale: 1.035 },
  { yaw: 0.4, pitch: -0.03, roll: 0.05, dx: 0.22, dy: -0.02, scale: 1.015 },
  { yaw: -0.16, pitch: 0.095, roll: 0.0, dx: -0.06, dy: 0.07, scale: 1.06 }
];

function smooth(t) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

function mix(a, b, t) {
  return a + (b - a) * t;
}

function layoutFor(w, h) {
  const aspect = w / h;
  if (w < 700) {
    // Portrait phone: figure sits in the upper half, copy below.
    return { camZ: 7.2, scale: 0.172, x: 0, y: 0.66, cell: 4.6, fov: 30, poseScale: 0.42 };
  }
  if (aspect < 1.25) {
    // Tablet portrait or square-ish window.
    return { camZ: 7.6, scale: 0.3, x: 1.1, y: 0.34, cell: 5.2, fov: 30, poseScale: 0.7 };
  }
  if (aspect > 1.9) {
    // Short landscape (e.g. 844x390).
    return { camZ: 8.2, scale: 0.345, x: 1.95, y: 0.0, cell: 5.0, fov: 30, poseScale: 0.85 };
  }
  return { camZ: 8.6, scale: 0.42, x: 1.52, y: 0.02, cell: 5.6, fov: 30, poseScale: 1 };
}

export function createChromaticStage(canvas) {
  const host = canvas.parentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const forceOff = new URLSearchParams(window.location.search).get('webgl') === 'off';

  let renderer;
  try {
    if (forceOff) throw new Error('webgl disabled by query');
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true
    });
  } catch (err) {
    canvas.dataset.mode = 'fallback';
    canvas.dataset.ready = '1';
    host.classList.add('has-fallback');
    return { dispose() {}, mode: 'fallback' };
  }

  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  camera.position.set(0, 0, 8.6);

  const uniforms = {
    uCell: { value: 5.6 },
    uDpr: { value: 1 },
    uDisp: { value: new THREE.Vector2(0.08, -0.035) },
    uExposure: { value: 1.0 }
  };

  const world = new THREE.Group();
  scene.add(world);
  let head = null;
  let layout = layoutFor(window.innerWidth, window.innerHeight);

  // ---------- state ----------
  const state = {
    yaw: KEYS[0].yaw,
    pitch: KEYS[0].pitch,
    roll: KEYS[0].roll,
    dx: 0,
    dy: 0,
    scale: 1,
    px: 0,
    py: 0,
    tx: 0,
    ty: 0,
    vel: 0, // scroll velocity, px/s (smoothed)
    lastScroll: window.scrollY,
    lastScrollTime: performance.now(),
    away: false,
    frames: 0,
    t0: performance.now(),
    last: performance.now(),
    raf: 0
  };

  canvas.dataset.mode = reduced ? 'static' : 'live';
  canvas.dataset.ready = '0';
  canvas.dataset.frames = '0';
  canvas.dataset.yaw = String(KEYS[0].yaw);

  // ---------- model ----------
  const loader = new GLTFLoader();
  loader.load(
    modelUrl,
    (gltf) => {
      let mesh = null;
      gltf.scene.traverse((o) => {
        if (o.isMesh && !mesh) mesh = o;
      });
      if (!mesh) {
        canvas.dataset.mode = 'fallback';
        host.classList.add('has-fallback');
        return;
      }
      const geo = mesh.geometry;
      geo.computeBoundingBox();
      if (geo.boundingBox) {
        const c = geo.boundingBox.getCenter(new THREE.Vector3());
        geo.translate(-c.x, -c.y, -c.z);
        geo.computeBoundingSphere();
      }
      const mat = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: VERT,
        fragmentShader: FRAG,
        side: THREE.FrontSide
      });
      mesh.material = mat;
      mesh.frustumCulled = false;
      head = new THREE.Group();
      head.add(mesh);
      world.add(head);

      resize();
      canvas.dataset.ready = '1';
      host.classList.add('is-live');

      if (reduced) {
        applyPose(KEYS[0], 0, 0, 0);
        uniforms.uDisp.value.set(0.26, -0.1);
        renderer.render(scene, camera);
        state.frames = 1;
        canvas.dataset.frames = '1';
        canvas.dataset.yaw = state.yaw.toFixed(3);
      } else {
        start();
      }
    },
    undefined,
    () => {
      canvas.dataset.mode = 'fallback';
      host.classList.add('has-fallback');
    }
  );

  // ---------- scroll / pointer ----------
  const chapters = () => Array.from(document.querySelectorAll('[data-chapter]'));
  const ledger = () => document.querySelector('.ledger-wrap');

  function chapterCenters() {
    const h = window.innerHeight;
    return chapters().map((el) => {
      const r = el.getBoundingClientRect();
      return r.top + window.scrollY + r.height / 2 - h / 2;
    });
  }

  let centers = [];

  function readScroll() {
    const y = window.scrollY;
    const now = performance.now();
    const dt = Math.max(8, now - state.lastScrollTime) / 1000;
    const inst = (y - state.lastScroll) / dt;
    state.vel = state.vel * 0.7 + Math.max(-4200, Math.min(4200, inst)) * 0.3;
    state.lastScroll = y;
    state.lastScrollTime = now;

    // hidden once the work ledger rises into view
    const box = ledger();
    if (box) {
      const r = box.getBoundingClientRect();
      const top = r.top + y;
      const away = y > top - window.innerHeight * 0.58;
      if (away !== state.away) {
        state.away = away;
        host.classList.toggle('is-away', away);
        canvas.dataset.away = away ? '1' : '0';
      }
    }
  }

  function onPointer(e) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    state.tx = Math.max(-1, Math.min(1, (e.clientX / w) * 2 - 1));
    state.ty = Math.max(-1, Math.min(1, (e.clientY / h) * 2 - 1));
  }

  function onLeave() {
    state.tx = 0;
    state.ty = 0;
  }

  function resize() {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    layout = layoutFor(w, h);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.fov = layout.fov;
    camera.aspect = w / h;
    camera.position.set(0, 0, layout.camZ);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    uniforms.uCell.value = layout.cell;
    uniforms.uDpr.value = dpr;
    if (head) head.scale.setScalar(layout.scale);
    centers = chapterCenters();
    if (reduced && head) {
      applyPose(KEYS[0], 0, 0, 0);
      renderer.render(scene, camera);
    }
  }

  function scrollPose(y) {
    if (!centers.length) return { pose: KEYS[0], mix: 0 };
    const stops = [0, centers[0], centers[1], centers[2]];
    let s = 0;
    for (let i = 0; i < 3; i++) {
      const a = stops[i];
      const b = stops[i + 1];
      if (y >= a && y < b) {
        s = i + smooth((y - a) / Math.max(1, b - a));
        break;
      }
      if (y >= b) s = Math.min(3, i + 1);
    }
    const i0 = Math.floor(s);
    const i1 = Math.min(3, i0 + 1);
    const f = smooth(s - i0);
    const a = KEYS[i0];
    const b = KEYS[i1];
    return {
      pose: {
        yaw: mix(a.yaw, b.yaw, f),
        pitch: mix(a.pitch, b.pitch, f),
        roll: mix(a.roll, b.roll, f),
        dx: mix(a.dx, b.dx, f),
        dy: mix(a.dy, b.dy, f),
        scale: mix(a.scale, b.scale, f)
      },
      mix: f
    };
  }

  function applyPose(pose, px, py, time) {
    const ps = layout.poseScale;
    const live = !reduced;
    const idleYaw = live ? Math.sin(time * 0.21) * 0.026 : 0;
    const idlePitch = live ? Math.sin(time * 0.17 + 1.2) * 0.011 : 0;
    const bob = live ? Math.sin(time * 0.42) * 0.018 : 0;

    state.yaw = pose.yaw + idleYaw + px * 0.24;
    state.pitch = pose.pitch + idlePitch + py * 0.09;
    state.roll = pose.roll + px * 0.022;

    world.rotation.set(state.pitch, state.yaw, state.roll, 'YXZ');
    world.position.set(
      layout.x + pose.dx * ps + px * 0.06,
      layout.y + pose.dy * ps - py * 0.04 + bob,
      0
    );
    if (head) head.scale.setScalar(layout.scale * pose.scale);
  }

  function tick(now) {
    state.raf = requestAnimationFrame(tick);
    if (state.away) {
      state.last = now;
      return;
    }
    const dt = Math.min(0.05, Math.max(0.001, (now - state.last) / 1000));
    state.last = now;
    const time = (now - state.t0) / 1000;

    // damping
    const k = 1 - Math.exp(-dt * 4.2);
    state.px += (state.tx - state.px) * k;
    state.py += (state.ty - state.py) * k;
    state.vel *= Math.exp(-dt * 3.0);

    const { pose } = scrollPose(window.scrollY);
    applyPose(pose, state.px, state.py, time);

    // RGB dispersion: quiet base + pointer shear + scroll velocity kick
    const speed = Math.min(1, Math.abs(state.vel) / 2600);
    const dir = Math.sign(state.vel);
    const kd = 1 - Math.exp(-dt * 5.0);
    const tx = 0.26 + state.px * 0.1 + dir * speed * 0.42;
    const ty = -0.1 - state.py * 0.07 + speed * 0.12;
    uniforms.uDisp.value.x += (tx - uniforms.uDisp.value.x) * kd;
    uniforms.uDisp.value.y += (ty - uniforms.uDisp.value.y) * kd;

    renderer.render(scene, camera);
    state.frames++;
    canvas.dataset.frames = String(state.frames);
    canvas.dataset.yaw = state.yaw.toFixed(3);
    canvas.dataset.away = state.away ? '1' : '0';
  }

  function start() {
    readScroll();
    window.addEventListener('scroll', readScroll, { passive: true });
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerleave', onLeave, { passive: true });
    window.addEventListener('resize', resize);
    state.last = performance.now();
    state.raf = requestAnimationFrame(tick);
  }

  resize();
  if (reduced) {
    window.addEventListener('resize', resize);
    // No render loop in reduced motion; the scroll listener only toggles the
    // stage's visibility once the work ledger reaches the viewport.
    window.addEventListener('scroll', readScroll, { passive: true });
    readScroll();
  }

  function dispose() {
    cancelAnimationFrame(state.raf);
    window.removeEventListener('scroll', readScroll);
    window.removeEventListener('pointermove', onPointer);
    window.removeEventListener('pointerleave', onLeave);
    window.removeEventListener('resize', resize);
    try {
      renderer.dispose();
    } catch (err) {
      /* noop */
    }
  }

  return { dispose, mode: reduced ? 'static' : 'live' };
}
