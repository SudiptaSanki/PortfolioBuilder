import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  buildPadModel,
  stageKeys,
  blendStageKey,
  STAGE_FOV
} from './padModel.js';

const LAYER_COUNT = 5;

// ---------------------------------------------------------------------------
// Vexor R1 — Three.js stage engine.
// Owns renderer, scene, lights, camera, damped layer animation, pointer
// parallax, raycast layer picking and the scroll-driven explode / PCB focus.
// ---------------------------------------------------------------------------
export function createPadEngine(canvas, options = {}) {
  const lowfx = (() => {
    try {
      const q = new URLSearchParams(window.location.search).get('lowfx');
      if (q) return q;
    } catch (e) {
      /* noop */
    }
    if (options.lowfx) return options.lowfx;
    // Software rasterisers (SwiftShader, llvmpipe) cannot fill 1440x900 with MSAA + IBL
    // at interactive rates — step down AA and internal resolution for them only.
    try {
      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl2') || probe.getContext('webgl');
      if (gl) {
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const name = `${ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : ''} ${gl.getParameter(gl.RENDERER) || ''}`;
        const lose = gl.getExtension('WEBGL_lose_context');
        if (lose) lose.loseContext();
        if (/swiftshader|llvmpipe|softpipe|software|swangle/i.test(name)) return 'lowres';
      }
    } catch (e) {
      /* noop */
    }
    return '';
  })();
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !lowfx,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(lowfx === 'lowres' ? 0.72 : lowfx ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  let pmrem = null;
  let envTex = null;
  if (lowfx !== 'full' && lowfx !== 'noenv') {
    pmrem = new THREE.PMREMGenerator(renderer);
    envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.52;
  }

  // lights — warm key, copper fill, cool rim
  const hemi = new THREE.HemisphereLight(0xe4ebf5, 0x0a0c10, 0.72);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff3e6, 2.5);
  key.position.set(5, 9, 6);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xffa46a, 1.0);
  fill.position.set(-7, 4.5, 3);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xb9cbe6, 1.15);
  rim.position.set(-4, 5, -7);
  scene.add(rim);
  const under = new THREE.DirectionalLight(0x8496b8, 0.35);
  under.position.set(0, -4, 2);
  scene.add(under);

  const camera = new THREE.PerspectiveCamera(STAGE_FOV, 1, 0.1, 140);

  const model = buildPadModel(renderer.capabilities.getMaxAnisotropy());
  scene.add(model.root);

  // ------------------------------------------------------------------ state
  const target = {
    explode: options.reduced ? 0 : 0.62,
    focus: 0,
    highlight: -1,
    reduced: !!options.reduced,
    active: true
  };
  let eCur = target.explode;
  let fCur = 0;
  let hlCur = [0, 0, 0, 0, 0];
  let opCur = [1, 1, 1, 1, 1];
  let glowCur = [0, 0, 0, 0, 0];
  let hoverLayer = -1;
  let keys = stageKeys(1440, 900);
  let vw = 1;
  let vh = 1;

  const pointer = { tx: 0, ty: 0, x: 0, y: 0, ndcX: 0, ndcY: 0, moved: false, inside: false };
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let down = null;
  let raf = 0;
  let last = 0;

  const onHover = typeof options.onHover === 'function' ? options.onHover : () => {};
  const onPick = typeof options.onPick === 'function' ? options.onPick : () => {};

  function pickAt(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return -1;
    ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(model.pickables, false);
    const focusMode = fCur > 0.45 || target.focus > 0.45;
    for (let i = 0; i < hits.length; i += 1) {
      const layer = hits[i].object.userData.layer;
      if (layer === undefined) continue;
      if (focusMode && layer !== 2) continue;
      if (opCur[layer] < 0.3) continue;
      return layer;
    }
    return -1;
  }

  function setHover(layer) {
    if (layer === hoverLayer) return;
    hoverLayer = layer;
    canvas.style.cursor = layer >= 0 ? 'pointer' : '';
    onHover(layer >= 0 ? layer : null);
  }

  function evaluateHover() {
    if (!pointer.inside) {
      setHover(-1);
      return;
    }
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const cx = rect.left + ((pointer.ndcX + 1) / 2) * rect.width;
    const cy = rect.top + ((1 - pointer.ndcY) / 2) * rect.height;
    setHover(pickAt(cx, cy));
  }

  function onPointerMove(e) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    pointer.ndcX = Math.max(-1, Math.min(1, nx * 2 - 1));
    pointer.ndcY = Math.max(-1, Math.min(1, -(ny * 2 - 1)));
    pointer.tx = pointer.ndcX;
    pointer.ty = pointer.ndcY;
    pointer.inside = true;
    if (e.pointerType === 'touch') return;
    pointer.moved = true;
    if (target.reduced) {
      pointer.x = pointer.tx;
      pointer.y = pointer.ty;
      evaluateHover();
    } else {
      kick();
    }
  }

  function onPointerLeave() {
    pointer.inside = false;
    pointer.tx = 0;
    pointer.ty = 0;
    setHover(-1);
    if (target.reduced) renderOnce(true);
  }

  function onPointerDown(e) {
    down = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId };
  }

  function onPointerUp(e) {
    if (!down) return;
    const dx = e.clientX - down.x;
    const dy = e.clientY - down.y;
    const dt = performance.now() - down.t;
    down = null;
    if (dx * dx + dy * dy > 64 || dt > 700) return; // drag, not a tap
    const layer = pickAt(e.clientX, e.clientY);
    onPick(layer >= 0 ? layer : null);
  }

  function onPointerCancel() {
    down = null;
  }

  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerleave', onPointerLeave);
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerCancel);

  // ------------------------------------------------------------- scene apply
  function applyMaterials() {
    for (let i = 0; i < LAYER_COUNT; i += 1) {
      const mats = model.materialsByLayer[i];
      const op = opCur[i];
      const glow = glowCur[i];
      for (let m = 0; m < mats.length; m += 1) {
        const mat = mats[m];
        const base = mat.userData.baseOpacity ?? 1;
        const finalOp = base * op;
        mat.opacity = finalOp;
        mat.depthWrite = op > 0.6;
        if (mat.isMeshStandardMaterial) {
          if (glow > 0.003) mat.emissive.setHex(0xe87a3e);
          else mat.emissive.setHex(mat.userData.baseEmissive ?? 0x000000);
          mat.emissiveIntensity = (mat.userData.baseEmissiveIntensity ?? 0) + glow * (mat.userData.glowGain ?? 0.5);
        }
      }
    }
  }

  function updateScene(dt, snap, nowSec) {
    const k = snap ? 1 : 1 - Math.exp(-dt * 6.4);
    eCur += (target.explode - eCur) * k;
    const kf = snap ? 1 : 1 - Math.exp(-dt * 5.8);
    fCur += (target.focus - fCur) * kf;

    const activeHl = fCur > 0.45 ? -1 : target.highlight;
    const kh = snap ? 1 : 1 - Math.exp(-dt * 8.5);
    for (let i = 0; i < LAYER_COUNT; i += 1) {
      const ht = activeHl === i ? 1 : 0;
      hlCur[i] += (ht - hlCur[i]) * kh;
    }

    // layers & guides
    model.setLayerZ(eCur);
    model.updateGuides(eCur, fCur);
    model.shadow.position.y = -0.56 - 3.3 * eCur;
    model.shadow.material.opacity = 0.72 * (1 - 0.25 * eCur);

    // opacity & glow per layer
    for (let i = 0; i < LAYER_COUNT; i += 1) {
      let opT = 1;
      let glT = 0;
      if (i === 2) glT = Math.max(glT, fCur * 0.16);
      else opT *= 1 - 0.9 * fCur;
      if (hlCur[i] > 0.002) glT = Math.max(glT, hlCur[i] * 0.95);
      let otherHl = 0;
      for (let j = 0; j < LAYER_COUNT; j += 1) if (j !== i) otherHl = Math.max(otherHl, hlCur[j]);
      opT *= 1 - 0.68 * otherHl;
      const kop = snap ? 1 : 1 - Math.exp(-dt * 8.5);
      opCur[i] += (opT - opCur[i]) * kop;
      glowCur[i] += (glT - glowCur[i]) * kop;
    }
    applyMaterials();

    // camera
    const kk = blendStageKey(keys, eCur, fCur);
    const t = nowSec;
    const sway = target.reduced ? 0 : Math.sin(t * 0.32) * 0.045 * (1 - 0.5 * fCur);
    model.root.rotation.y = kk.yaw + sway + pointer.x * 0.085 * (1 - 0.35 * fCur);
    model.root.rotation.x = -pointer.y * 0.032;
    model.root.rotation.z = pointer.x * 0.012;

    camera.position.copy(kk.target).addScaledVector(kk.dir, kk.dist);
    camera.position.x += pointer.x * 0.22 * (1 - 0.4 * fCur);
    camera.position.y += -pointer.y * 0.1;
    camera.lookAt(kk.target);
  }

  function renderOnce(snap = true) {
    updateScene(0, snap, performance.now() / 1000);
    renderer.render(scene, camera);
  }

  function frame(now) {
    raf = 0;
    if (!target.active || target.reduced) return;
    const t = now / 1000;
    const dt = Math.min(0.1, last ? (now - last) / 1000 : 0.016);
    last = now;
    const kp = 1 - Math.exp(-dt * 6);
    pointer.x += (pointer.tx - pointer.x) * kp;
    pointer.y += (pointer.ty - pointer.y) * kp;
    if (pointer.moved) {
      pointer.moved = false;
      evaluateHover();
    }
    updateScene(dt, false, t);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }

  function kick() {
    if (raf || !target.active || target.reduced) return;
    last = 0;
    raf = requestAnimationFrame(frame);
  }

  function resize() {
    const host = canvas.parentElement;
    const w = Math.max(1, host ? host.clientWidth : window.innerWidth);
    const h = Math.max(1, host ? host.clientHeight : window.innerHeight);
    vw = w;
    vh = h;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    keys = stageKeys(w, h);
    if (target.reduced) renderOnce(true);
    else kick();
  }

  const ro = new ResizeObserver(() => resize());
  ro.observe(canvas.parentElement || canvas);
  resize();
  renderOnce(true);

  return {
    setScroll(e, f) {
      target.explode = e;
      target.focus = f;
      if (target.reduced) renderOnce(true);
      else kick();
    },
    setMode(e, f, snap = false) {
      target.explode = e;
      target.focus = f;
      if (snap || target.reduced) {
        eCur = e;
        fCur = f;
        renderOnce(true);
      } else kick();
    },
    setHighlight(layer) {
      target.highlight = layer == null ? -1 : layer;
      if (target.reduced) renderOnce(true);
      else kick();
    },
    setReduced(flag) {
      target.reduced = !!flag;
      if (target.reduced) renderOnce(true);
      else kick();
    },
    setActive(flag) {
      target.active = !!flag;
      if (flag) kick();
    },
    clearHover() {
      setHover(-1);
      pointer.inside = false;
      pointer.tx = 0;
      pointer.ty = 0;
      pointer.x = 0;
      pointer.y = 0;
      if (target.reduced) renderOnce(true);
    },
    renderOnce,
    resize,
    getSize() {
      return { vw, vh };
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerCancel);
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
      });
      Object.values(model.materialsByLayer).forEach((mats) => mats.forEach((m) => m.dispose()));
      Object.values(model.textures).forEach((t) => {
        if (t && t.isTexture) t.dispose();
        else if (t && typeof t === 'object') Object.values(t).forEach((x) => x && x.isTexture && x.dispose());
      });
      model.guides.material.dispose();
      model.shadow.material.dispose();
      if (envTex) envTex.dispose();
      if (pmrem) pmrem.dispose();
      renderer.dispose();
    }
  };
}
