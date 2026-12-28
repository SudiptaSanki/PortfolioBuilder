// DeskStage — owns the renderer, the camera springs, raycasting, view choreography
// (blueprint unrolling, model turntable, hover lifts, lamp lighting) and input.
import * as THREE from 'three';
import { buildScene } from './scene.js';
import { LAYOUT, propsLayout } from './layout.js';
import { makeMatTexture, DESK_PLANE } from './texMat.js';
import { downscale, toTexture } from './canvas.js';

const DEG = Math.PI / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ss = (x) => {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};

class Spring {
  constructor(v = 0, k = 90, c = 18) {
    this.v = v;
    this.target = v;
    this.vel = 0;
    this.k = k;
    this.c = c;
  }
  set(t) {
    this.target = t;
  }
  snap(t) {
    this.target = t;
    this.v = t;
    this.vel = 0;
  }
  step(dt) {
    const n = Math.min(26, Math.max(2, Math.ceil(dt / 0.008)));
    const h = dt / n;
    for (let i = 0; i < n; i += 1) {
      const a = -this.k * (this.v - this.target) - this.c * this.vel;
      this.vel += a * h;
      this.v += this.vel * h;
    }
    return this.v;
  }
}

const LIFTS = ['blueprint', 'model', 'vellum', 'tools', 'card', 'lamp'];
const VIEWS = ['desk', 'blueprint', 'model', 'practice', 'tools', 'contact'];

const DAY = {
  hemiSky: new THREE.Color('#d4e5ff'),
  hemiGround: new THREE.Color('#35485c'),
  key: new THREE.Color('#fff1dd'),
  hemiInt: 1.28,
  keyInt: 2.35,
  fillInt: 0.5,
  rimInt: 0.28,
  exp: 1.0,
  bulb: 0,
  inner: 0,
};
const LAMP = {
  hemiSky: new THREE.Color('#46689c'),
  hemiGround: new THREE.Color('#0d1622'),
  key: new THREE.Color('#8eaae4'),
  hemiInt: 0.58,
  keyInt: 0.56,
  fillInt: 0.1,
  rimInt: 0.04,
  exp: 1.08,
  bulb: 3.6,
  inner: 1.7,
};

const HOVER_RING = {
  blueprint: { x: null, z: null, sx: 1.55, sz: 2.2 },
  model: { x: null, z: null, sx: 2.2, sz: 1.72 },
  vellum: { x: null, z: null, sx: 1.66, sz: 1.95 },
  tools: { x: null, z: null, sx: 1.7, sz: 1.28 },
  card: { x: null, z: null, sx: 1.52, sz: 1.04 },
  lamp: { x: null, z: null, sx: 0.66, sz: 0.66 },
};

export class DeskStage {
  constructor(canvas, { onChange, onOpenWork } = {}) {
    this.canvas = canvas;
    this.onChange = onChange || (() => {});
    this.onOpenWork = onOpenWork || (() => {});
    this.reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.vw = 1;
    this.vh = 1;
    this.aspect = 1;
    this.portrait = false;
    this.propLayout = propsLayout(false);
    this.layout = this.propLayout.desk;

    this.state = {
      view: 'desk',
      sheetIndex: 0,
      workIndex: 0,
      practiceIndex: 0,
      toolIndex: null,
      lamp: false,
      hover: null,
      reduced: this.reduced,
    };

    // camera springs
    this.camPos = new Spring(0, 58, 15.2);
    this.camPosY = new Spring(14, 58, 15.2);
    this.camPosZ = new Spring(4, 58, 15.2);
    this.camTgtX = new Spring(0, 58, 15.2);
    this.camTgtY = new Spring(0, 58, 15.2);
    this.camTgtZ = new Spring(0.1, 58, 15.2);
    this.camUpX = new Spring(0, 60, 16);
    this.camUpY = new Spring(0, 60, 16);
    this.camUpZ = new Spring(-1, 60, 16);
    this.camFov = new Spring(36, 70, 17);

    // desk pan / parallax
    this.panX = new Spring(0, 105, 21);
    this.panZ = new Spring(0, 105, 21);
    this.parX = new Spring(0, 45, 13);
    this.parZ = new Spring(0, 45, 13);

    // object springs
    this.lifts = {};
    LIFTS.forEach((k) => { this.lifts[k] = new Spring(0, 220, 25); });
    this.rollGX = [new Spring(0, 62, 17), new Spring(0, 62, 17), new Spring(0, 62, 17)];
    this.rollGZ = [new Spring(0, 62, 17), new Spring(0, 62, 17), new Spring(0, 62, 17)];
    this.rollRY = [new Spring(0, 70, 18), new Spring(0, 70, 18), new Spring(0, 70, 18)];
    this.rollT = [new Spring(0, 44, 15.5), new Spring(0, 44, 15.5), new Spring(0, 44, 15.5)];
    this.strapT = new Spring(1, 120, 20);
    this.lampT = new Spring(0, 55, 15.5);
    this.popT = new Spring(1, 190, 20);
    this.hlT = new Spring(0, 180, 24);
    this.spinYaw = new Spring(0, 80, 17);
    this.spinPitch = new Spring(0, 110, 20);
    this.ringT = new Spring(0, 120, 20);

    // input state
    this.dragMode = null;
    this.drag = null;
    this.pointer = { x: 0, y: 0, inside: false };
    this.wheelAcc = 0;
    this.lastSpinInteraction = 0;
    this.lastEmit = '';
    this.disposed = false;
    this.vel = { x: 0, z: 0 };
    this.liftPos = new THREE.Vector3();
    this.hoverKey = null;
  }

