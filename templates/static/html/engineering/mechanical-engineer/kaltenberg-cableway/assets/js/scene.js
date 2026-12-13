/* Kaltenberg Cableway — the hero scene.
   Three.js r160, no post-processing: a procedural alpine dusk built from
   silhouette ridges, a snow valley, a haul rope on two pylons, one cabin in
   transit and an observatory beacon on the far ridge. */

import * as THREE from '../vendor/three.module.min.js';

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

export function initHero(canvas) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (err) {
    canvas.closest('.hero-stage')?.classList.add('is-flat');
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x16362f, 0.00055);

  const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 1200);
  const base = new THREE.Vector3(0, 13, 34);
  camera.position.copy(base);
  const target = new THREE.Vector3(0, 10, -48);

  /* ---------------------------------------------------------------- sky */
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(700, 32, 20),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        uTop: { value: new THREE.Color(0x04120f) },
        uMid: { value: new THREE.Color(0x0a2b27) },
        uHorizon: { value: new THREE.Color(0x2b6a62) },
        uSun: { value: new THREE.Color(0xe9a86a) },
        uSunDir: { value: new THREE.Vector3(-0.62, 0.06, -0.78).normalize() },
      },
      vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `
        uniform vec3 uTop, uMid, uHorizon, uSun; uniform vec3 uSunDir; varying vec3 vDir;
        void main(){
          float h = vDir.y;
          vec3 col = mix(uHorizon, uMid, smoothstep(-0.01, 0.30, h));
          col = mix(col, uTop, smoothstep(0.20, 0.80, h));
          float s = max(dot(normalize(vDir), normalize(uSunDir)), 0.0);
          col += uSun * pow(s, 30.0) * 0.32;
          col += uSun * pow(s, 4.0) * 0.035;
          gl_FragColor = vec4(col, 1.0);
        }`,
    })
  );
  sky.frustumCulled = false;
  scene.add(sky);

  /* -------------------------------------------------------------- lights */
  scene.add(new THREE.HemisphereLight(0x3d7d75, 0x07150f, 1.0));
  const sun = new THREE.DirectionalLight(0xdff0f5, 2.1);
  sun.position.set(-70, 62, 55);
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0xe9a86a, 0.55);
  rim.position.set(60, 16, -110);
  scene.add(rim);

  /* --------------------------------------------------------------- ridges */
  function profile(x, o) {
    const t = x * o.freq;
    let v = 0.52 * Math.sin(t + o.phase) + 0.26 * Math.sin(t * 2.13 + o.phase * 1.7)
      + 0.14 * Math.sin(t * 4.7 + o.phase * 2.3) + 0.07 * Math.sin(t * 9.1 + o.phase);
    v = Math.pow(Math.max(v, -0.25) + 0.36, o.sharp);
    return v;
  }

  function ridge({ z, y, amp, color, phase, freq, sharp = 1, rimLight = true, depth = 260, snow = 0.55 }) {
    const N = 200, W = 1500;
    const pos = [], idx = [], rim = [], col = [];
    const rock = new THREE.Color(color);
    const cap = new THREE.Color(0xa9c3c9);
    const ys = [];
    for (let i = 0; i <= N; i++) {
      const x = -W / 2 + (W * i) / N;
      ys.push(y + amp * profile(x / 58, { phase, freq, sharp }));
    }
    const top = Math.max(...ys), bottom = Math.min(...ys);
    for (let i = 0; i <= N; i++) {
      const x = -W / 2 + (W * i) / N;
      const yy = ys[i];
      pos.push(x, yy, z, x, y - depth, z);
      rim.push(x, yy + 0.4, z + 0.6);
      const t = Math.pow(clamp01((yy - (bottom + (top - bottom) * 0.34)) / ((top - bottom) * 0.66)), 2.4);
      const c1 = rock.clone().lerp(cap, t * snow);
      col.push(c1.r, c1.g, c1.b, rock.r * 0.55, rock.g * 0.55, rock.b * 0.55);
      if (i < N) {
        const a = i * 2;
        idx.push(a, a + 2, a + 1, a + 2, a + 3, a + 1);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx);
    const mat = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      uniforms: {
        uRock: { value: new THREE.Color(color) },
        uCap: { value: new THREE.Color(0xa9c3c9) },
        uY0: { value: bottom + (top - bottom) * (0.42 - snow * 0.18) },
        uY1: { value: bottom + (top - bottom) * (0.98 - snow * 0.12) },
        uSnow: { value: snow },
        uFogColor: { value: scene.fog.color },
        uFogD: { value: scene.fog.density },
      },
      vertexShader: `varying float vY; varying float vDepth;
        void main(){ vY = position.y; vec4 mv = modelViewMatrix * vec4(position,1.0); vDepth = -mv.z; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 uRock, uCap, uFogColor; uniform float uY0, uY1, uSnow, uFogD;
        varying float vY; varying float vDepth;
        void main(){
          float t = smoothstep(uY0, uY1, vY) * uSnow;
          vec3 col = mix(uRock, uCap, t);
          float f = 1.0 - exp(-uFogD * uFogD * vDepth * vDepth);
          col = mix(col, uFogColor, clamp(f, 0.0, 1.0));
          gl_FragColor = vec4(pow(max(col, 0.0), vec3(0.4545)), 1.0);
        }`,
    });
    const m = new THREE.Mesh(g, mat);
    m.frustumCulled = false;
    scene.add(m);

    if (rimLight) {
      const rg = new THREE.BufferGeometry();
      rg.setAttribute('position', new THREE.Float32BufferAttribute(rim, 3));
      const line = new THREE.Line(rg, new THREE.LineBasicMaterial({ color: 0xe6f4f6, transparent: true, opacity: 0.22 }));
      line.frustumCulled = false;
      scene.add(line);
    }
  }

  const clamp01 = (v) => Math.min(1, Math.max(0, v));

  // back to front: haze lifts each layer off the one behind it
  ridge({ z: -560, y: -22, amp: 86, color: 0x21504a, phase: 1.1, freq: 1.0, sharp: 1.3, rimLight: false, snow: 0.72 });
  ridge({ z: -420, y: -22, amp: 62, color: 0x183f39, phase: 3.4, freq: 1.25, sharp: 1.4, rimLight: false, snow: 0.6 });
  ridge({ z: -300, y: -21, amp: 42, color: 0x102e29, phase: 5.2, freq: 1.6, sharp: 1.3, rimLight: true, snow: 0.44 });
  ridge({ z: -196, y: -20, amp: 26, color: 0x0a201c, phase: 0.6, freq: 2.0, sharp: 1.1, rimLight: true, snow: 0.24 });
  ridge({ z: -118, y: -27, amp: 6, color: 0x061613, phase: 2.2, freq: 2.9, sharp: 1.0, rimLight: false, snow: 0.1 });

  /* ---------------------------------------------------------- snow valley */
  const groundGeo = new THREE.PlaneGeometry(1500, 1400, 120, 70);
  const gp = groundGeo.attributes.position;
  for (let i = 0; i < gp.count; i++) {
    const x = gp.getX(i), yy = gp.getY(i);
    gp.setZ(i, Math.sin(x * 0.028) * 2.2 + Math.cos(yy * 0.03 + x * 0.012) * 2.6 + Math.sin(x * 0.09 + yy * 0.05) * 0.6);
  }
  groundGeo.computeVertexNormals();
  const ground = new THREE.Mesh(groundGeo, new THREE.MeshStandardMaterial({
    color: 0xf2f8fb, roughness: 1, metalness: 0,
  }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(0, -19, -420);
  scene.add(ground);

  /* ----------------------------------------------------------- pines */
  const pineGeo = new THREE.ConeGeometry(1, 1, 6, 1);
  pineGeo.translate(0, 0.5, 0);
  const pineMat = new THREE.MeshStandardMaterial({ color: 0x05130f, roughness: 1, flatShading: true });
  const PINES = 115;
  const pines = new THREE.InstancedMesh(pineGeo, pineMat, PINES);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), pv = new THREE.Vector3();
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < PINES; i++) {
    const roll = rnd();
    let x;
    if (roll < 0.42) x = -24 - rnd() * 120;
    else if (roll < 0.84) x = 26 + rnd() * 120;
    else x = (rnd() - 0.5) * 300;
    const z = -46 - rnd() * 190;
    const h = 3.6 + rnd() * 7;
    const y = -19.2 + Math.sin(x * 0.028) * 2 + Math.cos(z * 0.03) * 2;
    pv.set(x, y - 0.6, z);
    sc.set(h * 0.36, h, h * 0.36);
    q.setFromEuler(new THREE.Euler(0, rnd() * Math.PI, 0));
    m4.compose(pv, q, sc);
    pines.setMatrixAt(i, m4);
  }
  pines.frustumCulled = false;
  scene.add(pines);

  const capGeo = new THREE.ConeGeometry(1, 1, 6, 1);
  capGeo.translate(0, 0.5, 0);
  const caps = new THREE.InstancedMesh(capGeo, new THREE.MeshStandardMaterial({ color: 0xdce9ee, roughness: 1, flatShading: true }), PINES);
  for (let i = 0; i < PINES; i++) {
    pines.getMatrixAt(i, m4);
    m4.decompose(pv, q, sc);
    const capH = sc.y * 0.34;
    const capW = sc.x * 0.36;
    m4.compose(new THREE.Vector3(pv.x, pv.y + sc.y - capH * 1.02, pv.z), q, new THREE.Vector3(capW, capH, capW));
    caps.setMatrixAt(i, m4);
  }
  caps.frustumCulled = false;
  scene.add(caps);

  // a low snow bank in the near left, so the valley floor is not a flat sheet
  const bank = new THREE.Mesh(
    new THREE.SphereGeometry(1, 24, 14),
    new THREE.MeshStandardMaterial({ color: 0xeaf3f7, roughness: 1 })
  );
  bank.scale.set(70, 7, 42);
  bank.position.set(-72, -22, -34);
  scene.add(bank);
  const bank2 = bank.clone();
  bank2.scale.set(54, 5, 34);
  bank2.position.set(96, -22.5, -30);
  scene.add(bank2);

  /* ------------------------------------------------------- pylons & rope */
  const steel = new THREE.MeshStandardMaterial({ color: 0x86999b, roughness: 0.72, metalness: 0.32 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x0c2721, roughness: 0.9 });

  function pylon(x, yBase, z, h, s = 1) {
    const g = new THREE.Group();
    const legGeo = new THREE.CylinderGeometry(0.3 * s, 0.46 * s, h, 5);
    for (const dx of [-2.4, 2.4]) {
      const leg = new THREE.Mesh(legGeo, steel);
      leg.position.set(dx * s * 0.5, h / 2, 0);
      leg.rotation.z = dx > 0 ? -0.05 : 0.05;
      g.add(leg);
    }
    const barGeo = new THREE.BoxGeometry(4.8 * s, 0.18, 0.18);
    for (let i = 1; i <= 7; i++) {
      const b = new THREE.Mesh(barGeo, steel);
      b.position.y = (h / 8) * i;
      g.add(b);
      const d1 = new THREE.Mesh(new THREE.BoxGeometry(5.6 * s, 0.12, 0.12), steel);
      d1.position.y = (h / 8) * i + 0.45;
      d1.rotation.z = i % 2 ? 0.36 : -0.36;
      g.add(d1);
    }
    const arm = new THREE.Mesh(new THREE.BoxGeometry(11 * s, 0.36, 0.42), steel);
    arm.position.y = h - 0.5;
    g.add(arm);
    for (const dx of [-4.2, 0, 4.2]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.62 * s, 0.62 * s, 0.26, 12), dark);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(dx * s, h - 0.18, 0);
      g.add(wheel);
    }
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 6), new THREE.MeshBasicMaterial({ color: 0x22d3ee }));
    cap.position.y = h + 0.4;
    g.add(cap);
    g.position.set(x, yBase, z);
    scene.add(g);
    return g;
  }

  const A = { x: -31, y: -17, z: -16, h: 36 };
  const B = { x: 40, y: -17, z: -78, h: 46 };
  pylon(A.x, A.y, A.z, A.h, 1);
  pylon(B.x, B.y, B.z, B.h, 1.1);

  const topA = new THREE.Vector3(A.x, A.y + A.h - 0.3, A.z);
  const topB = new THREE.Vector3(B.x, B.y + B.h - 0.3, B.z);

  function ropeLine(a, b, sagDrop, material) {
    const mid = a.clone().lerp(b, 0.5);
    mid.y -= sagDrop;
    // control point that makes the curve pass through mid at t = 0.5
    const ctrl = mid.clone().multiplyScalar(2).sub(a.clone().add(b).multiplyScalar(0.5));
    const curve = new THREE.QuadraticBezierCurve3(a, ctrl, b);
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 90, 0.085, 4, false), material);
    mesh.frustumCulled = false;
    scene.add(mesh);
    return curve;
  }

  const ropeMat = new THREE.MeshBasicMaterial({ color: 0xd2e0de, transparent: true, opacity: 0.6 });
  const curveMain = ropeLine(topA, topB, 6, ropeMat);
  ropeLine(topA.clone().setY(topA.y - 3.4), topB.clone().setY(topB.y - 3.4), 6.4, new THREE.MeshBasicMaterial({ color: 0x8fa3a0, transparent: true, opacity: 0.26 }));

  /* --------------------------------------------------------------- cabin */
  function makeCabin(scale = 1, warm = true) {
    const c = new THREE.Group();
    const shell = new THREE.MeshStandardMaterial({ color: 0xe9f0f5, roughness: 0.38, metalness: 0.12 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.55 });
    const glow = new THREE.MeshStandardMaterial({
      color: 0x0b1f1a, emissive: warm ? 0xf1a33a : 0x22d3ee,
      emissiveIntensity: warm ? 0.75 : 0.4, roughness: 0.2, metalness: 0.1,
    });

    const body = new THREE.Mesh(new THREE.BoxGeometry(5.6, 4.4, 4.2), shell);
    body.position.y = -2.4;
    c.add(body);

    // window band: a dark glass box, then mullions and a warm inner light
    const glass = new THREE.Mesh(new THREE.BoxGeometry(5.66, 1.9, 4.26), glow);
    glass.position.y = -1.8;
    c.add(glass);
    const mull = new THREE.MeshStandardMaterial({ color: 0x0c2721, roughness: 0.8 });
    for (const dx of [-1.86, 0, 1.86]) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.96, 4.3), mull);
      bar.position.set(dx, -1.8, 0);
      c.add(bar);
      const bar2 = new THREE.Mesh(new THREE.BoxGeometry(5.7, 1.96, 0.1), mull);
      bar2.position.set(0, -1.8, dx * 0.75);
      c.add(bar2);
    }
    const frameTop = new THREE.Mesh(new THREE.BoxGeometry(5.74, 0.12, 4.34), mull);
    frameTop.position.y = -0.82;
    c.add(frameTop);
    const frameBot = new THREE.Mesh(new THREE.BoxGeometry(5.74, 0.12, 4.34), mull);
    frameBot.position.y = -2.78;
    c.add(frameBot);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(6.05, 0.32, 4.62), dark);
    roof.position.y = -0.14;
    c.add(roof);
    const roofLip = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.1, 4.78), new THREE.MeshStandardMaterial({ color: 0xc8d6db, roughness: 0.8 }));
    roofLip.position.y = 0.02;
    c.add(roofLip);

    const skirt = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.5, 4.0), dark);
    skirt.position.y = -4.72;
    c.add(skirt);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(5.7, 0.3, 4.3), trimMat);
    stripe.position.y = -4.05;
    c.add(stripe);
    const stripe2 = new THREE.Mesh(new THREE.BoxGeometry(5.7, 0.08, 4.3), trimMat);
    stripe2.position.y = -3.4;
    stripe2.material = new THREE.MeshStandardMaterial({ color: 0x22d3ee, roughness: 0.6 });
    c.add(stripe2);

    const hanger = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 3.6, 5), steel);
    hanger.position.y = 1.7;
    c.add(hanger);
    const yoke = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 4.2, 5), steel);
    yoke.rotation.z = Math.PI / 2;
    yoke.position.y = 3.1;
    c.add(yoke);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.55, 0.8), dark);
    grip.position.y = 3.55;
    c.add(grip);
    c.scale.setScalar(scale);
    return c;
  }

  const glowTex = (() => {
    const cv = document.createElement('canvas'); cv.width = cv.height = 128;
    const x = cv.getContext('2d');
    const grd = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, 'rgba(255,196,110,0.95)');
    grd.addColorStop(0.32, 'rgba(245,158,11,0.3)');
    grd.addColorStop(1, 'rgba(245,158,11,0)');
    x.fillStyle = grd; x.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(cv);
  })();

  const cabin = makeCabin(1, true);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.7 }));
  halo.scale.set(11, 7.5, 1);
  halo.position.y = -2.2;
  cabin.add(halo);
  scene.add(cabin);


  /* --------------------------------------------------------- observatory */
  const obs = new THREE.Group();
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.6, 2, 12), new THREE.MeshStandardMaterial({ color: 0x33474c, roughness: 0.85 }));
  drum.position.y = 1;
  obs.add(drum);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(4.1, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xcbd9dd, roughness: 0.6, metalness: 0.12 }));
  dome.position.y = 2;
  obs.add(dome);
  const slit = new THREE.Mesh(new THREE.BoxGeometry(1.1, 3, 4.4), new THREE.MeshBasicMaterial({ color: 0x071a15 }));
  slit.position.set(0, 3.6, 1.3);
  slit.rotation.x = 0.55;
  obs.add(slit);
  const beaconGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0x22d3ee, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.8 }));
  beaconGlow.scale.set(18, 18, 1);
  beaconGlow.position.set(0, 7.4, 0);
  obs.add(beaconGlow);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), new THREE.MeshBasicMaterial({ color: 0xbdf6ff }));
  beacon.position.set(0, 7.4, 0);
  obs.add(beacon);
  obs.position.set(122, 6.5, -232);
  obs.scale.setScalar(1.2);
  scene.add(obs);
  // the dome sits on the ridge crest itself

  /* ---------------------------------------------------------------- snow */
  const SNOW = 850;
  const snowGeo = new THREE.BufferGeometry();
  const sp2 = new Float32Array(SNOW * 3);
  const drift2 = new Float32Array(SNOW * 3);
  for (let i = 0; i < SNOW; i++) {
    sp2[i * 3] = (Math.random() - 0.5) * 220;
    sp2[i * 3 + 1] = Math.random() * 70 - 6;
    sp2[i * 3 + 2] = -120 + Math.random() * 150;
    drift2[i * 3] = 0.06 + Math.random() * 0.2;
    drift2[i * 3 + 1] = 0.2 + Math.random() * 0.5;
    drift2[i * 3 + 2] = (Math.random() - 0.5) * 0.08;
  }
  snowGeo.setAttribute('position', new THREE.BufferAttribute(sp2, 3));
  const flakeTex = (() => {
    const cv = document.createElement('canvas'); cv.width = cv.height = 32;
    const x = cv.getContext('2d');
    const grd = x.createRadialGradient(16, 16, 0, 16, 16, 16);
    grd.addColorStop(0, 'rgba(255,255,255,1)');
    grd.addColorStop(0.45, 'rgba(233,244,248,0.55)');
    grd.addColorStop(1, 'rgba(233,244,248,0)');
    x.fillStyle = grd; x.fillRect(0, 0, 32, 32);
    return new THREE.CanvasTexture(cv);
  })();
  const snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({
    size: 0.34, map: flakeTex, transparent: true, opacity: 0.8, depthWrite: false,
    blending: THREE.AdditiveBlending, sizeAttenuation: true, color: 0xeaf6fa,
  }));
  snow.frustumCulled = false;
  scene.add(snow);

  /* ------------------------------------------------ village lights & tracks */
  const lightGeo = new THREE.SphereGeometry(0.5, 6, 5);
  const lightMat = new THREE.MeshBasicMaterial({ color: 0xf7c27a });
  const lights = new THREE.InstancedMesh(lightGeo, lightMat, 26);
  let ls = 3;
  const lr = () => { ls = (ls * 48271) % 2147483647; return ls / 2147483647; };
  for (let i = 0; i < 26; i++) {
    pv.set(-160 + lr() * 130, -18.6 + lr() * 0.4, -150 - lr() * 26);
    sc.setScalar(0.7 + lr() * 1.1);
    m4.compose(pv, q.identity(), sc);
    lights.setMatrixAt(i, m4);
  }
  lights.frustumCulled = false;
  scene.add(lights);

  function track(points, opacity) {
    const g = new THREE.BufferGeometry().setFromPoints(points);
    const l = new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0x7f989d, transparent: true, opacity }));
    scene.add(l);
  }
  track([
    new THREE.Vector3(-120, -18.4, 6), new THREE.Vector3(-70, -18.5, -12),
    new THREE.Vector3(-38, -18.5, -26), new THREE.Vector3(-24, -18.4, -48),
    new THREE.Vector3(-46, -18.3, -72), new THREE.Vector3(-92, -18.2, -96),
  ], 0.3);
  track([
    new THREE.Vector3(-24, -18.42, 8), new THREE.Vector3(-30, -18.5, -18),
    new THREE.Vector3(-52, -18.5, -40), new THREE.Vector3(-88, -18.3, -62),
  ], 0.2);

  /* ----------------------------------------------------------- machinery */
  let px = 0, py = 0, tx = 0, ty = 0;
  window.addEventListener('pointermove', (e) => {
    tx = (e.clientX / window.innerWidth - 0.5) * 2;
    ty = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  let scroll = 0;
  const onScroll = () => {
    const h = Math.max(1, window.innerHeight);
    scroll = Math.min(1, Math.max(0, window.scrollY / h));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function resize() {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < 700 ? 60 : 44;
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  let visible = true;
  const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0 });
  io.observe(canvas);
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; });

  const clock = new THREE.Clock();
  let t = 0, chimeAt = 0, raf = 0;

  function placeCabin(obj, curve, u) {
    const pos = curve.getPointAt(u);
    obj.position.copy(pos);
    obj.position.y -= 0.4;
  }

  function frame() {
    raf = requestAnimationFrame(frame);
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    t += reduce.matches ? 0 : dt;

    px += (tx - px) * 0.04;
    py += (ty - py) * 0.04;
    const narrow = canvas.clientWidth < 700;
    if (narrow) {
      target.x += (cabin.position.x * 0.62 - target.x) * 0.06;
      camera.position.set(target.x * 0.55 + px * 1.2, base.y + scroll * 8 - py * 1.2, base.z + 20 + scroll * 10);
    } else {
      camera.position.set(base.x + px * 1.6, base.y + scroll * 8 - py * 1.2, base.z + scroll * 12);
      target.set(px * 2.4, 10 + scroll * 6, -48);
    }
    camera.lookAt(target);

    const p = Math.sin(t * 0.05 + 0.6) * 0.5 + 0.5;
    const u = 0.05 + p * 0.9;
    placeCabin(cabin, curveMain, u);
    cabin.rotation.z = Math.sin(t * 1.1) * 0.03 + Math.sin(t * 0.4) * 0.012;
    cabin.rotation.x = Math.sin(t * 0.7 + 1) * 0.012;
    halo.material.opacity = 0.4 + Math.sin(t * 2.0) * 0.08;


    const pulse = 0.55 + 0.45 * Math.sin(t * 1.5);
    beaconGlow.scale.setScalar(14 + pulse * 9);
    beaconGlow.material.opacity = 0.35 + pulse * 0.45;

    const arr = snowGeo.attributes.position.array;
    for (let i = 0; i < SNOW; i++) {
      arr[i * 3] += Math.sin(t * 0.35 + i) * 0.008 + drift2[i * 3] * 0.04;
      arr[i * 3 + 1] -= drift2[i * 3 + 1] * 0.14;
      arr[i * 3 + 2] += drift2[i * 3 + 2] * 0.1;
      if (arr[i * 3 + 1] < -12) {
        arr[i * 3 + 1] = 62 + Math.random() * 10;
        arr[i * 3] = (Math.random() - 0.5) * 210;
      }
      if (arr[i * 3] > 112) arr[i * 3] = -112;
    }
    snowGeo.attributes.position.needsUpdate = true;

    if (u > 0.52 && chimeAt === 0) { chimeAt = 1; window.dispatchEvent(new CustomEvent('kaltenberg:pass')); }
    if (u < 0.2) chimeAt = 0;

    renderer.render(scene, camera);
  }

  frame();
  if (reduce.matches) {
    cancelAnimationFrame(raf);
    placeCabin(cabin, curveMain, 0.42);
    renderer.render(scene, camera);
  }

  window.addEventListener('beforeunload', () => {
    cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); renderer.dispose();
  });

  return { renderer, scene, camera };
}
