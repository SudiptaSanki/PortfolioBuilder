/* Onyx Observatory — steerable 16-dish array (Three.js r160)
   Drag to steer azimuth / elevation. Auto-track, beam sweep, park,
   live az/el readouts and target chips. */
import * as THREE from '../vendor/three.module.min.js';

const stage = document.querySelector('[data-stage]');
const canvas = document.querySelector('[data-array-canvas]');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (stage && canvas) {
  const azOut = document.querySelector('[data-az]');
  const elOut = document.querySelector('[data-el]');
  const fringeOut = document.querySelector('[data-fringe]');
  const beamOut = document.querySelector('[data-beam]');
  const autoBtn = document.querySelector('[data-auto]');
  const sweepBtn = document.querySelector('[data-sweep]');
  const parkBtn = document.querySelector('[data-park]');

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (error) {
    stage.classList.add('is-fallback');
    canvas.setAttribute('data-webgl', '0');
    throw error;
  }

  const DPR = Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1.5 : 1.75);
  renderer.setPixelRatio(DPR);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050810, 0.0075);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 800);
  camera.position.set(0, 20, 58);
  const stageTitle = document.querySelector('.stage__tag h3');
  const setTitle = (text) => { if (stageTitle) stageTitle.textContent = text; };

  const dishCount = 16;
  const state = {
    az: 111.4,
    el: 52,
    aimAz: 111.4,
    aimEl: 52,
    auto: true,
    sweep: false,
    dragging: false,
    lastX: 0,
    lastY: 0,
    tAz: 111.4,
    tEl: 52,
    visible: true,
    t: 0
  };

  /* ---------- lights ---------- */
  scene.add(new THREE.HemisphereLight(0x24446e, 0x04060b, 1.15));
  const key = new THREE.DirectionalLight(0xbfe7ff, 1.5);
  key.position.set(-38, 46, 26);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x84cc16, 0.5);
  rim.position.set(46, 18, -40);
  scene.add(rim);
  const pool = new THREE.PointLight(0x06b6d4, 90, 90, 2);
  pool.position.set(0, 13, 6);
  scene.add(pool);

  /* ---------- ground ---------- */
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(120, 96),
    new THREE.MeshStandardMaterial({ color: 0x070c17, roughness: 0.95, metalness: 0.05 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.02;
  scene.add(ground);

  const gridGroup = new THREE.Group();
  const gridMat = new THREE.LineBasicMaterial({ color: 0x1a2b47, transparent: true, opacity: 0.7 });
  [11, 22, 33, 44, 55, 66, 82, 100].forEach((r) => {
    const pts = [];
    for (let i = 0; i <= 96; i += 1) {
      const a = (i / 96) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * r, 0.01, Math.sin(a) * r));
    }
    gridGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gridMat));
  });
  for (let i = 0; i < 24; i += 1) {
    const a = (i / 24) * Math.PI * 2;
    const pts = [
      new THREE.Vector3(Math.cos(a) * 8, 0.01, Math.sin(a) * 8),
      new THREE.Vector3(Math.cos(a) * 100, 0.01, Math.sin(a) * 100)
    ];
    gridGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gridMat));
  }
  scene.add(gridGroup);

  // horizon ring, brighter than the grid
  const horizonPts = [];
  for (let i = 0; i <= 128; i += 1) {
    const a = (i / 128) * Math.PI * 2;
    horizonPts.push(new THREE.Vector3(Math.cos(a) * 101, 0.02, Math.sin(a) * 101));
  }
  scene.add(new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(horizonPts),
    new THREE.LineBasicMaterial({ color: 0x1f4f6b, transparent: true, opacity: 0.9 })
  ));

  /* ---------- stars ---------- */
  function starTexture() {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.32, 'rgba(255,255,255,0.9)');
    g.addColorStop(0.62, 'rgba(255,255,255,0.22)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  const starTex = starTexture();

  function starField(count, radius, spread) {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < count; i += 1) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = radius * (0.86 + Math.random() * 0.14);
      if (spread) {
        // a loose great-circle band, tilted later, so it reads as the plane of the galaxy
        const b = (Math.random() + Math.random() + Math.random() - 1.5) * 0.14;
        pos[i * 3] = Math.cos(theta) * r;
        pos[i * 3 + 1] = Math.sin(b) * r;
        pos[i * 3 + 2] = Math.sin(theta) * r;
      } else {
        pos[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
        pos[i * 3 + 1] = Math.abs(Math.cos(phi)) * r * 0.9 + 4;
        pos[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r;
      }
      const warm = Math.random();
      c.setHSL(warm > 0.86 ? 0.09 : 0.55 + Math.random() * 0.06, 0.35, 0.62 + Math.random() * 0.3);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const m = new THREE.PointsMaterial({
      size: spread ? 3.6 : 5.2,
      sizeAttenuation: true,
      vertexColors: true,
      map: starTex,
      alphaTest: 0.02,
      transparent: true,
      opacity: spread ? 0.65 : 0.9,
      depthWrite: false
    });
    return new THREE.Points(g, m);
  }
  const stars = starField(1500, 240, false);
  scene.add(stars);
  const brights = starField(70, 230, false);
  brights.material.size = 11;
  brights.material.opacity = 1;
  scene.add(brights);
  const band = starField(420, 210, true);
  band.rotation.x = 1.02;
  band.rotation.z = 0.22;
  scene.add(band);

  /* ---------- dishes ---------- */
  const dishMetal = new THREE.MeshStandardMaterial({ color: 0x27405f, metalness: 0.62, roughness: 0.4, emissive: 0x0a1526, emissiveIntensity: 0.7 });
  const strutMat = new THREE.MeshBasicMaterial({ color: 0x1f3049 });
  const rimMat = new THREE.MeshBasicMaterial({ color: 0x3b5f80 });
  const feedMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
  const feedGlowMat = new THREE.MeshBasicMaterial({ color: 0x84cc16, transparent: true, opacity: 0.9 });
  function beamMaterial(color, strength, height, radius) {
    return new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(color) },
        uOpacity: { value: strength },
        uHeight: { value: height },
        uRadius: { value: radius }
      },
      vertexShader: [
        'uniform float uHeight;',
        'uniform float uRadius;',
        'varying float vH;',
        'varying float vFacing;',
        'void main(){',
        '  vH = position.y / uHeight;',
        '  vec4 mv = modelViewMatrix * vec4(position, 1.0);',
        '  vec3 n = normalize(normalMatrix * normal);',
        '  vFacing = abs(dot(n, normalize(-mv.xyz)));',
        '  gl_Position = projectionMatrix * mv;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform vec3 uColor;',
        'uniform float uOpacity;',
        'varying float vH;',
        'varying float vFacing;',
        'void main(){',
        '  float shaft = pow(1.0 - clamp(vH, 0.0, 1.0), 1.7) * smoothstep(0.0, 0.05, vH);',
        '  float soft = smoothstep(0.02, 0.55, vFacing);',
        '  float a = uOpacity * shaft * soft;',
        '  gl_FragColor = vec4(uColor, a);',
        '}'
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending
    });
  }
  const beamMat = beamMaterial(0x22d3ee, 0.42, 21, 3.4);
  const coreMat = beamMaterial(0xa3e635, 0.3, 19, 1.35);

  const beamGeo = new THREE.ConeGeometry(3.4, 21, 26, 1, true);
  beamGeo.translate(0, 10.5, 0);
  const coreGeo = new THREE.ConeGeometry(1.35, 19, 20, 1, true);
  coreGeo.translate(0, 9.5, 0);

  const dishes = [];
  const up = new THREE.Vector3(0, 1, 0);
  const aimVec = new THREE.Vector3();
  const dishesGroup = new THREE.Group();
  scene.add(dishesGroup);

  const R = 2.15;
  const depth = 0.62 * R;
  const focusY = 1.15 * R;

  // lathe profile: parabolic bowl opening +Y
  const profile = [];
  for (let i = 0; i <= 14; i += 1) {
    const t = i / 14;
    profile.push(new THREE.Vector2(Math.max(0.02, t * R), depth * t * t));
  }
  const bowlGeo = new THREE.LatheGeometry(profile, 40);

  for (let i = 0; i < dishCount; i += 1) {
    const angle = i * 2.399963;
    const radius = 7.2 + 3.55 * Math.sqrt(i);
    const px = Math.cos(angle) * radius;
    const pz = Math.sin(angle) * radius;
    const scale = 0.98 + ((i * 7) % 5) * 0.035;

    const root = new THREE.Group();
    root.position.set(px * 1.04, 0, pz * 1.04);
    root.scale.setScalar(scale);
    root.rotation.y = Math.random() * Math.PI;

    const pad = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.8, 0.42, 20), new THREE.MeshStandardMaterial({ color: 0x0d1728, metalness: 0.3, roughness: 0.8 }));
    pad.position.y = 0.21;
    root.add(pad);

    const column = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.52, 3.1, 12), strutMat);
    column.position.y = 1.85;
    root.add(column);

    const yoke = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.32, 0.62), dishMetal);
    yoke.position.y = 3.35;
    root.add(yoke);

    const head = new THREE.Group();
    head.position.y = 3.55;
    root.add(head);

    const bowl = new THREE.Mesh(bowlGeo, dishMetal);
    head.add(bowl);

    const torus = new THREE.Mesh(new THREE.TorusGeometry(R * 0.995, 0.045, 6, 48), rimMat);
    torus.rotation.x = Math.PI / 2;
    torus.position.y = depth * 0.995;
    head.add(torus);

    // quadrupod to the feed
    for (let s = 0; s < 4; s += 1) {
      const a = (s / 4) * Math.PI * 2 + Math.PI / 4;
      const from = new THREE.Vector3(Math.cos(a) * R * 0.9, depth * 0.82, Math.sin(a) * R * 0.9);
      const to = new THREE.Vector3(Math.cos(a) * 0.16, focusY, Math.sin(a) * 0.16);
      const len = from.distanceTo(to);
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, len, 5), strutMat);
      strut.position.copy(from).add(to).multiplyScalar(0.5);
      strut.quaternion.setFromUnitVectors(up, to.clone().sub(from).normalize());
      head.add(strut);
    }

    const feed = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.28, 0.42, 10), feedMat);
    feed.position.y = focusY;
    head.add(feed);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), feedGlowMat);
    dot.position.y = focusY + 0.24;
    head.add(dot);

    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.position.y = focusY + 0.24;
    beam.renderOrder = 2;
    head.add(beam);

    const core = new THREE.Mesh(coreGeo, coreMat);
    core.position.y = focusY + 0.24;
    core.renderOrder = 2;
    head.add(core);

    dishesGroup.add(root);
    dishes.push({ root, head, beam, core, phase: Math.random() * Math.PI * 2 });
  }

  /* ---------- readouts ---------- */
  let lastAz = -1;
  let lastEl = -1;
  function paintReadouts() {
    const az = ((state.az % 360) + 360) % 360;
    if (azOut && Math.abs(az - lastAz) > 0.05) { azOut.textContent = az.toFixed(1) + '°'; lastAz = az; }
    if (elOut && Math.abs(state.el - lastEl) > 0.05) { elOut.textContent = state.el.toFixed(1) + '°'; lastEl = state.el; }
    if (beamOut) beamOut.textContent = state.el > 65 ? 'UHF' : state.el > 34 ? 'L-band' : 'S-band';
    if (fringeOut) fringeOut.textContent = (0.78 + (state.auto ? 0.05 : 0) + Math.sin(state.t * 2.2) * 0.008).toFixed(2);
  }

  /* ---------- controls ---------- */
  function setAim(az, el) {
    state.tAz = az;
    state.tEl = Math.min(89, Math.max(4, el));
  }

  function setPressed(btn, on) {
    if (btn) btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  }

  function toast(msg) {
    if (window.Onyx && window.Onyx.toast) window.Onyx.toast(msg);
  }

  if (autoBtn) {
    autoBtn.addEventListener('click', () => {
      state.auto = !state.auto;
      setPressed(autoBtn, state.auto);
      if (state.auto) {
        state.sweep = false;
        setPressed(sweepBtn, false);
        setTitle('Auto-track · drifting with the sky');
        toast('track');
      } else {
        setTitle('Manual hold · beams fixed');
      }
    });
  }
  if (sweepBtn) {
    sweepBtn.addEventListener('click', () => {
      state.sweep = !state.sweep;
      setPressed(sweepBtn, state.sweep);
      if (state.sweep) {
        state.auto = false;
        setPressed(autoBtn, false);
        setTitle('Beam sweep · 18° to 78°');
        toast('sweep');
      } else {
        setTitle('Beams settled');
      }
    });
  }
  if (parkBtn) {
    parkBtn.addEventListener('click', () => {
      state.auto = false;
      state.sweep = false;
      setPressed(autoBtn, false);
      setPressed(sweepBtn, false);
      setAim(0, 88);
      setTitle('Array parked at zenith');
      toast('park');
    });
  }

  document.addEventListener('onyx:target', (event) => {
    const d = event.detail || {};
    state.pinned = true;
    state.auto = false;
    state.sweep = false;
    setPressed(autoBtn, false);
    setPressed(sweepBtn, false);
    setAim(d.az, d.el);
    setTitle('Tracking ' + (d.name || 'target'));
    toast({ title: 'Tracking ' + (d.name || 'target'), body: 'Azimuth ' + d.az.toFixed(1) + '° · elevation ' + d.el.toFixed(1) + '°. Sixteen dishes slewing.', tone: 'lime' });
  });

  // drag to steer
  canvas.addEventListener('pointerdown', (e) => {
    state.dragging = true;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.auto = false;
    state.sweep = false;
    setPressed(autoBtn, false);
    setPressed(sweepBtn, false);
    setTitle('Manual steering');
    canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!state.dragging) return;
    const dx = e.clientX - state.lastX;
    const dy = e.clientY - state.lastY;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.tAz = (state.tAz + dx * 0.7 + 360) % 360;
    state.tEl = Math.min(89, Math.max(4, state.tEl - dy * 0.42));
    state.az = state.tAz;
    state.el = state.tEl;
    paintReadouts();
    e.preventDefault();
  });
  function endDrag() { state.dragging = false; }
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', endDrag);
  canvas.addEventListener('dblclick', () => {
    state.auto = true;
    setPressed(autoBtn, true);
    toast({ title: 'View released', body: 'Auto-track resumed. The array is drifting with the sky again.', tone: 'cyan' });
  });

  /* ---------- resize & visibility ---------- */
  function resize() {
    const w = stage.clientWidth || 1;
    const h = stage.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(stage);
  else window.addEventListener('resize', resize);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      state.visible = entries[0].isIntersecting;
    }, { rootMargin: '120px' }).observe(stage);
  }

  /* ---------- animation ---------- */
  const clock = new THREE.Clock();
  const q = new THREE.Quaternion();
  let started = false;

  function frame() {
    requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!state.visible) return;
    state.t += dt;

    if (!state.dragging) {
      if (state.auto) {
        state.tAz = (state.tAz + dt * (reduced ? 0 : 3.2)) % 360;
        state.tEl = 42 + Math.sin(state.t * 0.18) * 11;
      } else if (state.sweep) {
        state.tEl = 46 + Math.sin(state.t * 0.7) * 30;
      }
      state.az += (state.tAz - state.az) * Math.min(1, dt * 3.2);
      state.el += (state.tEl - state.el) * Math.min(1, dt * 3.2);
    }
    state.az = ((state.az % 360) + 360) % 360;
    paintReadouts();

    const azRad = THREE.MathUtils.degToRad(state.az);
    const elRad = THREE.MathUtils.degToRad(state.el);
    aimVec.set(Math.cos(elRad) * Math.sin(azRad), Math.sin(elRad), -Math.cos(elRad) * Math.cos(azRad)).normalize();
    q.setFromUnitVectors(up, aimVec);

    for (let i = 0; i < dishes.length; i += 1) {
      const d = dishes[i];
      d.head.quaternion.slerp(q, Math.min(1, dt * 5.5));
      const pulse = 0.97 + Math.sin(state.t * 1.4 + d.phase) * 0.03;
      d.beam.scale.setScalar(pulse);
      d.core.scale.setScalar(pulse * 1.01);
    }
    beamMat.uniforms.uOpacity.value = 0.4 + Math.sin(state.t * 0.9) * 0.05;
    coreMat.uniforms.uOpacity.value = 0.28 + Math.sin(state.t * 1.1 + 1) * 0.04;

    // slow camera drift, never enough to lose the field
    camera.position.x = Math.sin(state.t * 0.06) * 3.2;
    camera.position.y = 19 + Math.sin(state.t * 0.045) * 1.4;
    camera.lookAt(0, 10.5, 0);
    stars.rotation.y += dt * 0.004;
    band.rotation.y += dt * 0.003;
    pool.intensity = 80 + Math.sin(state.t * 1.1) * 12;

    renderer.render(scene, camera);
    if (!started) {
      started = true;
      canvas.setAttribute('data-ready', '1');
      stage.setAttribute('data-ready', '1');
      if (reduced) canvas.setAttribute('data-motion', 'reduced');
    }
  }
  paintReadouts();
  frame();
}
