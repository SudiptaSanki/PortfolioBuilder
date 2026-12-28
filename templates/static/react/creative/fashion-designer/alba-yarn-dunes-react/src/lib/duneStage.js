// Alba & Yarn — the snow-dune stage.
//
// A wound ball of cardinal merino rolls along a dune crest, unspooling a red
// yarn ribbon behind it over sculpted snow. Scrolling the pinned hero drives
// the ball's position and the camera; moving the pointer shifts the low winter
// sun and the camera by a few degrees; a click on the snow nudges the ball on
// by a little and it settles back. With prefers-reduced-motion the stage paints
// one composed frame and never animates.
import * as THREE from 'three';

const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

const BALL_R = 0.95;
const BETA0 = 0.34; // where the ball rests before any scrolling; the yarn behind it is already visible

// The ball's path across the crest, in XZ (t = 0 is the yarn's anchor, t = 1 the far end).
const PA = { x: 5.6, z: -3.2 };
const PB = { x: -3.5, z: 1.8 };
const PM = { x: (PA.x + PB.x) / 2, z: (PA.z + PB.z) / 2 };
const PLEN = Math.hypot(PB.x - PA.x, PB.z - PA.z);
const DX = (PB.x - PA.x) / PLEN;
const DZ = (PB.z - PA.z) / PLEN;
const NX = -DZ;
const NZ = DX;

export function pathXZ(t) {
  return { x: PA.x + (PB.x - PA.x) * t, z: PA.z + (PB.z - PA.z) * t };
}

// Smooth rolling base ground.
function baseHeight(x, z) {
  return (
    0.85 * Math.sin(x * 0.16 + 0.7) * Math.cos(z * 0.13 - 0.4) +
    0.5 * Math.sin(x * 0.29 - z * 0.21 + 1.3) +
    0.36 * Math.sin(z * 0.37 + x * 0.11 + 2.1) +
    0.14 * Math.sin(x * 0.83 + z * 0.67)
  );
}

// Terrain height: rolling base + a dune ridge that follows the ball's path + a
// long rise of background dunes behind the crest.
export function terrainHeight(x, z) {
  const s = (x - PM.x) * DX + (z - PM.z) * DZ;
  const l = (x - PM.x) * NX + (z - PM.z) * NZ;
  const crest = 1.6 * Math.exp(-((l / 4.2) * (l / 4.2))) * (0.82 + 0.18 * Math.cos(s * 0.42 + 0.3));
  const rampT = clamp((-z - 10) / 34, 0, 1);
  const ramp = rampT * rampT * (3 - 2 * rampT);
  const back = 5.0 * ramp * (0.72 + 0.28 * Math.sin(x * 0.12 + 1.1) * Math.sin(z * 0.07));
  return baseHeight(x, z) + crest + back;
}

function ballCenter(beta) {
  const { x, z } = pathXZ(beta);
  return { x, y: terrainHeight(x, z) + BALL_R * 0.94, z };
}