  async init() {
    this.sceneKit = await buildScene();
    this.scene = this.sceneKit.scene;
    this.hitMeshes = this.sceneKit.hitMeshes;
    this.p = this.sceneKit.parts;
    this.lights = this.sceneKit.lights;

    this.debugParams = new URLSearchParams(window.location.search);
    const renderer = this.makeRenderer(this.canvas);
    this.renderer = renderer;
    this.ctxLost = 0;
    this.ctxRestored = 0;

    this.camera = new THREE.PerspectiveCamera(36, 1, 0.1, 140);
    this.camera.up.set(0, 0, -1);
    this.ray = new THREE.Raycaster();
    this.ndc = new THREE.Vector2();
    this.tv = new THREE.Vector3();

    this.resize(true);
    window.addEventListener('resize', this.onResize);
    window.addEventListener('orientationchange', this.onResize);
    window.addEventListener('keydown', this.onKeyDown);
    this.bindCanvas();

    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.onMq = (e) => { this.reduced = e.matches; this.state.reduced = e.matches; if (e.matches) this.snapAll(); };
    if (this.mq.addEventListener) this.mq.addEventListener('change', this.onMq);

    this.snapAll();
    this.lastTime = performance.now();
    this.loop = this.loop.bind(this);
    this.raf = requestAnimationFrame(this.loop);
    return this;
  }

  bindCanvas() {
    const c = this.canvas;
    c.addEventListener('pointerdown', this.onPointerDown);
    c.addEventListener('pointermove', this.onPointerMove);
    c.addEventListener('pointerup', this.onPointerUp);
    c.addEventListener('pointercancel', this.onPointerUp);
    c.addEventListener('pointerleave', this.onPointerLeave);
    c.addEventListener('wheel', this.onWheel, { passive: false });
    c.addEventListener('webglcontextlost', this.onContextLost);
    c.addEventListener('webglcontextrestored', this.onContextRestored);
  }

