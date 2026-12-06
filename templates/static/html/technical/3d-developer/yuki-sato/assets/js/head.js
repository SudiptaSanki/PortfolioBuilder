/* Yuki Sato — the bust.
   A real human head scan (Lee Perry-Smith, Infinite Realities, CC BY 3.0), lit in a
   virtual studio and driven by the pointer. Three.js, no primitives standing in for a face. */

import * as THREE from 'three';
import { GLTFLoader } from '../vendor/GLTFLoader.js';
import { HEAD_GLB } from './head-model.js';

const HOST_SEL = '[data-bust]';

export function initBust() {
  const host = document.querySelector(HOST_SEL);
  if (!host) return;
  const canvas = host.querySelector('canvas');
  const status = host.querySelector('[data-bust-status]');

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    fail(err);
    return;
  }
  if (!renderer.capabilities.isWebGL2 && !renderer.getContext()) {
    fail(new Error('No WebGL context'));
    return;
  }

  boot(renderer, host, canvas, status, fail);
}

function fail(err) {
  console.warn('Bust unavailable:', err && err.message);
  const host = document.querySelector(HOST_SEL);
  if (!host) return;
  host.classList.add('is-failed');
  const status = host.querySelector('[data-bust-status]');
  if (status) status.textContent = 'WebGL is off in this browser, so the scan stays a still';
}

