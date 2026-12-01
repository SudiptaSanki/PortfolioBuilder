// Solstice Interactive — interactive product scene (Three.js, CDN ESM).

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const PRESETS = {
  material: {
    chrome: { metalness: 1, roughness: 0.14, color: 0xdfe2ea, clearcoat: 0.6, env: 1.5, transmission: 0, opacity: 1 },
    glass: { metalness: 0, roughness: 0.06, color: 0xffffff, clearcoat: 1, env: 1.2, transmission: 1, opacity: 1 },
    clay: { metalness: 0, roughness: 0.82, color: 0xe7dac6, clearcoat: 0.05, env: 0.7, transmission: 0, opacity: 1 },
  },
  light: {
    studio: { key: { c: 0xffffff, i: 3.1 }, fill: { c: 0x8f86ff, i: 1.4 }, rim: { c: 0xf0a25f, i: 2.2 }, amb: 0.55, env: 1 },
    dusk: { key: { c: 0xffc492, i: 3.4 }, fill: { c: 0x9d8bff, i: 1.7 }, rim: { c: 0xff7e5f, i: 1.6 }, amb: 0.32, env: 0.8 },
    neon: { key: { c: 0x5346f5, i: 4.2 }, fill: { c: 0x63e6b4, i: 2.2 }, rim: { c: 0xf0a25f, i: 2.8 }, amb: 0.3, env: 0.9 },
  },
  camera: {
    front: [0, 0.2, 6.4],
    three: [3.0, 1.05, 5.9],
    top: [0.5, 4.9, 4.0],
  },
};

