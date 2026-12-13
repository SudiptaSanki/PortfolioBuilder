/* Helios Observatory — Three.js r160 solar corona, coronagraph satellite,
   and the screen-space diagonal wipe between the white-light and EUV looks.

   The seam is owned by site.js (drag / keyboard). It publishes the normalized
   screen line here through a `helios:wipe` event, and both the shader mask and
   the CSS clip-path follow the same number, so the edge never disagrees. */

import * as THREE from '../vendor/three.module.min.js';

const TAU = Math.PI * 2;

const vertexSun = /* glsl */`
  varying vec3 vPos;
  varying vec3 vNormal;
  varying vec3 vWorld;
  void main() {
    vPos = position;
    vNormal = normal;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const fragmentSun = /* glsl */`
  precision highp float;
  uniform float uTime;
  uniform float uSeam;
  uniform float uK;
  uniform vec2 uRes;
  varying vec3 vPos;
  varying vec3 vNormal;
  varying vec3 vWorld;

  float hash(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }
  float noise(vec3 x) {
    vec3 i = floor(x), f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z);
  }
  float fbm3(vec3 p) {
    float s = 0.0, a = 0.55;
    for (int i = 0; i < 3; i++) { s += a * noise(p); p *= 2.07; a *= 0.5; }
    return s;
  }

  void main() {
    vec3 n = normalize(vNormal);
    vec3 viewDir = normalize(cameraPosition - vWorld);
    float mu = clamp(dot(n, viewDir), 0.0, 1.0);
    float limb = 0.28 + 0.72 * pow(mu, 0.42);

    vec3 p = normalize(vPos);
    float gran = fbm3(p * 92.0 + vec3(0.0, uTime * 0.03, 0.0));
    float mid  = fbm3(p * 9.0 + 7.0);
    float fine = noise(p * 260.0 + vec3(uTime * 0.08));
    float cells = fbm3(p * 26.0 + 21.0);

    // sunspot groups, fixed on the visible hemisphere
    float spots = 0.0;
    spots = max(spots, smoothstep(0.085, 0.045, distance(p, normalize(vec3(-0.62, 0.44, 0.66)))));
    spots = max(spots, smoothstep(0.06, 0.03, distance(p, normalize(vec3(-0.48, 0.30, 0.83)))));
    spots = max(spots, smoothstep(0.055, 0.025, distance(p, normalize(vec3(0.58, -0.36, 0.73)))));

    // plage near the biggest region
    float plage = smoothstep(0.55, 0.0, distance(p, normalize(vec3(-0.58, 0.40, 0.71))));

    float surf = 0.52 + 0.46 * gran + 0.16 * (mid - 0.5) + 0.22 * (fine - 0.5);

    // white light
    vec3 warm = mix(vec3(0.80, 0.32, 0.03), vec3(1.0, 0.88, 0.58), clamp(pow(surf, 2.4), 0.0, 1.0));
    warm += vec3(1.0, 0.80, 0.40) * plage * 0.5;
    warm = mix(warm, vec3(0.13, 0.06, 0.02), spots * 0.62);
    warm *= limb * 1.12;
    warm += vec3(1.0, 0.55, 0.18) * pow(1.0 - mu, 5.0) * 0.55;

    // extreme-UV: network, moss, hot kernels
    float net = smoothstep(0.47, 0.72, cells);
    float moss = smoothstep(0.58, 0.88, mid);
    vec3 cool = mix(vec3(0.055, 0.02, 0.16), vec3(0.48, 0.24, 0.98), pow(net, 1.4));
    cool += vec3(0.26, 0.06, 0.6) * moss * 0.55;
    cool += vec3(0.06, 0.78, 0.95) * smoothstep(0.86, 1.0, gran) * 0.9;
    cool += vec3(0.55, 0.30, 1.0) * smoothstep(0.72, 0.95, cells) * 0.55;
    cool *= (0.34 + 0.86 * limb);
    cool += vec3(0.55, 0.30, 0.95) * spots * 0.5;
    cool += vec3(0.10, 0.55, 0.9) * pow(1.0 - mu, 3.0) * 0.55;

    vec2 sc = gl_FragCoord.xy / uRes;
    float nn = sc.x + uK * sc.y;
    float m = smoothstep(uSeam - 0.0035, uSeam + 0.0035, nn);

    vec3 col = mix(warm, cool, m);
    gl_FragColor = vec4(col, 1.0);
  }
