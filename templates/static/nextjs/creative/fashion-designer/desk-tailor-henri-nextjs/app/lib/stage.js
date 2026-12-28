// TailorStage — owns the renderer, camera springs, picking, camera views and every
// piece of object choreography (book cover hinge, swatch page turns, shears snip,
// lamp mood, hover lifts).
import * as THREE from 'three';
import { buildScene, buildEnvironment } from './scene.js';
import { LAYOUT, propsLayout, viewFrame } from './layout.js';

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
    const n = Math.min(24, Math.max(2, Math.ceil(dt / 0.008)));
    const h = dt / n;
    for (let i = 0; i < n; i += 1) {
      const a = -this.k * (this.v - this.target) - this.c * this.vel;
      this.vel += a * h;
      this.v += this.vel * h;
    }
    return this.v;
  }
}

const LIFT_NAMES = ['book', 'shears', 'pattern', 'spools', 'ticket', 'swatch'];

// Two crisp snips over ~0.6 s: open, snap shut, half open, snap shut.
function snipEnv(t) {
  if (t < 0.16) return ss(t / 0.16);
  if (t < 0.24) return 1 - ss((t - 0.16) / 0.08);
  if (t < 0.46) return 0.6 * ss((t - 0.24) / 0.14);
  if (t < 0.54) return 0.6 * (1 - ss((t - 0.46) / 0.08));
  return 0;
}

const C = (hex) => new THREE.Color(hex);
const MOOD = {
  keyDay: C(0xf3f6fb),
  keyLamp: C(0xffc182),
  keyPosDay: new THREE.Vector3(-6.5, 16, -4.5),
  keyPosLamp: new THREE.Vector3(-3.6, 9.2, -2.6),
  hemiSkyDay: C(0xe8eef5),
  hemiSkyLamp: C(0x4a3a2e),
  hemiGndDay: C(0x23262c),
  hemiGndLamp: C(0x1a1410),
  fillDay: C(0xcfd8e6),
  fillLamp: C(0x6b4a3a),
  rimDay: C(0xe8e2d0),
  rimLamp: C(0xffa25c),
};

export class TailorStage {
  constructor(canvas, { onChange, onOpenDossier, onTick } = {}) {
    this.canvas = canvas;
    this.onChange = onChange || (() => {});
    this.onOpenDossier = onOpenDossier || (() => {});
    this.onTick = onTick || (() => {});
    this.reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.vw = 1;
    this.vh = 1;
    this.aspect = 1;
    this.portrait = false;
    this.layout = propsLayout(false);

    this.poseView = 'desk';
    this.state = {
      view: 'desk',
      swatch: 0,
      lamp: false,
      hover: null,
      time: 0,
    };

    const K = 58;
    const Cd = 15.2;
    this.camPos = new Spring(0, K, Cd);
    this.camPosY = new Spring(17, K, Cd);
    this.camPosZ = new Spring(4, K, Cd);
    this.camTgtX = new Spring(0, K, Cd);
    this.camTgtY = new Spring(0, K, Cd);
    this.camTgtZ = new Spring(0.4, K, Cd);
    this.camUpX = new Spring(0, 60, 16);
    this.camUpY = new Spring(0, 60, 16);
    this.camUpZ = new Spring(-1, 60, 16);
    this.camFov = new Spring(36, 70, 17);

    this.panX = new Spring(0, 105, 21);
    this.panZ = new Spring(0, 105, 21);
    this.parX = new Spring(0, 45, 13);
    this.parZ = new Spring(0, 45, 13);

    this.coverT = new Spring(0, 110, 22);
    this.lampT = new Spring(0, 34, 12.5);
    this.swatchT = Array.from({ length: 6 }, () => new Spring(0, 100, 19));
    this.snipClock = -1;
    this.snipValue = 0;
    this.snipPeak = 0;
    this.snipFreeze = false;

    this.lifts = {};
    LIFT_NAMES.forEach((k) => { this.lifts[k] = new Spring(0, 220, 25); });

    this.dragMode = null;
    this.drag = null;
    this.pointer = { x: 0, y: 0, inside: false };
    this.lastFlipAt = 0;
    this.overlayRect = null;
    this.needsRender = true;
    this.disposed = false;
    this.vel = { x: 0, z: 0 };
    this.frameCount = 0;
  }

