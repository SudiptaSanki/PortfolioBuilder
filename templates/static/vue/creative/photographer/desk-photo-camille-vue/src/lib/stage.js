// DeskStage — owns the renderer, the spring camera, raycasting, all object choreography
// (light-table modes, slide loupe, shutter blades, book slide + cover, hover lifts) and
// the DOM overlay placement for the open contact-sheet book.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { LAYOUT, propsLayout, slideLocal, slideWorld, spreadWorld } from './layout.js';
import { buildScene, buildNegRibbon } from './scene.js';
import { buildTextures } from './textures.js';
import { createLoupePainter, clampLoupe } from './loupe.js';
import { SLIDES, CONTACT_PRINT } from '../data/portfolio.js';
import { loadImage, clamp, lerp, ss } from './util.js';

const DEG = Math.PI / 180;
const TBL = LAYOUT.table;
const L = LAYOUT;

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
    const n = Math.min(48, Math.max(2, Math.ceil(dt / 0.008)));
    const h = dt / n;
    for (let i = 0; i < n; i += 1) {
      const a = -this.k * (this.v - this.target) - this.c * this.vel;
      this.vel += a * h;
      this.v += this.vel * h;
    }
    return this.v;
  }
}

const SLIDE_KEYS = ['slide0', 'slide1', 'slide2', 'slide3', 'slide4', 'slide5', 'slide6', 'slide7'];
const LIFTS = [...SLIDE_KEYS, 'camera', 'book', 'power', 'bookings'];

// palette anchors (linear-space Color objects reused every frame)
const COL = {
  white: new THREE.Color(0xffffff),
  glassOn: new THREE.Color(0xf0f4f8),
  glassSafe: new THREE.Color(0xd9383a),
  glassBaseOn: new THREE.Color(0xffffff),
  glassBaseSafe: new THREE.Color(0x5a2226),
  glowOn: new THREE.Color(0xdce9fb),
  glowSafe: new THREE.Color(0xff4438),
  lampOn: new THREE.Color(0xeaf2ff),
  lampSafe: new THREE.Color(0xff3b33),
  hemiOn: new THREE.Color(0xdde7f4),
  hemiSafe: new THREE.Color(0xff9188),
  groundOn: new THREE.Color(0x121418),
  groundSafe: new THREE.Color(0x2c0d10),
  keyOn: new THREE.Color(0xf2f6ff),
  keySafe: new THREE.Color(0xff7f72),
  slideOn: new THREE.Color(0xffffff),
  slideSafe: new THREE.Color(0xff5a52),
  slideBaseSafe: new THREE.Color(0x8d8f96),
  amber: new THREE.Color(0xf29f05),
  amberLed: new THREE.Color(0xffb340),
  crimson: new THREE.Color(0xd9383a),
  crimsonLed: new THREE.Color(0xff4a40),
  ledSafe: new THREE.Color(0xff4a40),
};

