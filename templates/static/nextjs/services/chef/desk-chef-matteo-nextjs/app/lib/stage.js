// CounterStage — owns the renderer, camera springs, picking, camera views and every
// piece of object choreography (tin lid hinge, card flips, timer twist, cover swing,
// knife-roll unroll, Prep ↔ Service light mood, hover lifts).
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

const LIFT_NAMES = ['tin', 'moka', 'timer', 'journal', 'knife', 'card'];

const C = (hex) => new THREE.Color(hex);
const MOOD = {
  keyPrep: C(0xfff6e8),
  keySrv: C(0xffa76a),
  keyPosPrep: new THREE.Vector3(-7, 16, -5.5),
  keyPosSrv: new THREE.Vector3(6.5, 11, -4.5),
  hemiSkyPrep: C(0xe4eee7),
  hemiSkySrv: C(0x7a5138),
  hemiGndPrep: C(0x2c3731),
  hemiGndSrv: C(0x1e1613),
  fillPrep: C(0xcfe0d6),
  fillSrv: C(0xd08a5c),
  rimPrep: C(0xf2e6d0),
  rimSrv: C(0xff8a50),
};

export class CounterStage {
  constructor(canvas, { onChange, onOpenRecipe, onTick } = {}) {
    this.canvas = canvas;
    this.onChange = onChange || (() => {});
    this.onOpenRecipe = onOpenRecipe || (() => {});
    this.onTick = onTick || (() => {});
    this.reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.vw = 1;
    this.vh = 1;
    this.aspect = 1;
    this.portrait = false;
    this.layout = propsLayout(false);

    this.state = {
      view: 'desk',
      card: 0,
      service: false,
      page: 0,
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

    this.lidT = new Spring(0, 95, 17.5);
    this.coverT = new Spring(0, 110, 22);
    this.unrollT = new Spring(0, 80, 18);
    this.serviceT = new Spring(0, 34, 12.5);
    this.knobT = new Spring(0, 60, 11);
    this.cardT = Array.from({ length: 6 }, () => new Spring(0, 105, 19));

    this.lifts = {};
    LIFT_NAMES.forEach((k) => { this.lifts[k] = new Spring(0, 220, 25); });

    this.dragMode = null;
    this.drag = null;
    this.pointer = { x: 0, y: 0, inside: false };
    this.lastFlipAt = 0;
    this.lastPageAt = 0;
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

    this.camera = new THREE.PerspectiveCamera(36, 1, 0.1, 140);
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
    renderer.toneMappingExposure = 1.06;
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
    // the PMREM environment lives on the GPU — regenerate it or every surface loses its
    // sky-fill light and the counter comes back a third darker
    try {
      if (this.scene && this.renderer) {
        const old = this.scene.environment;
        this.scene.environment = buildEnvironment(this.renderer);
        if (old && old.dispose) old.dispose();
        this.scene.environmentIntensity = 0.95;
      }
    } catch (e) { /* keep the scene as-is if the env rebuild fails */ }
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
    if (this.state.page > 0 && !this.portrait) this.state.page = 0;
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

    const fr = viewFrame(s.view, portrait, { page: s.page });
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
      card: s.card,
      service: s.service,
      page: s.page,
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
    if (s.view === view && opts.page == null && opts.card == null) return;
    s.view = view;
    if (opts.page != null) s.page = opts.page;
    if (opts.card != null) s.card = clamp(opts.card, 0, 5);
    if (view === 'journal') s.page = this.portrait ? (opts.page != null ? opts.page : 0) : 0;
    if (view === 'desk') {
      this.panX.set(0);
      this.panZ.set(0);
      s.card = 0;
      s.page = 0;
    }
    if (view !== 'tin') s.hover = null;
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
  }

  back() {
    if (this.state.view !== 'desk') this.go('desk');
  }

  nextCard(dir) {
    if (this.state.view !== 'tin') return;
    const n = clamp(this.state.card + dir, 0, 5);
    if (n === this.state.card) return;
    this.state.card = n;
    this.onTick('card');
    if (this.reduced) { this.cardT.forEach((sp, j) => sp.snap(j < n ? 1 : 0)); }
    this.emit();
  }

  setCard(i) {
    if (this.state.view !== 'tin') return;
    const n = clamp(i, 0, 5);
    if (n === this.state.card) return;
    this.state.card = n;
    this.onTick('card');
    if (this.reduced) this.cardT.forEach((sp, j) => sp.snap(j < n ? 1 : 0));
    this.emit();
  }

  openCard() {
    if (this.state.view === 'tin') this.onOpenRecipe(this.state.card);
  }

  toggleService() {
    this.state.service = !this.state.service;
    this.onTick('timer');
    if (this.reduced) { this.serviceT.snap(this.state.service ? 1 : 0); this.knobT.snap(this.state.service ? 1 : 0); }
    this.emit();
    return this.state.service;
  }

  setPage(p) {
    if (this.state.view !== 'journal') return;
    const n = this.portrait ? clamp(p, 0, 1) : 0;
    if (n === this.state.page) return;
    this.state.page = n;
    this.onTick('page');
    if (this.reduced) this.snapPose();
    this.emit();
  }

  applyTargets() {
    const s = this.state;
    this.lidT.set(s.view === 'tin' ? 1 : 0);
    this.coverT.set(s.view === 'journal' ? 1 : 0);
    this.unrollT.set(s.view === 'reserve' ? 1 : 0);
    this.serviceT.set(s.service ? 1 : 0);
    this.knobT.set(s.service ? 1 : 0);
    for (let j = 0; j < 6; j += 1) this.cardT[j].set(j < s.card ? 1 : 0);
    LIFT_NAMES.forEach((k) => this.lifts[k].set(0));
    const h = s.hover;
    if (s.view === 'desk' && h && this.lifts[h]) this.lifts[h].set(1);
    if (s.view === 'tin' && h === 'card') this.lifts.card.set(1);
  }

  snapPose() {
    const pose = this.computePose();
    this.camPos.snap(pose.pos.x); this.camPosY.snap(pose.pos.y); this.camPosZ.snap(pose.pos.z);
    this.camTgtX.snap(pose.target.x); this.camTgtY.snap(pose.target.y); this.camTgtZ.snap(pose.target.z);
    this.camUpX.snap(pose.up.x); this.camUpY.snap(pose.up.y); this.camUpZ.snap(pose.up.z);
    this.camFov.snap(pose.fov);
    this.lastD = pose.d;
    this.needsRender = true;
  }

  snapTargets() {
    this.applyTargets();
    [
      this.camPos, this.camPosY, this.camPosZ, this.camTgtX, this.camTgtY, this.camTgtZ,
      this.camUpX, this.camUpY, this.camUpZ, this.camFov, this.panX, this.panZ, this.parX, this.parZ,
      this.lidT, this.coverT, this.unrollT, this.serviceT, this.knobT,
      ...this.cardT, ...LIFT_NAMES.map((k) => this.lifts[k]),
    ].forEach((sp) => { if (sp.v !== sp.target) sp.snap(sp.target); });
    this.needsRender = true;
  }

  snapAll() {
    this.applyTargets();
    [
      this.camPos, this.camPosY, this.camPosZ, this.camTgtX, this.camTgtY, this.camTgtZ,
      this.camUpX, this.camUpY, this.camUpZ, this.camFov, this.panX, this.panZ, this.parX, this.parZ,
      this.lidT, this.coverT, this.unrollT, this.serviceT, this.knobT,
      ...this.cardT, ...LIFT_NAMES.map((k) => this.lifts[k]),
    ].forEach((sp) => sp.snap(sp.target));
    this.snapPose();
    this.needsRender = true;
  }

  poseSettled() {
    const e = (sp, eps) => Math.abs(sp.v - sp.target) < eps && Math.abs(sp.vel) < eps * 8;
    let ok =
      e(this.camPos, 0.012) && e(this.camPosY, 0.012) && e(this.camPosZ, 0.012) &&
      e(this.camTgtX, 0.012) && e(this.camTgtY, 0.012) && e(this.camTgtZ, 0.012) &&
      e(this.camUpX, 0.005) && e(this.camUpY, 0.005) && e(this.camUpZ, 0.005) && e(this.camFov, 0.05) &&
      e(this.lidT, 0.004) && e(this.coverT, 0.004) && e(this.unrollT, 0.004) &&
      e(this.serviceT, 0.004) && e(this.knobT, 0.004);
    if (!ok) return false;
    for (let j = 0; j < 6; j += 1) {
      if (!e(this.cardT[j], 0.004)) return false;
    }
    return true;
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

  // screen point of a named prop / card (used by the verify harness to click real pixels)
  point(name) {
    const L = this.layout;
    const T = LAYOUT.tin;
    const bt = LAYOUT.board.t;
    if (name === 'tin') return this.projectPoint(L.tin.x, bt + 1.18, L.tin.z);
    if (name === 'moka') return this.projectPoint(L.moka.x + 0.02, 0.7, L.moka.z + 0.1);
    if (name === 'timer') return this.projectPoint(L.timer.x, 0.85, L.timer.z);
    if (name === 'journal') return this.projectPoint(L.journal.x, 0.2, L.journal.z);
    if (name === 'knife') return this.projectPoint(L.knife.x, 0.56, L.knife.z + 0.28);
    if (name && name.startsWith('card')) {
      const i = parseInt(name.slice(4), 10) || 0;
      const piv = this.g.cardPivots[i];
      this.tv.set(0, T.cardH / 2, 0);
      piv.localToWorld(this.tv);
      return this.projectPoint(this.tv.x, this.tv.y, this.tv.z);
    }
    if (name && name.startsWith('flipcard')) {
      const i = parseInt(name.slice(8), 10) || 0;
      const piv = this.g.cardPivots[i];
      this.tv.set(0, T.cardH / 2, 0);
      piv.localToWorld(this.tv);
      return this.projectPoint(this.tv.x, this.tv.y, this.tv.z);
    }
    return null;
  }

  debug() {
    const s = this.state;
    return {
      view: s.view,
      card: s.card,
      service: s.service,
      page: s.page,
      hover: s.hover,
      lid: +this.lidT.v.toFixed(4),
      lidDeg: +(this.lidT.v * LAYOUT.tin.openDeg).toFixed(2),
      flips: this.cardT.map((sp) => +sp.v.toFixed(4)),
      cover: +this.coverT.v.toFixed(4),
      unroll: +this.unrollT.v.toFixed(4),
      knob: +this.knobT.v.toFixed(4),
      serviceT: +this.serviceT.v.toFixed(4),
      cardLift: +this.lifts.card.v.toFixed(4),
      lifts: { tin: +this.lifts.tin.v.toFixed(3), moka: +this.lifts.moka.v.toFixed(3), timer: +this.lifts.timer.v.toFixed(3), journal: +this.lifts.journal.v.toFixed(3), knife: +this.lifts.knife.v.toFixed(3), card: +this.lifts.card.v.toFixed(3) },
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
      if (pick.kind === 'tin' || pick.kind === 'moka' || pick.kind === 'timer' || pick.kind === 'journal' || pick.kind === 'knife') return pick.kind;
      return null;
    }
    if (s.view === 'tin') {
      if (pick && pick.kind === 'card' && pick.index === s.card) return 'card';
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

  handleClick(pick, clientX) {
    const s = this.state;
    if (s.view === 'desk') {
      if (!pick) return;
      if (pick.kind === 'tin') this.go('tin');
      else if (pick.kind === 'moka') this.go('moka');
      else if (pick.kind === 'timer') this.toggleService();
      else if (pick.kind === 'journal') this.go('journal', { page: 0 });
      else if (pick.kind === 'knife') this.go('reserve');
      return;
    }
    if (s.view === 'tin') {
      if (!pick || pick.kind !== 'card') return;
      if (pick.index === s.card) this.openCard();
      else if (pick.index < s.card) this.setCard(pick.index);
      return;
    }
    if (s.view === 'journal' && this.portrait) {
      const half = clientX != null && clientX > this.vw * 0.5 ? 1 : 0;
      this.setPage(half);
    }
  }

  /* -------------------------------------------------------------- input */

  setCursor() {
    const s = this.state;
    let cur = 'default';
    if (s.view === 'desk') cur = this.dragMode === 'pan' ? 'grabbing' : s.hover ? 'pointer' : 'grab';
    else if (s.view === 'tin') cur = s.hover ? 'pointer' : 'default';
    else if (s.view === 'journal') cur = this.portrait ? 'pointer' : 'default';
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
    } else if (s.view === 'journal' && this.portrait) {
      this.dragMode = 'page';
    } else if (s.view === 'tin') {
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
      }
      else if (this.dragMode === 'flip') {
        // one flick per gesture: swipe up = next card, swipe down = previous card
        if (!this.drag.flipped) {
          const dy = e.clientY - this.drag.y;
          if (dy <= -40 || dy >= 40) {
            this.drag.flipped = true;
            this.nextCard(dy < 0 ? 1 : -1);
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
    if (mode === 'page') {
      const dy = upY - wasDrag.y;
      if (dy < -40) this.setPage(1);
      else if (dy > 40) this.setPage(0);
      return;
    }
    if (mode === 'flip' && (wasDrag.flipped || wasDrag.moved >= 8)) {
      this.setHover(null);
      this.setCursor();
      return;
    }
    if (wasDrag.moved < 8 && dt < 700) {
      const pick = this.pickAt(upX, upY);
      if (mode !== 'pan') this.setHover(this.resolveHover(pick));
      this.handleClick(pick, upX);
    }
    if (this.state.view === 'desk' && e.pointerType !== 'touch') {
      const pick = this.pickAt(upX, upY);
      this.setHover(this.resolveHover(pick));
    } else if (this.state.view === 'tin' && e.pointerType !== 'touch') {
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
    if (s.view === 'tin') {
      e.preventDefault();
      const d = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? 320 : 1);
      const now = performance.now();
      if (Math.abs(d) < 3) return;
      if (now - this.lastFlipAt < 200) return;
      const dir = d > 0 ? 1 : -1;
      const next = clamp(s.card + dir, 0, 5);
      if (next !== s.card) {
        this.lastFlipAt = now;
        this.nextCard(dir);
      }
    } else if (s.view === 'journal') {
      if (this.portrait) {
        e.preventDefault();
        const now = performance.now();
        const d = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? 320 : 1);
        if (Math.abs(d) < 4 || now - this.lastPageAt < 260) return;
        this.lastPageAt = now;
        this.setPage(s.page + (d > 0 ? 1 : -1));
      } else if (e.deltaY < -12) {
        e.preventDefault();
        this.back();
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
    if (s.view === 'tin') {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        this.nextCard(1);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        this.nextCard(-1);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.openCard();
      }
    } else if (s.view === 'journal') {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        this.setPage(s.page + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        this.setPage(s.page - 1);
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
    this.overlay = { moka: els.moka || null, reserve: els.reserve || null };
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
      this.lidT.step(dt);
      this.coverT.step(dt);
      this.unrollT.step(dt);
      this.serviceT.step(dt);
      this.knobT.step(dt);
      for (let j = 0; j < 6; j += 1) this.cardT[j].step(dt);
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

    // ------- layout + choreography -------
    const L = this.layout;
    const T = LAYOUT.tin;
    const B = LAYOUT.board;
    const J = LAYOUT.journal;
    const Kn = LAYOUT.knife;
    const g = this.g;
    const lift = this.lifts;
    const bt = B.t;

    g.boardGroup.position.set(L.tin.x, 0, L.tin.z + B.dz);
    g.tinGroup.position.set(L.tin.x, bt + 0.045 * lift.tin.v, L.tin.z);
    g.tinGroup.rotation.y = L.tin.yaw;

    // lid hinge
    g.lidPivot.rotation.x = -this.lidT.v * T.openDeg * DEG;

    // cards: stack → active (tilted 5°) → flipped face-down pile in front
    for (let j = 0; j < 6; j += 1) {
      const piv = g.cardPivots[j];
      const ft = clamp(this.cardT[j].v, 0, 1.08);
      const active = j === s.card;
      const tilt = active ? T.activeTiltDeg * (1 - ss(clamp(ft, 0, 1))) : 0;
      piv.rotation.x = lerp(-90, 88, ft) * DEG + tilt * DEG;
      const yStack = T.stackY0 + (5 - j) * T.stackStep;
      const yPile = bt + 0.03 + j * T.pileStep;
      const arc = Math.sin(Math.PI * clamp(ft, 0, 1)) * 0.24;
      piv.position.y = lerp(yStack, yPile, ss(ft)) + arc + (active ? lift.card.v * 0.035 : 0);
      const jitY = ((j % 2 ? 1 : -1) * 0.024) + (j - 2.5) * 0.005;
      const jitX = (j - 2.5) * 0.05 * (j % 2 ? 1 : -1) * 0.7;
      piv.position.x = lerp((j - 2.5) * 0.012, jitX, ss(ft));
      piv.position.z = T.hingeZ + lerp(0, (j + 0.4) * 0.055, ss(ft));
      piv.rotation.y = lerp((j - 2.5) * 0.006, jitY, ss(ft));
    }

    // moka + cup
    g.mokaGroup.position.set(L.moka.x, 0.045 * lift.moka.v, L.moka.z);
    g.mokaGroup.rotation.y = L.moka.yaw;

    // timer + knob twist + Prep ↔ Service light mood
    g.timerGroup.position.set(L.timer.x, 0.045 * lift.timer.v, L.timer.z);
    g.timerGroup.rotation.y = L.timer.yaw;
    const knobAngle = lerp(-38, 38, this.knobT.v);
    g.knobGroup.rotation.y = -knobAngle * DEG;
    const sv = clamp(this.serviceT.v, 0, 1.05);
    const sm = ss(clamp(sv, 0, 1));
    const li = this.light;
    li.key.color.lerpColors(MOOD.keyPrep, MOOD.keySrv, sm);
    li.key.intensity = lerp(2.4, 2.75, sv);
    li.key.position.lerpVectors(MOOD.keyPosPrep, MOOD.keyPosSrv, sm);
    li.hemi.color.lerpColors(MOOD.hemiSkyPrep, MOOD.hemiSkySrv, sm);
    li.hemi.groundColor.lerpColors(MOOD.hemiGndPrep, MOOD.hemiGndSrv, sm);
    li.hemi.intensity = lerp(0.92, 0.52, sv);
    li.fill.color.lerpColors(MOOD.fillPrep, MOOD.fillSrv, sm);
    li.fill.intensity = lerp(0.42, 0.36, sv);
    li.rim.color.lerpColors(MOOD.rimPrep, MOOD.rimSrv, sm);
    li.rim.intensity = lerp(0.3, 0.52, sv);
    li.glow.intensity = Math.max(0, 34 * sv);
    li.glow.position.set(L.timer.x, 3.4, L.timer.z);
    this.scene.environmentIntensity = lerp(0.95, 0.5, sm);
    this.renderer.toneMappingExposure = lerp(1.06, 0.99, sm);
    this.m.pointer.material.emissiveIntensity = lerp(0.4, 1.0, sm);

    // journal cover swing (lands on the desk as it opens)
    g.journalGroup.position.set(L.journal.x, 0.05 * lift.journal.v, L.journal.z);
    g.journalGroup.rotation.y = L.journal.yaw;
    const cov = clamp(this.coverT.v, 0, 1.004);
    g.coverPivot.rotation.z = cov * Math.PI;
    g.coverPivot.position.y = lerp(0.185, 0.052, ss(clamp(cov, 0, 1)));

    // knife roll unrolls into the mat
    g.knifeGroup.position.set(L.knife.x, 0.03 * lift.knife.v, L.knife.z);
    g.knifeGroup.rotation.y = L.knife.yaw;
    const u = ss(clamp(this.unrollT.v, 0, 1));
    const rs = lerp(1, 0.42, u);
    g.rollGroup.scale.set(1, rs, rs);
    g.rollGroup.position.set(0, Kn.rollR * rs, lerp(0.28, -1.25 + 0.24, u));
    g.rollGroup.visible = u < 0.992;
    g.matMesh.visible = u > 0.012;
    g.matMesh.scale.z = Math.max(0.035, u);
    g.ticketMesh.position.set(0.12, 0.012 + 0.03 * lift.knife.v, 1.38);

    // decor follows the active layout
    g.towelGroup.position.set(L.towel.x, 0, L.towel.z);
    g.towelGroup.rotation.y = L.towel.yaw;
    g.jarGroup.position.set(L.jar.x, 0, L.jar.z);
    g.saltGroup.position.set(L.salt.x, 0, L.salt.z);
    g.sprigGroup.position.set(L.sprig.x, 0.02, L.sprig.z);
    g.sprigGroup.rotation.y = L.sprig.rot;
    g.spoon.position.set(L.spoon.x, 0.055, L.spoon.z);
    g.spoon.rotation.y = L.spoon.rot;
    g.citrusGroup.position.set(L.citrus.x, 0, L.citrus.z);

    // overlays anchored to the counter
    if (this.overlay) {
      const ready = this.poseSettled() || reduced;
      if (ready && (s.view === 'moka' || s.view === 'reserve')) {
        const fr = viewFrame(s.view, this.portrait, {});
        const el = this.overlay[s.view];
        const minWpx = this.vh < 560 && this.vw >= 600 ? 600 : 0;
        if (el) this.placeOverlayAt(el, fr.anchor, { inset: 0, minWf: fr.minWf, minHf: fr.minHf, minWpx });
      } else if (s.view !== 'moka' && s.view !== 'reserve') {
        this.overlayRect = null;
      }
    }

    // render-on-demand: only draw when a spring is still travelling or something changed.
    // Keeps the counter silent and cool at rest (and lets the page stay responsive).
    const chk = (sp) => Math.abs(sp.v - sp.target) > 0.0005 || Math.abs(sp.vel) > 0.002;
    let moving = chk(this.lidT) || chk(this.coverT) || chk(this.unrollT) || chk(this.serviceT) || chk(this.knobT);
    if (!moving) {
      for (let j = 0; j < 6; j += 1) if (chk(this.cardT[j])) { moving = true; break; }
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