`;

const fragmentCorona = /* glsl */`
  precision highp float;
  uniform float uTime;
  uniform float uSeam;
  uniform float uK;
  uniform vec2 uRes;
  varying vec2 vUv;

  float hash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float s = 0.0, a = 0.55;
    for (int i = 0; i < 4; i++) { s += a * noise(p); p *= 2.11; a *= 0.5; }
    return s;
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float ang = atan(p.y, p.x);

    // streamers: angular noise modulated along the radius
    float a1 = fbm(vec2(cos(ang) * 2.6, sin(ang) * 2.6 + uTime * 0.012));
    float a2 = fbm(vec2(cos(ang) * 6.4, sin(ang) * 6.4 - uTime * 0.02));
    float ray = pow(clamp(a1 * 0.75 + a2 * 0.45, 0.0, 1.0), 2.2);
    float wander = 0.10 * sin(ang * 5.0 + uTime * 0.15) + 0.06 * sin(ang * 11.0 - uTime * 0.22);

    float inner = 0.209;         // sun radius in plane units (1.15 / 5.5)
    float outer = 0.92;
    float band = smoothstep(inner, inner + 0.05, r) * smoothstep(outer, 0.30, r);
    float shape = band * (0.34 + 1.85 * ray);
    shape *= mix(1.0, 0.45, smoothstep(0.0, 0.5, r - inner));
    shape *= 1.0 + wander * 2.2;

    float streak = smoothstep(0.60, 1.0, a2) * band * 0.9;
    float rn = clamp((r - inner) / (0.62 - inner), 0.0, 1.0);

    vec3 warm = mix(vec3(1.0, 0.78, 0.42), vec3(1.0, 0.42, 0.10), rn);
    warm = mix(warm, vec3(1.0, 0.95, 0.85), streak * 0.7);

    vec3 cool = mix(vec3(0.72, 0.50, 1.0), vec3(0.16, 0.42, 1.0), rn);
    cool = mix(cool, vec3(0.55, 1.0, 1.0), streak * 0.6);

    vec2 sc = gl_FragCoord.xy / uRes;
    float nn = sc.x + uK * sc.y;
    float m = smoothstep(uSeam - 0.02, uSeam + 0.02, nn);

    vec3 col = mix(warm, cool, m);
    float alpha = shape * (0.85 + m * 0.15);
    gl_FragColor = vec4(col * alpha, alpha * 0.34);
  }
`;

const fragmentPoints = /* glsl */`
  precision highp float;
  uniform float uTime;
  uniform float uSeam;
  uniform float uK;
  uniform vec2 uRes;
  varying vec3 vTint;
  varying float vFade;

  void main() {
    vec2 sc = gl_FragCoord.xy / uRes;
    float nn = sc.x + uK * sc.y;
    float m = smoothstep(uSeam - 0.02, uSeam + 0.02, nn);
    vec3 warm = vec3(1.0, 0.62, 0.22);
    vec3 cool = vec3(0.62, 0.45, 1.0);
    vec2 q = gl_PointCoord - 0.5;
    float dd = length(q);
    if (dd > 0.5) discard;
    float soft = smoothstep(0.5, 0.12, dd);
    vec3 col = mix(warm, cool, m);
    float a = vFade * 0.5 * (0.45 + 0.55 * abs(sin(uTime * 0.6 + vTint.x * 31.0))) * soft;
    gl_FragColor = vec4(col, a);
  }
