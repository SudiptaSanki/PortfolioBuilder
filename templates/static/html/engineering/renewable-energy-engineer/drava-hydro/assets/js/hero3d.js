/* ==========================================================================
   DRAVA HYDRO — full-bleed stage
   Three.js r160 · Kaplan runner, 16 wicket gates, cutaway spiral casing,
   draft tube and penstock. Drag to orbit, scroll to descend the shaft.
   ========================================================================== */

import * as THREE from '../vendor/three.module.min.js';

const host = document.querySelector('[data-stage]');
const canvas = document.querySelector('[data-turbine]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;

if (host && canvas) init();

function init() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    if (!renderer.getContext()) throw new Error('no context');
  } catch (err) {
    host.dataset.gl = 'off';
    console.warn('[drava] WebGL unavailable', err);
    return;
  }

  const mobile = window.matchMedia('(max-width: 700px)').matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.4 : 1.6));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x05161a, 0.022);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 90);

  // a small equirect studio so the brushed steel has something to reflect
  function environmentMap() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 256;
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#0b2f39');
    grad.addColorStop(0.42, '#14515d');
    grad.addColorStop(0.5, '#2a8fa0');
    grad.addColorStop(0.58, '#0a2a33');
    grad.addColorStop(1, '#020b0e');
    g.fillStyle = grad;
    g.fillRect(0, 0, 512, 256);
    g.filter = 'blur(16px)';
    g.fillStyle = 'rgba(176,244,255,.85)';
    g.fillRect(58, 18, 128, 52);
    g.fillStyle = 'rgba(6,182,212,.62)';
    g.fillRect(324, 8, 96, 44);
    g.fillStyle = 'rgba(245,158,11,.32)';
    g.fillRect(410, 186, 92, 40);
    g.filter = 'none';
    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }
  scene.environment = environmentMap();

  /* ------------------------------------------------------------- materials */
  const steel = new THREE.MeshStandardMaterial({
    color: 0x93aeb6, metalness: 0.82, roughness: 0.32, envMapIntensity: 1.0
  });
  const steelDark = new THREE.MeshStandardMaterial({
    color: 0x5c7c86, metalness: 0.72, roughness: 0.46, envMapIntensity: 0.9
  });
  const bladeMat = new THREE.MeshStandardMaterial({
    color: 0xb9d2d8, metalness: 0.86, roughness: 0.22, envMapIntensity: 1.15,
    emissive: 0x0a2f3a, emissiveIntensity: 0.4
  });
  const casingMat = new THREE.MeshStandardMaterial({
    color: 0x5d7d87, metalness: 0.74, roughness: 0.42, side: THREE.DoubleSide, envMapIntensity: 0.95
  });
  const bronze = new THREE.MeshStandardMaterial({
    color: 0xc79d6c, metalness: 0.8, roughness: 0.36, envMapIntensity: 1.15
  });
  const waterMat = new THREE.MeshBasicMaterial({
    color: 0x06b6d4, transparent: true, opacity: 0.11, side: THREE.DoubleSide, depthWrite: false
  });

  /* ------------------------------------------------------------- lighting */
  scene.add(new THREE.HemisphereLight(0x8fd8e6, 0x02090b, 1.15));

  const key = new THREE.DirectionalLight(0xc9f4ff, 2.2);
  key.position.set(5.5, 8, 5);
  scene.add(key);

  const fill = new THREE.DirectionalLight(0x9fe6f5, 0.9);
  fill.position.set(-4, 2.5, 6.5);
  scene.add(fill);

  const rim = new THREE.SpotLight(0x06b6d4, 90, 26, Math.PI / 4.2, 0.55, 1.6);
  rim.position.set(-6, 4.2, -5.5);
  scene.add(rim);
  const rimTarget = new THREE.Object3D();
  rimTarget.position.set(0, 0.2, 0);
  scene.add(rimTarget);
  rim.target = rimTarget;

  const ember = new THREE.PointLight(0xf59e0b, 26, 16, 2);
  ember.position.set(3.4, -2.1, -2.8);
  scene.add(ember);

  const core = new THREE.PointLight(0x67e8f9, 16, 9, 2);
  core.position.set(0, 0.3, 0);
  scene.add(core);

  /* ------------------------------------------------------------- runner */
  const machine = new THREE.Group();
  machine.position.y = 0.1;
  machine.scale.setScalar(1.18);
  scene.add(machine);

  // hub — lathed bell with a cone nose
  const profile = [
    [0.02, -1.18], [0.4, -0.86], [0.72, -0.48], [0.88, -0.1],
    [0.95, 0.3], [0.9, 0.6], [0.74, 0.82], [0.46, 0.94], [0.02, 0.97]
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const hub = new THREE.Mesh(new THREE.LatheGeometry(profile, 48), steel);
  machine.add(hub);

  // banding on the hub
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.04, 10, 48), steelDark);
  band.rotation.x = Math.PI / 2;
  band.position.y = 0.4;
  machine.add(band);

  function bladeGeometry() {
    const shape = new THREE.Shape();
    shape.moveTo(0.02, -0.5);
    shape.bezierCurveTo(0.42, -0.8, 1.04, -0.94, 1.4, -0.62);
    shape.bezierCurveTo(1.6, -0.42, 1.6, 0.26, 1.36, 0.54);
    shape.bezierCurveTo(0.98, 0.9, 0.4, 0.72, 0.02, 0.48);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.075, bevelEnabled: true, bevelThickness: 0.025,
      bevelSize: 0.03, bevelSegments: 2, curveSegments: 14
    });
    geo.translate(0, 0, -0.0375);
    geo.rotateX(-Math.PI / 2);
    geo.scale(0.8, 1, 1);
    // twist the aerofoil around the radial axis, root to tip
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const t = clamp(x / 1.28, 0, 1);
      const a = 0.62 - t * 1.02;
      const y = pos.getY(i);
      const z = pos.getZ(i);
      pos.setY(i, y * Math.cos(a) - z * Math.sin(a) + Math.sin(t * Math.PI) * 0.06);
      pos.setZ(i, y * Math.sin(a) + z * Math.cos(a));
    }
    geo.computeVertexNormals();
    return geo;
  }

  const bladeGeo = bladeGeometry();
  const runner = new THREE.Group();
  runner.position.y = 0.12;
  machine.add(runner);
  const BLADES = 5;
  for (let i = 0; i < BLADES; i++) {
    const blade = new THREE.Mesh(bladeGeo, bladeMat);
    const pivot = new THREE.Group();
    pivot.rotation.y = (i / BLADES) * Math.PI * 2;
    blade.position.set(0.88, 0.24, 0);
    blade.rotation.z = -0.06;
    pivot.add(blade);
    runner.add(pivot);
  }

  // servo boss on the nose
  const boss = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.2, 0.14, 24), bronze);
  boss.position.y = -1.22;
  machine.add(boss);

  // shaft
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.24, 3.2, 28), steel);
  shaft.position.y = 2.45;
  machine.add(shaft);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.18, 28), steelDark);
  collar.position.y = 1.12;
  machine.add(collar);

  /* -------------------------------------------------------- wicket gates */
  const wicket = new THREE.Group();
  const gateShape = new THREE.Shape();
  gateShape.moveTo(-0.27, -0.14);
  gateShape.bezierCurveTo(-0.06, -0.2, 0.2, -0.11, 0.3, 0);
  gateShape.bezierCurveTo(0.2, 0.11, -0.06, 0.2, -0.27, 0.14);
  gateShape.closePath();
  const gateGeo = new THREE.ExtrudeGeometry(gateShape, {
    depth: 0.82, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.018,
    bevelSegments: 1, curveSegments: 10
  });
  gateGeo.rotateX(-Math.PI / 2);
  gateGeo.translate(0, 0.41, 0);

  const GATES = 16;
  const gatePivots = [];
  for (let i = 0; i < GATES; i++) {
    const a = (i / GATES) * Math.PI * 2;
    const pivot = new THREE.Group();
    pivot.position.set(Math.cos(a) * 2.7, 0, Math.sin(a) * 2.7);
    pivot.rotation.y = -a + 0.72;
    const gate = new THREE.Mesh(gateGeo, steelDark);
    pivot.add(gate);
    wicket.add(pivot);
    gatePivots.push(pivot);
  }
  machine.add(wicket);

  [0.48, -0.46].forEach((y) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.7, 0.045, 10, 64), steel);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    machine.add(ring);
  });

  // head cover over the gate circle, with the shaft through it — a 210° sector
  // leaves the runner visible from the operator's side.
  const coverLip = new THREE.Mesh(new THREE.TorusGeometry(2.95, 0.05, 8, 64), steel);
  coverLip.rotation.x = Math.PI / 2;
  coverLip.position.y = 0.62;
  machine.add(coverLip);

  /* --------------------------------------------------------- spiral casing */
  function taperedSpiral() {
    const STEPS = 150;
    const SIDES = 16;
    const pos = [];
    const idx = [];
    const centre = [];
    for (let i = 0; i <= STEPS; i++) {
      const t = i / STEPS;
      const a = -0.35 + t * 5.15;
      const R = 4.35 - 1.65 * t;
      centre.push(new THREE.Vector3(Math.cos(a) * R, 0.02 + t * 0.08, Math.sin(a) * R));
    }
    const up = new THREE.Vector3(0, 1, 0);
    const samples = [];
    for (let i = 0; i <= STEPS; i++) {
      const t = i / STEPS;
      const c = centre[i];
      const prev = centre[Math.max(0, i - 1)];
      const next = centre[Math.min(STEPS, i + 1)];
      const tangent = next.clone().sub(prev).normalize();
      const normal = new THREE.Vector3().crossVectors(tangent, up).normalize();
      const binormal = new THREE.Vector3().crossVectors(normal, tangent).normalize();
      const r = 0.46 - 0.32 * t;
      const ring = [];
      for (let j = 0; j < SIDES; j++) {
        const th = (j / SIDES) * Math.PI * 2;
        const p = c.clone()
          .addScaledVector(normal, Math.cos(th) * r)
          .addScaledVector(binormal, Math.sin(th) * r * 0.92);
        ring.push(p);
        pos.push(p.x, p.y, p.z);
      }
      samples.push(ring);
    }
    for (let i = 0; i < STEPS; i++) {
      for (let j = 0; j < SIDES; j++) {
        const a = i * SIDES + j;
        const b = i * SIDES + ((j + 1) % SIDES);
        const c = (i + 1) * SIDES + j;
        const d = (i + 1) * SIDES + ((j + 1) % SIDES);
        idx.push(a, c, b, b, c, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return { geo, centre, samples };
  }

  const spiral = taperedSpiral();
  const casing = new THREE.Mesh(spiral.geo, casingMat);
  machine.add(casing);

  // bolted flange rings along the casing
  for (let k = 1; k < 5; k++) {
    const t = k / 6;
    const a = -0.35 + t * 5.15;
    const R = 3.98 - 1.62 * t;
    const torus = new THREE.Mesh(new THREE.TorusGeometry(0.58 - 0.4 * t, 0.05, 8, 26), steel);
    torus.rotation.y = -a;
    torus.position.set(Math.cos(a) * R, -0.1 + t * 0.1, Math.sin(a) * R);
    machine.add(torus);
  }

  // penstock, aimed exactly at the mouth of the spiral
  const pen = new THREE.Group();
  const startA = -0.35;
  const startR = 4.35;
  const startP = new THREE.Vector3(Math.cos(startA) * startR, 0.02, Math.sin(startA) * startR);
  const tangent = new THREE.Vector3(-Math.sin(startA), 0, Math.cos(startA)).normalize();
  const dir = tangent.clone().multiplyScalar(-1).add(new THREE.Vector3(0, 0.2, 0)).normalize();
  const L = 4.4;
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.48, L, 32, 1, true), steelDark);
  pipe.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  pipe.position.copy(startP).addScaledVector(dir, L / 2);
  pen.add(pipe);
  for (let k = 1; k < 3; k++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.04, 8, 30), steel);
    ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
    ring.position.copy(startP).addScaledVector(dir, k * 1.3);
    pen.add(ring);
  }
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.065, 10, 36), bronze);
  mouth.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
  mouth.position.copy(startP).addScaledVector(dir, 0.05);
  pen.add(mouth);
  machine.add(pen);

  /* ----------------------------------------------------------- draft tube */
  const draft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.98, 2.0, 2.2, 44, 1, true),
    new THREE.MeshStandardMaterial({ color: 0x2d4b55, metalness: 0.7, roughness: 0.6, side: THREE.DoubleSide })
  );
  draft.position.y = -2.35;
  machine.add(draft);

  const waterColumn = new THREE.Mesh(
    new THREE.CylinderGeometry(0.92, 1.9, 2.15, 40, 1, true),
    waterMat
  );
  waterColumn.position.y = -2.35;
  machine.add(waterColumn);

  // tailwater plate + grid
  const tail = new THREE.Mesh(
    new THREE.CircleGeometry(7, 64),
    new THREE.MeshBasicMaterial({ color: 0x063640, transparent: true, opacity: 0.5 })
  );
  tail.rotation.x = -Math.PI / 2;
  tail.position.y = -3.86;
  scene.add(tail);

  const grid = new THREE.GridHelper(20, 20, 0x0e6b7d, 0x0a3a44);
  grid.position.y = -3.84;
  grid.material.transparent = true;
  grid.material.opacity = 0.3;
  scene.add(grid);

  /* ------------------------------------------------------------- waterflow */
  const FLOW_POINTS = mobile ? 700 : 1200;
  const flowGeo = new THREE.BufferGeometry();
  const flowPos = new Float32Array(FLOW_POINTS * 3);
  const flowSeed = new Float32Array(FLOW_POINTS * 2);
  for (let i = 0; i < FLOW_POINTS; i++) {
    flowSeed[i * 2] = Math.random();          // phase along the path
    flowSeed[i * 2 + 1] = Math.random() * Math.PI * 2; // swirl
    flowPos[i * 3 + 1] = -99;
  }
  flowGeo.setAttribute('position', new THREE.BufferAttribute(flowPos, 3));
  const flowMat = new THREE.PointsMaterial({
    color: 0x67e8f9, size: mobile ? 0.055 : 0.045, transparent: true,
    opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true
  });
  const flow = new THREE.Points(flowGeo, flowMat);
  scene.add(flow);

  function flowPosition(t, seed) {
    // penstock in, spiral around, then down through the draft tube
    const spin = clamp(t, 0, 1);
    if (t < 0.22) {
      const k = t / 0.22;
      return new THREE.Vector3(
        lerp(-6.9, 0.3, k),
        lerp(2.4, 1.35, k) - Math.sin(k * Math.PI) * 0.06,
        0.5 + (seed - 0.5) * 0.16
      );
    }
    if (t < 0.72) {
      const k = (t - 0.22) / 0.5;
      const a = -0.15 + k * 5.1;
      const R = 3.9 - 2.55 * k;
      return new THREE.Vector3(
        Math.cos(a) * R,
        -0.12 + Math.sin(k * Math.PI) * 0.08 + Math.cos(seed * 3 + k * 9) * 0.16,
        Math.sin(a) * R
      );
    }
    const k = (t - 0.72) / 0.28;
    const r = lerp(1.5, 2.3, k) * (0.65 + 0.35 * Math.sin(seed * 5));
    const a = seed * Math.PI * 2 + spin * 7;
    return new THREE.Vector3(
      Math.cos(a) * r * 0.6,
      lerp(0.4, -3.7, k),
      Math.sin(a) * r * 0.6
    );
  }

  /* --------------------------------------------------------------- camera */
  const POSES = [
    { r: 10.4, az: 0.92, el: 0.34, ty: 0.35 },
    { r: 8.4, az: 0.6, el: 0.28, ty: 0.35 },
    { r: 6.2, az: 0.16, el: 0.55, ty: 0.5 }
  ];
  let progress = 0;
  let smoothP = 0;
  let yaw = 0;
  let pitch = 0;
  let targetYaw = 0;
  let targetPitch = 0;
  const pointer = { active: false, x: 0, y: 0 };

  function applyPose(p) {
    const seg = p < 0.5 ? 0 : 1;
    const k = p < 0.5 ? p / 0.5 : (p - 0.5) / 0.5;
    const a = POSES[seg];
    const b = POSES[seg + 1];
    const r = lerp(a.r, b.r, k);
    const az = lerp(a.az, b.az, k) + yaw;
    const el = clamp(lerp(a.el, b.el, k) + pitch, -0.25, 1.25);
    const ty = lerp(a.ty, b.ty, k);
    const x = Math.cos(el) * Math.sin(az) * r;
    const y = Math.sin(el) * r + ty * 0.4;
    const z = Math.cos(el) * Math.cos(az) * r;
    camera.position.set(x, y, z);
    camera.lookAt(0, ty, 0);
  }

  if (canvas) {
    let drag = false;
    canvas.addEventListener('pointerdown', (e) => {
      drag = true;
      pointer.active = true;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      canvas.setPointerCapture(e.pointerId);
      canvas.classList.add('is-grabbing');
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - pointer.x;
      const dy = e.clientY - pointer.y;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      targetYaw -= dx * 0.006;
      targetPitch = clamp(targetPitch + dy * 0.004, -0.4, 0.7);
    });
    const release = () => { drag = false; pointer.active = false; canvas.classList.remove('is-grabbing'); };
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);
    canvas.addEventListener('pointerleave', () => { if (!drag) return; });
  }

  /* ---------------------------------------------------------------- sizing */
  function resize() {
    const w = canvas.clientWidth || host.clientWidth;
    const h = canvas.clientHeight || host.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    camera.fov = w / h < 0.85 ? 46 : 38;
    camera.updateProjectionMatrix();
    applyPose(smoothP);
  }
  new ResizeObserver(resize).observe(canvas.parentElement || host);

  /* ---------------------------------------------------------------- scroll */
  function scrollProgress() {
    const rect = host.getBoundingClientRect();
    const span = host.offsetHeight - window.innerHeight;
    if (span <= 0) return 0;
    return clamp(-rect.top / span, 0, 1);
  }
  function onScroll() { progress = scrollProgress(); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------------------------------------------------------------- render */
  let running = true;
  new IntersectionObserver((entries) => {
    running = entries[0].isIntersecting;
  }, { threshold: 0 }).observe(host);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && running) last = performance.now();
  });

  let last = performance.now();
  let time = 0;

  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!running) return;
    time += dt;

    smoothP = lerp(smoothP, progress, 0.08);
    yaw = lerp(yaw, targetYaw, 0.1);
    pitch = lerp(pitch, targetPitch, 0.1);
    applyPose(smoothP);

    const speed = reduceMotion ? 0 : 0.36 + smoothP * 1.5;
    runner.rotation.y += dt * speed;
    hub.rotation.y += dt * speed;
    shaft.rotation.y += dt * speed * 0.98;

    gatePivots.forEach((p, i) => {
      p.rotation.y = -((i / GATES) * Math.PI * 2) + 0.42 + Math.sin(time * 0.35 + i) * 0.05;
    });

    const pos = flowGeo.attributes.position;
    for (let i = 0; i < FLOW_POINTS; i++) {
      const phase = flowSeed[i * 2];
      const t = (phase + time * (0.055 + smoothP * 0.02)) % 1;
      const p = flowPosition(t, flowSeed[i * 2 + 1]);
      pos.setXYZ(i, p.x, p.y, p.z);
    }
    pos.needsUpdate = true;
    flowGeo.computeBoundingSphere();

    renderer.render(scene, camera);
  }
  resize();
  requestAnimationFrame(tick);

  host.dataset.gl = 'on';
}