export class DeskStage {
  constructor(canvas, { onChange } = {}) {
    this.canvas = canvas;
    this.onChange = onChange || (() => {});
    this.onOpenSlide = null;
    this.onShutter = null;
    this.onToast = null;
    this.onLight = null;

    this.reduced = typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;
    this.vw = 1;
    this.vh = 1;
    this.aspect = 1;
    this.portrait = false;
    this.layout = propsLayout(false);

    this.state = {
      view: 'desk',
      light: 'on',
      slideIndex: 2,
      hover: null,
      overlayReady: false,
      reduced: this.reduced,
    };

    this.camPos = new Spring(0, 58, 15.2);
    this.camPosY = new Spring(14, 58, 15.2);
    this.camPosZ = new Spring(4, 58, 15.2);
    this.camTgtX = new Spring(0, 58, 15.2);
    this.camTgtY = new Spring(0, 58, 15.2);
    this.camTgtZ = new Spring(0.1, 58, 15.2);
    this.camUpX = new Spring(0, 60, 16);
    this.camUpY = new Spring(0, 60, 16);
    this.camUpZ = new Spring(-1, 60, 16);
    this.camFov = new Spring(35, 70, 17);

    this.lightT = new Spring(1, 46, 12.5);
    this.bookT = new Spring(0, 82, 19);
    this.coverT = new Spring(0, 138, 21);
    this.shutterT = new Spring(0, 260, 26);

    this.panX = new Spring(0, 105, 21);
    this.panZ = new Spring(0, 105, 21);
    this.parX = new Spring(0, 45, 13);
    this.parZ = new Spring(0, 45, 13);

    const rest = slideLocal(2);
    this.loupeSX = new Spring(rest.x, 78, 19);
    this.loupeSZ = new Spring(rest.z, 78, 19);
    this.loupeTarget = { x: rest.x, z: rest.z };

    this.lifts = {};
    LIFTS.forEach((k) => { this.lifts[k] = new Spring(0, 210, 25); });

    this.dragMode = null;
    this.drag = null;
    this.pointer = { x: 0, y: 0, inside: false };
    this.overlay = { press: null };
    this.lastEmit = '';
    this.disposed = false;
    this.vel = { x: 0, z: 0 };
    this.shutterTimer = null;
    this.glassPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -TBL.glassY);
    this.tv = new THREE.Vector3();
    this.tv2 = new THREE.Vector3();
    this.tmpC = new THREE.Color();
  }

  async init() {
    // 1. photographs
    const slides = SLIDES;
    const slideImgs = await Promise.all(slides.map((s) => loadImage(s.photo)));
    const printImg = await loadImage(CONTACT_PRINT.photo);
    this.imgs = slideImgs;
    const imgs = { slides: slideImgs, print: printImg, byKey: slides };

    // 2. procedural textures + scene
    const tableDims = { mountW: TBL.mountW, mountD: TBL.mountD, sqMount: TBL.sqMount, winW: TBL.winW, winH: TBL.winH, sqWin: TBL.sqWin };
    this.textures = buildTextures(imgs, tableDims, { w: TBL.w, d: TBL.d });
    const kit = buildScene(this.textures, { slides, byKey: slides });
    this.kit = kit;
    this.scene = kit.scene;
    this.hitMeshes = kit.hitMeshes;
    this.g = kit.g;
    this.lights = kit.lights;

    // 3. renderer + environment
    const renderer = this.makeRenderer(this.canvas);
    this.renderer = renderer;
    this.ctxLost = 0;
    this.ctxRestored = 0;
    this.frameCount = 0;

    try {
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envScene = new RoomEnvironment();
      this.envRT = pmrem.fromScene(envScene, 0.04);
      this.envTex = this.envRT.texture;
      pmrem.dispose();
      // Give reflections only to the metal parts (brass, chrome, canisters, lens). The big
      // matte surfaces (desk, glass, photos, paper) skip environment sampling entirely,
      // which keeps the fragment shader light on software renderers.
      this.envMats = [];
      this.scene.traverse((o) => {
        const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
        mats.forEach((m) => {
          if (m && m.isMeshStandardMaterial && m.metalness >= 0.45 && !m.envMap) {
            m.envMap = this.envTex;
            m.needsUpdate = true;
            const base = m.envMapIntensity || 1;
            this.envMats.push({ mat: m, base });
          }
        });
      });
    } catch (e) {
      this.envTex = null;
    }

    this.camera = new THREE.PerspectiveCamera(35, 1, 0.1, 140);
    this.camera.up.set(0, 0, -1);
    this.ray = new THREE.Raycaster();
    this.ndc = new THREE.Vector2();

    // 4. loupe painter
    this.loupe = createLoupePainter({ canvas: this.g.loupeCanvas, slides, imgs: slideImgs, loupe: L.loupe });

    this.resize(true);
    window.addEventListener('resize', this.onResize);
    window.addEventListener('orientationchange', this.onResize);
    window.addEventListener('keydown', this.onKeyDown);
    this.bindCanvas();

    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.onMq = (e) => { this.reduced = e.matches; };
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
    c.addEventListener('webglcontextlost', this.onContextLost, false);
    c.addEventListener('webglcontextrestored', this.onContextRestored, false);
  }

  makeRenderer(canvas) {
    const q = new URLSearchParams(window.location.search);
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: q.get('aa') !== '0', powerPreference: 'high-performance' });
    renderer.shadowMap.enabled = q.get('shadow') !== 'off';
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    try { this.loseExt = renderer.getContext().getExtension('WEBGL_lose_context'); } catch (e) { this.loseExt = null; }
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
    this.resize();
    if (this.reduced) this.snapAll();
  };

  resize(first = false) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.vw = w;
    this.vh = h;
    this.aspect = w / h;
    const prevPortrait = this.portrait;
    this.portrait = this.aspect < 0.82;
    this.layout = propsLayout(this.portrait);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.shadowMap.needsUpdate = true;
    this.renderer.setSize(w, h, false);
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.camera.aspect = this.aspect;
    this.camera.updateProjectionMatrix();
    if (first || prevPortrait !== this.portrait) {
      buildNegRibbon(this.g.negMesh, this.layout.negStrip);
      this.applyProps();
    }
    if (!first && (prevPortrait !== this.portrait)) {
      const r = slideLocal(this.state.slideIndex);
      this.setLoupeTarget(r.x, r.z);
      if (this.reduced) this.snapAll();
    }
  }

  /* ---------------------------------------------------------- prop layout */

  applyProps() {
    const Lp = this.layout;
    const g = this.g;
    g.cameraGroup.position.set(Lp.camera.x, g.cameraGroup.position.y, Lp.camera.z);
    g.cameraGroup.rotation.y = Lp.camera.rotY;
    g.printGroup.position.set(Lp.print.x, 0, Lp.print.z);
    g.printGroup.rotation.y = Lp.print.rot;
    g.mountsGroup.position.set(Lp.mounts.x, 0, Lp.mounts.z);
    g.mountsGroup.rotation.y = Lp.mounts.rot;
    g.canGroup.position.set(Lp.canisters.x, g.canGroup.position.y, Lp.canisters.z);
    if (this.state.view !== 'press') g.bookGroup.position.set(Lp.book.x, 0, Lp.book.z);
  }

  /* --------------------------------------------------------------- poses */

  framePose(center, halfW, halfH, tiltDeg, fov, shift) {
    const t = Math.tan((fov * DEG) / 2);
    const d = Math.max(halfH / t, halfW / (t * this.aspect));
    const visHalfH = d * t;
    const visHalfW = visHalfH * this.aspect;
    const target = new THREE.Vector3(center.x, center.y, center.z);
    if (shift) {
      target.x += (shift.x || 0) * visHalfW;
      target.z += (shift.z || 0) * visHalfH;
    }
    const tilt = tiltDeg * DEG;
    const dir = new THREE.Vector3(0, Math.cos(tilt), Math.sin(tilt));
    const pos = target.clone().addScaledVector(dir, d);
    return { pos, target, up: new THREE.Vector3(0, 0, -1), fov, d };
  }

  cameraCenter() {
    this.g.cameraGroup.updateMatrixWorld(true);
    return this.g.cameraGroup.localToWorld(new THREE.Vector3(0.52, 0.45, 0));
  }

  computePose() {
    const view = this.state.view;
    const portrait = this.portrait;
    const Lp = this.layout;

    if (view === 'desk') {
      const D = Lp.desk;
      const px = this.panX.v + this.parX.v;
      const pz = this.panZ.v + this.parZ.v;
      const target = new THREE.Vector3(D.cx + px, 0, D.cz + pz);
      const tilt = D.tiltDeg * DEG;
      const yaw = -this.panX.v * 0.03;
      const fov = D.fov;
      const t = Math.tan((fov * DEG) / 2);
      const d = Math.max(D.halfH / t, D.halfW / (t * this.aspect)) * (portrait ? 1.0 : 1.025);
      const dir = new THREE.Vector3(Math.sin(yaw) * Math.cos(tilt), Math.cos(tilt), Math.cos(yaw) * Math.sin(tilt));
      return { pos: target.clone().addScaledVector(dir, d), target, up: new THREE.Vector3(0, 0, -1), fov, d };
    }

    if (view === 'camera') {
      const c = this.cameraCenter();
      if (!portrait) {
        const short = this.vh < 500;
        return this.framePose({ x: c.x, y: 0.42, z: c.z }, 2.3, short ? 2.62 : 2.34, 8, 35, { x: short ? 0.27 : 0.205, z: 0.0 });
      }
      return this.framePose({ x: c.x, y: 0.42, z: c.z }, 2.5, 2.5, 9, 35, { x: 0, z: 0.58 });
    }

    if (view === 'press') {
      const Sp = spreadWorld();
      const target = { x: Sp.x, y: 0.56, z: Sp.z };
      if (!portrait) return this.framePose(target, 3.02, 2.32, 5, 35, { x: 0, z: -0.01 });
      return this.framePose(target, 2.96, 2.96, 6, 35, { x: 0, z: 0.0 });
    }

    // booking
    const cx = Lp.canisters.x;
    const cz = Lp.canisters.z + 0.34;
    const target = { x: cx, y: 0.34, z: cz };
    if (!portrait) {
      const short = this.vh < 500;
      return this.framePose(target, 2.45, short ? 2.56 : 2.3, 8, 35, { x: short ? 0.28 : 0.215, z: -0.02 });
    }
    return this.framePose(target, 2.6, 2.6, 9, 35, { x: 0, z: 0.7 });
  }

  /* --------------------------------------------------------- view control */

  emit(force = false) {
    const s = this.state;
    const snap = {
      view: s.view,
      light: s.light,
      slideIndex: s.slideIndex,
      hover: s.hover,
      overlayReady: s.overlayReady,
      reduced: this.reduced,
      portrait: this.portrait,
    };
    const key = JSON.stringify(snap);
    if (!force && key === this.lastEmit) return;
    this.lastEmit = key;
    this.onChange(snap);
  }

  go(view) {
    const s = this.state;
    if (s.view === view) return;
    s.view = view;
    if (view === 'desk') {
      this.panX.set(0);
      this.panZ.set(0);
      this.parX.set(0);
      this.parZ.set(0);
    }
    s.hover = null;
    s.overlayReady = false;
    if (view === 'press') this.bookT.set(1);
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
  }

  back() {
    if (this.state.view !== 'desk') this.go('desk');
  }

  toggleLight() {
    this.state.light = this.state.light === 'on' ? 'safe' : 'on';
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
    if (this.onLight) this.onLight(this.state.light);
    return this.state.light;
  }

  setLight(mode) {
    if (this.state.light === mode) return;
    this.toggleLight();
  }

  focusSlide(i) {
    const n = SLIDES.length;
    this.state.slideIndex = ((i % n) + n) % n;
    const r = slideLocal(this.state.slideIndex);
    this.setLoupeTarget(r.x, r.z);
    if (this.reduced) { this.loupeSX.snap(r.x); this.loupeSZ.snap(r.z); }
    this.emit();
  }

  fireShutter() {
    clearTimeout(this.shutterTimer);
    this.shutterFires = (this.shutterFires || 0) + 1;
    this.shutterPeak = 0;
    if (this.reduced) {
      this.shutterT.snap(1);
      this.shutterHold = 2; // two rendered frames, then release
    } else {
      this.shutterT.set(1);
      this.shutterHold = 3;
    }
  }

  setLoupeTarget(x, z) {
    const c = clampLoupe(x, z);
    this.loupeTarget.x = c.x;
    this.loupeTarget.z = c.z;
  }

  applyTargets() {
    const s = this.state;
    this.lightT.set(s.light === 'on' ? 1 : 0);
    this.bookT.set(s.view === 'press' ? 1 : 0);
    this.coverT.set(s.view === 'press' ? 1 : 0);
    this.loupeSX.set(this.loupeTarget.x);
    this.loupeSZ.set(this.loupeTarget.z);
  }

  applyHoverTargets() {
    const h = this.state.hover;
    LIFTS.forEach((k) => this.lifts[k].set(0));
    if (!h) return;
    if (h.startsWith('slide:')) this.lifts['slide' + h.split(':')[1]].set(1);
    else if (h === 'camera') this.lifts.camera.set(1);
    else if (h === 'book') this.lifts.book.set(1);
    else if (h === 'power') this.lifts.power.set(1);
    else if (h === 'bookings') this.lifts.bookings.set(1);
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
    [
      this.camPos, this.camPosY, this.camPosZ, this.camTgtX, this.camTgtY, this.camTgtZ,
      this.camUpX, this.camUpY, this.camUpZ, this.camFov,
      this.lightT, this.bookT, this.coverT, this.shutterT,
      this.panX, this.panZ, this.parX, this.parZ,
      this.loupeSX, this.loupeSZ,
      ...LIFTS.map((k) => this.lifts[k]),
    ].forEach((sp) => { if (sp.v !== sp.target) sp.snap(sp.target); });
  }

  snapAll() {
    this.applyTargets();
    this.panX.snap(this.panX.target);
    this.panZ.snap(this.panZ.target);
    this.parX.snap(0);
    this.parZ.snap(0);
    this.loupeSX.snap(this.loupeTarget.x);
    this.loupeSZ.snap(this.loupeTarget.z);
    LIFTS.forEach((k) => this.lifts[k].snap(0));
    this.snapPose();
  }

  attachOverlay(el) {
    this.overlay.press = el || null;
  }

  poseSettled() {
    const e = (sp, eps) => Math.abs(sp.v - sp.target) < eps && Math.abs(sp.vel) < eps * 7;
    return (
      e(this.camPos, 0.015) && e(this.camPosY, 0.015) && e(this.camPosZ, 0.015) &&
      e(this.camTgtX, 0.015) && e(this.camTgtY, 0.015) && e(this.camTgtZ, 0.015) &&
      e(this.camFov, 0.08) && e(this.bookT, 0.006) && e(this.coverT, 0.006)
    );
  }

  /* ------------------------------------------------------------- picking */

  projectPoint(x, y, z) {
    this.tv.set(x, y, z).project(this.camera);
    return {
      x: (this.tv.x * 0.5 + 0.5) * this.vw,
      y: (-this.tv.y * 0.5 + 0.5) * this.vh,
    };
  }

  pickAt(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    this.ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    this.ray.setFromCamera(this.ndc, this.camera);
    const hits = this.ray.intersectObjects(this.hitMeshes, false);
    if (!hits.length) return null;
    const h = hits[0];
    const ud = h.object.userData;
    if (!ud || !ud.hit) return null;
    return { kind: ud.hit, index: ud.index, object: h.object };
  }

  glassPointAt(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    this.ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    this.ray.setFromCamera(this.ndc, this.camera);
    const hitP = this.ray.ray.intersectPlane(this.glassPlane, this.tv2);
    if (!hitP) return null;
    const lx = hitP.x - TBL.x;
    const lz = hitP.z - TBL.z;
    const inside = Math.abs(lx) <= TBL.glassW / 2 + 0.02 && Math.abs(lz) <= TBL.glassD / 2 + 0.02;
    return { x: lx, z: lz, inside };
  }

  resolveHover(pick) {
    const s = this.state;
    if (s.view === 'desk') {
      if (!pick) return null;
      if (pick.kind === 'slide') return 'slide:' + pick.index;
      if (pick.kind === 'power' || pick.kind === 'camera' || pick.kind === 'book' || pick.kind === 'bookings') return pick.kind;
      return null;
    }
    if (s.view === 'camera') {
      if (pick && pick.kind === 'camera') return 'camera';
      return null;
    }
    return null;
  }

  setHover(h) {
    if (h === this.state.hover) return;
    const prev = this.state.hover;
    this.state.hover = h;
    if (h && h.startsWith('slide:')) {
      const idx = parseInt(h.split(':')[1], 10);
      if (idx !== this.state.slideIndex) this.state.slideIndex = idx;
    }
    this.applyHoverTargets();
    this.emit();
    void prev;
  }

  setCursor() {
    const s = this.state;
    let cur = 'default';
    if (s.view === 'desk') {
      cur = this.dragMode === 'pan' ? 'grabbing' : this.dragMode === 'loupe' ? 'none' : s.hover ? 'pointer' : 'grab';
    } else {
      cur = s.hover ? 'pointer' : 'default';
    }
    if (this.canvas.style.cursor !== cur) this.canvas.style.cursor = cur;
  }

  handleClick(pick) {
    const s = this.state;
    if (s.view === 'desk') {
      if (!pick) return;
      if (pick.kind === 'slide') {
        s.slideIndex = pick.index;
        const r = slideLocal(pick.index);
        this.setLoupeTarget(r.x, r.z);
        this.emit();
        if (this.onOpenSlide) this.onOpenSlide(pick.index);
      } else if (pick.kind === 'power') {
        this.toggleLight();
      } else if (pick.kind === 'camera') {
        this.fireShutter();
        if (this.onShutter) this.onShutter('enter');
        this.go('camera');
      } else if (pick.kind === 'book') {
        this.go('press');
      } else if (pick.kind === 'bookings') {
        this.go('booking');
      }
      return;
    }
    if (s.view === 'camera' && pick && pick.kind === 'camera') {
      this.fireShutter();
      if (this.onShutter) this.onShutter('again');
    }
  }

  /* --------------------------------------------------------------- input */

  onPointerDown = (e) => {
    if (e.button != null && e.button !== 0) return;
    this.pointer.x = e.clientX;
    this.pointer.y = e.clientY;
    this.pointer.inside = true;
    const s = this.state;
    try { this.canvas.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
    this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), moved: 0 };
    if (s.view === 'desk') {
      const pick = this.pickAt(e.clientX, e.clientY);
      const gp = this.glassPointAt(e.clientX, e.clientY);
      if (gp && gp.inside && !(pick && pick.kind === 'power')) {
        this.dragMode = 'loupe';
        const c = clampLoupe(gp.x, gp.z);
        this.drag.loupeX = c.x;
        this.drag.loupeZ = c.z;
      } else {
        this.dragMode = 'pan';
        this.drag.startPanX = this.panX.target;
        this.drag.startPanZ = this.panZ.target;
        this.vel.x = 0;
        this.vel.z = 0;
      }
    } else {
      this.dragMode = null;
    }
    this.setCursor();
  };

  onPointerMove = (e) => {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = e.clientX;
    this.pointer.y = e.clientY;
    this.pointer.inside = true;
    const s = this.state;
    if (s.view === 'desk' && !this.reduced) {
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      this.parX.set(clamp(nx, -1, 1) * 0.14);
      this.parZ.set(clamp(ny, -1, 1) * 0.1);
    }
    if (this.drag && e.pointerId === this.drag.id) {
      const dx = e.clientX - this.drag.x;
      const dy = e.clientY - this.drag.y;
      this.drag.moved = Math.max(this.drag.moved, Math.hypot(dx, dy));
      if (this.dragMode === 'pan') {
        const halfWVis = (this.lastD || 18) * Math.tan(((this.lastFov || 35) * DEG) / 2) * this.aspect;
        const wpp = (halfWVis * 2) / this.vw;
        const nx = clamp(this.drag.startPanX - dx * wpp, -1.5, 1.5);
        const nz = clamp(this.drag.startPanZ - dy * wpp * 0.8, -0.85, 0.85);
        this.vel.x = (nx - this.panX.target) * 0.5 + this.vel.x * 0.5;
        this.vel.z = (nz - this.panZ.target) * 0.5 + this.vel.z * 0.5;
        this.panX.set(nx);
        this.panZ.set(nz);
      } else if (this.dragMode === 'loupe') {
        const gp = this.glassPointAt(e.clientX, e.clientY);
        if (gp) {
          const c = clampLoupe(gp.x, gp.z);
          this.drag.loupeX = c.x;
          this.drag.loupeZ = c.z;
          this.setLoupeTarget(c.x, c.z);
        }
        this.setHover(null);
        return;
      }
      return;
    }
    // hover (mouse / pen only)
    if (e.pointerType === 'touch') return;
    const pick = this.pickAt(e.clientX, e.clientY);
    const h = this.resolveHover(pick);
    this.setHover(h);
    if (s.view === 'desk') {
      const gp = this.glassPointAt(e.clientX, e.clientY);
      if (gp && gp.inside && (!pick || pick.kind === 'slide')) {
        this.setLoupeTarget(gp.x, gp.z);
      } else {
        const r = slideLocal(this.state.slideIndex);
        this.setLoupeTarget(r.x, r.z);
      }
    }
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
    const upX = e.clientX;
    const upY = e.clientY;
    if (mode === 'pan') {
      const fling = Math.min(1, dt / 260);
      this.panX.set(clamp(this.panX.target + this.vel.x * 0.9 * fling, -1.5, 1.5));
      this.panZ.set(clamp(this.panZ.target + this.vel.z * 0.9 * fling, -0.85, 0.85));
    }
    if (wasDrag.moved < 9 && dt < 750) {
      const pick = this.pickAt(upX, upY);
      if (mode !== 'pan') this.setHover(this.resolveHover(pick));
      this.handleClick(pick);
    }
    if (this.state.view === 'desk' && e.pointerType !== 'touch') {
      const pick = this.pickAt(upX, upY);
      this.setHover(this.resolveHover(pick));
      const gp = this.glassPointAt(upX, upY);
      if (gp && gp.inside && (!pick || pick.kind === 'slide')) this.setLoupeTarget(gp.x, gp.z);
      else {
        const r = slideLocal(this.state.slideIndex);
        this.setLoupeTarget(r.x, r.z);
      }
    } else if (this.state.view !== 'camera') {
      this.setHover(null);
    }
    this.setCursor();
  };

  onPointerLeave = () => {
    this.pointer.inside = false;
    this.parX.set(0);
    this.parZ.set(0);
    if (!this.drag && this.state.view === 'desk') {
      this.setHover(null);
      const r = slideLocal(this.state.slideIndex);
      this.setLoupeTarget(r.x, r.z);
    }
  };

  onKeyDown = (e) => {
    if (e.defaultPrevented) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) return;
    if (document.querySelector('dialog[open]')) return;
    if (e.key === 'Escape') {
      if (this.state.view !== 'desk') {
        e.preventDefault();
        this.back();
      }
      return;
    }
    if ((e.key === 'l' || e.key === 'L') && !e.metaKey && !e.ctrlKey && !e.altKey) {
      this.toggleLight();
    }
  };

  /* ------------------------------------------------------------- overlay */

  placeOverlay(el, anchor, halfW, halfD, opts) {
    const v = this.tv;
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    const corners = [[-halfW, 0, -halfD], [halfW, 0, -halfD], [halfW, 0, halfD], [-halfW, 0, halfD]];
    for (let i = 0; i < 4; i += 1) {
      v.set(corners[i][0], corners[i][1], corners[i][2]);
      anchor.localToWorld(v);
      v.project(this.camera);
      const sx = (v.x * 0.5 + 0.5) * this.vw;
      const sy = (-v.y * 0.5 + 0.5) * this.vh;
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
    const minW = this.vw * (opts.minWf || 0);
    if (w < minW) {
      const cx = left + w / 2;
      const cy = top + h / 2;
      const ratio = w / h;
      w = minW;
      h = Math.max(h, w / ratio);
      left = cx - w / 2;
      top = cy - h / 2;
    }
    const minH = this.vh * (opts.minHf || 0);
    if (h < minH) {
      const cx = left + w / 2;
      const cy = top + h / 2;
      const ratio = w / h;
      h = minH;
      w = Math.max(w, h * ratio);
      left = cx - w / 2;
      top = cy - h / 2;
    }
    const padX = 8;
    const padTop = 60;
    const padBottom = this.vw < 760 ? 118 : this.vh < 470 ? 58 : 62;
    if (w > this.vw - padX * 2) w = this.vw - padX * 2;
    if (h > this.vh - padTop - padBottom) h = this.vh - padTop - padBottom;
    left = clamp(left, padX, Math.max(padX, this.vw - w - padX));
    top = clamp(top, padTop, Math.max(padTop, this.vh - h - padBottom));
    el.style.left = `${left.toFixed(1)}px`;
    el.style.top = `${top.toFixed(1)}px`;
    el.style.width = `${w.toFixed(1)}px`;
    el.style.height = `${h.toFixed(1)}px`;
    if (el.dataset.placed !== '1') el.dataset.placed = '1';
  }

  /* ---------------------------------------------------------------- loop */

  loop(now) {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.loop);
    const dt = clamp((now - this.lastTime) / 1000, 0.001, 0.4);
    this.lastTime = now;
    this.frameCount += 1;
    const t = now / 1000;

    this.applyTargets();
    if (this.reduced) this.snapTargets();

    // shutter release: hold the blades closed for a couple of rendered frames so the click
    // is visible even on slow software renderers, then let the spring re-open them
    if (this.shutterHold > 0) {
      this.shutterHold -= 1;
      if (this.shutterHold === 0) {
        if (this.reduced) this.shutterT.snap(0);
        else this.shutterT.set(0);
      }
    } else if (this.reduced && this.shutterT.target === 1) {
      this.shutterT.snap(0);
    }

    // springs -------------------------------------------------------------
    if (!this.reduced) {
      this.panX.step(dt); this.panZ.step(dt);
      this.parX.step(dt); this.parZ.step(dt);
      this.lightT.step(dt);
      this.bookT.step(dt);
      this.coverT.step(dt);
      this.shutterT.step(dt);
      this.loupeSX.step(dt);
      this.loupeSZ.step(dt);
      LIFTS.forEach((k) => this.lifts[k].step(dt));
    }

    const s = this.state;
    const g = this.g;
    const Lp = this.layout;
    const lift = this.lifts;

    /* ---- prop transforms that feed the pose (camera model centre) ---- */
    g.cameraGroup.position.set(Lp.camera.x, 0.055 * lift.camera.v, Lp.camera.z);
    g.cameraGroup.rotation.y = Lp.camera.rotY;
    g.cameraGroup.rotation.z = 0.014 * lift.camera.v;
    g.cameraGroup.updateMatrixWorld(true);
    g.canGroup.position.set(Lp.canisters.x, 0.05 * lift.bookings.v, Lp.canisters.z);

    // book: slides to the centre of the table and opens in the press view
    const bt = ss(clamp(this.bookT.v, 0, 1));
    const cov = clamp(this.coverT.v, 0, 1.01);
    g.bookGroup.position.set(
      lerp(Lp.book.x, L.bookPress.x, bt),
      lerp(0, L.bookPress.y, bt) + 0.05 * lift.book.v,
      lerp(Lp.book.z, L.bookPress.z, bt),
    );
    g.bookGroup.rotation.y = 0;
    g.bookGroup.updateMatrixWorld(true);
    g.coverPivot.rotation.z = cov * Math.PI;

    /* ---- camera ------------------------------------------------------- */
    if (this.reduced) this.snapPose();
    const pose = this.computePose();
    this.camPos.set(pose.pos.x); this.camPosY.set(pose.pos.y); this.camPosZ.set(pose.pos.z);
    this.camTgtX.set(pose.target.x); this.camTgtY.set(pose.target.y); this.camTgtZ.set(pose.target.z);
    this.camUpX.set(pose.up.x); this.camUpY.set(pose.up.y); this.camUpZ.set(pose.up.z);
    this.camFov.set(pose.fov);
    if (!this.reduced) {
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
    this.camera.updateMatrixWorld(true);
    this.lastD = pose.d;
    this.lastFov = this.camFov.v;

    /* ---- light mode --------------------------------------------------- */
    const breath = this.reduced ? 0 : Math.sin(t * 1.25) * 0.018;
    this.applyLight(ss(clamp(this.lightT.v, 0, 1)), breath, lift.power.v);

    /* ---- slides ------------------------------------------------------- */
    for (let i = 0; i < g.slideMeshes.length; i += 1) {
      const m = g.slideMeshes[i];
      const r = g.slideRest[i];
      const lf = lift['slide' + i].v;
      const h = SLIDES[i].square ? TBL.sqMount : TBL.mountD;
      m.position.set(r.x, TBL.glassY + TBL.mountT / 2 + 0.004 + 0.052 * lf, r.z);
      m.rotation.y = r.ry + 0.012 * lf;
      const sc = 1 + 0.014 * lf;
      m.scale.setScalar(sc);
      void h;
    }

    /* ---- power rocker ------------------------------------------------- */
    g.power.rockerPivot.rotation.x = lerp(-0.3, 0.3, ss(clamp(this.lightT.v, 0, 1)));

    /* ---- loupe -------------------------------------------------------- */
    const lx = clamp(this.loupeSX.v, -TBL.glassW / 2 + 0.62, TBL.glassW / 2 - 0.62);
    const lz = clamp(this.loupeSZ.v, -TBL.glassD / 2 + 0.6, TBL.glassD / 2 - 0.6);
    const bob = this.reduced ? 0 : Math.sin(t * 1.7) * 0.006;
    g.loupeGroup.position.set(TBL.x + lx, bob, TBL.z + lz);
    if (this.loupe.paint(lx, lz, ss(clamp(this.lightT.v, 0, 1)))) g.loupeTex.needsUpdate = true;
    this.loupePos = { x: lx, z: lz };

    /* ---- camera shutter ----------------------------------------------- */
    const sh = clamp(this.shutterT.v, 0, 1);
    if (sh > (this.shutterPeak || 0)) this.shutterPeak = sh;
    g.shutterDiscMat.opacity = sh * 0.95;
    g.shutterDisc.visible = sh > 0.02;
    g.bladeMat.opacity = sh * 0.85;
    g.bladeGrp.visible = sh > 0.02;
    g.bladeGrp.rotation.x = sh * 0.8;
    g.apertureRing.rotation.x = Math.PI / 2 + 0.17 * sh;
    g.shutterButton.position.y = 0.735 + 0.155 + 0.085 - 0.024 * sh;

    /* ---- overlay: open contact-sheet book ----------------------------- */
    const wantOverlay = s.view === 'press';
    const ready = wantOverlay && this.poseSettled();
    if (ready && this.overlay.press) {
      const compact = this.vw < 760 || this.vh < 560 || this.portrait;
      this.placeOverlay(this.overlay.press, g.spreadAnchor, 2.66, 1.76, {
        inset: 4,
        minWf: compact ? 0.93 : 0,
        minHf: compact ? 0.64 : 0,
      });
    }
    if (ready !== s.overlayReady) {
      s.overlayReady = ready;
      this.emit();
    }

    /* ---- shadows only refresh while something actually moves ---------- */
    const chk = (sp) => Math.abs(sp.v - sp.target) > 0.0012 || Math.abs(sp.vel) > 0.004;
    let moving = chk(this.bookT) || chk(this.coverT) || chk(this.shutterT) || chk(this.loupeSX) || chk(this.loupeSZ);
    if (!moving) {
      for (let i = 0; i < LIFTS.length; i += 1) {
        if (chk(this.lifts[LIFTS[i]])) { moving = true; break; }
      }
    }
    if (moving || this.frameCount < 4) this.renderer.shadowMap.needsUpdate = true;

    this.renderer.render(this.scene, this.camera);
  }

  applyLight(lt, breath, powerLift) {
    const g = this.g;
    const Lx = this.lights;
    // glass
    g.glassMat.emissive.copy(COL.glassOn).lerp(COL.glassSafe, 1 - lt);
    g.glassMat.emissiveIntensity = lerp(0.27, 1.52 + breath, lt);
    g.glassMat.color.copy(COL.glassBaseOn).lerp(COL.glassBaseSafe, 1 - lt);
    // halo
    g.glowMat.color.copy(COL.glowOn).lerp(COL.glowSafe, 1 - lt);
    g.glowMat.opacity = lerp(0.18, 0.52 + breath * 2, lt);
    // lights
    Lx.glowLight.color.copy(COL.lampOn).lerp(COL.lampSafe, 1 - lt);
    Lx.glowLight.intensity = lerp(3.1, 15, lt);
    Lx.hemi.color.copy(COL.hemiOn).lerp(COL.hemiSafe, 1 - lt);
    Lx.hemi.groundColor.copy(COL.groundOn).lerp(COL.groundSafe, 1 - lt);
    Lx.hemi.intensity = lerp(0.22, 0.5, lt);
    Lx.key.color.copy(COL.keyOn).lerp(COL.keySafe, 1 - lt);
    Lx.key.intensity = lerp(0.4, 1.42, lt);
    Lx.fill.intensity = lerp(0.07, 0.26, lt);
    this.renderer.toneMappingExposure = lerp(0.95, 1.06, lt);
    if (this.envMats) {
      const k = lerp(0.4, 1, lt);
      for (let i = 0; i < this.envMats.length; i += 1) {
        this.envMats[i].mat.envMapIntensity = this.envMats[i].base * k;
      }
    }
    // slides
    for (let i = 0; i < g.slideTopMats.length; i += 1) {
      const m = g.slideTopMats[i];
      m.emissive.copy(COL.slideOn).lerp(COL.slideSafe, 1 - lt);
      m.emissiveIntensity = lerp(0.26, 0.95 + breath * 0.5, lt);
      m.color.copy(COL.white).lerp(COL.slideBaseSafe, 1 - lt);
    }
    // rocker + LED
    g.power.rockerMat.emissive.copy(COL.amber).lerp(COL.crimson, 1 - lt);
    g.power.rockerMat.emissiveIntensity = 0.5 + 0.45 * powerLift;
    g.power.ledMat.color.copy(COL.amberLed).lerp(COL.ledSafe, 1 - lt);
    g.sheenMat.opacity = lerp(0.62, 0.85, lt);
  }

  /* --------------------------------------------------------------- debug */

  debug() {
    const s = this.state;
    const pose = this.computePose();
    const e = (sp, eps) => Math.abs(sp.v - sp.target) < eps;
    return {
      view: s.view,
      light: s.light,
      slideIndex: s.slideIndex,
      hover: s.hover,
      overlayReady: s.overlayReady,
      portrait: this.portrait,
      reduced: this.reduced,
      lightT: +this.lightT.v.toFixed(4),
      bookT: +this.bookT.v.toFixed(4),
      coverT: +this.coverT.v.toFixed(4),
      shutterT: +this.shutterT.v.toFixed(4),
      shutterPeak: +(this.shutterPeak || 0).toFixed(3),
      shutterFires: this.shutterFires || 0,
      loupe: this.loupePos ? [+this.loupePos.x.toFixed(3), +this.loupePos.z.toFixed(3)] : null,
      loupeTarget: [+this.loupeTarget.x.toFixed(3), +this.loupeTarget.z.toFixed(3)],
      pan: [+this.panX.v.toFixed(3), +this.panZ.v.toFixed(3)],
      cam: [+this.camPos.v.toFixed(3), +this.camPosY.v.toFixed(3), +this.camPosZ.v.toFixed(3)],
      target: [+this.camTgtX.v.toFixed(3), +this.camTgtY.v.toFixed(3), +this.camTgtZ.v.toFixed(3)],
      fov: +this.camFov.v.toFixed(2),
      frames: this.frameCount,
      calls: this.renderer ? this.renderer.info.render.calls : 0,
      tris: this.renderer ? this.renderer.info.render.triangles : 0,
      textures: this.renderer ? this.renderer.info.memory.textures : 0,
      buildMs: this.textures ? this.textures.buildMs : 0,
      ctxLost: this.ctxLost || 0,
      ctxRestored: this.ctxRestored || 0,
      settled: this.poseSettled(),
      near: {
        cam: e(this.camPos, 0.02) && e(this.camPosY, 0.02) && e(this.camPosZ, 0.02),
        tgt: e(this.camTgtX, 0.02) && e(this.camTgtY, 0.02) && e(this.camTgtZ, 0.02),
      },
      poseD: +pose.d.toFixed(3),
    };
  }

  // screen-space positions used by the verification harness (real pointer clicks)
  screenOfSlide(i) {
    const w = slideWorld(i);
    return this.projectPoint(w.x, w.y + 0.03, w.z);
  }

  screenOfPower() {
    return this.projectPoint(TBL.x + TBL.power.x, TBL.glassY + 0.06, TBL.z + TBL.power.z);
  }

  screenOfCamera() {
    const c = this.cameraCenter();
    return this.projectPoint(c.x, c.y + 0.06, c.z);
  }

  screenOfBook() {
    const Lp = this.layout;
    return this.projectPoint(Lp.book.x, 0.42, Lp.book.z);
  }

  screenOfBookings() {
    const Lp = this.layout;
    return this.projectPoint(Lp.canisters.x, 0.35, Lp.canisters.z);
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    clearTimeout(this.shutterTimer);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('orientationchange', this.onResize);
    window.removeEventListener('keydown', this.onKeyDown);
    if (this.mq && this.mq.removeEventListener) this.mq.removeEventListener('change', this.onMq);
    try { this.renderer.dispose(); } catch (e) { /* noop */ }
    try { if (this.envRT) this.envRT.dispose(); } catch (e) { /* noop */ }
  }
}
