/* Kanso Living — Material & Finish Lab stage.
   A second, smaller Three.js scene: one architectural corner joint (panel, column, beam)
   turning on a travertine plinth. Swapping the finish swaps the live procedural texture,
   roughness, metalness and environment response on every piece at once. */

import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { textureCanvas } from './textures.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function makeTex(kind, rx, ry) {
  const tex = new THREE.CanvasTexture(textureCanvas(kind));
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function createMaterialStage({ canvas, reducedMotion = false, initial = 'cedar', telemetryEl = null }) {
  let reduced = !!reducedMotion;
  let current = initial;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(31, 1, 0.1, 80);
  camera.position.set(3.5, 2.5, 4.7);
  camera.lookAt(0, 1.12, 0);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new RoomEnvironment();
  const envTex = pmrem.fromScene(envScene, 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.55;
  envScene.dispose?.();
  pmrem.dispose();

  // Lights
  const hemi = new THREE.HemisphereLight(0xbfd2e6, 0x241a12, 0.55);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff0dc, 2.6);
  key.position.set(4.5, 6.5, 5.0);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -4;
  key.shadow.camera.right = 4;
  key.shadow.camera.top = 5;
  key.shadow.camera.bottom = -3;
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 24;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.03;
  scene.add(key);
  const rim = new THREE.PointLight(0xf59e0b, 22, 12, 1.9);
  rim.position.set(-3.2, 2.6, -2.6);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0x94a3b8, 0.8);
  fill.position.set(-4, 2.4, 3.5);
  scene.add(fill);

  // Materials built from the shared procedural canvases.
  const matDefs = {
    cedar: () => new THREE.MeshStandardMaterial({
      map: makeTex('cedar', 1.4, 1.4), bumpMap: makeTex('cedar', 1.4, 1.4), bumpScale: 0.6,
      roughness: 0.82, metalness: 0.04, envMapIntensity: 0.55,
    }),
    travertine: () => new THREE.MeshStandardMaterial({
      map: makeTex('travertine', 1.8, 1.8), bumpMap: makeTex('travertine', 1.8, 1.8), bumpScale: 0.22,
      roughness: 0.74, metalness: 0.02, envMapIntensity: 0.6,
    }),
    brass: () => new THREE.MeshStandardMaterial({
      map: makeTex('brass', 1.6, 1), roughnessMap: makeTex('brass', 1.6, 1),
      roughness: 0.36, metalness: 1.0, envMapIntensity: 1.25,
    }),
  };
  const mats = {
    cedar: matDefs.cedar(),
    travertine: matDefs.travertine(),
    brass: matDefs.brass(),
  };

  // Stage: dark basalt turntable + travertine plinth.
  const ground = new THREE.Mesh(
    new THREE.CylinderGeometry(2.6, 2.6, 0.08, 64),
    new THREE.MeshStandardMaterial({ color: 0x0c0f13, roughness: 0.86, metalness: 0.1 })
  );
  ground.position.y = -0.04;
  ground.receiveShadow = true;
  scene.add(ground);
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(2.2, 0.012, 8, 96),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b, toneMapped: false })
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.006;
  scene.add(ring);
  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(1.35, 1.45, 0.22, 64),
    new THREE.MeshStandardMaterial({ map: makeTex('travertine', 2, 1), roughness: 0.72, metalness: 0.02 })
  );
  plinth.position.y = 0.11;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  scene.add(plinth);

  // The corner joint specimen.
  const joint = new THREE.Group();
  joint.position.y = 0.22;
  scene.add(joint);

  const pieces = [];
  function piece(geo, x, y, z) {
    const m = new THREE.Mesh(geo, mats[current]);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    joint.add(m);
    pieces.push(m);
    return m;
  }
  // Floor plate, back panel, column, cantilevered beam, upright fin.
  piece(new THREE.BoxGeometry(2.3, 0.16, 2.3), 0, 0.08, 0);
  piece(new THREE.BoxGeometry(2.0, 1.75, 0.16), 0, 1.04, -0.75);
  piece(new THREE.BoxGeometry(0.34, 2.05, 0.34), -0.72, 1.19, 0.42);
  piece(new THREE.BoxGeometry(1.72, 0.26, 0.34), -0.08, 1.78, 0.42);
  piece(new THREE.BoxGeometry(0.12, 0.92, 0.8), 0.6, 2.36, -0.28);
  // brass pins always brass — small craft detail that does not change
  const pinMat = new THREE.MeshStandardMaterial({ map: makeTex('brass', 1, 1), roughness: 0.32, metalness: 1.0, envMapIntensity: 1.2 });
  [[-0.72, 2.2, 0.6], [-0.72, 0.6, 0.6]].forEach(([x, y, z]) => {
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.05, 14), pinMat);
    pin.rotation.x = Math.PI / 2;
    pin.position.set(x, y, z);
    pin.castShadow = true;
    joint.add(pin);
  });

  let angle = 0.62;
  let angleDest = 0.62;
  let pulse = 1;
  let pulseDest = 1;
  let spinVel = 0;
  let dragging = false;
  let pointerId = null;
  let lastX = 0;
  let lastInteract = 0;

  function applyMaterial(id) {
    if (!mats[id]) return;
    current = id;
    pieces.forEach((m) => { m.material = mats[id]; });
    if (telemetryEl) telemetryEl.dataset.material = id;
  }
  applyMaterial(initial);

  let frames = 0;
  function renderFrame(now) {
    const w = Math.max(1, canvas.clientWidth);
    const h = Math.max(1, canvas.clientHeight);
    const aspect = w / h;
    camera.aspect = aspect;
    camera.fov = aspect < 0.9 ? 38 : 31;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    // frame the specimen on narrow viewports
    const dist = aspect < 0.9 ? 1.26 : 1;
    camera.position.set(3.5 * dist, 2.5 * dist, 4.7 * dist);
    camera.lookAt(0, 1.1, 0);

    if (reduced) {
      angle = angleDest;
      pulse = 1;
    }
    joint.rotation.y = angle;
    const s = pulse * (w < 520 ? 0.86 : 1);
    joint.scale.setScalar(s);
    ring.material.opacity = 1;
    const tt = (now || 0) * 0.001;
    rim.intensity = 20 + Math.sin(tt * 1.3) * 2.5;
    renderer.render(scene, camera);
    frames += 1;
    if (telemetryEl) {
      telemetryEl.dataset.material = current;
      telemetryEl.dataset.frames = String(frames);
      telemetryEl.dataset.ready = '1';
    }
  }

  let rafId = 0;
  let running = false;
  let visible = true;
  let last = 0;

  function tick(now) {
    rafId = 0;
    if (!visible) { running = false; return; }
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    if (!reduced && !dragging) {
      if (now - lastInteract > 1800) angleDest += dt * 0.2;
      angleDest += spinVel;
      spinVel *= 0.92;
    }
    const k = 1 - Math.exp(-dt * 8);
    angle += (angleDest - angle) * k;
    pulse += (pulseDest - pulse) * k;
    renderFrame(now);
    if (!reduced) {
      rafId = requestAnimationFrame(tick);
    } else {
      running = false;
    }
  }

  function requestRender() {
    if (running) return;
    if (reduced) { renderFrame(performance.now()); return; }
    running = true;
    last = 0;
    rafId = requestAnimationFrame(tick);
  }

  function onDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragging = true;
    pointerId = e.pointerId;
    lastX = e.clientX;
    spinVel = 0;
    lastInteract = performance.now();
    try { canvas.setPointerCapture(e.pointerId); } catch { /* noop */ }
    canvas.classList.add('is-dragging');
  }
  function onMove(e) {
    if (!dragging || e.pointerId !== pointerId) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    const d = dx * 0.011;
    angleDest += d;
    spinVel = d * 0.55;
    lastInteract = performance.now();
    if (reduced) { angle = angleDest; renderFrame(performance.now()); }
  }
  function onUp(e) {
    if (e.pointerId !== pointerId) return;
    dragging = false;
    pointerId = null;
    canvas.classList.remove('is-dragging');
    lastInteract = performance.now();
  }

  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => requestRender()) : null;
  if (ro) ro.observe(canvas);
  window.addEventListener('resize', requestRender);

  const io = typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver((entries) => {
      entries.forEach((en) => { visible = en.isIntersecting; });
      if (visible) requestRender();
    }, { threshold: 0.02 })
    : null;
  if (io) io.observe(canvas);

  renderFrame(performance.now());
  requestRender();

  return {
    setMaterial(id) {
      if (id === current) return;
      applyMaterial(id);
      // Specimen kicks toward the viewer and settles.
      pulse = 0.94;
      pulseDest = 1;
      angleDest += 0.62;
      lastInteract = performance.now();
      if (reduced) {
        pulse = 1;
        angle = angleDest;
        renderFrame(performance.now());
      } else {
        requestRender();
      }
    },
    setReducedMotion(on) {
      reduced = !!on;
      if (reduced) { pulse = 1; angle = angleDest; renderFrame(performance.now()); }
      else requestRender();
    },
    dispose() {
      if (rafId) cancelAnimationFrame(rafId);
      ro?.disconnect();
      io?.disconnect();
      window.removeEventListener('resize', requestRender);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      envTex.dispose();
      scene.traverse((o) => {
        if (o.isMesh) {
          o.geometry?.dispose?.();
          const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
          ms.forEach((m) => {
            Object.values(m).forEach((v) => { if (v && v.isTexture) v.dispose(); });
            m.dispose?.();
          });
        }
      });
      renderer.dispose();
    },
  };
}