  makeRenderer(canvas) {
    const q = this.debugParams || new URLSearchParams(window.location.search);
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: q.get('aa') !== '0', powerPreference: 'high-performance' });
    renderer.shadowMap.enabled = q.get('shadow') !== 'off';
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    return renderer;
  }

  onContextLost = (ev) => {
    ev.preventDefault();
    this.ctxLost += 1;
  };

  onContextRestored = () => {
    this.ctxRestored += 1;
    if (this.renderer) this.renderer.shadowMap.needsUpdate = true;
    if (this.scene) {
      this.scene.traverse((o) => {
        const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
        mats.forEach((m) => { m.needsUpdate = true; });
      });
    }
    this.lastTime = performance.now();
  };

  onResize = () => {
    this.resize(false);
    if (this.reduced) this.snapAll();
  };

  resize(force = false) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.vw = w;
    this.vh = h;
    this.aspect = w / h;
    const wasPortrait = this.portrait;
    this.portrait = this.aspect < 0.82;
    this.propLayout = propsLayout(this.portrait);
    this.layout = this.propLayout.desk;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.shadowMap.needsUpdate = true;
    this.renderer.setSize(w, h, false);
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.camera.aspect = this.aspect;
    this.camera.updateProjectionMatrix();
    if (this.p && (force || wasPortrait !== this.portrait)) this.swapMatTexture();
    if (this.reduced) this.snapPose();
  }

  swapMatTexture() {
    try {
      const cv = downscale(makeMatTexture(this.portrait), 0.86);
      const tex = toTexture(cv, { anisotropy: 8 });
      const mat = this.p.desk.material;
      const old = mat.map;
      mat.map = tex;
      mat.needsUpdate = true;
      if (old && old.dispose) old.dispose();
    } catch (e) { /* keep the previous mat texture */ }
  }

  /* -------------------------------------------------------------- poses */

  fitD(halfW, halfH, fov) {
    const t = Math.tan((fov * DEG) / 2);
    return Math.max(halfH / t, halfW / (t * this.aspect));
  }

  // Shift the subject by fx (fraction of viewport width, + = right) and fy (+ = up) for a flat top-down pose.
  flatPose({ target, halfW, halfH, tiltDeg, fov, fx = 0, fy = 0 }) {
    const d = this.fitD(halfW, halfH, fov);
    const t = new THREE.Vector3(target.x - fx * 2 * halfW, target.y, target.z + fy * 2 * halfH);
    const tilt = tiltDeg * DEG;
    const dir = new THREE.Vector3(0, Math.cos(tilt), Math.sin(tilt));
    return { pos: t.clone().addScaledVector(dir, d), target: t, up: new THREE.Vector3(0, 0, -1), fov, d };
  }

  computePose() {
    const s = this.state;
    const view = s.view;
    const portrait = this.portrait;
    const L = this.propLayout;
    const upFlat = new THREE.Vector3(0, 0, -1);

    if (view === 'desk') {
      const D = L.desk;
      const px = this.panX.v + this.parX.v;
      const pz = this.panZ.v + this.parZ.v;
      const target = new THREE.Vector3(D.cx + px, 0, D.cz + pz);
      const tilt = D.tiltDeg * DEG;
      const yaw = -this.panX.v * 0.03;
      const fov = D.fov;
      const d = this.fitD(D.halfW, D.halfH, fov) * (portrait ? 1.0 : 1.04);
      const dir = new THREE.Vector3(Math.sin(yaw) * Math.cos(tilt), Math.cos(tilt), Math.cos(yaw) * Math.sin(tilt));
      return { pos: target.clone().addScaledVector(dir, d), target, up: upFlat, fov, d };
    }

    if (view === 'blueprint') {
      const halfW = portrait ? 3.3 : 3.35;
      const halfH = portrait ? 2.6 : 2.42;
      return this.flatPose({ target: new THREE.Vector3(0, 0.03, LAYOUT.stage.z), halfW, halfH, tiltDeg: 2.5, fov: 36, fx: 0, fy: portrait ? 0.05 : 0.015 });
    }

    if (view === 'model') {
      const cx = L.model.x;
      const cz = L.model.z;
      const center = new THREE.Vector3(cx, 0.6, cz);
      const az = 27 * DEG;
      const el = 39 * DEG;
      const dir = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).normalize();
      const fov = 34;
      const t = Math.tan((fov * DEG) / 2);
      const d = Math.max(portrait ? 7.0 : 8.9, 2.55 / (t * this.aspect));
      const right = new THREE.Vector3().crossVectors(dir.clone().negate(), new THREE.Vector3(0, 1, 0)).normalize();
      const screenUp = new THREE.Vector3(0, 1, 0).addScaledVector(dir, -dir.y).normalize();
      const halfW = t * d * this.aspect;
      const halfH = t * d;
      const fx = portrait ? 0 : 0.125;
      const fy = portrait ? 0.26 : 0.005;
      const target = center.clone().addScaledVector(right, -fx * 2 * halfW).addScaledVector(screenUp, -fy * 2 * halfH);
      return { pos: target.clone().addScaledVector(dir, d), target, up: new THREE.Vector3(0, 1, 0), fov, d };
    }

    if (view === 'practice') {
      const V = L.vellum;
      const halfW = portrait ? 2.05 : 2.05;
      const halfH = portrait ? 2.1 : 2.0;
      return this.flatPose({ target: new THREE.Vector3(V.x, 0.05, V.z), halfW, halfH, tiltDeg: 3, fov: 36, fx: 0, fy: 0 });
    }

    if (view === 'tools') {
      const T = L.tools;
      const halfW = portrait ? 1.92 : 2.35;
      const halfH = portrait ? 2.05 : 1.72;
      return this.flatPose({
        target: new THREE.Vector3(T.x, 0.16, T.z + 0.1),
        halfW, halfH, tiltDeg: 5, fov: 36,
        fx: portrait ? 0 : 0.155,
        fy: portrait ? 0.3 : 0.0,
      });
    }

    // contact
    const C = L.card;
    const halfW = portrait ? 1.85 : 2.15;
    const halfH = portrait ? 1.95 : 1.32;
    return this.flatPose({
      target: new THREE.Vector3(C.x, 0.08, C.z + (portrait ? 0 : 0.34)),
      halfW, halfH, tiltDeg: 4, fov: 36,
      fx: portrait ? 0 : -0.155,
      fy: portrait ? 0.3 : 0.0,
    });
  }

  /* ------------------------------------------------------- view control */

  emit(force = false) {
    this.pose = null;
    const s = this.state;
    const snap = {
      view: s.view,
      sheetIndex: s.sheetIndex,
      workIndex: s.workIndex,
      practiceIndex: s.practiceIndex,
      toolIndex: s.toolIndex,
      lamp: s.lamp,
      hover: s.hover,
      reduced: this.reduced,
      portrait: this.portrait,
    };
    const key = JSON.stringify(snap);
    if (!force && key === this.lastEmit) return;
    this.lastEmit = key;
    this.onChange(snap);
  }

  go(view, opts = {}) {
    if (!VIEWS.includes(view)) return;
    const s = this.state;
    s.view = view;
    if (view === 'blueprint' && opts.sheet != null) s.sheetIndex = clamp(opts.sheet, 0, 2);
    if (view === 'model' && opts.work != null) this.setWork(opts.work, true);
    if (view === 'practice' && opts.sheet != null) s.practiceIndex = clamp(opts.sheet, 0, 2);
    if (view === 'desk') { this.panX.set(0); this.panZ.set(0); }
    if (view !== 'model') { this.spinYaw.set(0); this.spinPitch.set(0); }
    this.state.hover = null;
    this.hoverKey = null;
    this.applyHoverTargets();
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
  }

  back() {
    if (this.state.view !== 'desk') this.go('desk');
  }

  nextSheet(dir) {
    if (this.state.view !== 'blueprint') return;
    const n = clamp(this.state.sheetIndex + dir, 0, 2);
    if (n === this.state.sheetIndex) return;
    this.state.sheetIndex = n;
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
  }

  setSheet(i) {
    if (this.state.view !== 'blueprint') return;
    const n = clamp(i, 0, 2);
    if (n === this.state.sheetIndex) return;
    this.state.sheetIndex = n;
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
  }

  setWork(i, silent = false) {
    const n = clamp(i, 0, 5);
    if (n === this.state.workIndex) return;
    this.state.workIndex = n;
    this.popT.snap(0.9);
    this.popT.set(1);
    if (this.p) this.p.massings.forEach((g, i) => { g.visible = i === n; });
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.renderer.shadowMap.needsUpdate = true;
    if (!silent) this.emit();
  }

  setPractice(i) {
    const n = (i + 3) % 3;
    if (n === this.state.practiceIndex) return;
    this.state.practiceIndex = n;
    this.emit();
  }

  toggleLamp() {
    this.state.lamp = !this.state.lamp;
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
  }

  setTool(i) {
    const n = i == null ? null : clamp(i, 0, 3);
    if (n === this.state.toolIndex) return;
    this.state.toolIndex = n;
    this.emit();
  }

  getParkSlot(index) {
    return SHEET_PARK[index];
  }

  applyTargets() {
    const s = this.state;
    const L = this.propLayout;
    const view = s.view;
    // rolled blueprints
    for (let i = 0; i < 3; i += 1) {
      if (view === 'blueprint') {
        if (i === s.sheetIndex) {
          this.rollGX[i].set(SHEET_PARK.stageX);
          this.rollGZ[i].set(SHEET_PARK.stageZ);
          this.rollT[i].set(1);
          this.rollRY[i].set(0);
        } else {
          const slot = this.getParkSlot(i);
          this.rollGX[i].set(slot.x);
          this.rollGZ[i].set(slot.z);
          this.rollT[i].set(0);
          this.rollRY[i].set(slot.ry);
        }
      } else {
        this.rollGX[i].set(L.bundle.x + L.bundle.dx[i]);
        this.rollGZ[i].set(L.bundle.z);
        this.rollT[i].set(0);
        this.rollRY[i].set(L.bundle.rot[i]);
      }
    }
    this.strapT.set(view === 'desk' ? 1 : 0);
    this.lampT.set(s.lamp ? 1 : 0);
    if (view !== 'desk') {
      this.panX.set(0);
      this.panZ.set(0);
      this.parX.set(0);
      this.parZ.set(0);
    }
  }

  snapPose() {
    const pose = this.computePose();
    this.camPos.snap(pose.pos.x); this.camPosY.snap(pose.pos.y); this.camPosZ.snap(pose.pos.z);
    this.camTgtX.snap(pose.target.x); this.camTgtY.snap(pose.target.y); this.camTgtZ.snap(pose.target.z);
    this.camUpX.snap(pose.up.x); this.camUpY.snap(pose.up.y); this.camUpZ.snap(pose.up.z);
    this.camFov.snap(pose.fov);
    this.lastD = pose.d;
  }

  snapTargets() {
    const all = [
      this.camPos, this.camPosY, this.camPosZ, this.camTgtX, this.camTgtY, this.camTgtZ,
      this.camUpX, this.camUpY, this.camUpZ, this.camFov, this.panX, this.panZ, this.parX, this.parZ,
      this.strapT, this.lampT, this.popT, this.hlT, this.spinYaw, this.spinPitch, this.ringT,
      ...LIFTS.map((k) => this.lifts[k]),
      ...this.rollGX, ...this.rollGZ, ...this.rollRY, ...this.rollT,
    ];
    all.forEach((sp) => { if (sp.v !== sp.target) sp.snap(sp.target); });
  }

  snapAll() {
    this.applyTargets();
    // keep where the visitor has panned to; just land there instantly
    this.panX.snap(clamp(this.panX.target, -1.9, 1.9));
    this.panZ.snap(clamp(this.panZ.target, -1.1, 1.1));
    this.parX.snap(0); this.parZ.snap(0);
    this.spinYaw.set(0); this.spinPitch.set(0);
    LIFTS.forEach((k) => { this.lifts[k].set(0); this.lifts[k].snap(0); });
    this.snapTargets();
    this.snapPose();
  }

  poseSettled() {
    const e = (sp, eps) => Math.abs(sp.v - sp.target) < eps && Math.abs(sp.vel) < eps * 8;
    return (
      e(this.camPos, 0.02) && e(this.camPosY, 0.02) && e(this.camPosZ, 0.02) &&
      e(this.camTgtX, 0.02) && e(this.camTgtY, 0.02) && e(this.camTgtZ, 0.02) &&
      e(this.camUpX, 0.01) && e(this.camUpY, 0.01) && e(this.camUpZ, 0.01) && e(this.camFov, 0.05)
    );
  }

  projectPoint(x, y, z) {
    this.tv.set(x, y, z).project(this.camera);
    return {
      x: (this.tv.x * 0.5 + 0.5) * this.vw,
      y: (-this.tv.y * 0.5 + 0.5) * this.vh,
      ndcX: +this.tv.x.toFixed(4),
      ndcY: +this.tv.y.toFixed(4),
    };
  }

  debug() {
    const s = this.state;
    const li = this.lights;
    return {
      view: s.view,
      sheetIndex: s.sheetIndex,
      workIndex: s.workIndex,
      practiceIndex: s.practiceIndex,
      toolIndex: s.toolIndex,
      lamp: s.lamp,
      lampT: +this.lampT.v.toFixed(4),
      unroll: this.rollT.map((sp) => +sp.v.toFixed(4)),
      rollX: this.rollGX.map((sp) => +sp.v.toFixed(3)),
      rollZ: this.rollGZ.map((sp) => +sp.v.toFixed(3)),
      rollRy: this.rollRY.map((sp) => +sp.v.toFixed(3)),
      strap: +this.strapT.v.toFixed(4),
      yaw: +this.spinYaw.v.toFixed(4),
      pitch: +this.spinPitch.v.toFixed(4),
      pop: +this.popT.v.toFixed(3),
      cam: [+this.camPos.v.toFixed(3), +this.camPosY.v.toFixed(3), +this.camPosZ.v.toFixed(3)],
      target: [+this.camTgtX.v.toFixed(3), +this.camTgtY.v.toFixed(3), +this.camTgtZ.v.toFixed(3)],
      up: [+this.camUpX.v.toFixed(3), +this.camUpY.v.toFixed(3), +this.camUpZ.v.toFixed(3)],
      fov: +this.camFov.v.toFixed(2),
      pan: [+this.panX.v.toFixed(3), +this.panZ.v.toFixed(3)],
      hover: s.hover,
      portrait: this.portrait,
      reduced: this.reduced,
      frames: this.frameCount || 0,
      calls: this.renderer ? this.renderer.info.render.calls : 0,
      tris: this.renderer ? this.renderer.info.render.triangles : 0,
      textures: this.renderer ? this.renderer.info.memory.textures : 0,
      ctxLost: this.ctxLost || 0,
      ctxRestored: this.ctxRestored || 0,
      massing: this.p ? this.p.massings.map((g) => g.visible) : [],
      lights: li ? {
        hemi: +li.hemi.intensity.toFixed(3),
        key: +li.key.intensity.toFixed(3),
        spot: +li.spot.intensity.toFixed(2),
        spotVisible: li.spot.visible,
        bulb: +this.p.bulbMat.emissiveIntensity.toFixed(3),
        inner: +this.p.shadeInnerMat.emissiveIntensity.toFixed(3),
        exp: +this.renderer.toneMappingExposure.toFixed(3),
        hemiHex: '#' + li.hemi.color.getHexString(),
        keyHex: '#' + li.key.color.getHexString(),
      } : null,
      settled: (() => {
        const p = this.pose;
        const n = (sp, val, eps) => Math.abs(sp.v - val) < eps;
        if (!p) return false;
        const camOk = n(this.camPos, p.pos.x, 0.015) && n(this.camPosY, p.pos.y, 0.015) && n(this.camPosZ, p.pos.z, 0.015)
          && n(this.camTgtX, p.target.x, 0.015) && n(this.camTgtY, p.target.y, 0.015) && n(this.camTgtZ, p.target.z, 0.015)
          && n(this.camUpX, p.up.x, 0.008) && n(this.camUpY, p.up.y, 0.008) && n(this.camUpZ, p.up.z, 0.008)
          && n(this.camFov, p.fov, 0.05);
        const objOk = this.rollT.every((sp, i) => n(sp, i === s.sheetIndex && s.view === 'blueprint' ? 1 : 0, 0.006) && Math.abs(sp.vel) < 0.05)
          && n(this.strapT, s.view === 'desk' ? 1 : 0, 0.02)
          && n(this.lampT, s.lamp ? 1 : 0, 0.01)
          && (s.view !== 'model' || (Math.abs(this.spinPitch.v) < 0.01 && Math.abs(this.spinPitch.target) < 0.01));
        return camOk && objOk && this.poseSettled();
      })(),
    };
  }

  /* ------------------------------------------------------------- picking */

  pickAt(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    this.ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    this.ray.setFromCamera(this.ndc, this.camera);
    const hits = this.ray.intersectObjects(this.hitMeshes, false);
    if (!hits.length) return null;
    const h = hits[0];
    return { kind: h.object.userData.hit, object: h.object, point: h.point };
  }

  resolveHover(pick) {
    const s = this.state;
    if (s.view === 'desk') return pick ? pick.kind : null;
    if (s.view === 'model') return pick && pick.kind === 'model' ? 'model' : null;
    if (s.view === 'tools') return pick && pick.kind === 'tools' ? 'tools' : null;
    if (s.view === 'contact') return pick && pick.kind === 'card' ? 'card' : null;
    if (s.view === 'practice') return pick && pick.kind === 'vellum' ? 'vellum' : null;
    if (s.view === 'blueprint') return pick && pick.kind === 'blueprint' ? 'blueprint' : null;
    return null;
  }

  setHover(h) {
    if (h === this.state.hover) return;
    this.state.hover = h;
    this.applyHoverTargets();
    this.emit();
  }

  applyHoverTargets() {
    const h = this.state.hover;
    LIFTS.forEach((k) => this.lifts[k].set(0));
    if (h) this.lifts[h].set(1);
    this.hlT.set(h ? 1 : 0);
    this.hoverKey = h;
  }

  handleClick(pick) {
    const s = this.state;
    if (s.view === 'desk') {
      if (!pick) return;
      if (pick.kind === 'blueprint') this.go('blueprint');
      else if (pick.kind === 'model') this.go('model');
      else if (pick.kind === 'vellum') this.go('practice');
      else if (pick.kind === 'tools') this.go('tools');
      else if (pick.kind === 'card') this.go('contact');
      else if (pick.kind === 'lamp') this.toggleLamp();
      return;
    }
    if (s.view === 'model' && pick && pick.kind === 'model') {
      this.onOpenWork && this.onOpenWork();
    }
  }

  /* --------------------------------------------------------------- input */

  setCursor() {
    const s = this.state;
    let cur = 'default';
    if (s.view === 'desk') cur = this.dragMode === 'pan' ? 'grabbing' : s.hover ? 'pointer' : 'grab';
    else if (s.view === 'model') cur = this.dragMode === 'spin' ? 'grabbing' : s.hover ? 'pointer' : 'grab';
    else cur = s.hover ? 'pointer' : 'default';
    if (this.canvas.style.cursor !== cur) this.canvas.style.cursor = cur;
  }

  onPointerDown = (e) => {
    if (e.button != null && e.button !== 0) return;
    this.pointer.x = e.clientX; this.pointer.y = e.clientY; this.pointer.inside = true;
    const s = this.state;
    try { this.canvas.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
    this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), moved: 0, lastX: e.clientX, lastY: e.clientY };
    if (s.view === 'desk') {
      this.dragMode = 'pan';
      this.drag.startPanX = this.panX.target;
      this.drag.startPanZ = this.panZ.target;
      this.vel.x = 0; this.vel.z = 0;
    } else if (s.view === 'model') {
      this.dragMode = 'spin';
      this.drag.startYaw = this.spinYaw.target;
      this.drag.startPitch = this.spinPitch.target;
      this.spinYaw.vel = 0;
      this.lastSpinInteraction = performance.now();
    } else if (s.view === 'blueprint') {
      this.dragMode = 'swipe';
    } else {
      this.dragMode = null;
    }
    this.setCursor();
  };

  onPointerMove = (e) => {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = e.clientX; this.pointer.y = e.clientY; this.pointer.inside = true;
    if (this.state.view === 'desk' && !this.reduced) {
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      this.parX.set(clamp(nx, -1, 1) * 0.16);
      this.parZ.set(clamp(ny, -1, 1) * 0.12);
    }
    if (this.drag && e.pointerId === this.drag.id) {
      const dx = e.clientX - this.drag.x;
      const dy = e.clientY - this.drag.y;
      this.drag.moved = Math.max(this.drag.moved, Math.hypot(dx, dy));
      if (this.dragMode === 'pan') {
        const halfWVis = (this.lastD || 15) * Math.tan((this.lastFov || 36) * DEG / 2) * this.aspect;
        const wpp = (halfWVis * 2) / this.vw;
        const nx = clamp(this.drag.startPanX - dx * wpp, -1.9, 1.9);
        const nz = clamp(this.drag.startPanZ - dy * wpp * 0.85, -1.1, 1.1);
        this.vel.x = (nx - this.panX.target) * 0.5 + this.vel.x * 0.5;
        this.vel.z = (nz - this.panZ.target) * 0.5 + this.vel.z * 0.5;
        this.panX.set(nx); this.panZ.set(nz);
      } else if (this.dragMode === 'spin') {
        const last = this.drag.lastYaw != null ? this.drag.lastYaw : this.drag.startYaw;
        const ny = last + dx * 0.0095;
        this.spinYaw.vel = (ny - this.spinYaw.target) * 0.6 + this.spinYaw.vel * 0.4;
        this.spinYaw.set(ny);
        this.drag.lastYaw = ny;
        this.spinPitch.set(clamp(this.drag.startPitch - dy * 0.0022, -0.045, 0.13));
        this.lastSpinInteraction = performance.now();
      }
      this.drag.lastX = e.clientX; this.drag.lastY = e.clientY;
      return;
    }
    if (e.pointerType === 'touch') return;
    const pick = this.pickAt(e.clientX, e.clientY);
    this.setHover(this.resolveHover(pick));
    this.setCursor();
  };

  onPointerUp = (e) => {
    const wasDrag = this.drag;
    const mode = this.dragMode;
    this.drag = null;
    this.dragMode = null;
    try { this.canvas.releasePointerCapture(e.pointerId); } catch (err) { /* noop */ }
    if (this.canvas.style.cursor !== 'default') this.canvas.style.cursor = '';
    if (!wasDrag) return;
    const dt = Math.max(1, performance.now() - wasDrag.t);
    const upX = e.clientX, upY = e.clientY;
    if (mode === 'pan') {
      const fling = Math.min(1, dt / 260);
      this.panX.set(clamp(this.panX.target + this.vel.x * 0.9 * fling, -1.9, 1.9));
      this.panZ.set(clamp(this.panZ.target + this.vel.z * 0.9 * fling, -1.1, 1.1));
    } else if (mode === 'spin') {
      const fling = Math.min(1, dt / 300);
      const v = this.spinYaw.vel;
      this.spinYaw.set(this.spinYaw.target + clamp(v * 0.16 * fling, -0.9, 0.9));
    }
    if (wasDrag.moved < 9 && dt < 800) {
      const pick = this.pickAt(upX, upY);
      if (mode === 'swipe') {
        this.setHover(this.resolveHover(pick));
      } else {
        if (mode !== 'pan') this.setHover(this.resolveHover(pick));
        this.handleClick(pick);
      }
    } else if (mode === 'swipe') {
      const dy = upY - wasDrag.y;
      const dx = upX - wasDrag.x;
      if (Math.abs(dy) > 46 && Math.abs(dy) > Math.abs(dx)) this.nextSheet(dy < 0 ? 1 : -1);
    }
    if (this.state.view === 'desk' || this.state.view === 'model' || this.state.view === 'tools') {
      if (e.pointerType !== 'touch') {
        const pick = this.pickAt(upX, upY);
        this.setHover(this.resolveHover(pick));
      } else {
        this.setHover(null);
      }
    } else {
      this.setHover(null);
    }
    this.setCursor();
  };

  onPointerLeave = () => {
    this.pointer.inside = false;
    this.parX.set(0); this.parZ.set(0);
    if (!this.drag && this.state.view === 'desk') this.setHover(null);
  };

  onWheel = (e) => {
    e.preventDefault();
    const s = this.state;
    if (s.view === 'blueprint') {
      const d = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? 420 : 1);
      this.wheelAcc += d;
      if (this.wheelAcc > 34) {
        this.wheelAcc = 0;
        this.nextSheet(1);
      } else if (this.wheelAcc < -34) {
        this.wheelAcc = 0;
        this.nextSheet(-1);
      }
      if (Math.abs(this.wheelAcc) > 800) this.wheelAcc = 0;
    }
  };

  onKeyDown = (e) => {
    if (e.defaultPrevented) return;
    if (document.querySelector('dialog[open]')) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) return;
    const s = this.state;
    if (e.key === 'Escape') {
      if (s.view !== 'desk') { e.preventDefault(); this.back(); }
      return;
    }
    if (e.key === 'l' || e.key === 'L') {
      if (!e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); this.toggleLamp(); }
      return;
    }
    if (s.view === 'blueprint') {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); this.nextSheet(1); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); this.nextSheet(-1); }
    } else if (s.view === 'model') {
      if (e.key === 'ArrowRight') { e.preventDefault(); this.setWork(this.state.workIndex + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); this.setWork(this.state.workIndex - 1); }
      else if (e.key === 'Enter') { e.preventDefault(); this.onOpenWork && this.onOpenWork(); }
    } else if (s.view === 'practice') {
      if (e.key === 'ArrowRight') { e.preventDefault(); this.setPractice(s.practiceIndex + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); this.setPractice(s.practiceIndex - 1); }
    }
  };

  /* ---------------------------------------------------------------- loop */

  loop(now) {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.loop);
    const dt = clamp((now - this.lastTime) / 1000, 0.001, 0.25);
    this.lastTime = now;
    this.frameCount = (this.frameCount || 0) + 1;
    const s = this.state;
    const L = this.propLayout;

    this.applyTargets();
    if (s.view === 'model' && !this.reduced && !this.drag) {
      // slow turntable when left alone
      if (now - this.lastSpinInteraction > 3200) {
        this.spinYaw.set(this.spinYaw.target + 0.09 * dt);
        this.spinPitch.set(0);
      }
    }
    if (this.reduced) this.snapTargets();

    if (!this.reduced) {
      this.panX.step(dt); this.panZ.step(dt);
      this.parX.step(dt); this.parZ.step(dt);
      this.strapT.step(dt); this.lampT.step(dt); this.popT.step(dt); this.hlT.step(dt);
      this.spinYaw.step(dt); this.spinPitch.step(dt); this.ringT.step(dt);
      LIFTS.forEach((k) => this.lifts[k].step(dt));
      for (let i = 0; i < 3; i += 1) {
        this.rollGX[i].step(dt); this.rollGZ[i].step(dt); this.rollRY[i].step(dt); this.rollT[i].step(dt);
      }
    }

    // camera --------------------------------------------------------------
    const pose = this.computePose();
    this.camPos.set(pose.pos.x); this.camPosY.set(pose.pos.y); this.camPosZ.set(pose.pos.z);
    this.camTgtX.set(pose.target.x); this.camTgtY.set(pose.target.y); this.camTgtZ.set(pose.target.z);
    this.camUpX.set(pose.up.x); this.camUpY.set(pose.up.y); this.camUpZ.set(pose.up.z);
    this.camFov.set(pose.fov);
    if (this.reduced) {
      this.camPos.snap(pose.pos.x); this.camPosY.snap(pose.pos.y); this.camPosZ.snap(pose.pos.z);
      this.camTgtX.snap(pose.target.x); this.camTgtY.snap(pose.target.y); this.camTgtZ.snap(pose.target.z);
      this.camUpX.snap(pose.up.x); this.camUpY.snap(pose.up.y); this.camUpZ.snap(pose.up.z);
      this.camFov.snap(pose.fov);
    } else {
      this.camPos.step(dt); this.camPosY.step(dt); this.camPosZ.step(dt);
      this.camTgtX.step(dt); this.camTgtY.step(dt); this.camTgtZ.step(dt);
      this.camUpX.step(dt); this.camUpY.step(dt); this.camUpZ.step(dt);
      this.camFov.step(dt);
    }
    this.camera.position.set(this.camPos.v, this.camPosY.v, this.camPosZ.v);
    this.camera.up.set(this.camUpX.v, this.camUpY.v, this.camUpZ.v).normalize();
    this.camera.lookAt(this.camTgtX.v, this.camTgtY.v, this.camTgtZ.v);
    if (Math.abs(this.camera.fov - this.camFov.v) > 0.001) {
      this.camera.fov = this.camFov.v;
      this.camera.updateProjectionMatrix();
    }
    this.lastD = pose.d;
    this.lastFov = this.camFov.v;
    this.pose = pose;

    // props ----------------------------------------------------------------
    const p = this.p;
    const lift = this.lifts;

    // T-square, set square, pencil follow the active orientation
    {
      const ts = L.tSquare;
      const len = ts.x1 - ts.x0;
      p.tSquare.position.set(ts.x0, 0.004, ts.z);
      p.tSquare.children[0].scale.x = len;
      p.tSquare.children[0].position.x = 0.5 * len;
      p.tSquare.children[1].scale.x = len;
      p.tSquare.children[1].position.x = 0.5 * len;
      p.setSquare.position.set(L.setSquare.x, 0.006, L.setSquare.z);
      p.setSquare.rotation.y = L.setSquare.rotY;
      p.setSquare.visible = !this.portrait;
      p.pencil.position.set(L.pencil.x, 0.062, L.pencil.z);
      p.pencil.rotation.y = L.pencil.rotY;
    }

    // lamp
    p.lampGroup.position.set(L.lamp.x, 0.016 * lift.lamp.v, L.lamp.z);
    p.lampGroup.rotation.y = L.lamp.rotY + 0.02 * lift.lamp.v;

    // maybe hover ring under a prop
    {
      const hk = s.view === 'desk' ? s.hover : null;
      const ring = this.sceneKit.hl;
      if (hk && HOVER_RING[hk]) {
        const R = HOVER_RING[hk];
        let cx = 0, cz = 0;
        if (hk === 'blueprint') { cx = L.bundle.x; cz = L.bundle.z; }
        else if (hk === 'model') { cx = L.model.x; cz = L.model.z; }
        else if (hk === 'vellum') { cx = L.vellum.x; cz = L.vellum.z; }
        else if (hk === 'tools') { cx = L.tools.x; cz = L.tools.z; }
        else if (hk === 'card') { cx = L.card.x; cz = L.card.z; }
        else if (hk === 'lamp') { cx = L.lamp.x; cz = L.lamp.z; }
        ring.position.set(cx, 0.018, cz);
        ring.scale.set(R.sx, R.sz, 1);
        ring.material.opacity = 0.55 * this.hlT.v;
        ring.visible = this.hlT.v > 0.01;
      } else {
        ring.visible = false;
      }
    }

    // three rolled blueprints
    for (let i = 0; i < 3; i += 1) {
      const grp = p.rollGroups[i];
      grp.position.set(this.rollGX[i].v, 0.05 * lift.blueprint.v * (s.view === 'desk' ? 1 : 0), this.rollGZ[i].v);
      grp.rotation.y = this.rollRY[i].v;
      let t = this.reduced ? clamp(this.rollT[i].target, 0, 1) : clamp(this.rollT[i].v, 0, 1);
      if (t > 0.9985) t = 1; else if (t < 0.0015) t = 0;
      p.ribbons[i].update(t);
      p.rollCores[i].position.set(p.ribbons[i].centerX, p.ribbons[i].centerY, 0);
    }
    p.strapGroup.position.set(this.rollGX[1].v, 0, this.rollGZ[1].v + 0.78);
    const st = clamp(this.strapT.v, 0, 1);
    p.strapGroup.scale.set(1, Math.max(0.001, st), Math.max(0.001, st));
    p.strapGroup.visible = st > 0.02;

    // scale model
    p.modelGroup.position.set(L.model.x, 0.04 * lift.model.v, L.model.z);
    p.spinRoot.rotation.y = this.spinYaw.v;
    p.massingPivot.rotation.x = this.spinPitch.v;
    {
      const visible = s.workIndex;
      p.massings.forEach((g, i) => {
        const on = i === visible;
        g.visible = on;
        if (on) {
          const pop = this.reduced ? 1 : clamp(this.popT.v, 0.86, 1.02);
          g.scale.setScalar(pop);
        }
      });
    }

    // vellum stack
    p.vellumGroup.position.set(L.vellum.x, 0.004 + 0.045 * lift.vellum.v, L.vellum.z);
    p.vellumGroup.rotation.y = L.vellum.rotY + 0.02 * lift.vellum.v;

    // tools & card
    p.toolsGroup.position.set(L.tools.x, 0.032 * lift.tools.v, L.tools.z);
    p.toolsGroup.rotation.y = L.tools.rotY - 0.02 * lift.tools.v;
    p.cardGroup.position.set(L.card.x, 0.036 * lift.card.v, L.card.z);
    p.cardGroup.rotation.y = L.card.rotY + 0.02 * lift.card.v;

    // lamp lights -----------------------------------------------------------
    const lt = this.reduced ? (s.lamp ? 1 : 0) : ss(clamp(this.lampT.v, 0, 1));
    const li = this.lights;
    li.hemi.color.copy(DAY.hemiSky).lerp(LAMP.hemiSky, lt);
    li.hemi.groundColor.copy(DAY.hemiGround).lerp(LAMP.hemiGround, lt);
    li.hemi.intensity = lerp(DAY.hemiInt, LAMP.hemiInt, lt);
    li.key.color.copy(DAY.key).lerp(LAMP.key, lt);
    li.key.intensity = lerp(DAY.keyInt, LAMP.keyInt, lt);
    li.fill.intensity = lerp(DAY.fillInt, LAMP.fillInt, lt);
    li.rim.intensity = lerp(DAY.rimInt, LAMP.rimInt, lt);
    this.renderer.toneMappingExposure = lerp(DAY.exp, LAMP.exp, lt);
    p.bulbMat.emissiveIntensity = lerp(DAY.bulb, LAMP.bulb, lt);
    p.shadeInnerMat.emissiveIntensity = lerp(DAY.inner, LAMP.inner, lt);
    if (p.beamMat) {
      p.beamMat.opacity = 0.05 * lt;
      p.beamMat.visible = lt > 0.02;
    }
    // the spotlight lives in the world, above the bulb
    p.lampShade.updateWorldMatrix(true, false);
    this.liftPos.copy(p.bulbWorld).applyMatrix4(p.lampShade.matrixWorld);
    li.spot.position.copy(this.liftPos);
    li.bulbPoint.position.copy(this.liftPos);
    if (this.portrait) li.spot.target.position.set(0.25, 0, 0.4);
    else li.spot.target.position.set(-1.1, 0, 0.2);
    li.spot.target.updateMatrixWorld();
    li.spot.intensity = 118 * Math.pow(lt, 1.25);
    li.bulbPoint.intensity = 5.2 * lt;
    li.spot.visible = lt > 0.012;
    li.stageLight.intensity = 210 * Math.pow(lt, 1.1);
    li.stageLight.visible = lt > 0.012;

    // shadow map only re-renders while something that casts is actually moving
    const chk = (sp) => Math.abs(sp.v - sp.target) > 0.0012 || Math.abs(sp.vel) > 0.004;
    let moving = chk(this.spinYaw) || chk(this.spinPitch) || chk(this.lampT) || chk(this.popT) || chk(this.strapT);
    if (!moving) {
      for (let i = 0; i < 3; i += 1) if (chk(this.rollGX[i]) || chk(this.rollGZ[i]) || chk(this.rollT[i]) || chk(this.rollRY[i])) { moving = true; break; }
    }
    if (!moving) {
      for (let i = 0; i < LIFTS.length; i += 1) if (chk(lift[LIFTS[i]])) { moving = true; break; }
    }
    if (moving || this.frameCount < 5) this.renderer.shadowMap.needsUpdate = true;

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('orientationchange', this.onResize);
    window.removeEventListener('keydown', this.onKeyDown);
    if (this.mq && this.mq.removeEventListener) this.mq.removeEventListener('change', this.onMq);
    try { this.renderer.dispose(); } catch (e) { /* noop */ }
  }
}

/* parking slots for the two blueprints that are not unrolled on the reading stage */
const SHEET_PARK = {
  stageX: LAYOUT.stage.rollX,
  stageZ: LAYOUT.stage.z,
  0: { x: LAYOUT.stage.park[0].x, z: LAYOUT.stage.park[0].z, ry: LAYOUT.stage.park[0].rotY },
  1: { x: LAYOUT.stage.park[1].x, z: LAYOUT.stage.park[1].z, ry: LAYOUT.stage.park[1].rotY },
  2: { x: LAYOUT.stage.park[2].x, z: LAYOUT.stage.park[2].z, ry: LAYOUT.stage.park[2].rotY },
};
