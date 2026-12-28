// Lumen Atelier — the Three.js r170 stage.
// Five PBR collectible slabs over a planar-reflection mirror table, lit by a
// baked procedural HDRI studio, soft PCF shadows, volumetric light shafts,
// GPU dust + burst particles, and an ACES colour-grade composer with four
// art-directed looks. Everything is live-toggleable through setFX().

import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

import { EDITIONS, LOOK_MAP, DEFAULT_FX } from '../data/content.js';
import { createCardTextures, createSharedTextures, CARD_W, CARD_H, CARD_T } from './textures.js';
import { gradeShader, foilShader, shaftShader, dustShader, burstShader } from './shaders.js';
import { bakeStudioEnv } from './environment.js';

const FLOOR_Y = 0;
const CAM_FOV = 32;
const DEFAULT_POLAR = 1.27;
const POL_MIN = 0.94;
const POL_MAX = 1.5;
const AZ_LIMIT = 0.72;
const DUST_COUNT = 380;
const BURST_COUNT = 80;

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (cur, target, lambda, dt) => lerp(cur, target, 1 - Math.exp(-lambda * dt));
const easeOutBack = (t) => {
  const c1 = 1.12;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

class Spring {
  constructor(v = 0, k = 92, c = 15) {
    this.v = v;
    this.t = v;
    this.vel = 0;
    this.k = k;
    this.c = c;
  }
  step(dt) {
    // sub-step so a slow 10 fps frame integrates as smoothly as a 120 fps one
    const n = Math.max(1, Math.ceil(dt / 0.022));
    const h = dt / n;
    for (let i = 0; i < n; i++) {
      const a = -this.k * (this.v - this.t) - this.c * this.vel;
      this.vel += a * h;
      this.v += this.vel * h;
    }
    return this.v;
  }
  snap(v) {
    this.v = v;
    this.t = v;
    this.vel = 0;
  }
}

function roundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function faceGeometry(w, h, r) {
  const g = new THREE.ShapeGeometry(roundedRectShape(w, h, r), 10);
  const pos = g.attributes.position;
  const uv = g.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, (pos.getX(i) + w / 2) / w, (pos.getY(i) + h / 2) / h);
  }
  uv.needsUpdate = true;
  return g;
}

