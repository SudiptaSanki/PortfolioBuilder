// Kuroda & Voss — kinetic wireframe sculpture (Three.js, CDN ESM).
// Falls back to a 2D projected wireframe if WebGL or the CDN is unavailable.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const PALETTE = {
  dark: { line: 0xc9ff3d, soft: 0xf3f1e9, hot: 0xff4a1c, core: 0xc9ff3d },
  light: { line: 0x3f5200, soft: 0x0d0d10, hot: 0xd33a12, core: 0x5d7300 },
};

function currentTheme() {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

async function boot() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;

  if (reduceMotion) {
    drawStill(canvas);
    return;
  }

  let THREE;
  try {
    THREE = await import('https://cdn.jsdelivr.net/npm/three@0.166.1/build/three.module.js');
  } catch (err) {
    fallback2d(canvas);
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch (err) {
    fallback2d(canvas);
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0, 9);

  const group = new THREE.Group();
  scene.add(group);

  const palette = PALETTE[currentTheme()];

  // Core sculpture: an icosahedron wireframe with a fresnel shell.
  const baseGeo = new THREE.IcosahedronGeometry(2.35, 2);
  const wireGeo = new THREE.WireframeGeometry(baseGeo);
  const wireMat = new THREE.LineBasicMaterial({
    color: palette.line,
    transparent: true,
    opacity: 0.5,
  });
  const wire = new THREE.LineSegments(wireGeo, wireMat);
  group.add(wire);

  const innerGeo = new THREE.IcosahedronGeometry(1.62, 1);
  const innerWire = new THREE.LineSegments(
    new THREE.WireframeGeometry(innerGeo),
    new THREE.LineBasicMaterial({ color: palette.soft, transparent: true, opacity: 0.14 })
  );
  group.add(innerWire);

  const coreMat = new THREE.ShaderMaterial({
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    uniforms: {
      uColor: { value: new THREE.Color(palette.core) },
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        float fres = pow(1.0 - max(dot(vNormal, vView), 0.0), 2.4);
        float band = 0.5 + 0.5 * sin(vNormal.y * 6.0 + uTime * 0.9);
        gl_FragColor = vec4(uColor, fres * 0.22 + band * 0.035);
      }
    `,
  });
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(2.3, 3), coreMat);
  core.scale.setScalar(0.985);
  group.add(core);

  // Orbit rings.
  const ringGroup = new THREE.Group();
  group.add(ringGroup);
  const ringSpecs = [
    { r: 3.5, tilt: 1.1, color: palette.soft, opacity: 0.18, speed: 0.12 },
    { r: 4.15, tilt: -0.6, color: palette.line, opacity: 0.3, speed: -0.08 },
    { r: 4.8, tilt: 0.35, color: palette.hot, opacity: 0.24, speed: 0.05 },
  ];
  const rings = ringSpecs.map((spec, i) => {
    const pts = [];
    const segs = 160;
    for (let s = 0; s <= segs; s++) {
      const a = (s / segs) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * spec.r, Math.sin(a) * spec.r, 0));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const line = new THREE.Line(
      geo,
      new THREE.LineBasicMaterial({ color: spec.color, transparent: true, opacity: spec.opacity })
    );
    line.rotation.x = spec.tilt;
    line.rotation.y = i * 0.9;
    line.userData.speed = spec.speed;
    line.userData.tilt = spec.tilt;
    ringGroup.add(line);
    return line;
  });

  // Particle field.
  const COUNT = 1500;
  const pos = new Float32Array(COUNT * 3);
  const sizes = new Float32Array(COUNT);
  const seeds = new Float32Array(COUNT);
  for (let i = 0; i < COUNT; i++) {
    const r = 3.2 + Math.pow(Math.random(), 1.6) * 6.4;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    pos[i * 3 + 1] = r * Math.cos(phi) * 0.75;
    pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    sizes[i] = 1.2 + Math.random() * 3.4;
    seeds[i] = Math.random();
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  pGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  pGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

  const pMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(palette.soft) },
      uAccent: { value: new THREE.Color(palette.line) },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    },
    vertexShader: /* glsl */ `
      attribute float aSize;
      attribute float aSeed;
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vSeed;
      varying float vTw;
      void main() {
        vec3 p = position;
        float t = uTime * 0.22 + aSeed * 6.283;
        p.y += sin(t) * 0.22;
        p.x += cos(t * 0.7) * 0.18;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aSize * uPixelRatio * (14.0 / -mv.z);
        vSeed = aSeed;
        vTw = 0.55 + 0.45 * sin(uTime * 1.4 + aSeed * 30.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform vec3 uAccent;
      varying float vSeed;
      varying float vTw;
      void main() {
        vec2 d = gl_PointCoord - vec2(0.5);
        float dist = length(d);
        if (dist > 0.5) discard;
        float a = smoothstep(0.5, 0.05, dist);
        vec3 col = mix(uColor, uAccent, step(0.72, vSeed));
        gl_FragColor = vec4(col, a * 0.5 * vTw);
      }
    `,
  });
  const points = new THREE.Points(pGeo, pMat);
  scene.add(points);

  // Pointer + scroll state.
  const state = { px: 0, py: 0, tx: 0, ty: 0, scroll: 0 };
  window.addEventListener(
    'pointermove',
    (e) => {
      state.tx = (e.clientX / window.innerWidth) * 2 - 1;
      state.ty = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true }
  );

  let visible = true;
  const heroEl = canvas.closest('section') || canvas;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => entries.forEach((e) => (visible = e.isIntersecting)), {
      threshold: 0,
    }).observe(heroEl);
  }

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, rect.width || heroEl.clientWidth);
    const h = Math.max(1, rect.height || heroEl.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < 700 ? 52 : 38;
    camera.updateProjectionMatrix();
    pMat.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 1.8);
  };
  resize();
  window.addEventListener('resize', resize);
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);

  // Theme reactions.
  window.addEventListener('kv:theme', (e) => {
    const p = PALETTE[e.detail.theme] || PALETTE.dark;
    wireMat.color.setHex(p.line);
    wireMat.opacity = e.detail.theme === 'light' ? 0.55 : 0.5;
    ringGroup.children.forEach((line, i) => {
      line.material.color.setHex(i === 0 ? p.soft : i === 1 ? p.line : p.hot);
    });
    innerWire.material.color.setHex(p.soft);
    coreMat.uniforms.uColor.value.setHex(p.core);
    pMat.uniforms.uColor.value.setHex(p.soft);
    pMat.uniforms.uAccent.value.setHex(p.line);
  });

  const clock = new THREE.Clock();
  let frames = 0;

  const render = () => {
    requestAnimationFrame(render);
    if (!visible) return;
    const t = clock.getElapsedTime();
    state.px += (state.tx - state.px) * 0.045;
    state.py += (state.ty - state.py) * 0.045;
    state.scroll = window.scrollY || 0;

    group.rotation.y = t * 0.09 + state.px * 0.5;
    group.rotation.x = -state.py * 0.32 + Math.sin(t * 0.25) * 0.06;
    group.position.y = Math.sin(t * 0.5) * 0.12 - Math.min(state.scroll / 900, 1) * 0.9;
    const s = 1 + Math.sin(t * 0.7) * 0.012 - Math.min(state.scroll / 2200, 0.18);
    group.scale.setScalar(s);

    innerWire.rotation.y = -t * 0.18;
    innerWire.rotation.z = t * 0.07;
    rings.forEach((ring) => {
      ring.rotation.z += ring.userData.speed * 0.012;
      ring.rotation.x = ring.userData.tilt + Math.sin(t * 0.2 + ring.userData.tilt) * 0.12;
    });

    points.rotation.y = t * 0.03 + state.px * 0.14;
    points.rotation.x = -state.py * 0.06;

    coreMat.uniforms.uTime.value = t;
    pMat.uniforms.uTime.value = t;

    camera.position.x = state.px * 0.35;
    camera.position.y = -state.py * 0.22;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
    frames += 1;
    if (frames === 2) {
      canvas.classList.add('is-live');
      window.__kvHero = { ready: true, mode: 'webgl', drawCalls: renderer.info.render.calls };
    }
  };
  render();
}

function drawStill(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.width = canvas.clientWidth || 800;
  canvas.height = canvas.clientHeight || 600;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const cx = canvas.width * 0.62;
  const cy = canvas.height * 0.5;
  const r = Math.min(canvas.width, canvas.height) * 0.28;
  ctx.strokeStyle = 'rgba(201,255,61,0.5)';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    for (let s = 0; s <= 40; s++) {
      const t = (s / 40) * Math.PI * 2;
      const x = cx + Math.cos(t) * r * Math.cos(a);
      const y = cy + Math.sin(t) * r * 0.42;
      s === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  canvas.classList.add('is-live');
  window.__kvHero = { ready: true, mode: 'still', drawCalls: 0 };
}

function fallback2d(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = 1;
  let h = 1;
  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    w = rect.width || 800;
    h = rect.height || 600;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  // Icosahedron vertices + edges projected by hand.
  const t = (1 + Math.sqrt(5)) / 2;
  const raw = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ];
  const edges = [];
  for (let i = 0; i < raw.length; i++) {
    for (let j = i + 1; j < raw.length; j++) {
      const dx = raw[i][0] - raw[j][0];
      const dy = raw[i][1] - raw[j][1];
      const dz = raw[i][2] - raw[j][2];
      if (Math.abs(Math.hypot(dx, dy, dz) - 2) < 0.001) edges.push([i, j]);
    }
  }
  let mx = 0;
  let my = 0;
  window.addEventListener('pointermove', (e) => {
    mx = (e.clientX / window.innerWidth) * 2 - 1;
    my = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  let time = 0;
  const draw = () => {
    time += 0.006;
    ctx.clearRect(0, 0, w, h);
    const cx = w * 0.66;
    const cy = h * 0.48;
    const scale = Math.min(w, h) * 0.19;
    const ry = time * 0.6 + mx * 0.5;
    const rx = -my * 0.35 + Math.sin(time * 0.4) * 0.1;
    const proj = raw.map(([x, y, z]) => {
      let x1 = x * Math.cos(ry) - z * Math.sin(ry);
      let z1 = x * Math.sin(ry) + z * Math.cos(ry);
      let y1 = y * Math.cos(rx) - z1 * Math.sin(rx);
      let z2 = y * Math.sin(rx) + z1 * Math.cos(rx);
      const persp = 4.6 / (4.6 + z2);
      return [cx + x1 * scale * persp, cy + y1 * scale * persp];
    });
    ctx.lineWidth = 1;
    edges.forEach(([a, b]) => {
      ctx.strokeStyle = 'rgba(201,255,61,0.45)';
      ctx.beginPath();
      ctx.moveTo(proj[a][0], proj[a][1]);
      ctx.lineTo(proj[b][0], proj[b][1]);
      ctx.stroke();
    });
    for (let i = 0; i < 90; i++) {
      const a = (i / 90) * Math.PI * 2 + time * 0.3;
      const rr = scale * (2.4 + (i % 7) * 0.16);
      ctx.fillStyle = i % 9 === 0 ? 'rgba(255,74,28,0.6)' : 'rgba(243,241,233,0.28)';
      ctx.fillRect(cx + Math.cos(a) * rr, cy + Math.sin(a * 1.7) * rr * 0.4, 1.6, 1.6);
    }
    canvas.classList.add('is-live');
    window.__kvHero = { ready: true, mode: 'canvas2d', drawCalls: edges.length };
    requestAnimationFrame(draw);
  };
  draw();
}

boot();