  async init() {
    this.renderer = this.makeRenderer(this.canvas);
    this.sceneKit = await buildScene(this.renderer);
    this.scene = this.sceneKit.scene;
    this.hitMeshes = this.sceneKit.hitMeshes;
    this.g = this.sceneKit.group;
    this.m = this.sceneKit.mesh;
    this.light = this.sceneKit.light;

    this.camera = new THREE.PerspectiveCamera(36, 1, 0.5, 140);
    this.camera.up.set(0, 0, -1);

    this.ray = new THREE.Raycaster();
    this.ndc = new THREE.Vector2();
    this.tv = new THREE.Vector3();

    this.resize();
    window.addEventListener('resize', this.onResize);
    window.addEventListener('orientationchange', this.onResize);
    window.addEventListener('keydown', this.onKeyDown);
    this.bindCanvas();

    this.ctxLost = 0;
    this.ctxRestored = 0;
    this.ctxIsLost = false;
    this.canvas.addEventListener('webglcontextlost', this.onContextLost);
    this.canvas.addEventListener('webglcontextrestored', this.onContextRestored);

    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.onMq = (e) => { this.reduced = e.matches; if (this.reduced) this.snapAll(); this.emit(); };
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
  }

  makeRenderer(canvas) {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: true });
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    return renderer;
  }

  onContextLost = (ev) => {
    ev.preventDefault();
    this.ctxIsLost = true;
    this.ctxLost += 1;
  };

  onContextRestored = () => {
    this.ctxIsLost = false;
    this.ctxRestored += 1;
    this.lastTime = performance.now();
    const cev = (window.__ctxEvents = window.__ctxEvents || []);
    cev.push('start');
    if (this.renderer) this.renderer.shadowMap.needsUpdate = true;
    if (this.scene) {
      this.scene.traverse((o) => {
        const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
        mats.forEach((m) => {
          ['map', 'bumpMap', 'roughnessMap', 'normalMap', 'alphaMap', 'emissiveMap'].forEach((k) => {
            if (m[k]) m[k].needsUpdate = true;
          });
          m.needsUpdate = true;
        });
      });
    }
    cev.push('traversed');
    // the PMREM environment lives on the GPU — regenerate it or every metal loses its reflections
    try {
      if (this.scene && this.renderer) {
        const old = this.scene.environment;
        this.scene.environment = buildEnvironment(this.renderer);
        if (old && old.dispose) old.dispose();
        this.scene.environmentIntensity = 1.0;
      }
      cev.push('envOk');
    } catch (e) { cev.push('envFail:' + (e && e.message)); /* keep the scene as-is if the env rebuild fails */ }
    cev.push('end');
    this.frameCount = Math.max(this.frameCount, 1);
    this.needsRender = true;
  };

  onResize = () => {
    this.resize();
    if (this.reduced) this.snapAll();
  };

  resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.vw = w;
    this.vh = h;
    this.aspect = w / h;
    this.portrait = this.aspect < 0.82;
    this.layout = propsLayout(this.portrait);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.shadowMap.needsUpdate = true;
    this.renderer.setSize(w, h, false);
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.camera.aspect = this.aspect;
    this.camera.updateProjectionMatrix();
    this.needsRender = true;
  }

  /* -------------------------------------------------------------- poses */

  fitD(halfW, halfH, fov) {
    const t = Math.tan((fov * DEG) / 2);
    return Math.max(halfH / t, halfW / (t * this.aspect));
  }

  computePose() {
    const s = this.state;
    const portrait = this.portrait;
    const upFlat = new THREE.Vector3(0, 0, -1);

    if (s.view === 'desk') {
      const wideShort = !portrait && this.aspect > 1.9;
      const D = portrait ? LAYOUT.desk.port : wideShort ? { ...LAYOUT.desk.land, halfW: 9.7, halfH: 4.8 } : LAYOUT.desk.land;
      const px = this.panX.v + this.parX.v;
      const pz = this.panZ.v + this.parZ.v;
      const target = new THREE.Vector3(D.cx + px, 0, D.cz + pz);
      const tilt = D.tiltDeg * DEG;
      const yaw = -this.panX.v * 0.03;
      const fov = D.fov;
      const d = this.fitD(D.halfW, D.halfH, fov) * D.margin;
      const dir = new THREE.Vector3(Math.sin(yaw) * Math.cos(tilt), Math.cos(tilt), Math.cos(yaw) * Math.sin(tilt));
      return { pos: target.clone().addScaledVector(dir, d), target, up: upFlat, fov, d };
    }

    const fr = viewFrame(s.view, portrait, {});
    const target = new THREE.Vector3(fr.target.x, fr.target.y, fr.target.z);
    const tilt = fr.tilt * DEG;
    const fov = fr.fov;
    const d = this.fitD(fr.halfW, fr.halfH, fov);
    const dir = new THREE.Vector3(0, Math.cos(tilt), Math.sin(tilt));
    return { pos: target.clone().addScaledVector(dir, d), target, up: upFlat, fov, d };
  }

  /* ------------------------------------------------------- view control */

  emit(force = false) {
    const s = this.state;
    const snap = {
      view: s.view,
      swatch: s.swatch,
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
    const s = this.state;
    if (s.view === view && opts.swatch == null) return;
    s.view = view;
    if (opts.swatch != null) s.swatch = clamp(opts.swatch, 0, 5);
    if (view === 'desk') {
      this.panX.set(0);
      this.panZ.set(0);
      s.swatch = 0;
    }
    if (view !== 'book') s.hover = null;
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
  }

  back() {
    if (this.state.view !== 'desk') this.go('desk');
  }

  nextSwatch(dir) {
    if (this.state.view !== 'book') return;
    const n = clamp(this.state.swatch + dir, 0, 5);
    if (n === this.state.swatch) return;
    this.state.swatch = n;
    this.onTick('cloth');
    if (this.reduced) this.swatchT.forEach((sp, j) => sp.snap(j < n ? 1 : 0));
    this.emit();
  }

  setSwatch(i) {
    if (this.state.view !== 'book') return;
    const n = clamp(i, 0, 5);
    if (n === this.state.swatch) return;
    this.state.swatch = n;
    this.onTick('cloth');
    if (this.reduced) this.swatchT.forEach((sp, j) => sp.snap(j < n ? 1 : 0));
    this.emit();
  }

  openSwatch() {
    if (this.state.view === 'book') this.onOpenDossier(this.state.swatch);
  }

  toggleLamp() {
    this.state.lamp = !this.state.lamp;
    this.onTick('snip');
    if (this.reduced) {
      this.lampT.snap(this.state.lamp ? 1 : 0);
      this.snipClock = -1;
      this.snipValue = 0;
    } else {
      this.snipClock = 0;
      this.snipPeak = 0;
    }
    this.emit();
    return this.state.lamp;
  }

  applyTargets() {
    const s = this.state;
    this.coverT.set(s.view === 'book' ? 1 : 0);
    this.lampT.set(s.lamp ? 1 : 0);
    for (let j = 0; j < 6; j += 1) this.swatchT[j].set(j < s.swatch ? 1 : 0);
    LIFT_NAMES.forEach((k) => this.lifts[k].set(0));
    const h = s.hover;
    if (s.view === 'desk' && h && this.lifts[h]) this.lifts[h].set(1);
    if (s.view === 'book' && h === 'swatch') this.lifts.swatch.set(1);
  }

  snapPose() {
    const pose = this.computePose();
    this.camPos.snap(pose.pos.x); this.camPosY.snap(pose.pos.y); this.camPosZ.snap(pose.pos.z);
    this.camTgtX.snap(pose.target.x); this.camTgtY.snap(pose.target.y); this.camTgtZ.snap(pose.target.z);
    this.camUpX.snap(pose.up.x); this.camUpY.snap(pose.up.y); this.camUpZ.snap(pose.up.z);
    this.camFov.snap(pose.fov);
    this.lastD = pose.d;
    this.poseView = this.state.view;
    this.needsRender = true;
  }

  allSprings() {
    return [
      this.camPos, this.camPosY, this.camPosZ, this.camTgtX, this.camTgtY, this.camTgtZ,
      this.camUpX, this.camUpY, this.camUpZ, this.camFov, this.panX, this.panZ, this.parX, this.parZ,
      this.coverT, this.lampT,
      ...this.swatchT, ...LIFT_NAMES.map((k) => this.lifts[k]),
    ];
  }

  snapTargets() {
    this.applyTargets();
    this.allSprings().forEach((sp) => { if (sp.v !== sp.target) sp.snap(sp.target); });
    this.needsRender = true;
  }

  snapAll() {
    this.applyTargets();
    this.allSprings().forEach((sp) => sp.snap(sp.target));
    this.snapPose();
    this.needsRender = true;
  }

  poseSettled() {
    if (this.poseView !== this.state.view) return false;
    const e = (sp, eps) => Math.abs(sp.v - sp.target) < eps && Math.abs(sp.vel) < eps * 8;
    let ok =
      e(this.camPos, 0.012) && e(this.camPosY, 0.012) && e(this.camPosZ, 0.012) &&
      e(this.camTgtX, 0.015) && e(this.camTgtY, 0.015) && e(this.camTgtZ, 0.015) &&
      e(this.camUpX, 0.006) && e(this.camUpY, 0.006) && e(this.camUpZ, 0.006) && e(this.camFov, 0.06) &&
      e(this.coverT, 0.005) && e(this.lampT, 0.005);
    if (!ok) return false;
    for (let j = 0; j < 6; j += 1) {
      if (!e(this.swatchT[j], 0.005)) return false;
    }
    return this.snipClock < 0;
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

  // screen point of a named prop / swatch (used by the verify harness to click real pixels)
  point(name) {
    const L = this.layout;
    const Bk = LAYOUT.book;
    if (name === 'book') return this.projectPoint(L.book.x, 0.64, L.book.z);
    if (name === 'shears') return this.projectPoint(L.shears.x + 0.45, 0.6, L.shears.z + 0.06);
    if (name === 'pattern') return this.projectPoint(L.pattern.x + 0.05, 0.55, L.pattern.z + 0.1);
    if (name === 'spools') return this.projectPoint(L.spools.x + 0.1, 0.72, L.spools.z - 0.02);
    if (name === 'ticket') return this.projectPoint(L.ticket.x + 0.04, 0.42, L.ticket.z + 0.04);
    if (name === 'swatch') {
      const j = this.state.swatch;
      const piv = this.g.swatchPivots[j];
      this.tv.set(Bk.swW * 0.52, Bk.swT, 0.1);
      piv.localToWorld(this.tv);
      return this.projectPoint(this.tv.x, this.tv.y, this.tv.z);
    }
    return null;
  }

  debug() {
    const s = this.state;
    const ang = this.g && this.g.armA ? this.g.armA.rotation.y / DEG : 0;
    return {
      view: s.view,
      swatch: s.swatch,
      lamp: s.lamp,
      hover: s.hover,
      cover: +this.coverT.v.toFixed(4),
      coverDeg: +(this.coverT.v * LAYOUT.book.openDeg).toFixed(2),
      flips: this.swatchT.map((sp) => +sp.v.toFixed(4)),
      lampT: +this.lampT.v.toFixed(4),
      snip: +this.snipValue.toFixed(4),
      snipPeak: +this.snipPeak.toFixed(4),
      snipClock: +this.snipClock.toFixed(4),
      shearsDeg: +ang.toFixed(2),
      lifts: Object.fromEntries(LIFT_NAMES.map((k) => [k, +this.lifts[k].v.toFixed(3)])),
      cam: [+this.camPos.v.toFixed(3), +this.camPosY.v.toFixed(3), +this.camPosZ.v.toFixed(3)],
      target: [+this.camTgtX.v.toFixed(3), +this.camTgtY.v.toFixed(3), +this.camTgtZ.v.toFixed(3)],
      fov: +this.camFov.v.toFixed(2),
      pan: [+this.panX.v.toFixed(3), +this.panZ.v.toFixed(3)],
      portrait: this.portrait,
      reduced: this.reduced,
      frames: this.frameCount || 0,
      rendered: this.rendered || 0,
      calls: this.renderer ? this.renderer.info.render.calls : 0,
      tris: this.renderer ? this.renderer.info.render.triangles : 0,
      textures: this.renderer ? this.renderer.info.memory.textures : 0,
      overlay: this.overlayRect,
      ctxLost: this.ctxLost || 0,
      ctxRestored: this.ctxRestored || 0,
      ctxIsLost: !!this.ctxIsLost,
      settled: this.poseSettled(),
    };
  }

  /* ------------------------------------------------------------- picking */

  pickAt(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    this.ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    this.ray.setFromCamera(this.ndc, this.camera);
    const hits = this.ray.intersectObjects(this.hitMeshes, false);
    for (let i = 0; i < hits.length; i += 1) {
      const ud = hits[i].object.userData;
      if (ud.view && ud.view !== this.state.view) continue;
      return { kind: ud.hit, index: ud.index };
    }
    return null;
  }

  resolveHover(pick) {
    const s = this.state;
    if (s.view === 'desk') {
      if (!pick) return null;
      if (pick.kind === 'book' || pick.kind === 'shears' || pick.kind === 'pattern' || pick.kind === 'spools' || pick.kind === 'ticket') return pick.kind;
      return null;
    }
    if (s.view === 'book') {
      if (pick && pick.kind === 'swatch' && pick.index === s.swatch) return 'swatch';
      return null;
    }
    return null;
  }

  setHover(h) {
    if (h === this.state.hover) return;
    this.state.hover = h;
    this.applyTargets();
    this.emit();
  }

  handleClick(pick) {
    const s = this.state;
    if (s.view === 'desk') {
      if (!pick) return;
      if (pick.kind === 'book') this.go('book');
      else if (pick.kind === 'shears') this.toggleLamp();
      else if (pick.kind === 'pattern') this.go('process');
      else if (pick.kind === 'spools') this.go('atelier');
      else if (pick.kind === 'ticket') this.go('fitting');
      return;
    }
    if (s.view === 'book') {
      if (!pick || pick.kind !== 'swatch') return;
      if (pick.index === s.swatch) this.openSwatch();
      else if (pick.index < s.swatch) this.setSwatch(pick.index);
    }
  }

  /* -------------------------------------------------------------- input */

  setCursor() {
    const s = this.state;
    let cur = 'default';
    if (s.view === 'desk') cur = this.dragMode === 'pan' ? 'grabbing' : s.hover ? 'pointer' : 'grab';
    else if (s.view === 'book') cur = s.hover ? 'pointer' : 'default';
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
    } else if (s.view === 'book') {
      this.dragMode = 'flip';
      this.drag.flipped = false;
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
        const halfWVis = (this.lastD || 17) * Math.tan(((this.lastFov || 36) * DEG) / 2) * this.aspect;
        const wpp = (halfWVis * 2) / this.vw;
        const limX = this.portrait ? 1.2 : 2.0;
        const limZ = this.portrait ? 2.2 : 1.15;
        const nx = clamp(this.drag.startPanX - dx * wpp, -limX, limX);
        const nz = clamp(this.drag.startPanZ - dy * wpp * 0.85, -limZ, limZ);
        this.vel.x = (nx - this.panX.target) * 0.5 + this.vel.x * 0.5;
        this.vel.z = (nz - this.panZ.target) * 0.5 + this.vel.z * 0.5;
        this.panX.set(nx);
        this.panZ.set(nz);
      } else if (this.dragMode === 'flip') {
        // one flick per gesture: swipe up = next swatch, swipe down = previous
        if (!this.drag.flipped) {
          const ddy = e.clientY - this.drag.y;
          if (ddy <= -40 || ddy >= 40) {
            this.drag.flipped = true;
            this.nextSwatch(ddy < 0 ? 1 : -1);
          }
        }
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
    if (!wasDrag) return;
    const dt = Math.max(1, performance.now() - wasDrag.t);
    const upX = e.clientX, upY = e.clientY;
    if (mode === 'pan') {
      const fling = Math.min(1, dt / 260);
      const limX = this.portrait ? 1.2 : 2.0;
      const limZ = this.portrait ? 2.2 : 1.15;
      this.panX.set(clamp(this.panX.target + this.vel.x * 0.9 * fling, -limX, limX));
      this.panZ.set(clamp(this.panZ.target + this.vel.z * 0.9 * fling, -limZ, limZ));
    }
    if (mode === 'flip' && (wasDrag.flipped || wasDrag.moved >= 8)) {
      this.setHover(null);
      this.setCursor();
      return;
    }
    if (wasDrag.moved < 8 && dt < 700) {
      const pick = this.pickAt(upX, upY);
      if (mode !== 'pan') this.setHover(this.resolveHover(pick));
      this.handleClick(pick);
    }
    if (e.pointerType !== 'touch') {
      const pick = this.pickAt(upX, upY);
      this.setHover(this.resolveHover(pick));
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
    const s = this.state;
    if (s.view === 'book') {
      e.preventDefault();
      const d = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? 320 : 1);
      const now = performance.now();
      if (Math.abs(d) < 3) return;
      if (now - this.lastFlipAt < 220) return;
      const dir = d > 0 ? 1 : -1;
      const next = clamp(s.swatch + dir, 0, 5);
      if (next !== s.swatch) {
        this.lastFlipAt = now;
        this.nextSwatch(dir);
      }
    }
  };

  onKeyDown = (e) => {
    if (e.defaultPrevented) return;
    if (document.querySelector('dialog[open]')) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) return;
    const s = this.state;
    if (e.key === 'Escape') {
      if (s.view !== 'desk') {
        e.preventDefault();
        this.back();
      }
      return;
    }
    if (s.view === 'book') {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        this.nextSwatch(1);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        this.nextSwatch(-1);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.openSwatch();
      }
    }
  };

  /* --------------------------------------------------------------- loop */

  placeOverlayAt(el, a, opts = {}) {
    const corners = [[-a.halfW, -a.halfH], [a.halfW, -a.halfH], [a.halfW, a.halfH], [-a.halfW, a.halfH]];
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const [cx, cz] of corners) {
      this.tv.set(a.x + cx, a.y, a.z + cz).project(this.camera);
      const sx = (this.tv.x * 0.5 + 0.5) * this.vw;
      const sy = (-this.tv.y * 0.5 + 0.5) * this.vh;
      if (sx < minX) minX = sx;
      if (sx > maxX) maxX = sx;
      if (sy < minY) minY = sy;
      if (sy > maxY) maxY = sy;
    }
    const inset = opts.inset || 0;
    let left = minX + inset;
    let top = minY + inset;
    let w = maxX - minX - inset * 2;
    let h = maxY - minY - inset * 2;
    if (!isFinite(w) || w <= 0 || h <= 0) return;
    const minW = Math.max(this.vw * (opts.minWf || 0), opts.minWpx || 0);
    if (w < minW) {
      const cx = left + w / 2;
      const cy = top + h / 2;
      const ratio = w / h;
      w = minW;
      h = Math.max(h, w / ratio);
      left = cx - w / 2;
      top = cy - h / 2;
    }
    if (opts.minHf) {
      const minH = this.vh * opts.minHf;
      if (h < minH) {
        const cx = left + w / 2;
        const cy = top + h / 2;
        const ratio = w / h;
        h = minH;
        w = Math.max(w, h * ratio);
        left = cx - w / 2;
        top = cy - h / 2;
      }
    }
    const compact = this.vw < 700;
    const short = this.vh < 560;
    const padX = compact ? 8 : 12;
    const padTop = compact ? 58 : 60;
    const padBottom = short ? 12 : compact ? 62 : 66;
    if (w > this.vw - padX * 2) w = this.vw - padX * 2;
    if (h > this.vh - padTop - padBottom) h = this.vh - padTop - padBottom;
    left = clamp(left, padX, Math.max(padX, this.vw - w - padX));
    top = clamp(top, padTop, Math.max(padTop, this.vh - h - padBottom));
    el.style.left = `${left.toFixed(1)}px`;
    el.style.top = `${top.toFixed(1)}px`;
    el.style.width = `${w.toFixed(1)}px`;
    el.style.height = `${h.toFixed(1)}px`;
    if (el.dataset.placed !== '1') el.dataset.placed = '1';
    this.overlayRect = { view: this.state.view, x: +left.toFixed(1), y: +top.toFixed(1), w: +w.toFixed(1), h: +h.toFixed(1) };
  }

  attachOverlays(els) {
    this.overlay = { process: els.process || null, atelier: els.atelier || null, fitting: els.fitting || null };
  }

  loop(now) {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.loop);
    const dt = clamp((now - this.lastTime) / 1000, 0.001, 0.25);
    this.lastTime = now;
    this.frameCount += 1;
    const t = (this.state.time += dt);
    const s = this.state;
    const reduced = this.reduced;
    this.applyTargets();
    if (reduced) this.snapTargets();

    if (!reduced) {
      this.panX.step(dt); this.panZ.step(dt);
      this.parX.step(dt); this.parZ.step(dt);
      this.coverT.step(dt);
      this.lampT.step(dt);
      for (let j = 0; j < 6; j += 1) this.swatchT[j].step(dt);
      LIFT_NAMES.forEach((k) => this.lifts[k].step(dt));
    }

    // camera
    if (reduced) this.snapPose();
    const pose = this.computePose();
    this.camPos.set(pose.pos.x); this.camPosY.set(pose.pos.y); this.camPosZ.set(pose.pos.z);
    this.camTgtX.set(pose.target.x); this.camTgtY.set(pose.target.y); this.camTgtZ.set(pose.target.z);
    this.camUpX.set(pose.up.x); this.camUpY.set(pose.up.y); this.camUpZ.set(pose.up.z);
    this.camFov.set(pose.fov);
    if (!reduced) {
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
    this.poseView = s.view;

    // ------- layout + choreography -------
    const L = this.layout;
    const Bk = LAYOUT.book;
    const Sh = LAYOUT.shears;
    const g = this.g;
    const lift = this.lifts;

    g.bookGroup.position.set(L.book.x, 0.05 * lift.book.v, L.book.z);
    g.bookGroup.rotation.y = L.book.yaw;

    // cover hinges open around the spine (lands flat on the table to the left)
    const cov = clamp(this.coverT.v, 0, 1.004);
    g.coverPivot.rotation.z = cov * Math.PI;
    g.coverPivot.position.y = lerp(0.485, 0.085, ss(clamp(cov, 0, 1)));

    // swatch pages turn over the spine
    for (let j = 0; j < 6; j += 1) {
      const piv = g.swatchPivots[j];
      const ft = clamp(this.swatchT[j].v, 0, 1.06);
      const active = j === s.swatch;
      piv.rotation.z = ft * Math.PI;
      piv.rotation.x = 0;
      const yStack = Bk.stackY0 + (5 - j) * Bk.stackStep;
      const yPile = Bk.pileY0 + j * Bk.pileStep;
      const arc = Math.sin(Math.PI * clamp(ft, 0, 1)) * 0.26;
      piv.position.y = Math.max(lerp(yStack, yPile, ss(ft)) + arc, 0.07) + (active ? lift.swatch.v * 0.03 : 0);
      piv.position.z = Bk.hingeZ + lerp((j - 2.5) * 0.012, (j - 2.5) * 0.03, ss(ft));
      piv.position.x = Bk.hingeX;
      piv.rotation.y = lerp((j - 2.5) * 0.004, (j - 2.5) * -0.016, ss(ft));
    }

    // shears sit + snip
    g.shearsGroup.position.set(L.shears.x, 0.04 * lift.shears.v, L.shears.z);
    g.shearsGroup.rotation.y = L.shears.yaw;
    let snip = 0;
    if (!reduced && this.snipClock >= 0) {
      if (!this.snipFreeze) this.snipClock += Math.min(dt, 0.05);
      snip = snipEnv(this.snipClock);
      if (snip > this.snipPeak) this.snipPeak = snip;
      if (this.snipClock > 0.6) { this.snipClock = -1; snip = 0; }
    }
    this.snipValue = snip;
    const ang = snip * Sh.openDeg * DEG;
    g.armA.rotation.y = ang;
    g.armB.rotation.y = -ang;
    const hopWin = this.snipClock >= 0 && this.snipClock > 0.2 && this.snipClock < 0.48
      ? Math.sin(Math.PI * ((this.snipClock - 0.2) / 0.28)) * 0.09
      : 0;
    g.chalkGroup.position.y = hopWin;
    g.chalkGroup.rotation.z = hopWin * 0.6;

    // pattern card
    g.patternGroup.position.set(L.pattern.x, 0.04 * lift.pattern.v, L.pattern.z);
    g.patternGroup.rotation.y = L.pattern.yaw;

    // spool tray
    g.spoolsGroup.position.set(L.spools.x, 0.04 * lift.spools.v, L.spools.z);
    g.spoolsGroup.rotation.y = L.spools.yaw;

    // ticket
    g.ticketGroup.position.set(L.ticket.x, 0.04 * lift.ticket.v, L.ticket.z);
    g.ticketGroup.rotation.y = L.ticket.yaw;

    // decor follows the active layout
    g.yardGroup.position.set(L.yard.x, 0, L.yard.z);
    g.yardGroup.rotation.y = L.yard.yaw;
    g.remnantGroup.position.set(L.remnant.x, 0, L.remnant.z);
    g.remnantGroup.rotation.y = L.remnant.yaw;
    g.pincushionGroup.position.set(L.pincushion.x, 0, L.pincushion.z);
    g.buttonsGroup.position.set(L.buttons.x, 0, L.buttons.z);
    g.decalL.position.set(L.decalL.x, 0.012, L.decalL.z);
    g.decalL.rotation.y = L.decalL.rot;
    if (L.decalR) {
      g.decalR.visible = true;
      g.decalR.position.set(L.decalR.x, 0.012, L.decalR.z);
      g.decalR.rotation.y = L.decalR.rot;
    } else {
      g.decalR.visible = false;
    }

    // Showroom Daylight ↔ Evening Fitting Lamp
    const lv = clamp(this.lampT.v, 0, 1.05);
    const lm = ss(clamp(lv, 0, 1));
    const li = this.light;
    li.key.color.lerpColors(MOOD.keyDay, MOOD.keyLamp, lm);
    li.key.intensity = lerp(2.35, 2.9, lv);
    li.key.position.lerpVectors(MOOD.keyPosDay, MOOD.keyPosLamp, lm);
    li.hemi.color.lerpColors(MOOD.hemiSkyDay, MOOD.hemiSkyLamp, lm);
    li.hemi.groundColor.lerpColors(MOOD.hemiGndDay, MOOD.hemiGndLamp, lm);
    li.hemi.intensity = lerp(0.95, 0.34, lv);
    li.fill.color.lerpColors(MOOD.fillDay, MOOD.fillLamp, lm);
    li.fill.intensity = lerp(0.42, 0.22, lv);
    li.rim.color.lerpColors(MOOD.rimDay, MOOD.rimLamp, lm);
    li.rim.intensity = lerp(0.32, 0.62, lv);
    li.glow.intensity = Math.max(0, 46 * lv);
    li.glow.position.set(L.shears.x + 0.4, 3.4, L.shears.z + 0.8);
    this.scene.environmentIntensity = lerp(1.0, 0.42, lm);
    this.renderer.toneMappingExposure = lerp(1.08, 1.0, lm);

    // overlays anchored to their prop
    if (this.overlay) {
      const ready = this.poseSettled() || reduced;
      const v = s.view;
      if (ready && (v === 'process' || v === 'atelier' || v === 'fitting')) {
        const fr = viewFrame(v, this.portrait, {});
        const el = this.overlay[v];
        const minWpx = this.vh < 560 && this.vw >= 600 ? 600 : 0;
        if (el) this.placeOverlayAt(el, fr.anchor, { inset: 0, minWf: fr.minWf, minHf: fr.minHf, minWpx });
      } else if (v === 'desk' || v === 'book') {
        this.overlayRect = null;
      }
    }

    // render-on-demand: only draw when a spring is still travelling or something changed
    const chk = (sp) => Math.abs(sp.v - sp.target) > 0.0005 || Math.abs(sp.vel) > 0.002;
    let moving = chk(this.coverT) || chk(this.lampT) || this.snipClock >= 0;
    if (!moving) {
      for (let j = 0; j < 6; j += 1) if (chk(this.swatchT[j])) { moving = true; break; }
    }
    if (!moving) {
      for (let i = 0; i < LIFT_NAMES.length; i += 1) if (chk(this.lifts[LIFT_NAMES[i]])) { moving = true; break; }
    }
    const camMoving = chk(this.camPos) || chk(this.camPosY) || chk(this.camPosZ) || chk(this.camTgtX) || chk(this.camTgtY) || chk(this.camTgtZ) ||
      chk(this.camUpX) || chk(this.camUpY) || chk(this.camUpZ) || chk(this.camFov) || chk(this.panX) || chk(this.panZ) || chk(this.parX) || chk(this.parZ);
    if (moving || this.frameCount < 3) this.renderer.shadowMap.needsUpdate = true;
    if (moving || camMoving || this.needsRender || this.frameCount < 3) {
      this.renderer.render(this.scene, this.camera);
      this.needsRender = false;
      this.rendered = (this.rendered || 0) + 1;
    }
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