// Small deterministic PRNG so the wind of the ball is identical on every load.
function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeGrainTexture() {
  // Soft snow grain: 64px noise upscaled to 256px with smoothing on.
  const small = document.createElement('canvas');
  small.width = small.height = 64;
  const sctx = small.getContext('2d');
  const img = sctx.createImageData(64, 64);
  const rnd = mulberry(7719);
  for (let i = 0; i < 64 * 64; i += 1) {
    const v = 110 + Math.floor(rnd() * 90);
    img.data[i * 4] = v;
    img.data[i * 4 + 1] = v;
    img.data[i * 4 + 2] = v;
    img.data[i * 4 + 3] = 255;
  }
  sctx.putImageData(img, 0, 0);
  const big = document.createElement('canvas');
  big.width = big.height = 256;
  const bctx = big.getContext('2d');
  bctx.imageSmoothingEnabled = true;
  bctx.imageSmoothingQuality = 'high';
  bctx.drawImage(small, 0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(big);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(26, 20);
  tex.anisotropy = 4;
  return tex;
}

function makeGlowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255, 246, 234, 0.95)');
  g.addColorStop(0.22, 'rgba(255, 243, 226, 0.55)');
  g.addColorStop(0.55, 'rgba(255, 240, 222, 0.16)');
  g.addColorStop(1, 'rgba(255, 240, 222, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createDuneStage(canvas, heroEl, opts = {}) {
  const reduced = !!opts.reduced;
  const onReady = opts.onReady || (() => {});
  const onFail = opts.onFail || (() => {});

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    onFail(err);
    return null;
  }

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const FOG = new THREE.Color('#E6EDF4');
  scene.fog = new THREE.Fog(FOG, 20, 86);

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 420);
  const FOV_TAN = Math.tan(THREE.MathUtils.degToRad(34 / 2));

  // ---------------------------------------------------------------- sky dome
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(300, 32, 20),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        uTop: { value: new THREE.Color('#8FA8C4') },
        uMid: { value: new THREE.Color('#C2D1E0') },
        uHorizon: { value: new THREE.Color('#EDF2F7') }
      },
      vertexShader: `
        varying vec3 vWorld;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          vWorld = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,
      fragmentShader: `
        uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHorizon;
        varying vec3 vWorld;
        void main() {
          float h = normalize(vWorld - cameraPosition).y;
          vec3 c = mix(uHorizon, uMid, smoothstep(-0.02, 0.20, h));
          c = mix(c, uTop, smoothstep(0.16, 0.72, h));
          gl_FragColor = vec4(c, 1.0);
        }`
    })
  );
  sky.renderOrder = -2;
  sky.frustumCulled = false;
  scene.add(sky);

  // ---------------------------------------------------------------- lights
  const hemi = new THREE.HemisphereLight('#D6E4F5', '#8FA2BC', 1.05);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight('#FFF1DF', 2.55);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  sun.shadow.camera.near = 2;
  sun.shadow.camera.far = 70;
  sun.shadow.camera.left = -11;
  sun.shadow.camera.right = 11;
  sun.shadow.camera.top = 11;
  sun.shadow.camera.bottom = -11;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.035;
  scene.add(sun);
  scene.add(sun.target);
  sun.target.position.set(-0.4, 1.6, 0);

  const SUN_BASE = new THREE.Vector3(-15, 15.5, -8.5);

  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: makeGlowTexture(),
      transparent: true,
      depthWrite: false,
      fog: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.9
    })
  );
  glow.scale.set(58, 58, 1);
  scene.add(glow);

  const fill = new THREE.DirectionalLight('#B9CDE6', 0.45);
  fill.position.set(10, 6, 8);
  scene.add(fill);

  // ---------------------------------------------------------------- snow terrain
  const TERRAIN_W = 150;
  const TERRAIN_D = 110;
  const TERRAIN_CZ = -20;
  const terrainGeo = new THREE.PlaneGeometry(TERRAIN_W, TERRAIN_D, 190, 140);
  terrainGeo.rotateX(-Math.PI / 2);
  terrainGeo.translate(0, 0, TERRAIN_CZ);
  {
    const pos = terrainGeo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const cTrough = new THREE.Color('#AABDD6');
    const cMid = new THREE.Color('#D8E3EE');
    const cCrest = new THREE.Color('#F5F8FB');
    const tmp = new THREE.Color();
    for (let i = 0; i < pos.count; i += 1) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const h = terrainHeight(x, z);
      pos.setY(i, h);
      const tone = smooth(-0.9, 2.8, h);
      tmp.copy(cTrough).lerp(cMid, smooth(0, 0.55, tone)).lerp(cCrest, smooth(0.55, 1, tone));
      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }
    terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    terrainGeo.computeVertexNormals();
  }
  const grain = makeGrainTexture();
  const snowMat = new THREE.MeshStandardMaterial({
    color: '#FFFFFF',
    vertexColors: true,
    roughness: 0.9,
    metalness: 0,
    bumpMap: grain,
    bumpScale: 0.46
  });
  const terrain = new THREE.Mesh(terrainGeo, snowMat);
  terrain.receiveShadow = true;
  scene.add(terrain);

  // Fine snow sparkle — a few hundred points that twinkle slowly.
  const sparkleGeo = new THREE.BufferGeometry();
  {
    const rnd = mulberry(4242);
    const N = 420;
    const arr = new Float32Array(N * 3);
    for (let i = 0; i < N; i += 1) {
      const x = -26 + rnd() * 52;
      const z = -26 + rnd() * 38;
      arr[i * 3] = x;
      arr[i * 3 + 1] = terrainHeight(x, z) + 0.035;
      arr[i * 3 + 2] = z;
    }
    sparkleGeo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
  }
  const sparkleMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uSize: { value: 26 },
      uDpr: { value: 1 }
    },
    vertexShader: `
      uniform float uTime; uniform float uSize; uniform float uDpr;
      varying float vTw;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float ph = position.x * 2.9 + position.z * 1.7;
        float tw = 0.5 + 0.5 * sin(uTime * 1.4 + ph);
        vTw = tw;
        gl_PointSize = uSize * (0.35 + 0.65 * tw) * uDpr / max(2.0, -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying float vTw;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.05, d) * (0.18 + 0.5 * vTw);
        gl_FragColor = vec4(1.0, 0.985, 0.96, a);
      }`
  });
  const sparkles = new THREE.Points(sparkleGeo, sparkleMat);
  sparkles.frustumCulled = false;
  scene.add(sparkles);

  // ---------------------------------------------------------------- wool ball
  const ball = new THREE.Group();
  scene.add(ball);

  const ballCore = new THREE.Mesh(
    new THREE.SphereGeometry(BALL_R, 44, 32),
    new THREE.MeshStandardMaterial({ color: '#B02727', roughness: 0.95, metalness: 0 })
  );
  ballCore.castShadow = true;
  ballCore.receiveShadow = true;
  ball.add(ballCore);

  {
    const rnd = mulberry(9127);
    const strandColours = ['#D23838', '#C42B2B', '#B32626', '#DD4B47', '#BC2828'];
    const strandMats = strandColours.map(
      (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9, metalness: 0 })
    );
    const COUNT = 44;
    const up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < COUNT; i += 1) {
      // Fibonacci plane normals so the strands cover the globe evenly.
      const y = 1 - ((i + 0.5) / COUNT) * 2;
      const rad = Math.sqrt(Math.max(0, 1 - y * y));
      const phi = i * 2.399963229728653;
      const n = new THREE.Vector3(Math.cos(phi) * rad, y, Math.sin(phi) * rad).normalize();
      const ref = Math.abs(n.y) > 0.92 ? new THREE.Vector3(1, 0, 0) : up;
      const u = new THREE.Vector3().crossVectors(n, ref).normalize();
      const v = new THREE.Vector3().crossVectors(n, u).normalize();
      const arc = i % 4 === 0 ? 0.6 + rnd() * 0.3 : 1;
      const start = rnd() * TAU;
      const wobble = 0.03 + rnd() * 0.026;
      const pts = [];
      const SEG = 36;
      for (let k = 0; k < SEG; k += 1) {
        const th = start + (k / (SEG - (arc === 1 ? 0 : 1))) * TAU * arc;
        const rr = BALL_R * 1.004 + wobble * Math.sin(3 * th + i) + 0.008 * Math.sin(7 * th + i * 2);
        pts.push(
          new THREE.Vector3()
            .addScaledVector(u, Math.cos(th) * rr)
            .addScaledVector(v, Math.sin(th) * rr)
        );
      }
      const closed = arc === 1;
      const curve = new THREE.CatmullRomCurve3(pts, closed, 'centripetal');
      const tube = new THREE.TubeGeometry(curve, 84, 0.042, 5, closed);
      const m = new THREE.Mesh(tube, strandMats[i % strandMats.length]);
      m.castShadow = true;
      ball.add(m);
    }
  }

  // Velvet fuzz halo, a fresnel rim on a slightly larger shell.
  const fuzz = new THREE.Mesh(
    new THREE.SphereGeometry(BALL_R * 1.035, 36, 24),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {},
      vertexShader: `
        varying vec3 vN; varying vec3 vV;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vN = normalize(normalMatrix * normal);
          vV = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        varying vec3 vN; varying vec3 vV;
        void main() {
          float f = pow(1.0 - max(dot(normalize(vN), normalize(vV)), 0.0), 2.4);
          gl_FragColor = vec4(mix(vec3(0.62, 0.12, 0.13), vec3(1.0, 0.55, 0.5), f), f * 0.55);
        }`
    })
  );
  ball.add(fuzz);

  // ---------------------------------------------------------------- trailing yarn
  const yarnMat = new THREE.MeshStandardMaterial({ color: '#C42B2B', roughness: 0.86, metalness: 0 });
  let yarnMesh = null;

  function buildYarn(beta) {
    if (yarnMesh) {
      ball.parent.remove(yarnMesh);
      yarnMesh.geometry.dispose();
      yarnMesh = null;
    }
    if (beta < 0.02) return;
    const tip = ballCenter(beta);
    const pts = [];
    const N = 120;
    for (let i = 0; i <= N; i += 1) {
      const u = i / N;
      const s = beta * u;
      const p = pathXZ(s);
      const env = smooth(0, 0.42, u) * (1 - smooth(0.84, 1, u));
      // The trail falls down the camera-facing side of the crest (the (-NX,-NZ)
      // side is +z, towards the viewer) and snakes along it, so it stays legible
      // against the snow instead of hiding behind the ridge line. Lateral slope
      // is kept below the forward slope so the ribbon never doubles back.
      const off =
        (-0.8 * env) +
        0.5 * env * Math.sin(s * 22 + 0.6) +
        0.05 * env * Math.sin(s * 40 + 1.9);
      let x = p.x + NX * off;
      let z = p.z + NZ * off;
      let y = terrainHeight(x, z) + 0.055;
      const lift = smooth(0.9, 1, u);
      x = lerp(x, tip.x, lift);
      z = lerp(z, tip.z, lift);
      y = lerp(y, tip.y - 0.44, lift);
      pts.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
    const geo = new THREE.TubeGeometry(curve, 150, 0.055, 6, false);
    yarnMesh = new THREE.Mesh(geo, yarnMat);
    yarnMesh.castShadow = true;
    yarnMesh.receiveShadow = true;
    scene.add(yarnMesh);
  }

  // ---------------------------------------------------------------- state & sizing
  const state = {
    mode: reduced ? 'static' : 'webgl',
    target: reduced ? 0.3 : 0,
    progress: reduced ? 0.3 : 0,
    pointer: { x: 0, y: 0, tx: 0, ty: 0 },
    beta: BETA0,
    display: reduced ? 0.3 : 0,
    nudge: 0,
    nudges: 0,
    frames: 0,
    time: 0,
    active: true,
    running: false,
    disposed: false,
    cam: [0, 0, 0],
    look: [0, 0, 0],
    ballPos: [0, 0, 0],
    spin: 0,
    aspect: 1,
    yarnBeta: -1,
    sunPos: [0, 0, 0]
  };
  let raf = 0;
  let last = 0;
  let camPos = new THREE.Vector3();
  let camLook = new THREE.Vector3();
  const rollAxis = new THREE.Vector3(1, 0, 0);
  const qTmp = new THREE.Quaternion();

  function resize() {
    const host = heroEl || canvas.parentElement;
    if (!host) return;
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    const cap = w < 700 ? 1.5 : 1.75;
    const dpr = Math.min(window.devicePixelRatio || 1, cap);
    state.aspect = w / h;
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = state.aspect;
    camera.updateProjectionMatrix();
    sparkleMat.uniforms.uDpr.value = dpr;
    if (reduced) paint(0);
  }

  function computeCamera(displayProgress, px, py) {
    const aspect = state.aspect;
    const narrow = 1 - Math.min(1, aspect);
    const ease = smooth(0, 1, displayProgress);
    const beta = BETA0 + (1 - BETA0) * displayProgress;
    const b = ballCenter(beta);
    const ds = 1 + narrow * 1.05;

    let cx = lerp(0.95, -2.35, ease) + px * 0.55;
    let cz = lerp(10.6, 8.9, ease) * ds;
    let cy = terrainHeight(cx, cz) + lerp(2.6, 2.95, ease) + narrow * 1.15 - py * 0.26;

    const dist = Math.hypot(b.x - cx, b.y - cy, b.z - cz);
    const xFrac = lerp(0.63, 0.56, narrow);
    const yFrac = lerp(0.6, 0.66, narrow) - 0.02 * ease;
    const lx = b.x - (xFrac - 0.5) * 2 * dist * FOV_TAN * aspect + px * 0.28;
    const ly = b.y + (yFrac - 0.5) * 2 * dist * FOV_TAN - py * 0.12;
    const lz = b.z;
    return { beta, pos: [cx, cy, cz], look: [lx, ly, lz], b };
  }

  function placeSun(px, py) {
    sun.position.set(SUN_BASE.x + px * 6.0, SUN_BASE.y - py * 1.6, SUN_BASE.z + py * 4.6);
    sun.target.position.set(-0.4 + px * 0.6, 1.6, 0);
    sun.target.updateMatrixWorld();
    const dir = new THREE.Vector3().copy(sun.position).normalize();
    glow.position.set(dir.x * 180, dir.y * 180, dir.z * 180);
    state.sunPos = [sun.position.x, sun.position.y, sun.position.z];
  }

  function applyFrame(displayProgress, px, py, animate) {
    const cam = computeCamera(displayProgress, px, py);
    camPos.set(cam.pos[0], cam.pos[1], cam.pos[2]);
    camLook.set(cam.look[0], cam.look[1], cam.look[2]);
    camera.position.copy(camPos);
    camera.lookAt(camLook);

    ball.position.set(cam.b.x, cam.b.y, cam.b.z);

    // Roll without slipping: angle = distance along path / radius, about up × tangent.
    const dBeta = cam.beta - state.beta;
    if (animate && Math.abs(dBeta) > 1e-6) {
      const ds2 = dBeta * PLEN;
      rollAxis.set(0, 1, 0).cross(new THREE.Vector3(DX, 0, DZ)).normalize();
      qTmp.setFromAxisAngle(rollAxis, ds2 / BALL_R);
      ball.quaternion.premultiply(qTmp);
      state.spin += ds2 / BALL_R;
    }
    state.beta = cam.beta;

    if (Math.abs(cam.beta - state.yarnBeta) > 0.0012) {
      buildYarn(cam.beta);
      state.yarnBeta = cam.beta;
    }

    placeSun(px, py);

    state.cam = cam.pos;
    state.look = cam.look;
    state.ballPos = [cam.b.x, cam.b.y, cam.b.z];
  }

  function paint(dt) {
    const p = state.pointer;
    if (!reduced) {
      const k = 1 - Math.exp(-Math.max(dt, 0.001) * 5);
      state.progress += (state.target - state.progress) * (1 - Math.exp(-Math.max(dt, 0.001) * 6.5));
      p.x += (p.tx - p.x) * k;
      p.y += (p.ty - p.y) * k;
      state.nudge *= Math.exp(-Math.max(dt, 0.001) * 2.2);
      if (state.nudge < 0.0005) state.nudge = 0;
      state.time += dt;
    }
    const display = clamp(state.progress + state.nudge, 0, 1);
    state.display = display;
    applyFrame(display, p.x, p.y, !reduced);
    sparkleMat.uniforms.uTime.value = reduced ? 1.2 : state.time;
    renderer.render(scene, camera);
  }

  function loop() {
    if (state.disposed) return;
    raf = requestAnimationFrame(loop);
    // Wall-clock delta (not the rAF timestamp): on slow software renderers the
    // frame timestamp can run ahead of real time, which would stall the easing.
    const now = performance.now();
    if (!state.active || document.hidden) {
      last = now;
      return;
    }
    const dt = Math.min(0.25, Math.max(0.001, (now - last) / 1000));
    last = now;
    state.frames += 1;
    paint(dt);
  }

  // ---------------------------------------------------------------- events
  const onPointerMove = (e) => {
    if (reduced) return;
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    state.pointer.tx = clamp((e.clientX / w) * 2 - 1, -1, 1);
    state.pointer.ty = clamp((e.clientY / h) * 2 - 1, -1, 1);
  };
  const onPointerLeave = () => {
    state.pointer.tx = 0;
    state.pointer.ty = 0;
  };
  const onCanvasClick = () => {
    if (reduced) return;
    state.nudges += 1;
    state.nudge = 0.12;
    canvas.dataset.nudges = String(state.nudges);
  };
  const onVisibility = () => {
    last = performance.now();
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  document.addEventListener('pointerleave', onPointerLeave);
  canvas.addEventListener('click', onCanvasClick);
  document.addEventListener('visibilitychange', onVisibility);

  let ro = null;
  if ('ResizeObserver' in window) {
    ro = new ResizeObserver(() => {
      resize();
    });
    ro.observe(heroEl || canvas.parentElement);
  } else {
    window.addEventListener('resize', resize);
  }

  let io = null;
  if ('IntersectionObserver' in window && !reduced && opts.rootEl) {
    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          state.active = en.isIntersecting;
          if (en.isIntersecting) last = performance.now();
        });
      },
      { rootMargin: '40px 0px 40px 0px' }
    );
    io.observe(opts.rootEl);
  }

  // ---------------------------------------------------------------- boot
  resize();
  if (reduced) {
    // One composed static frame: ball partway along the crest, yarn trailing.
    state.pointer.x = 0.18;
    state.pointer.y = -0.1;
    paint(0);
    state.frames += 1;
    onReady('static');
  } else {
    last = performance.now();
    raf = requestAnimationFrame(loop);
    onReady('webgl');
  }

  return {
    mode: state.mode,
    setProgress(p) {
      state.target = clamp(p, 0, 1);
    },
    nudge() {
      if (reduced) return;
      state.nudges += 1;
      state.nudge = 0.12;
    },
    // Renders one frame and reads a few pixels back synchronously — used by the
    // verification harness to confirm the WebGL scene actually drew.
    sample() {
      paint(0);
      const gl = renderer.getContext();
      const w = gl.drawingBufferWidth;
      const h = gl.drawingBufferHeight;
      const out = [];
      for (const [fx, fy] of [[0.5, 0.5], [0.2, 0.2], [0.8, 0.85]]) {
        const px = new Uint8Array(4);
        gl.readPixels(Math.round(w * fx), Math.round(h * (1 - fy)), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
        out.push([px[0], px[1], px[2], px[3]]);
      }
      return out;
    },
    getState() {
      return {
        mode: reduced ? 'static' : 'webgl',
        reduced,
        progress: state.display,
        base: state.progress,
        nudge: state.nudge,
        beta: state.beta,
        cam: state.cam.slice(),
        look: state.look.slice(),
        ball: state.ballPos.slice(),
        sun: state.sunPos.slice(),
        spin: state.spin,
        yarnBeta: state.yarnBeta,
        frames: state.frames,
        nudges: state.nudges,
        active: state.active,
        aspect: state.aspect,
        pointer: [state.pointer.x, state.pointer.y]
      };
    },
    dispose() {
      state.disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('click', onCanvasClick);
      document.removeEventListener('visibilitychange', onVisibility);
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', resize);
      if (io) io.disconnect();
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          mats.forEach((m) => {
            if (m.map) m.map.dispose();
            if (m.bumpMap) m.bumpMap.dispose();
            m.dispose();
          });
        }
      });
      try {
        renderer.dispose();
      } catch (e) {
        /* context already gone */
      }
    }
  };
}