function boot(renderer, host, canvas, status, fail) {
  const BASE_YAW = -0.42;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(31, 1, 0.1, 60);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const motionQuery = () => reduced.matches;

  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;

  bindEnvironment();
  const rig = buildLights();

  const world = new THREE.Group();
  scene.add(world);

  let head = null;
  let ready = false;

  const loader = new GLTFLoader();
  loader.load(
    HEAD_GLB,
    (gltf) => {
      try {
        head = prepare(gltf.scene);
        world.add(head);

        // frame: head and shoulders, cropped below the collar
        resize();
        head.rotation.y = BASE_YAW;
        world.position.y = 0;

        ready = true;
        host.classList.add('is-live');
        if (status) status.textContent = 'Live scan';
        animate();
      } catch (err) {
        fail(err);
      }
    },
    undefined,
    (err) => fail(err)
  );

  /* ---------- pointer ---------- */
  const pointer = { x: 0, y: 0, active: false, last: -Infinity };
  const target = { yaw: 0, pitch: 0, drift: 0 };

  window.addEventListener(
    'pointermove',
    (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointer.x = Math.max(-1, Math.min(1, nx));
      pointer.y = Math.max(-1, Math.min(1, ny));
      pointer.active = true;
      pointer.last = performance.now();
    },
    { passive: true }
  );

  window.addEventListener(
    'pointerleave',
    () => {
      pointer.active = false;
    },
    { passive: true }
  );

  const react = (e) => {
    // don't hijack clicks on links or buttons inside the panel
    if (e.target.closest('a, button, input, select, textarea, label')) return;
    kick = 1;
    host.classList.add('is-struck');
    window.setTimeout(() => host.classList.remove('is-struck'), 420);
  };
  canvas.addEventListener('pointerdown', react);

  function dismissOnKey() {
    host.classList.remove('is-struck');
  }

  /* ---------- state ---------- */
  const cur = { yaw: BASE_YAW, pitch: 0.02 };
  let kick = 0;
  let kickVel = 0;
  let t = 0;
  let prev = performance.now();
  let raf = 0;

  const yawLabel = host.querySelector('[data-yaw]');
  const pitchLabel = host.querySelector('[data-pitch]');
  let labelAt = 0;

  function animate() {
    if (raf) return;
    prev = performance.now();
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      t += dt;
      update(dt, now);
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);
  }

  function update(dt, now) {
    if (!head) return;
    const quiet = motionQuery();

    const idle = now - pointer.last > 3200;
    let tx = 0;
    let ty = 0;

    if (pointer.active && !idle) {
      tx = pointer.x;
      ty = pointer.y;
    } else if (!quiet) {
      // slow breathing drift when nobody is pointing
      tx = Math.sin(t * 0.21) * 0.42 + Math.sin(t * 0.13 + 1.2) * 0.16;
      ty = Math.cos(t * 0.17) * 0.35;
    }

    target.yaw = BASE_YAW + tx * 0.52;
    target.pitch = ty * 0.19 + 0.015;

    const k = 1 - Math.exp(-dt * (quiet ? 6 : 4.4));
    cur.yaw += (target.yaw - cur.yaw) * k;
    cur.pitch += (target.pitch - cur.pitch) * k;

    // tap reaction: a short nod on a damped spring
    kickVel += -kick * 46 * dt;
    kickVel *= Math.exp(-dt * 7.2);
    kick += kickVel * dt;

    const breathe = quiet ? 0 : Math.sin(t * 0.9) * 0.012;
    const sway = quiet ? 0 : Math.sin(t * 0.53) * 0.035;

    head.rotation.y = cur.yaw + sway * 0.35;
    head.rotation.x = cur.pitch + kick * 0.085 + breathe * 0.35;
    head.rotation.z = -cur.yaw * 0.045;
    head.position.y = breathe;

    if (rig.rim) rig.rim.intensity = 2.6 + Math.max(0, kick) * 9;
    if (rig.key) rig.key.intensity = 3.1 - Math.max(0, kick) * 0.5;

    if (now - labelAt > 120) {
      labelAt = now;
      if (yawLabel) yawLabel.textContent = fmt(THREE.MathUtils.radToDeg(cur.yaw));
      if (pitchLabel) pitchLabel.textContent = fmt(cur.pitch * 57.2958);
    }
  }

  function fmt(v) {
    const n = Math.abs(v) < 0.05 ? 0 : v;
    return (n < 0 ? '-' : '+') + Math.abs(n).toFixed(1).padStart(4, '0');
  }

  /* ---------- scene construction ---------- */
  function prepare(root) {
    const geometry = [];

    root.updateMatrixWorld(true);
    root.traverse((node) => {
      if (!node.isMesh) return;
      geometry.push(node);
      node.geometry.computeVertexNormals();
      node.frustumCulled = false;
      node.material = skin();
    });

    const box = new THREE.Box3().setFromObject(root);
    const center = box.getCenter(new THREE.Vector3());
    root.position.sub(center);
    // sit the head slightly high in frame
    root.position.y += 0.1;

    return root;
  }

  function skin() {
    const maps = skinMaps();
    return new THREE.MeshPhysicalMaterial({
      color: 0xf0e6dd,
      map: maps.map,
      roughness: 0.82,
      roughnessMap: maps.rough,
      metalness: 0,
      sheen: 0.12,
      sheenColor: new THREE.Color(0xffc7ad),
      sheenRoughness: 0.8,
      clearcoat: 0,
      envMapIntensity: 0.5
    });
  }

  function buildLights() {
    const key = new THREE.DirectionalLight(0xffeedd, 4.4);
    key.position.set(-3.6, 3.0, 3.2);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xc94a29, 4.2);
    rim.position.set(3.2, 1.4, -2.6);
    scene.add(rim);

    const fill = new THREE.DirectionalLight(0x6d8c78, 0.4);
    fill.position.set(3.0, -1.2, 2.6);
    scene.add(fill);

    const hemi = new THREE.HemisphereLight(0xfff2e4, 0x2a1a12, 0.18);
    scene.add(hemi);

    return { key, rim, fill, hemi };
  }

  function bindEnvironment() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, '#4a443d');
    g.addColorStop(0.52, '#8c8071');
    g.addColorStop(1, '#191310');
    x.fillStyle = g;
    x.fillRect(0, 0, 512, 256);
    glow(x, 150, 66, 120, 'rgba(255,250,240,0.95)');
    glow(x, 402, 120, 110, 'rgba(201,74,41,0.5)');
    glow(x, 268, 214, 130, 'rgba(109,140,120,0.18)');

    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromEquirectangular(tex).texture;
    tex.dispose();
    pmrem.dispose();
  }

  function glow(ctx, cx, cy, r, color) {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function skinMaps() {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 1024;
    const x = c.getContext('2d');
    x.fillStyle = '#c9977f';
    x.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 900; i++) {
      const r = Math.random() * 120 + 30;
      const px = Math.random() * 1024;
      const py = Math.random() * 1024;
      const a = 0.004 + Math.random() * 0.012;
      const warm = Math.random() > 0.45;
      const g = x.createRadialGradient(px, py, 0, px, py, r);
      g.addColorStop(0, warm ? `rgba(168,96,74,${a})` : `rgba(222,172,150,${a * 0.85})`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g;
      x.beginPath();
      x.arc(px, py, r, 0, Math.PI * 2);
      x.fill();
    }
    const map = new THREE.CanvasTexture(c);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;

    const rough = document.createElement('canvas');
    rough.width = 512;
    rough.height = 512;
    const rx = rough.getContext('2d');
    rx.fillStyle = '#9a9a9a';
    rx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 900; i++) {
      const px = Math.random() * 512;
      const py = Math.random() * 512;
      const r = Math.random() * 26 + 4;
      rx.fillStyle = `rgba(${Math.random() > 0.5 ? 255 : 90},${220},${210},0.05)`;
      rx.beginPath();
      rx.arc(px, py, r, 0, Math.PI * 2);
      rx.fill();
    }
    const roughnessMap = new THREE.CanvasTexture(rough);

    const n = document.createElement('canvas');
    n.width = 512;
    n.height = 512;
    const nx = n.getContext('2d');
    nx.fillStyle = '#808080';
    nx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 14000; i++) {
      const v = Math.random() > 0.5 ? 255 : 0;
      nx.fillStyle = `rgba(${v},${v},${v},0.05)`;
      nx.fillRect(Math.random() * 512, Math.random() * 512, 1.1, 1.1);
    }
    const normal = new THREE.CanvasTexture(n);
    normal.wrapS = normal.wrapT = THREE.RepeatWrapping;
    normal.repeat.set(9, 9);

    return { map, normal, rough: roughnessMap };
  }

  /* ---------- sizing ---------- */
  function resize() {
    const rect = host.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;

    // keep the bust framed: fit ~5.3 model units of height, widen on narrow panels
    const aspect = camera.aspect;
    const frameH = aspect < 0.72 ? 15.2 : aspect < 0.95 ? 14.2 : 13.2;
    const dist = frameH / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    camera.position.set(0, 0.2, dist);
    camera.lookAt(0, 0.12, 0);
    camera.updateProjectionMatrix();
    if (world) world.position.y = -0.05;
    if (head && ready) renderer.render(scene, camera);
  }

  const ro = new ResizeObserver(() => resize());
  ro.observe(host);
  window.addEventListener('resize', resize);
  resize();

  /* pause when hidden or out of view */
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          if (ready) animate();
        } else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      }
    },
    { rootMargin: '200px' }
  );
  io.observe(host);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    } else if (!document.hidden && ready) {
      animate();
    }
  });

  reduced.addEventListener('change', () => {
    if (ready) animate();
  });

  window.addEventListener('keydown', dismissOnKey);
}
