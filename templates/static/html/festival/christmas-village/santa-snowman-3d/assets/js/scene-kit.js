/* Hollyhollow — shared scene kit for the 3D pages.
   Camera rig, snow, glow sprites, sky, ground, small math helpers.
   Everything is hand-rolled on top of three.js r160 (vendored). */

import * as THREE from '../vendor/three.module.min.js';

export { THREE };

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));
export const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
export const rand = (a = 0, b = 1) => a + Math.random() * (b - a);

/* deterministic rng so the village looks the same on every load */
export function rng(seed = 1) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export const reducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- renderer ---------- */

export function makeRenderer(canvas, { shadows = false, maxDpr = 1.8, alpha = false, preserveDrawingBuffer = false } = {}) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha,
    powerPreference: 'high-performance',
    preserveDrawingBuffer
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  if (shadows) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  }
  return renderer;
}

export function fitRenderer(renderer, camera, holder) {
  const w = holder.clientWidth || 1;
  const h = holder.clientHeight || 1;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  return { w, h };
}

/* ---------- textures ---------- */

let _glowTex = null;
export function glowTexture() {
  if (_glowTex) return _glowTex;
  const s = 128;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.18, 'rgba(255,255,255,0.92)');
  grad.addColorStop(0.42, 'rgba(255,255,255,0.34)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, s, s);
  _glowTex = new THREE.CanvasTexture(c);
  _glowTex.colorSpace = THREE.SRGBColorSpace;
  return _glowTex;
}

export function glowSprite(color = 0xffc978, size = 3, opacity = 0.85) {
  const mat = new THREE.SpriteMaterial({
    map: glowTexture(),
    color,
    transparent: true,
    opacity,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const sp = new THREE.Sprite(mat);
  sp.scale.set(size, size, 1);
  return sp;
}

/* ---------- snow ---------- */

export class Snowfall {
  constructor({ count = 1500, area = 38, height = 24, size = 0.13, color = 0xf4f7f5, opacity = 0.85, speed = 1.5 } = {}) {
    this.count = count;
    this.area = area;
    this.height = height;
    this.baseSpeed = speed;
    this.time = 0;
    const pos = new Float32Array(count * 3);
    this.vel = new Float32Array(count);
    this.phase = new Float32Array(count);
    this.sway = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = rand(-area / 2, area / 2);
      pos[i * 3 + 1] = rand(-1, height);
      pos[i * 3 + 2] = rand(-area / 2, area / 2);
      this.vel[i] = rand(0.55, 1.5);
      this.phase[i] = rand(0, Math.PI * 2);
      this.sway[i] = rand(0.25, 1.1);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      size,
      map: glowTexture(),
      color,
      transparent: true,
      opacity,
      depthWrite: false,
      sizeAttenuation: true
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.intensity = 1;
  }

  setIntensity(v) {
    this.intensity = clamp(v, 0, 1);
    this.points.geometry.setDrawRange(0, Math.round(this.count * this.intensity));
    this.points.visible = this.intensity > 0.005;
  }

  update(dt) {
    this.time += dt;
    const pos = this.points.geometry.attributes.position.array;
    const n = this.points.geometry.drawRange.count === Infinity ? this.count : this.points.geometry.drawRange.count;
    for (let i = 0; i < n; i++) {
      const i3 = i * 3;
      pos[i3 + 1] -= this.vel[i] * this.baseSpeed * dt * (0.6 + this.intensity * 0.7);
      pos[i3] += Math.sin(this.time * 0.55 + this.phase[i]) * this.sway[i] * dt * 0.35;
      pos[i3 + 2] += Math.cos(this.time * 0.4 + this.phase[i] * 1.7) * this.sway[i] * dt * 0.18;
      if (pos[i3 + 1] < -1.2) {
        pos[i3 + 1] = this.height;
        pos[i3] = rand(-this.area / 2, this.area / 2);
        pos[i3 + 2] = rand(-this.area / 2, this.area / 2);
      }
    }
    this.points.geometry.attributes.position.needsUpdate = true;
  }
}

/* ---------- stars ---------- */

export function addStars(scene, { radius = 90, count = 520, color = 0xdfe9ff } = {}) {
  const pos = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const phi = rand(0, Math.PI * 2);
    const theta = Math.acos(rand(0.02, 0.98));
    const r = radius * rand(0.85, 1);
    pos[i * 3] = r * Math.sin(theta) * Math.cos(phi);
    pos[i * 3 + 1] = r * Math.cos(theta) * 0.75 + 4;
    pos[i * 3 + 2] = r * Math.sin(theta) * Math.sin(phi);
    sizes[i] = rand(0.4, 1.6);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color(color) } },
    vertexShader: `
      attribute float aSize;
      uniform float uTime;
      varying float vTw;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vTw = 0.55 + 0.45 * sin(uTime * 0.7 + position.x * 3.1 + position.z * 2.3);
        gl_PointSize = aSize * 2.2 * (300.0 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform vec3 uColor;
      varying float vTw;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        float a = smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(uColor, a * vTw);
      }`
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  scene.add(points);
  return points;
}