function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class LumenStage {
  constructor(container, opts = {}) {
    this.container = container;
    this.reducedMotion = !!opts.reducedMotion;
    this.onInspectChange = opts.onInspectChange || (() => {});
    this.onContextRestored = typeof opts.onContextRestored === 'function' ? opts.onContextRestored : null;
    this.keysEnabled = true;

    this.state = {
      formation: 'fan',
      focusIndex: 2,
      inspecting: false,
      flipped: false,
      hoverIndex: -1,
    };
    this.fx = { ...DEFAULT_FX };
    this.look = LOOK_MAP[opts.look || 'gallery'];

    this.animTime = 0;
    this.frames = 0;
    this.ready = false;
    this.disposed = false;
    this.ctxLostCount = 0;
    // The stage only renders while its hero section is on screen (v2 is a
    // scrolling profile, so the studio pauses when scrolled past).
    this.active = true;

    // pointer state
    this.pointer = new THREE.Vector2(0, 0); // NDC
    this.pointerPx = { x: 0, y: 0 };
    this.drag = null;
    this.pointerDownOnCard = -1;

    // three core
    const w = Math.max(1, container.clientWidth);
    const h = Math.max(1, container.clientHeight);
    this.width = w;
    this.height = h;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      stencil: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.setSize(w, h);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    // Tone mapping is performed once, inside our grade ShaderPass. Never here.
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.domElement.classList.add('lumen-canvas');
    this.renderer.domElement.setAttribute('aria-label', 'Lumen Atelier 3D collectible card showcase');
    this.renderer.domElement.setAttribute('role', 'img');
    container.appendChild(this.renderer.domElement);
    this.canvas = this.renderer.domElement;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(CAM_FOV, w / h, 0.1, 120);
    this.scene.background = new THREE.Color(this.look.bg);
    this.fog = new THREE.FogExp2(this.look.fog, this.look.fogDensity);
    this.scene.fog = this.fog;

    // shared textures
    this.shared = createSharedTextures();

    // studio environment cache (per look)
    this.envCache = new Map();

    // scene parts
    this._buildLights();
    this._buildFloor();
    this._buildShafts();
    this._buildDust();
    this._buildBurst();
    this._buildCards();
    this._buildComposer();

    // orbit rig
    this.compact = this.camera.aspect < 0.8;
    this.spread = this.compact ? 0.62 : 1.0;
    this.cardScale = this.compact ? 0.95 : 1.0;
    const first = this._layoutPoses();
    this.orbit = {
      az: 0,
      azT: 0,
      pol: DEFAULT_POLAR - 0.06,
      polT: DEFAULT_POLAR,
      r: first.radius * 1.16,
      rT: first.radius,
      ty: first.ty - 0.15,
      tyT: first.ty,
      tz: 0,
      tzT: 0,
    };
    this._applyCamera(0);

    // studio HDRI environment for the opening look
    this._applyEnv();

    // intro deal
    this.intro = { t: 0, active: true };
    this._snapCardsToIntroStart();

    // events
    this._bindEvents();

    // expose for verification harness
    window.__LUMEN_STAGE__ = this;

    this._last = performance.now();
    this._tick = this._tick.bind(this);
    this._raf = requestAnimationFrame(this._tick);
  }

  // ------------------------------------------------------------------ lights
  _buildLights() {
    const L = this.look;
    this.keyLight = new THREE.DirectionalLight(new THREE.Color(L.key.color), L.key.intensity);
    this.keyLight.position.set(3.1, 7.4, 4.4);
    this.keyLight.target.position.set(0, 1.35, 0.1);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(2048, 2048);
    const sc = this.keyLight.shadow.camera;
    sc.left = -4.6;
    sc.right = 4.6;
    sc.top = 4.7;
    sc.bottom = -4.6;
    sc.near = 1.0;
    sc.far = 22;
    sc.updateProjectionMatrix();
    this.keyLight.shadow.bias = -0.0004;
    this.keyLight.shadow.normalBias = 0.022;
    this.keyLight.shadow.radius = 5;
    this.scene.add(this.keyLight, this.keyLight.target);

    this.rimLight = new THREE.DirectionalLight(new THREE.Color(L.rim.color), L.rim.intensity);
    this.rimLight.position.set(-5.4, 4.9, -2.6);
    this.rimLight.target.position.set(0, 1.4, 0);
    this.scene.add(this.rimLight, this.rimLight.target);

    this.fillLight = new THREE.DirectionalLight(new THREE.Color(L.fill.color), L.fill.intensity);
    this.fillLight.position.set(0.4, 2.4, 6.8);
    this.fillLight.target.position.set(0, 1.4, 0);
    this.scene.add(this.fillLight, this.fillLight.target);
  }

  // ---------------------------------------------------- reflection & slate
  _buildFloor() {
    const L = this.look;
    const pr = this.renderer.getPixelRatio();
    const rw = clamp(Math.round(this.width * pr * 0.5), 256, 1024);
    const rh = clamp(Math.round(this.height * pr * 0.5), 256, 1024);

    this.reflector = new Reflector(new THREE.PlaneGeometry(34, 24), {
      clipBias: 0.004,
      textureWidth: rw,
      textureHeight: rh,
      color: new THREE.Color(L.reflectorTint),
      multisample: 0,
    });
    this.reflector.rotation.x = -Math.PI / 2;
    this.reflector.position.set(0, FLOOR_Y, -1.5);
    this.reflector.renderOrder = 0;
    this.scene.add(this.reflector);

    this.floorMat = new THREE.MeshStandardMaterial({
      map: this.shared.floorMap,
      roughnessMap: this.shared.floorRough,
      normalMap: this.shared.floorNormal,
      normalScale: new THREE.Vector2(0.5, 0.5),
      alphaMap: this.shared.floorAlpha,
      transparent: true,
      opacity: L.floorOpacity ?? 0.62,
      depthWrite: false,
      color: new THREE.Color(L.floorTint),
      roughness: 1.0,
      metalness: 0.36,
      envMapIntensity: 0.7,
    });
    this.floorOpacity = L.floorOpacity ?? 0.62;
    this.floor = new THREE.Mesh(new THREE.PlaneGeometry(34, 24), this.floorMat);
    this.floor.rotation.x = -Math.PI / 2;
    this.floor.position.set(0, FLOOR_Y + 0.003, -1.5);
    this.floor.receiveShadow = true;
    this.floor.renderOrder = 1;
    this.scene.add(this.floor);

    // dynamic contact shadows (one per card)
    this.contactGroup = new THREE.Group();
    this.contactShadows = [];
    for (let i = 0; i < EDITIONS.length; i++) {
      const grp = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({
        map: this.shared.contactShadow,
        transparent: true,
        depthWrite: false,
        opacity: 0.5,
        color: 0x000000,
        fog: false,
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2.35, 1.95), mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.renderOrder = 2;
      grp.add(mesh);
      grp.position.set(0, FLOOR_Y + 0.009, 0);
      this.contactGroup.add(grp);
      this.contactShadows.push({ grp, mesh, mat });
    }
    this.scene.add(this.contactGroup);
  }

  // ------------------------------------------------------ volumetric shafts
  _buildShafts() {
    this.shaftGroup = new THREE.Group();
    const defs = [
      { top: [1.9, 8.6, 1.6], bottom: [1.1, 0.6, 0.4], rTop: 0.24, rBottom: 2.95, c: 'shaftA', k: 1.0, seed: 1.3 },
      { top: [-5.4, 8.0, -1.8], bottom: [-2.5, 0.6, 0.3], rTop: 0.16, rBottom: 2.05, c: 'shaftB', k: 0.82, seed: 4.7 },
      { top: [5.3, 8.2, -2.2], bottom: [2.75, 0.6, 0.1], rTop: 0.15, rBottom: 1.95, c: 'shaftC', k: 0.72, seed: 8.1 },
      { top: [-0.7, 8.8, 2.8], bottom: [-0.35, 0.55, 0.9], rTop: 0.3, rBottom: 2.35, c: 'shaftA', k: 0.55, seed: 11.6 },
    ];
    this.shafts = [];
    defs.forEach((d) => {
      const top = new THREE.Vector3(...d.top);
      const bottom = new THREE.Vector3(...d.bottom);
      const dir = top.clone().sub(bottom);
      const len = dir.length();
      const geo = new THREE.CylinderGeometry(d.rTop, d.rBottom, 1, 44, 16, true);
      const mat = new THREE.ShaderMaterial({
        name: 'LumenLightShaft',
        uniforms: THREE.UniformsUtils.clone(shaftShader.uniforms),
        vertexShader: shaftShader.vertexShader,
        fragmentShader: shaftShader.fragmentShader,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        fog: false,
      });
      mat.uniforms.uColor.value = new THREE.Color(this.look[d.c]).toArray();
      mat.uniforms.uIntensity.value = this.look.shaftIntensity * d.k;
      mat.uniforms.uSeed.value = d.seed;
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(top).add(bottom).multiplyScalar(0.5);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      mesh.scale.set(1, len, 1);
      mesh.renderOrder = 3;
      mesh.frustumCulled = false;
      this.shaftGroup.add(mesh);
      this.shafts.push({ mesh, mat, def: d });
    });
    this.scene.add(this.shaftGroup);
  }

  // ------------------------------------------------------------ dust motes
  _buildDust() {
    const rnd = mulberry(mulberry(4421)() * 1e9);
    const pos = new Float32Array(DUST_COUNT * 3);
    const seed = new Float32Array(DUST_COUNT);
    const size = new Float32Array(DUST_COUNT);
    for (let i = 0; i < DUST_COUNT; i++) {
      pos[i * 3] = (rnd() - 0.5) * 9.6;
      pos[i * 3 + 1] = 0.25 + rnd() * 5.0;
      pos[i * 3 + 2] = -2.8 + rnd() * 6.2;
      seed[i] = rnd();
      size[i] = 1.2 + rnd() * 2.6;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    this.dustMat = new THREE.ShaderMaterial({
      name: 'LumenDustMotes',
      uniforms: THREE.UniformsUtils.clone(dustShader.uniforms),
      vertexShader: dustShader.vertexShader,
      fragmentShader: dustShader.fragmentShader,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    this.dustMat.uniforms.uColor.value = new THREE.Color(this.look.dust).toArray();
    this.dustMat.uniforms.uIntensity.value = this.look.dustIntensity;
    this.dustMat.uniforms.uPixelRatio.value = this.renderer.getPixelRatio();
    this.dustMat.uniforms.uCones.value = [
      new THREE.Vector4(1.1, 0.6, 0.4, 3.3),
      new THREE.Vector4(-2.5, 0.6, 0.3, 2.5),
      new THREE.Vector4(2.75, 0.6, 0.1, 2.4),
      new THREE.Vector4(-0.35, 0.55, 0.9, 2.8),
    ];
    this.dust = new THREE.Points(geo, this.dustMat);
    this.dust.frustumCulled = false;
    this.dust.renderOrder = 5;
    this.scene.add(this.dust);
  }

  // ------------------------------------------------------------ spark burst
  _buildBurst() {
    const rnd = mulberry(99173);
    const pos = new Float32Array(BURST_COUNT * 3);
    const vel = new Float32Array(BURST_COUNT * 3);
    const seed = new Float32Array(BURST_COUNT);
    const size = new Float32Array(BURST_COUNT);
    for (let i = 0; i < BURST_COUNT; i++) {
      const a = rnd() * Math.PI * 2;
      const sp = 0.55 + rnd() * 2.05;
      const flat = rnd() > 0.72 ? 0.42 : 1.0; // a few flakes fan into depth
      vel[i * 3] = Math.cos(a) * sp;
      vel[i * 3 + 1] = Math.sin(a) * sp * 0.94 + 0.42;
      vel[i * 3 + 2] = (rnd() - 0.5) * 1.5 * (1.15 - flat);
      seed[i] = rnd();
      size[i] = 1.25 + rnd() * 2.1;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aVel', new THREE.BufferAttribute(vel, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    this.burstMat = new THREE.ShaderMaterial({
      name: 'LumenSparkBurst',
      uniforms: THREE.UniformsUtils.clone(burstShader.uniforms),
      vertexShader: burstShader.vertexShader,
      fragmentShader: burstShader.fragmentShader,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    this.burstMat.uniforms.uTime.value = 0;
    this.burstMat.uniforms.uStart.value = -100;
    this.burstMat.uniforms.uPixelRatio.value = this.renderer.getPixelRatio();
    this.burst = new THREE.Points(geo, this.burstMat);
    this.burst.frustumCulled = false;
    this.burst.renderOrder = 6;
    this.scene.add(this.burst);
  }

  emitBurst(origin = [0, 1.6, 0.7]) {
    if (!this.fx.particles || this.reducedMotion) return;
    this.burstMat.uniforms.uOrigin.value = origin;
    this.burstMat.uniforms.uStart.value = this.animTime;
    this.burstBirth = { world: [...origin], t: this.animTime, frames: this.frames };
  }

  // -------------------------------------------------------------------- cards
  _buildCards() {
    this.cards = [];
    this.raycaster = new THREE.Raycaster();
    const faceW = CARD_W - 0.08;
    const faceH = CARD_H - 0.08;
    const faceGeo = faceGeometry(faceW, faceH, 0.06);
    const bw = CARD_W - 0.028;
    const bh = CARD_H - 0.028;
    const bodyGeo = new THREE.ExtrudeGeometry(roundedRectShape(bw, bh, 0.075), {
      depth: CARD_T,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.014,
      bevelSegments: 5,
      curveSegments: 10,
    });
    bodyGeo.translate(0, 0, -CARD_T / 2);
    const faceZ = CARD_T / 2 + 0.014 + 0.0012;
    const proxyGeo = new THREE.PlaneGeometry(CARD_W + 0.14, CARD_H + 0.14);
    const proxyMat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
      colorWrite: false,
      side: THREE.DoubleSide,
    });
    const brushed = this.shared.brushedNormal.clone();
    brushed.wrapS = THREE.RepeatWrapping;
    brushed.wrapT = THREE.RepeatWrapping;
    brushed.repeat.set(2.1, 2.7);
    brushed.needsUpdate = true;
    const brushedBody = this.shared.brushedNormal.clone();
    brushedBody.wrapS = THREE.RepeatWrapping;
    brushedBody.wrapT = THREE.RepeatWrapping;
    brushedBody.repeat.set(1.4, 1.4);
    brushedBody.needsUpdate = true;

    EDITIONS.forEach((ed, i) => {
      const tex = createCardTextures(ed);
      const group = new THREE.Group();
      group.name = `card-${ed.serial}`;

      const trimColor = new THREE.Color(ed.trim);

      // bevelled metallic edge trim
      const bodyMat = new THREE.MeshPhysicalMaterial({
        color: trimColor,
        metalness: 1.0,
        roughness: 0.24,
        clearcoat: 0.35,
        clearcoatRoughness: 0.25,
        normalMap: brushedBody,
        normalScale: new THREE.Vector2(0.32, 0.32),
        envMapIntensity: 1.55,
      });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.castShadow = true;
      group.add(body);

      // front face — full physical foil material
      const frontMat = new THREE.MeshPhysicalMaterial({
        map: tex.frontMap,
        metalnessMap: tex.orm,
        roughnessMap: tex.orm,
        normalMap: tex.normalMap,
        normalScale: new THREE.Vector2(0.55, 0.55),
        metalness: 1.0,
        roughness: 1.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.065,
        iridescence: 1.0,
        iridescenceIOR: 1.8,
        iridescenceThicknessRange: [100, 600],
        iridescenceMap: tex.orm,
        envMapIntensity: 1.42,
      });
      const frontPlainMat = new THREE.MeshStandardMaterial({
        map: tex.frontMap,
        roughness: 0.66,
        metalness: 0.08,
        envMapIntensity: 0.75,
      });
      const front = new THREE.Mesh(faceGeo, frontMat);
      front.position.z = faceZ;
      front.castShadow = true;
      group.add(front);

      // back face — engraved brushed metal plate
      const backMat = new THREE.MeshPhysicalMaterial({
        map: tex.backMap,
        normalMap: brushed,
        normalScale: new THREE.Vector2(0.13, 0.13),
        metalness: 1.0,
        roughness: 0.42,
        clearcoat: 0.3,
        clearcoatRoughness: 0.26,
        iridescence: 0.4,
        iridescenceIOR: 1.5,
        iridescenceThicknessRange: [140, 420],
        envMapIntensity: 1.15,
      });
      const backPlainMat = new THREE.MeshStandardMaterial({
        map: tex.backMap,
        roughness: 0.58,
        metalness: 0.18,
        envMapIntensity: 0.8,
      });
      const back = new THREE.Mesh(faceGeo, backMat);
      back.position.z = -faceZ;
      back.rotation.y = Math.PI;
      back.castShadow = true;
      group.add(back);

      // holographic foil overlay (additive thin-film shader)
      const overlayMat = new THREE.ShaderMaterial({
        name: 'LumenFoilOverlay',
        uniforms: THREE.UniformsUtils.clone(foilShader.uniforms),
        vertexShader: foilShader.vertexShader,
        fragmentShader: foilShader.fragmentShader,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
      });
      overlayMat.uniforms.tMask.value = tex.orm;
      overlayMat.uniforms.uSeed.value = ed.seed;
      overlayMat.uniforms.uColA.value = ed.foilA;
      overlayMat.uniforms.uColB.value = ed.foilB;
      const overlay = new THREE.Mesh(faceGeo, overlayMat);
      overlay.position.z = faceZ + 0.0016;
      overlay.renderOrder = 4;
      group.add(overlay);

      // invisible raycast proxy
      const proxy = new THREE.Mesh(proxyGeo, proxyMat);
      proxy.userData.cardIndex = i;
      group.add(proxy);

      this.scene.add(group);

      this.cards.push({
        ed,
        tex,
        group,
        body,
        front,
        back,
        overlay,
        overlayMat,
        proxy,
        bodyMat,
        frontMat,
        frontPlainMat,
        backMat,
        backPlainMat,
        hover: 0,
        springs: {
          x: new Spring(0, 78, 15),
          y: new Spring(0, 78, 15),
          z: new Spring(0, 78, 15),
          rx: new Spring(0, 96, 14.5),
          ry: new Spring(0, 96, 14.5),
          rz: new Spring(0, 96, 14.5),
          s: new Spring(1, 86, 15),
        },
        introDone: false,
      });
    });

    this.proxies = this.cards.map((c) => c.proxy);
  }

  // ------------------------------------------------------------ post pipeline
  _buildComposer() {
    const pr = this.renderer.getPixelRatio();
    this.composer = new EffectComposer(this.renderer);
    this.composer.setPixelRatio(pr);
    this.composer.setSize(this.width, this.height);

    this.renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(this.renderPass);

    const b = this.look.bloom;
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(this.width, this.height), b.strength, b.radius, b.threshold);
    this.composer.addPass(this.bloomPass);

    this.gradePass = new ShaderPass(gradeShader);
    this.gradePass.uniforms.uEnabled.value = 1;
    this.composer.addPass(this.gradePass);

    this._applyLookToGrade(0);
  }

  _applyLookToGrade() {
    const L = this.look;
    const g = L.grade;
    const u = this.gradePass.uniforms;
    u.uExposure.value = g.exposure;
    u.uLift.value = [...g.lift];
    u.uGamma.value = [...g.gamma];
    u.uGain.value = [...g.gain];
    u.uSat.value = g.sat;
    u.uContrast.value = g.contrast;
    u.uVignette.value = g.vignette;
    u.uGrain.value = g.grain;
    u.uAspect.value = this.camera.aspect;
    u.uRes.value = [this.width, this.height];
    this.bloomPass.strength = L.bloom.strength;
    this.bloomPass.radius = L.bloom.radius;
    this.bloomPass.threshold = L.bloom.threshold;
  }

  _applyEnv() {
    if (!this.fx.hdri) {
      this.scene.environment = null;
      return;
    }
    let rt = this.envCache.get(this.look.id);
    if (!rt) {
      rt = bakeStudioEnv(this.renderer, this.look);
      this.envCache.set(this.look.id, rt);
    }
    this.scene.environment = rt.texture;
  }

  // ------------------------------------------------------------------ layout
  // Returns target poses for all five cards for the current state, plus the
  // framing (radius, target y) the camera needs to hold the composition.
  _basePoses(inspecting) {
    const n = EDITIONS.length;
    const spread = this.spread;
    const cs = this.cardScale;
    const poses = new Array(n);
    const mode = inspecting ? 'inspect' : this.state.formation;

    if (mode === 'fan') {
      for (let i = 0; i < n; i++) {
        const k = i - 2;
        poses[i] = {
          x: k * 1.44 * spread,
          y: 1.56 + (2 - Math.abs(k)) * 0.07,
          z: 0.36 - k * k * 0.19,
          rx: 0.07 - Math.abs(k) * 0.012,
          ry: -k * 0.32,
          rz: -k * 0.05,
          s: cs,
        };
      }
    } else if (mode === 'stack') {
      for (let i = 0; i < n; i++) {
        const k = i - 2;
        poses[i] = {
          x: k * 0.09 * spread,
          y: 1.33 + i * 0.108,
          z: -0.5 + i * 0.175,
          rx: -0.1,
          ry: k * -0.075,
          rz: k * 0.024,
          s: cs,
        };
      }
    } else {
      // focus + inspect share the flanking arrangement around focusIndex
      const fi = this.state.focusIndex;
      for (let i = 0; i < n; i++) {
        if (i === fi) {
          if (inspecting) {
            poses[i] = {
              x: 0,
              y: 1.6,
              z: 0.62,
              rx: 0.0,
              ry: this.state.flipped ? Math.PI : 0,
              rz: 0,
              s: cs * 1.06,
            };
          } else {
            poses[i] = { x: 0, y: 1.58, z: 0.5, rx: 0.04, ry: 0, rz: 0, s: cs * 1.08 };
          }
        } else {
          const d = (i - fi + n) % n; // 1..4
          const side = d <= 2 ? 1 : -1;
          const rank = d <= 2 ? d : d - 2;
          poses[i] = {
            x: side * (1.95 + (rank - 1) * 1.12) * spread,
            y: 1.52 - rank * 0.07,
            z: -0.92 - rank * 0.3,
            rx: 0.05,
            ry: side * 0.96,
            rz: side * -0.03,
            s: cs * 0.9,
          };
        }
      }
    }

    const tan = Math.tan(THREE.MathUtils.degToRad(CAM_FOV / 2));
    const aspect = this.camera.aspect;

    // Inspect / flipped showcase framing: the single card is the subject, so
    // frame it directly (accounting for its forward z offset toward the lens).
    if (inspecting) {
      const fz = 0.62;
      const ty = 1.5;
      const needH = CARD_H * cs * 1.06 * 1.24 + 0.32;
      const needW = CARD_W * cs * 1.06 * 1.3 + 0.36;
      const rW = needW / (2 * tan * aspect) + fz;
      const rH = needH / (2 * tan) + fz;
      return { poses, radius: clamp(Math.max(rW, rH), 4.9, 30), ty, mode };
    }

    // framing bounds
    let halfW = 0;
    let yMax = 0;
    let yMin = 99;
    for (let i = 0; i < n; i++) {
      const p = poses[i];
      const hw = (CARD_W / 2) * p.s * Math.max(0.55, Math.cos(p.ry));
      if (mode === 'focus' && i !== this.state.focusIndex) {
        halfW = Math.max(halfW, Math.abs(p.x) + hw * 0.5);
      } else {
        halfW = Math.max(halfW, Math.abs(p.x) + hw);
      }
      yMax = Math.max(yMax, p.y + (CARD_H / 2) * p.s);
      yMin = Math.min(yMin, p.y - (CARD_H / 2) * p.s);
    }
    const floorShow = Math.min(yMin - 0.62, -0.4);
    const ty = (yMax + floorShow) / 2;
    const needW = (halfW * 2 + 0.55) * 1.15;
    // short landscape viewports carry a top bar, so keep extra headroom
    const needH = (yMax - floorShow) * (this.height < 520 ? 1.3 : 1.14);
    const rW = needW / (2 * tan * aspect);
    const rH = needH / (2 * tan);
    const radius = clamp(Math.max(rW, rH), 4.9, 30);
    return { poses, radius, ty, mode };
  }

  _layoutPoses() {
    const inspecting = this.state.inspecting;
    const base = this._basePoses(inspecting);
    const poses = base.poses;
    return { ...base, poses };
  }

  _snapCardsToIntroStart() {
    const spread = this.spread;
    for (let i = 0; i < this.cards.length; i++) {
      const c = this.cards[i];
      const k = i - 2;
      const sx = k * 1.25 * spread;
      const sy = -1.7 + i * 0.08;
      const sz = 4.6 - Math.abs(k) * 0.25;
      c.springs.x.snap(sx);
      c.springs.y.snap(sy);
      c.springs.z.snap(sz);
      c.springs.rx.snap(-1.2);
      c.springs.ry.snap(k * 0.55);
      c.springs.rz.snap(k * 0.5);
      c.springs.s.snap(0.72);
      c.introDone = false;
    }
  }

  // ------------------------------------------------------------------ events
  _bindEvents() {
    const el = this.canvas;

    this._onPointerDown = (e) => {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
      const hit = this._pick(e.clientX, e.clientY);
      this.pointerDownOnCard = hit;
      this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, lastX: e.clientX, lastY: e.clientY, moved: false, total: 0 };
      this._updatePointerNdc(e.clientX, e.clientY);
      el.style.cursor = 'grabbing';
      try {
        el.setPointerCapture(e.pointerId);
      } catch (err) {
        /* noop */
      }
    };

    this._onPointerMove = (e) => {
      this._updatePointerNdc(e.clientX, e.clientY);
      if (this.drag && e.pointerId === this.drag.id) {
        const dx = e.clientX - this.drag.lastX;
        const dy = e.clientY - this.drag.lastY;
        this.drag.lastX = e.clientX;
        this.drag.lastY = e.clientY;
        this.drag.total += Math.abs(dx) + Math.abs(dy);
        if (!this.drag.moved && this.drag.total > 7) this.drag.moved = true;
        if (this.drag.moved) {
          this.orbit.azT = clamp(this.orbit.azT - dx * 0.0042, -AZ_LIMIT, AZ_LIMIT);
          this.orbit.polT = clamp(this.orbit.polT - dy * 0.003, POL_MIN, POL_MAX);
          if (this.state.hoverIndex !== -1) {
            this.state.hoverIndex = -1;
            el.style.cursor = 'grabbing';
          }
        }
        return;
      }
      if (e.pointerType === 'mouse') {
        const hit = this._pick(e.clientX, e.clientY);
        if (hit !== this.state.hoverIndex) this.state.hoverIndex = hit;
        el.style.cursor = hit >= 0 ? 'pointer' : 'grab';
      }
    };

    this._onPointerUp = (e) => {
      if (!this.drag || e.pointerId !== this.drag.id) return;
      const d = this.drag;
      this.drag = null;
      try {
        el.releasePointerCapture(e.pointerId);
      } catch (err) {
        /* noop */
      }
      if (!d.moved) {
        const hit = this._pick(e.clientX, e.clientY);
        if (hit >= 0) this.clickCard(hit);
        else this.clickBackground();
      }
      el.style.cursor = this.state.hoverIndex >= 0 ? 'pointer' : 'grab';
    };

    this._onPointerCancel = (e) => {
      if (this.drag && e.pointerId === this.drag.id) this.drag = null;
      el.style.cursor = 'grab';
    };

    this._onPointerLeave = () => {
      if (!this.drag) {
        this.state.hoverIndex = -1;
        el.style.cursor = 'grab';
      }
    };

    // v2 is a scrolling profile: the wheel is left alone so the page scrolls
    // normally over the hero, and arrow keys only cycle while a card is open.
    this._onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (this.keysEnabled && this.state.inspecting) {
          e.preventDefault();
          this.closeInspect();
        }
        return;
      }
      if (!this.keysEnabled || !this.state.inspecting) return;
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        this.cycle(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this.cycle(-1);
      }
    };

    // A lost WebGL context (mobile GPUs, driver resets) is rebuilt by three;
    // the baked HDRI cube is regenerated so the studio lights come back intact.
    this._onCtxLost = (e) => {
      e.preventDefault();
      this.contextLost = true;
      this.ctxLostCount += 1;
    };
    this._onCtxRestored = () => {
      this.contextLost = false;
      // v2: a host can rebuild the whole stage from scratch after a GPU reset
      // (cleaner than patching composer targets and baked environments in place).
      if (this.onContextRestored) {
        this.onContextRestored();
        return;
      }
      this.envCache.forEach((rt) => rt.dispose());
      this.envCache.clear();
      this._applyEnv();
      this.cards.forEach((c) => {
        [c.frontMat, c.frontPlainMat, c.backMat, c.backPlainMat, c.bodyMat].forEach((m) => {
          m.needsUpdate = true;
        });
      });
    };
    el.addEventListener('webglcontextlost', this._onCtxLost);
    el.addEventListener('webglcontextrestored', this._onCtxRestored);

    el.addEventListener('pointerdown', this._onPointerDown);
    el.addEventListener('pointermove', this._onPointerMove);
    el.addEventListener('pointerup', this._onPointerUp);
    el.addEventListener('pointercancel', this._onPointerCancel);
    el.addEventListener('pointerleave', this._onPointerLeave);
    window.addEventListener('keydown', this._onKeyDown);

    this._ro = new ResizeObserver(() => this.resize());
    this._ro.observe(this.container);
  }

  _updatePointerNdc(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    this.pointerPx.x = clientX;
    this.pointerPx.y = clientY;
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
    this.pointer.set(clamp(nx, -1, 1), clamp(ny, -1, 1));
  }

  _pick(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
    this.raycaster.setFromCamera(new THREE.Vector2(nx, ny), this.camera);
    const hits = this.raycaster.intersectObjects(this.proxies, false);
    if (!hits.length) return -1;
    return hits[0].object.userData.cardIndex;
  }

  // ------------------------------------------------------------------ actions
  clickCard(i) {
    const st = this.state;
    if (st.inspecting && st.focusIndex === i) {
      this.closeInspect();
      return;
    }
    st.focusIndex = i;
    st.inspecting = true;
    st.flipped = true;
    this.orbit.azT = 0;
    this.orbit.polT = 1.3;
    this.emitBurst([0, 1.62, 0.86]);
    this.onInspectChange({ inspecting: true, flipped: true, index: i });
  }

  // Programmatic open used by the edition plates and the configurator's
  // "Inspect in 3D" button: always flips the card and swings to it, even when
  // that card is already the focused one.
  openEdition(i) {
    const n = EDITIONS.length;
    const idx = ((i % n) + n) % n;
    const st = this.state;
    st.focusIndex = idx;
    st.inspecting = true;
    st.flipped = true;
    st.hoverIndex = -1;
    this.orbit.azT = 0;
    this.orbit.polT = 1.3;
    this.emitBurst([0, 1.62, 0.86]);
    this.onInspectChange({ inspecting: true, flipped: true, index: idx });
  }

  // If a card is already open, hand the flip to edition i without changing
  // formation (used to keep an open sheet in sync with the selector).
  focusEdition(i) {
    const n = EDITIONS.length;
    const idx = ((i % n) + n) % n;
    const st = this.state;
    if (!st.inspecting || st.focusIndex === idx) return;
    st.focusIndex = idx;
    st.flipped = true;
    this.emitBurst([0, 1.62, 0.86]);
    this.onInspectChange({ inspecting: true, flipped: true, index: idx });
  }

  setActive(on) {
    this.active = !!on;
  }

  clickBackground() {
    if (this.state.inspecting) this.closeInspect();
  }

  closeInspect() {
    if (!this.state.inspecting && !this.state.flipped) return;
    this.state.inspecting = false;
    this.state.flipped = false;
    this.state.hoverIndex = -1;
    this.orbit.azT = 0;
    this.orbit.polT = DEFAULT_POLAR;
    this.onInspectChange({ inspecting: false, flipped: false, index: this.state.focusIndex });
  }

  cycle(dir) {
    const st = this.state;
    const n = EDITIONS.length;
    st.hoverIndex = -1;
    if (st.inspecting) {
      st.focusIndex = (st.focusIndex + dir + n) % n;
      st.flipped = true;
      this.emitBurst([0, 1.62, 0.86]);
    } else if (st.formation === 'focus') {
      st.focusIndex = (st.focusIndex + dir + n) % n;
      this.emitBurst([0, 1.62, 0.7]);
    } else {
      st.formation = 'focus';
      st.focusIndex = (st.focusIndex + dir + n) % n;
      this.emitBurst([0, 1.62, 0.7]);
    }
    this.onInspectChange({ inspecting: st.inspecting, flipped: st.flipped, index: st.focusIndex, formation: st.formation });
  }

  setFormation(name) {
    if (this.state.formation === name && !this.state.inspecting) return;
    this.state.formation = name;
    this.state.inspecting = false;
    this.state.flipped = false;
    this.state.hoverIndex = -1;
    if (name === 'fan' || name === 'stack') this.state.focusIndex = 2;
    this.orbit.azT = clamp(this.orbit.azT, -AZ_LIMIT, AZ_LIMIT);
    this.orbit.polT = DEFAULT_POLAR;
    this.emitBurst([0, 1.58, 0.7]);
    this.onInspectChange({ inspecting: false, flipped: false, index: this.state.focusIndex, formation: name });
  }

  dealAgain() {
    this.state.inspecting = false;
    this.state.flipped = false;
    this.intro = { t: 0, active: true };
    this._snapCardsToIntroStart();
    this.orbit.azT = 0;
    this.orbit.polT = DEFAULT_POLAR;
    this.orbit.r = this.orbit.rT * 1.14;
    this.onInspectChange({ inspecting: false, flipped: false, index: this.state.focusIndex });
  }

  setLook(id) {
    const look = LOOK_MAP[id];
    if (!look || look.id === this.look.id) return;
    this.look = look;
    const L = look;

    this.scene.background = new THREE.Color(L.bg);
    this.fog.color.set(L.fog);
    this.floorOpacity = L.floorOpacity ?? 0.62;
    this.floorMat.opacity = this.fx.reflection ? this.floorOpacity : 0.94;
    this.floorMat.color.set(L.floorTint);
    this.reflector.material.uniforms.color.value.set(L.reflectorTint);

    this.keyLight.color.set(L.key.color);
    this.keyLight.intensity = L.key.intensity;
    this.rimLight.color.set(L.rim.color);
    this.rimLight.intensity = L.rim.intensity;
    this.fillLight.color.set(L.fill.color);
    this.fillLight.intensity = L.fill.intensity;

    this.shafts.forEach((s) => {
      s.mat.uniforms.uColor.value = new THREE.Color(L[s.def.c]).toArray();
      s.mat.uniforms.uIntensity.value = L.shaftIntensity * s.def.k;
    });
    this.dustMat.uniforms.uColor.value = new THREE.Color(L.dust).toArray();
    this.dustMat.uniforms.uIntensity.value = L.dustIntensity;
    // subtle trim: each look also re-tints the body metal toward the air
    this._applyLookToGrade();
    this._applyEnv();
    if (this.onLookChange) this.onLookChange(L.id);
  }

  setFX(key, on) {
    if (!(key in this.fx)) return;
    this.fx[key] = !!on;
    const now = !!on;
    switch (key) {
      case 'pbr': {
        this.cards.forEach((c) => {
          c.front.material = now ? c.frontMat : c.frontPlainMat;
          c.back.material = now ? c.backMat : c.backPlainMat;
          c.overlay.visible = now;
        });
        break;
      }
      case 'shadows': {
        this.keyLight.castShadow = now;
        this.contactGroup.visible = now;
        break;
      }
      case 'hdri': {
        this._applyEnv();
        break;
      }
      case 'reflection': {
        this.reflector.visible = now;
        this.floorMat.opacity = now ? this.floorOpacity : 0.94;
        break;
      }
      case 'fog': {
        this.shaftGroup.visible = now;
        this.scene.fog = now ? this.fog : null;
        break;
      }
      case 'particles': {
        this.dust.visible = now;
        this.burst.visible = now;
        break;
      }
      case 'grading': {
        this.bloomPass.enabled = now;
        this.gradePass.uniforms.uEnabled.value = now ? 1 : 0;
        break;
      }
      default:
        break;
    }
  }

  setKeysEnabled(on) {
    this.keysEnabled = !!on;
  }

  setReducedMotion(on) {
    this.reducedMotion = !!on;
  }

  // ------------------------------------------------------------------- resize
  resize() {
    const w = Math.max(1, this.container.clientWidth);
    const h = Math.max(1, this.container.clientHeight);
    if (w === this.width && h === this.height) return;
    this.width = w;
    this.height = h;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.composer.setPixelRatio(this.renderer.getPixelRatio());
    this.composer.setSize(w, h);
    const pr = this.renderer.getPixelRatio();
    const rw = clamp(Math.round(w * pr * 0.5), 256, 1024);
    const rh = clamp(Math.round(h * pr * 0.5), 256, 1024);
    const rt = this.reflector.getRenderTarget();
    if (rt && rt.setSize) rt.setSize(rw, rh);
    this.gradePass.uniforms.uAspect.value = this.camera.aspect;
    this.gradePass.uniforms.uRes.value = [w, h];

    const wasCompact = this.compact;
    this.compact = this.camera.aspect < 0.8;
    this.spread = this.compact ? 0.62 : 1.0;
    this.cardScale = this.compact ? 0.95 : 1.0;
    if (wasCompact !== this.compact) {
      // re-seat instantly so a rotate between portrait and landscape stays framed
      const lay = this._layoutPoses();
      this.orbit.rT = lay.radius;
      this.orbit.r = lay.radius;
      this.orbit.tyT = lay.ty;
      this.orbit.ty = lay.ty;
    }
  }

  // -------------------------------------------------------------------- frame
  _applyCamera(dt) {
    const o = this.orbit;
    if (dt > 0) {
      o.az = damp(o.az, o.azT, 6.5, dt);
      o.pol = damp(o.pol, o.polT, 6.5, dt);
      o.r = damp(o.r, o.rT, 4.2, dt);
      o.ty = damp(o.ty, o.tyT, 4.6, dt);
      o.tz = damp(o.tz, o.tzT, 4.6, dt);
    }
    const sp = Math.sin(o.pol);
    const cp = Math.cos(o.pol);
    this.camera.position.set(
      Math.sin(o.az) * sp * o.r,
      o.ty + cp * o.r,
      o.tz + Math.cos(o.az) * sp * o.r
    );
    this.camera.lookAt(0, o.ty, o.tz);
  }

  _tick(now) {
    if (this.disposed) return;
    this._raf = requestAnimationFrame(this._tick);
    const rawDt = (now - this._last) / 1000;
    const dt = clamp(Number.isFinite(rawDt) ? rawDt : 0.016, 0.001, 0.1);
    this._last = now;

    // ambient clock (frozen under reduced motion)
    if (!this.reducedMotion) this.animTime += dt;
    // the intro deal runs on wall-clock time so slow devices still settle in ~1.6 s
    if (this.intro.active) this.intro.t += this.reducedMotion ? 10 : Math.min(0.2, Math.max(0, rawDt));

    // Pause the GPU while the hero is scrolled out of view.
    if (!this.active) return;

    this._update(dt);
    this.composer.render();

    this.frames += 1;
    if (!this.ready && this.frames >= 3) {
      this.ready = true;
      window.__LUMEN_READY__ = true;
    }
  }

  _update(dt) {
    const t = this.animTime;
    const st = this.state;
    const lay = this._layoutPoses();
    const poses = lay.poses;

    // camera framing follows the layout (unless mid-intro, which pulls back)
    const introActive = this.intro.active;
    if (!introActive) {
      this.orbit.rT = lay.radius;
      this.orbit.tyT = lay.ty;
    }

    // pointer tilt (NDC)
    const px = this.drag && this.drag.moved ? this.tiltHold?.x ?? 0 : this.pointer.x;
    const py = this.drag && this.drag.moved ? this.tiltHold?.y ?? 0 : this.pointer.y;
    this.tiltHold = { x: px, y: py };

    // hover smoothing
    for (let i = 0; i < this.cards.length; i++) {
      const c = this.cards[i];
      const targetHover = i === st.hoverIndex && !(this.drag && this.drag.moved) ? 1 : 0;
      c.hover = damp(c.hover, targetHover, 12, dt);
    }

    for (let i = 0; i < this.cards.length; i++) {
      const c = this.cards[i];
      const p = poses[i];
      const k = i - 2;

      // --- target pose with hover & inspect tilt
      let tx = p.x;
      let ty = p.y;
      let tz = p.z;
      let trx = p.rx;
      let tryy = p.ry;
      let trz = p.rz;
      let ts = p.s;

      const isFocus = st.focusIndex === i && (st.inspecting || st.formation === 'focus');
      const hov = c.hover;

      if (hov > 0.001) {
        ty += 0.2 * hov;
        tz += 0.12 * hov;
        ts *= 1 + 0.055 * hov;
        trx += -py * 0.19 * hov;
        tryy += px * 0.34 * hov;
        trz += -px * 0.03 * hov;
      }
      if (st.inspecting && isFocus) {
        // the flipped showcase card leans toward the cursor so the engraved
        // backplate and foil catch the studio lights
        trx += -py * 0.12 + Math.sin(t * 0.5) * 0.012 * (this.reducedMotion ? 0 : 1);
        tryy += px * 0.2;
      }

      // --- idle float (fan & stack only, frozen for reduced motion)
      if (!this.reducedMotion && !(st.inspecting && isFocus)) {
        const amp = st.formation === 'stack' && !st.inspecting ? 0.5 : 1;
        ty += Math.sin(t * 0.62 + i * 0.92) * 0.042 * amp;
        trx += Math.sin(t * 0.47 + i * 0.7) * 0.022 * amp;
        tryy += Math.sin(t * 0.38 + i * 0.85) * 0.024 * amp;
        trz += Math.sin(t * 0.52 + i * 1.1) * 0.008 * amp;
      }

      // --- intro deal sweep (staggered spring fan-deal)
      const s = c.springs;
      if (introActive) {
        const delay = i * 0.11;
        const dur = 1.12;
        const raw = clamp((this.intro.t - delay) / dur, 0, 1);
        if (raw < 1) {
          const e = easeOutBack(raw);
          const sx = k * 1.25 * this.spread;
          const sy = -1.75 + i * 0.08;
          const sz = 4.8 - Math.abs(k) * 0.25;
          s.x.snap(lerp(sx, tx, e));
          s.y.snap(lerp(sy, ty, e));
          s.z.snap(lerp(sz, tz, e));
          s.rx.snap(lerp(-1.22, trx, e));
          s.ry.snap(lerp(k * 0.55, tryy, e));
          s.rz.snap(lerp(k * 0.52, trz, e));
          s.s.snap(lerp(0.7, ts, e));
          c.introDone = false;
        } else {
          if (!c.introDone) {
            s.x.snap(tx);
            s.y.snap(ty);
            s.z.snap(tz);
            s.rx.snap(trx);
            s.ry.snap(tryy);
            s.rz.snap(trz);
            s.s.snap(ts);
            c.introDone = true;
          }
          s.x.t = tx;
          s.y.t = ty;
          s.z.t = tz;
          s.rx.t = trx;
          s.ry.t = tryy;
          s.rz.t = trz;
          s.s.t = ts;
          s.x.step(dt);
          s.y.step(dt);
          s.z.step(dt);
          s.rx.step(dt);
          s.ry.step(dt);
          s.rz.step(dt);
          s.s.step(dt);
        }
      } else {
        s.x.t = tx;
        s.y.t = ty;
        s.z.t = tz;
        s.rx.t = trx;
        s.ry.t = tryy;
        s.rz.t = trz;
        s.s.t = ts;
        s.x.step(dt);
        s.y.step(dt);
        s.z.step(dt);
        s.rx.step(dt);
        s.ry.step(dt);
        s.rz.step(dt);
        s.s.step(dt);
      }

      c.group.position.set(s.x.v, s.y.v, s.z.v);
      c.group.rotation.set(s.rx.v, s.ry.v, s.rz.v);
      c.group.scale.setScalar(Math.max(0.05, s.s.v));
      c.group.updateMatrixWorld();

      // --- foil overlay uniforms
      const u = c.overlayMat.uniforms;
      u.uTime.value = t;
      const tiltX = (isFocus && st.inspecting ? px * 0.8 : hov * px) + Math.sin(t * 0.4 + i) * 0.12 * (this.reducedMotion ? 0 : 1);
      const tiltY = (isFocus && st.inspecting ? py * 0.8 : hov * py) + Math.sin(t * 0.33 + i * 1.7) * 0.1 * (this.reducedMotion ? 0 : 1);
      u.uTilt.value[0] = tiltX;
      u.uTilt.value[1] = tiltY;
      u.uKeyDir.value[0] = 3.1;
      u.uKeyDir.value[1] = 7.4;
      u.uKeyDir.value[2] = 4.4;

      // --- dynamic contact shadow reacts to elevation
      const sh = this.contactShadows[i];
      const worldY = s.y.v;
      const bottomY = worldY - (CARD_H / 2) * s.s.v;
      const elev = clamp(bottomY / 1.55, 0, 1);
      const shOp = lerp(0.66, 0.14, elev);
      sh.mat.opacity = shOp;
      const shScale = lerp(0.86, 1.42, elev) * s.s.v * (1 + 0.05 * hov);
      sh.grp.position.set(s.x.v + 0.12 + elev * 0.22, FLOOR_Y + 0.009, s.z.v + 0.02 + elev * 0.1);
      sh.grp.rotation.y = s.ry.v;
      sh.mesh.scale.set(shScale * 0.9, shScale * 0.78, 1);
      sh.mesh.rotation.z = 0;
    }

    // end of intro
    if (introActive && this.intro.t > 4 * 0.11 + 1.12 + 0.04) {
      this.intro.active = false;
    }

    // fog density scales with camera distance so every aspect ratio reads the same
    if (this.fx.fog) {
      this.fog.density = this.look.fogDensity * (7.4 / Math.max(4.5, this.orbit.r));
      this.fog.color.set(this.look.fog);
    }

    // uniforms on shared shaders
    this.shafts.forEach((sh) => {
      sh.mat.uniforms.uTime.value = t;
    });
    this.dustMat.uniforms.uTime.value = t;
    this.dustMat.uniforms.uMotion.value = this.reducedMotion ? 0 : 1;
    this.dustMat.uniforms.uOpacity.value = this.reducedMotion ? 0.45 : 1;
    this.burstMat.uniforms.uTime.value = t;
    this.gradePass.uniforms.uTime.value = t;

    this._applyCamera(dt);
  }

  // -------------------------------------------------------------- test hooks
  getCardScreenPos(i) {
    const c = this.cards[i];
    const v = new THREE.Vector3();
    c.group.getWorldPosition(v);
    v.project(this.camera);
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: rect.left + (v.x * 0.5 + 0.5) * rect.width,
      y: rect.top + (-v.y * 0.5 + 0.5) * rect.height,
      ndcX: v.x,
      ndcY: v.y,
    };
  }

  getState() {
    return {
      formation: this.state.formation,
      focusIndex: this.state.focusIndex,
      inspecting: this.state.inspecting,
      flipped: this.state.flipped,
      hoverIndex: this.state.hoverIndex,
      fx: { ...this.fx },
      look: this.look.id,
      compact: this.compact,
      introActive: this.intro.active,
      az: this.orbit.az,
      pol: this.orbit.pol,
      radius: this.orbit.r,
      frames: this.frames,
      animTime: this.animTime,
      active: this.active,
      envReady: !!this.scene.environment,
      reflectorVisible: this.reflector.visible,
      fogAttached: !!this.scene.fog,
      shaftsVisible: this.shaftGroup.visible,
      shadows: this.keyLight.castShadow,
      dustVisible: this.dust.visible,
      gradeEnabled: this.gradePass.uniforms.uEnabled.value > 0.5,
      bloomEnabled: this.bloomPass.enabled,
      burstStart: this.burstMat.uniforms.uStart.value,
      contextLost: !!this.contextLost,
      ctxLostCount: this.ctxLostCount,
    };
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    cancelAnimationFrame(this._raf);
    const el = this.canvas;
    el.removeEventListener('webglcontextlost', this._onCtxLost);
    el.removeEventListener('webglcontextrestored', this._onCtxRestored);
    el.removeEventListener('pointerdown', this._onPointerDown);
    el.removeEventListener('pointermove', this._onPointerMove);
    el.removeEventListener('pointerup', this._onPointerUp);
    el.removeEventListener('pointercancel', this._onPointerCancel);
    el.removeEventListener('pointerleave', this._onPointerLeave);
    window.removeEventListener('keydown', this._onKeyDown);
    if (this._ro) this._ro.disconnect();
    this.envCache.forEach((rt) => rt.dispose());
    this.envCache.clear();
    this.cards.forEach((c) => {
      c.frontMat.dispose();
      c.frontPlainMat.dispose();
      c.backMat.dispose();
      c.backPlainMat.dispose();
      c.bodyMat.dispose();
      c.overlayMat.dispose();
      Object.values(c.tex).forEach((t) => t && t.isTexture && t.dispose());
    });
    this.composer.dispose && this.composer.dispose();
    this.renderer.dispose();
    if (el.parentNode) el.parentNode.removeChild(el);
    if (window.__LUMEN_STAGE__ === this) window.__LUMEN_STAGE__ = null;
  }
}