function makeEnvTexture(THREE) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#fdfbf7');
  g.addColorStop(0.42, '#dcd6ef');
  g.addColorStop(0.62, '#c7c1e6');
  g.addColorStop(1, '#6d6884');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1024, 512);

  const blob = (x, y, r, color, alpha) => {
    const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, color);
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.globalAlpha = alpha;
    ctx.fillStyle = rg;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.globalAlpha = 1;
  };
  blob(240, 120, 220, '#ffffff', 1);
  blob(760, 90, 180, '#fff2df', 0.95);
  blob(520, 360, 260, '#b7a9ff', 0.55);
  blob(980, 300, 200, '#ffd9b8', 0.6);

  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeShadowTexture(THREE) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 4, 128, 128, 120);
  g.addColorStop(0, 'rgba(30,26,60,0.42)');
  g.addColorStop(0.55, 'rgba(30,26,60,0.16)');
  g.addColorStop(1, 'rgba(30,26,60,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

async function boot() {
  const canvas = document.getElementById('sceneCanvas');
  if (!canvas) return;
  const wrap = canvas.closest('.stage-canvas-wrap');

  if (reduceMotion) {
    wrap && wrap.classList.add('is-fallback');
    window.__solstice = { ready: true, mode: 'reduced' };
    return;
  }

  let THREE;
  try {
    THREE = await import('https://cdn.jsdelivr.net/npm/three@0.166.1/build/three.module.js');
  } catch (err) {
    wrap && wrap.classList.add('is-fallback');
    window.__solstice = { ready: true, mode: 'fallback' };
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (err) {
    wrap && wrap.classList.add('is-fallback');
    window.__solstice = { ready: true, mode: 'fallback' };
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
  camera.position.set(...PRESETS.camera.three);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = makeEnvTexture(THREE);
  const envRT = pmrem.fromEquirectangular(envTex);
  scene.environment = envRT.texture;
  envTex.dispose();
  pmrem.dispose();

  const product = new THREE.Group();
  product.scale.setScalar(1.06);
  scene.add(product);

  const bodyGeo = new THREE.CapsuleGeometry(0.92, 1.45, 24, 64);
  const mat = new THREE.MeshPhysicalMaterial({
    color: 0xdfe2ea,
    metalness: 1,
    roughness: 0.14,
    clearcoat: 0.6,
    clearcoatRoughness: 0.18,
    envMapIntensity: 1.5,
  });
  const body = new THREE.Mesh(bodyGeo, mat);
  body.position.y = 0.1;
  product.add(body);

  // seam line around the capsule
  const seam = new THREE.Mesh(
    new THREE.TorusGeometry(0.925, 0.012, 8, 120),
    new THREE.MeshBasicMaterial({ color: 0x2a2a38, transparent: true, opacity: 0.4 })
  );
  seam.rotation.x = Math.PI / 2;
  seam.position.y = 0.1;
  product.add(seam);

  const ringMat = new THREE.MeshBasicMaterial({ color: 0x5346f5, transparent: true, opacity: 0.5 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.008, 6, 160), ringMat);
  ring.rotation.x = 1.05;
  ring.position.y = 0.15;
  product.add(ring);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.2, 0.006, 6, 160),
    new THREE.MeshBasicMaterial({ color: 0xf0a25f, transparent: true, opacity: 0.38 })
  );
  ring2.rotation.x = 1.15;
  ring2.rotation.z = 0.35;
  ring2.position.y = -0.35;
  product.add(ring2);

  const dotMat = new THREE.MeshStandardMaterial({ color: 0x5346f5, roughness: 0.3, metalness: 0.1 });
  const dots = [];
  for (let i = 0; i < 3; i++) {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.075 + i * 0.015, 20, 20), dotMat.clone());
    dot.material.color.setHex(i === 1 ? 0xf0a25f : 0x5346f5);
    product.add(dot);
    dots.push(dot);
  }

  // soft contact shadow
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 5.6),
    new THREE.MeshBasicMaterial({
      map: makeShadowTexture(THREE),
      transparent: true,
      depthWrite: false,
      opacity: 0.9,
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -1.85;
  scene.add(shadow);

  // lights
  const ambient = new THREE.AmbientLight(0xffffff, 0.55);
  const key = new THREE.DirectionalLight(0xffffff, 3.1);
  key.position.set(4.5, 6, 5);
  const fill = new THREE.DirectionalLight(0x8f86ff, 1.4);
  fill.position.set(-5, 2.5, 4);
  const rim = new THREE.DirectionalLight(0xf0a25f, 2.2);
  rim.position.set(-2, -1, -5);
  scene.add(ambient, key, fill, rim);

  const state = {
    material: 'chrome',
    light: 'studio',
    camera: 'three',
    yaw: 0,
    pitch: 0,
    targetYaw: 0,
    targetPitch: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    scroll: 0,
    camTarget: new THREE.Vector3(0, 0.15, 0),
    camPos: new THREE.Vector3(...PRESETS.camera.three),
  };

  const applyMaterial = (name) => {
    const p = PRESETS.material[name] || PRESETS.material.chrome;
    state.material = name;
    mat.color.setHex(p.color);
    mat.metalness = p.metalness;
    mat.roughness = p.roughness;
    mat.clearcoat = p.clearcoat;
    mat.envMapIntensity = p.env;
    mat.transmission = p.transmission;
    mat.thickness = p.transmission > 0 ? 1.4 : 0;
    mat.ior = 1.45;
    mat.transparent = p.transmission > 0;
    mat.needsUpdate = true;
  };

  const applyLight = (name) => {
    const p = PRESETS.light[name] || PRESETS.light.studio;
    state.light = name;
    key.color.setHex(p.key.c);
    key.intensity = p.key.i;
    fill.color.setHex(p.fill.c);
    fill.intensity = p.fill.i;
    rim.color.setHex(p.rim.c);
    rim.intensity = p.rim.i;
    ambient.intensity = p.amb;
    scene.environmentIntensity = p.env;
  };

  const applyCamera = (name) => {
    const pos = PRESETS.camera[name] || PRESETS.camera.three;
    state.camera = name;
    state.camPos.set(...pos);
  };

  applyMaterial('chrome');
  applyLight('studio');
  applyCamera('three');

  window.addEventListener('solstice:material', (e) => applyMaterial(e.detail));
  window.addEventListener('solstice:light', (e) => applyLight(e.detail));
  window.addEventListener('solstice:camera', (e) => applyCamera(e.detail));

  // drag orbit
  const onDown = (e) => {
    state.dragging = true;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
  };
  const onMove = (e) => {
    if (!state.dragging) return;
    const dx = e.clientX - state.lastX;
    const dy = e.clientY - state.lastY;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.targetYaw += dx * 0.008;
    state.targetPitch = Math.max(-0.7, Math.min(0.7, state.targetPitch + dy * 0.006));
  };
  const onUp = () => {
    state.dragging = false;
  };
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);

  let visible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => entries.forEach((e) => (visible = e.isIntersecting)), {
      threshold: 0.02,
    }).observe(canvas);
  }

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    const w = Math.max(1, r.width);
    const h = Math.max(1, r.height);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < 520 ? 42 : 34;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize);
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);

  let frames = 0;
  let fpsFrames = 0;
  let fpsStart = performance.now();
  const clock = new THREE.Clock();
  const fpsOut = document.getElementById('fpsOut');

  const render = () => {
    requestAnimationFrame(render);
    if (!visible) return;
    const t = clock.getElapsedTime();
    fpsFrames += 1;
    const now = performance.now();
    if (now - fpsStart > 800) {
      const fps = Math.round((fpsFrames * 1000) / (now - fpsStart));
      if (fpsOut) fpsOut.textContent = String(Math.min(fps, 99));
      fpsFrames = 0;
      fpsStart = now;
    }

    state.yaw += (state.targetYaw - state.yaw) * 0.08;
    state.pitch += (state.targetPitch - state.pitch) * 0.08;
    const idle = state.dragging ? 0 : Math.sin(t * 0.35) * 0.06;

    product.rotation.y = state.yaw + idle + t * 0.12;
    product.rotation.x = state.pitch * 0.5;
    product.position.y = Math.sin(t * 0.8) * 0.05 - Math.min(state.scroll / 1400, 0.25);

    ring.rotation.z = t * 0.22;
    ring2.rotation.z = -t * 0.16;
    dots.forEach((dot, i) => {
      const a = t * (0.35 + i * 0.08) + (i * Math.PI * 2) / 3;
      dot.position.set(Math.cos(a) * 1.95, Math.sin(a * 0.8) * 0.9 + 0.15, Math.sin(a) * 1.95);
    });

    camera.position.lerp(state.camPos, 0.045);
    camera.position.y += Math.min(state.scroll / 2600, 0.35);
    camera.lookAt(state.camTarget);

    renderer.render(scene, camera);
    frames += 1;
    if (frames === 2) {
      canvas.classList.add('is-live');
      window.__solstice = {
        ready: true,
        mode: 'webgl',
        drawCalls: renderer.info.render.calls,
        get material() {
          return state.material;
        },
        get light() {
          return state.light;
        },
        get camera() {
          return state.camera;
        },
        setMaterial: applyMaterial,
        setLight: applyLight,
        setCamera: applyCamera,
      };
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      state.scroll = window.scrollY || 0;
    },
    { passive: true }
  );

  render();
}

boot();