`;

export function initSolarHero({ stage, canvas, onReady }) {
  let renderer;
  try {
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: true, powerPreference: 'high-performance' })
      || canvas.getContext('webgl', { antialias: false, alpha: true });
    if (!gl) throw new Error('no webgl');
    renderer = new THREE.WebGLRenderer({ canvas, context: gl, antialias: false, alpha: true });
  } catch (err) {
    if (stage) stage.dataset.gl = 'off';
    return null;
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1.1 : 1.25);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 120);
  camera.position.set(0, 0, 8.1);

  const uniformsShared = {
    uTime: { value: 0 },
    uSeam: { value: 0.46 },
    uK: { value: 0.287 },
    uRes: { value: new THREE.Vector2(1440, 900) }
  };

  /* ---- sun ---- */
  const SUN_R = 1.15;
  const SUN_POS = new THREE.Vector3(0.55, -1.3, 0);
  const sunGeo = new THREE.SphereGeometry(SUN_R, 96, 64);
  const sunMat = new THREE.ShaderMaterial({
    vertexShader: vertexSun,
    fragmentShader: fragmentSun,
    uniforms: uniformsShared
  });
  const sun = new THREE.Mesh(sunGeo, sunMat);
  sun.position.copy(SUN_POS);
  scene.add(sun);

  /* ---- corona billboard ---- */
  const coronaMat = new THREE.ShaderMaterial({
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: fragmentCorona,
    uniforms: { ...uniformsShared, uResAspect: { value: 1.6 } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  // keep the same uSeam instance shared
  coronaMat.uniforms.uSeam = uniformsShared.uSeam;
  coronaMat.uniforms.uK = uniformsShared.uK;
  coronaMat.uniforms.uTime = uniformsShared.uTime;
  const corona = new THREE.Mesh(new THREE.PlaneGeometry(11.0, 11.0), coronaMat);
  corona.position.copy(SUN_POS);
  corona.position.z = -0.05;
  scene.add(corona);

  /* ---- coronal grains ---- */
  const COUNT = 950;
  const pts = new Float32Array(COUNT * 3);
  const fade = new Float32Array(COUNT);
  const tint = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    const u = Math.random(), v = Math.random();
    const theta = u * TAU;
    const phi = Math.acos(2 * v - 1);
    const r = SUN_R * (1.05 + Math.pow(Math.random(), 0.55) * 1.9);
    pts[i * 3] = SUN_POS.x + Math.sin(phi) * Math.cos(theta) * r;
    pts[i * 3 + 1] = SUN_POS.y + Math.cos(phi) * r * 0.92;
    pts[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r * 0.55;
    fade[i] = 0.15 + Math.pow(Math.random(), 2.2) * 0.95;
    tint[i * 3] = Math.random(); tint[i * 3 + 1] = Math.random(); tint[i * 3 + 2] = Math.random();
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
  pGeo.setAttribute('aFade', new THREE.BufferAttribute(fade, 1));
  pGeo.setAttribute('aTint', new THREE.BufferAttribute(tint, 3));
  const pMat = new THREE.ShaderMaterial({
    vertexShader: `
      attribute float aFade; attribute vec3 aTint;
      varying float vFade; varying vec3 vTint;
      void main(){
        vFade = aFade; vTint = aTint;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp((0.9 + aFade * 1.7) * (12.0 / -mv.z), 0.8, 3.6);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: fragmentPoints,
    uniforms: { uTime: uniformsShared.uTime, uSeam: uniformsShared.uSeam, uK: uniformsShared.uK, uRes: uniformsShared.uRes },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const points = new THREE.Points(pGeo, pMat);
  scene.add(points);

  /* ---- prominence loops ---- */
  const loopGroup = new THREE.Group();
  sun.add(loopGroup);
  const loopMat = new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false });
  for (let i = 0; i < 11; i++) {
    const a = Math.random() * TAU;
    const b = a + 0.16 + Math.random() * 0.45;
    const h = 0.16 + Math.random() * 0.45;
    const p0 = new THREE.Vector3(Math.cos(a) * SUN_R, Math.sin(a) * SUN_R * 0.98, 0);
    const p1 = new THREE.Vector3(Math.cos(a + 0.08) * (SUN_R + h), Math.sin(a + 0.08) * (SUN_R + h), 0.1);
    const p2 = new THREE.Vector3(Math.cos(b - 0.08) * (SUN_R + h), Math.sin(b) * (SUN_R + h), 0.1);
    const p3 = new THREE.Vector3(Math.cos(b) * SUN_R, Math.sin(b) * SUN_R, 0);
    const curve = new THREE.CatmullRomCurve3([p0, p1, p2, p3]);
    const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(26));
    const line = new THREE.Line(geo, loopMat);
    line.rotation.x = -0.24;
    loopGroup.add(line);
  }

  /* ---- satellite ---- */
  const satellite = new THREE.Group();
  const hull = new THREE.MeshStandardMaterial({ color: 0xd7dee9, metalness: 0.55, roughness: 0.42 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x111a2c, metalness: 0.35, roughness: 0.6 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 1.4, metalness: 0.2, roughness: 0.5 });
  const vio = new THREE.MeshStandardMaterial({ color: 0x8b5cf6, emissive: 0x8b5cf6, emissiveIntensity: 1.1, metalness: 0.2, roughness: 0.5 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 0.34), hull);
  satellite.add(body);

  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.52, 12), dark);
  tube.rotation.x = Math.PI / 2;
  tube.position.set(0, 0, 0.36);
  satellite.add(tube);

  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.012, 12), dark);
  shade.rotation.x = Math.PI / 2;
  shade.position.set(0, 0, 0.62);
  satellite.add(shade);

  // occulting disk on a boom — the coronagraph's job in one shape
  const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.5, 6), dark);
  boom.rotation.x = Math.PI / 2;
  boom.position.set(0, 0, 0.88);
  satellite.add(boom);
  const occulter = new THREE.Mesh(new THREE.CircleGeometry(0.085, 26), new THREE.MeshStandardMaterial({ color: 0x05070f, metalness: 0.1, roughness: 0.9 }));
  occulter.position.set(0, 0, 1.13);
  satellite.add(occulter);
  const occulterRim = new THREE.Mesh(new THREE.RingGeometry(0.085, 0.092, 26), gold);
  occulterRim.position.set(0, 0, 1.131);
  satellite.add(occulterRim);

  // solar panel wings
  for (const s of [-1, 1]) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.012, 0.2), new THREE.MeshStandardMaterial({ color: 0x2c4370, metalness: 0.75, roughness: 0.28, emissive: 0x101f3a, emissiveIntensity: 0.9 }));
    panel.position.set(s * 0.48, 0, -0.04);
    satellite.add(panel);
    for (let i = 0; i < 3; i++) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.014, 0.2), hull);
      rib.position.set(s * (0.26 + i * 0.2), 0, -0.04);
      satellite.add(rib);
    }
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.14, 6), hull);
    arm.rotation.z = Math.PI / 2;
    arm.position.set(s * 0.18, 0, -0.04);
    satellite.add(arm);
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.014, 0.014), s > 0 ? gold : vio);
    lamp.position.set(s * 0.1, 0.11, -0.16);
    satellite.add(lamp);
  }

  const dish = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 8, 0, TAU, 0, 0.9), hull);
  dish.rotation.x = -1.2;
  dish.position.set(0, 0.14, -0.18);
  satellite.add(dish);
  const feed = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.1, 6), gold);
  feed.rotation.x = -1.2;
  feed.position.set(0, 0.2, -0.2);
  satellite.add(feed);

  satellite.position.set(3.05, 0, 0);
  satellite.rotation.set(0.12, -1.15, 0.08);
  satellite.scale.setScalar(1.22);
  const orbitPivot = new THREE.Group();
  orbitPivot.rotation.x = 0.22;
  orbitPivot.rotation.z = 0.34;
  orbitPivot.position.copy(SUN_POS);
  orbitPivot.add(satellite);
  scene.add(orbitPivot);

  // orbit trace
  const ringPts = [];
  for (let i = 0; i <= 160; i++) {
    const a = (i / 160) * TAU;
    ringPts.push(new THREE.Vector3(Math.cos(a) * 3.05, 0, Math.sin(a) * 1.6));
  }
  const ringGeo = new THREE.BufferGeometry().setFromPoints(ringPts);
  const ring = new THREE.Line(ringGeo, new THREE.LineBasicMaterial({ color: 0x8b5cf6, transparent: true, opacity: 0.2 }));
  ring.rotation.x = 0.22;
  ring.rotation.z = 0.34;
  ring.position.copy(SUN_POS);
  scene.add(ring);

  /* ---- stars ---- */
  const starCount = 900;
  const sPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * TAU;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = 22 + Math.random() * 20;
    sPos[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
    sPos[i * 3 + 1] = Math.cos(phi) * r;
    sPos[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r - 12;
  }
  const sGeo = new THREE.BufferGeometry();
  sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  const stars = new THREE.Points(sGeo, new THREE.PointsMaterial({ color: 0xa9b8d4, size: 0.045, sizeAttenuation: true, transparent: true, opacity: 0.65, depthWrite: false }));
  scene.add(stars);

  /* ---- light ---- */
  const sunLight = new THREE.PointLight(0xffe4bd, 22, 0, 2);
  sunLight.position.copy(SUN_POS).add(new THREE.Vector3(0, 0, 0.9));
  scene.add(sunLight);
  scene.add(new THREE.AmbientLight(0x5b6a99, 2.6));
  const fill = new THREE.DirectionalLight(0xbcd0ff, 1.1);
  fill.position.set(-2, 2.4, 6);
  scene.add(fill);

  /* ---- sizing ---- */
  function resize() {
    const box = stage.getBoundingClientRect();
    const w = Math.max(1, Math.round(box.width));
    const h = Math.max(1, Math.round(box.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const pr = renderer.getPixelRatio();
    uniformsShared.uRes.value.set(w * pr, h * pr);
    coronaMat.uniforms.uResAspect.value = w / h;
  }
  resize();
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(stage);
  else window.addEventListener('resize', resize);

  /* ---- seam ---- */
  function setSeam(t) {
    uniformsShared.uSeam.value = t;
  }
  setSeam(0.46);
  document.addEventListener('helios:wipe', (e) => {
    if (e.detail && typeof e.detail.seam === 'number') setSeam(e.detail.seam);
  });

  /* ---- pointer parallax ---- */
  let px = 0, py = 0, tx = 0, ty = 0;
  stage.addEventListener('pointermove', (e) => {
    const b = stage.getBoundingClientRect();
    tx = ((e.clientX - b.left) / b.width) * 2 - 1;
    ty = ((e.clientY - b.top) / b.height) * 2 - 1;
  });
  stage.addEventListener('pointerleave', () => { tx = 0; ty = 0; });

  /* ---- loop ---- */
  const clock = new THREE.Clock();
  let visible = true;
  let t = 0;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }, { threshold: 0.02 }).observe(stage);
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) visible = false; });

  const orbitSpeed = reduced ? 0 : 0.09;

  function frame() {
    requestAnimationFrame(frame);
    if (!visible || document.hidden) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    t += dt;
    uniformsShared.uTime.value = t * 0.62;

    if (orbitSpeed) orbitPivot.rotation.y += dt * orbitSpeed;
    satellite.rotation.y = -1.15 + Math.sin(t * 0.15) * 0.08;
    satellite.rotation.z = 0.1 + Math.sin(t * 0.24) * 0.05;
    if (!reduced) points.rotation.y += dt * 0.02;

    px += (tx - px) * 0.035;
    py += (ty - py) * 0.035;
    camera.position.x = px * 0.34;
    camera.position.y = -py * 0.22;
    camera.lookAt(0.55, 0.05, 0);

    renderer.render(scene, camera);
  }

  // one immediate paint so the first screenshot never catches an empty stage
  renderer.render(scene, camera);
  frame();
  if (onReady) onReady();

  return { scene, camera, renderer };
}