/* ---------- sky dome ---------- */

export function addSky(scene, { top = 0x0a1d2a, mid = 0x0b2118, bottom = 0x071710, radius = 120 } = {}) {
  const geo = new THREE.SphereGeometry(radius, 32, 20);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTop: { value: new THREE.Color(top) },
      uMid: { value: new THREE.Color(mid) },
      uBottom: { value: new THREE.Color(bottom) }
    },
    vertexShader: `varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      varying vec3 vPos;
      uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uBottom;
      void main(){
        float h = normalize(vPos).y * 0.5 + 0.5;
        vec3 col = mix(uBottom, uMid, smoothstep(0.35, 0.55, h));
        col = mix(col, uTop, smoothstep(0.55, 0.95, h));
        gl_FragColor = vec4(col, 1.0);
      }`
  });
  const dome = new THREE.Mesh(geo, mat);
  dome.frustumCulled = false;
  scene.add(dome);
  return dome;
}

/* ---------- aurora ribbons ---------- */

export function addAurora(scene, { width = 70, height = 26, z = -46, y = 24, colorA = 0x3ad0a0, colorB = 0x7dd3fc } = {}) {
  const geo = new THREE.PlaneGeometry(width, height, 48, 1);
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uA: { value: new THREE.Color(colorA) },
      uB: { value: new THREE.Color(colorB) },
      uOpacity: { value: 0.16 }
    },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      varying vec2 vUv;
      uniform float uTime; uniform vec3 uA; uniform vec3 uB; uniform float uOpacity;
      void main(){
        float band = sin(vUv.x * 9.0 + uTime * 0.12) * 0.5 + 0.5;
        band *= sin(vUv.x * 4.0 - uTime * 0.07 + 1.3) * 0.5 + 0.5;
        float curtain = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.55, vUv.y);
        curtain *= smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
        vec3 col = mix(uA, uB, band);
        gl_FragColor = vec4(col, band * curtain * uOpacity);
      }`
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(0, y, z);
  mesh.frustumCulled = false;
  scene.add(mesh);
  return mesh;
}

/* ---------- snowy ground ---------- */

export function makeGround({ size = 90, seg = 56, color = 0xdfe9e6, bump = 0.22, rise = 0 } = {}) {
  const geo = new THREE.PlaneGeometry(size, size, seg, seg);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const r = Math.hypot(x, y);
    const flat = 1 - Math.exp(-Math.pow(r / 16, 2));
    const h =
      Math.sin(x * 0.32) * Math.cos(y * 0.27) * bump +
      Math.sin(x * 0.11 + 1.7) * Math.cos(y * 0.09) * bump * 1.8 +
      Math.max(0, r - 24) * rise;
    pos.setZ(i, h * flat);
  }
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.93, metalness: 0.02 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.receiveShadow = true;
  return mesh;
}

/* ---------- camera rig ---------- */

export class CameraRig {
  constructor(camera, dom, opts = {}) {
    this.camera = camera;
    this.dom = dom;
    const pos = opts.position ? new THREE.Vector3(...opts.position) : new THREE.Vector3(11, 7, 13);
    this.target = opts.target ? new THREE.Vector3(...opts.target) : new THREE.Vector3(0, 2.4, 0);
    const off = pos.clone().sub(this.target);
    this.radius = opts.radius || off.length();
    this.yaw = opts.yaw != null ? opts.yaw : Math.atan2(off.x, off.z);
    this.pitch = opts.pitch != null ? opts.pitch : Math.asin(clamp(off.y / off.length(), -0.99, 0.99));
    this.minRadius = opts.minRadius ?? 4;
    this.maxRadius = opts.maxRadius ?? 34;
    this.minPitch = opts.minPitch ?? 0.02;
    this.maxPitch = opts.maxPitch ?? 1.25;
    this.autoDrift = opts.autoDrift ?? 0.014;
    this.drift = 0;
    this.dragging = false;
    this.moved = 0;
    this.tween = null;
    this.idle = 0;
    this.enabled = true;
    this._bind();
    this.update(0);
  }

  _bind() {
    const dom = this.dom;
    let px = 0, py = 0, pid = null, pointerType = 'mouse';
    this._down = (e) => {
      if (!this.enabled) return;
      pid = e.pointerId;
      pointerType = e.pointerType;
      px = e.clientX; py = e.clientY;
      this.dragging = true;
      this.moved = 0;
      this.idle = 0;
      this.tween = null;
      dom.classList.add('is-grabbing');
      try { dom.setPointerCapture(pid); } catch {}
    };
    this._move = (e) => {
      if (!this.enabled || pid == null || e.pointerId !== pid) return;
      const dx = e.clientX - px;
      const dy = e.clientY - py;
      if (pointerType !== 'mouse' && Math.abs(dy) > Math.abs(dx) * 1.25) return; // let the page scroll
      px = e.clientX; py = e.clientY;
      this.moved += Math.abs(dx) + Math.abs(dy);
      this.yaw -= dx * 0.0055;
      this.pitch = clamp(this.pitch + dy * 0.0042, this.minPitch, this.maxPitch);
      this.idle = 0;
    };
    this._up = (e) => {
      if (pid != null && e.pointerId !== pid) return;
      this.dragging = false;
      pid = null;
      dom.classList.remove('is-grabbing');
    };
    this._wheel = (e) => {
      if (!this.enabled) return;
      e.preventDefault();
      this.radius = clamp(this.radius * (1 + e.deltaY * 0.0012), this.minRadius, this.maxRadius);
      this.idle = 0;
    };
    dom.addEventListener('pointerdown', this._down);
    window.addEventListener('pointermove', this._move);
    window.addEventListener('pointerup', this._up);
    window.addEventListener('pointercancel', this._up);
    dom.addEventListener('wheel', this._wheel, { passive: false });
  }

  setPreset({ position, target }, duration = 1.5) {
    const from = {
      radius: this.radius,
      yaw: this.yaw,
      pitch: this.pitch,
      target: this.target.clone()
    };
    const tgt = new THREE.Vector3(...target);
    const off = new THREE.Vector3(...position).sub(tgt);
    const to = {
      radius: off.length(),
      yaw: Math.atan2(off.x, off.z),
      pitch: Math.asin(clamp(off.y / off.length(), -0.99, 0.99)),
      target: tgt
    };
    // shortest way around
    while (to.yaw - from.yaw > Math.PI) to.yaw -= Math.PI * 2;
    while (to.yaw - from.yaw < -Math.PI) to.yaw += Math.PI * 2;
    this.tween = { from, to, t: 0, duration };
    this.idle = 0;
  }

  update(dt) {
    if (this.tween) {
      this.tween.t = Math.min(1, this.tween.t + dt / this.tween.duration);
      const k = easeInOutCubic(this.tween.t);
      const { from, to } = this.tween;
      this.radius = lerp(from.radius, to.radius, k);
      this.yaw = lerp(from.yaw, to.yaw, k);
      this.pitch = lerp(from.pitch, to.pitch, k);
      this.target.lerpVectors(from.target, to.target, k);
      if (this.tween.t >= 1) this.tween = null;
    } else if (!this.dragging && this.enabled) {
      this.idle += dt;
      if (this.idle > 2.5) this.yaw += this.autoDrift * dt * Math.min(1, (this.idle - 2.5) / 3);
    }
    const cp = Math.cos(this.pitch);
    this.camera.position.set(
      this.target.x + this.radius * cp * Math.sin(this.yaw),
      this.target.y + this.radius * Math.sin(this.pitch),
      this.target.z + this.radius * cp * Math.cos(this.yaw)
    );
    this.camera.lookAt(this.target);
  }

  dispose() {
    this.dom.removeEventListener('pointerdown', this._down);
    window.removeEventListener('pointermove', this._move);
    window.removeEventListener('pointerup', this._up);
    window.removeEventListener('pointercancel', this._up);
    this.dom.removeEventListener('wheel', this._wheel);
  }
}

/* ---------- misc ---------- */

export function addWindowGlow(parent, { x, y, z, w, h, color = 0xffc46a, intensity = 1.4, rotY = 0 }) {
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: intensity,
    roughness: 0.4,
    metalness: 0
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  mesh.position.set(x, y, z);
  mesh.rotation.y = rotY;
  parent.add(mesh);
  return mesh;
}

export function buildConeTree({ height = 8, radius = 2.6, tiers = 4, color = 0x123c2c, snow = 0xe8f1ee, seed = 3 } = {}) {
  const group = new THREE.Group();
  const R = rng(seed);
  const trunkH = height * 0.16;
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.12, radius * 0.17, trunkH, 8),
    new THREE.MeshStandardMaterial({ color: 0x3a2a1e, roughness: 0.95 })
  );
  trunk.position.y = trunkH / 2;
  trunk.castShadow = true;
  group.add(trunk);

  const foliage = new THREE.MeshStandardMaterial({ color, roughness: 0.82, metalness: 0.02 });
  const snowMat = new THREE.MeshStandardMaterial({ color: snow, roughness: 0.88, metalness: 0 });
  const tierH = (height - trunkH) / (tiers * 0.78);
  for (let i = 0; i < tiers; i++) {
    const k = i / tiers;
    const r = radius * (1 - k * 0.72);
    const h = tierH * (1.1 - k * 0.18);
    const y = trunkH + i * (height - trunkH) * (0.86 / tiers) + h * 0.42;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 10), foliage);
    cone.position.y = y;
    cone.rotation.y = R() * Math.PI;
    cone.castShadow = true;
    group.add(cone);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 1.015, h * 0.2, 10), snowMat);
    cap.position.y = y - h * 0.4;
    group.add(cap);
  }
  group.userData.tierInfo = { trunkH, tiers };
  return group;
}
