// Sorel Optics — the Three.js r170 stage.
// A procedural anamorphic cinema lens: anodised slate barrel with knurled
// focus rings, brass index marks, an engraved barrel band, a nine-blade iris
// that opens and closes, four coated glass elements (transmission + iridescence)
// and a triangular glass prism. Scrolling explodes the barrel along its axis
// while the camera swings to a profile view; hovering breathes the iris in and
// clicking the glass opens it wide.

import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  createBrushedTexture,
  createLabelTexture,
  createGlowTexture,
  createStreakTexture,
} from './textures.js';

const FOV = 30;
const TAN_HALF = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
const IRIS_BLADES = 9;
const IRIS_R_IN = 0.64;
const IRIS_R_OUT = 1.25;

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (cur, target, lambda, dt) => cur + (target - cur) * (1 - Math.exp(-lambda * dt));
const smoothstep = (t) => {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
};
const easeInOut = (t) => {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

// ---------------------------------------------------------------- geometry

function ringGeo(rIn, rOut, depth, curveSegments = 56) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, rOut, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, 0, rIn, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments });
  g.translate(0, 0, -depth / 2);
  return g;
}

function knurlGeo(rOut, rIn, teeth, depth, toothDepth = 0.03) {
  const shape = new THREE.Shape();
  const n = teeth * 2;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = i % 2 === 0 ? rOut : rOut - toothDepth;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const hole = new THREE.Path();
  hole.absarc(0, 0, rIn, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 40 });
  g.translate(0, 0, -depth / 2);
  return g;
}

function tubeGeo(r, depth, seg = 64, open = true) {
  const g = new THREE.CylinderGeometry(r, r, depth, seg, 1, open);
  g.rotateX(Math.PI / 2);
  return g;
}

// Coated glass element: solid of revolution around Z. Center sits at z = 0.
function elementGeo(radius, thickness, sagF, sagB, ringSeg = 14) {
  const pts = [];
  const half = thickness / 2;
  for (let i = 0; i <= ringSeg; i++) {
    const u = i / ringSeg;
    const r = Math.max(0.0005, u * radius);
    pts.push(new THREE.Vector2(r, half - sagF * u * u));
  }
  for (let i = ringSeg; i >= 0; i--) {
    const u = i / ringSeg;
    const r = Math.max(0.0005, u * radius);
    pts.push(new THREE.Vector2(r, -half + sagB * u * u));
  }
  const g = new THREE.LatheGeometry(pts, 64);
  g.rotateX(Math.PI / 2);
  g.computeVertexNormals();
  return g;
}

function bladeGeo(halfSpan = 0.5, seg = 14) {
  const shape = new THREE.Shape();
  shape.moveTo(Math.cos(-halfSpan) * IRIS_R_OUT, Math.sin(-halfSpan) * IRIS_R_OUT);
  shape.absarc(0, 0, IRIS_R_OUT, -halfSpan, halfSpan, false);
  shape.lineTo(Math.cos(halfSpan) * IRIS_R_IN, Math.sin(halfSpan) * IRIS_R_IN);
  shape.absarc(0, 0, IRIS_R_IN, halfSpan, -halfSpan, true);
  shape.closePath();
  return new THREE.ShapeGeometry(shape, seg);
}

// ---------------------------------------------------------------- stage

export class SorelStage {
  constructor(container, opts = {}) {
    this.container = container;
    this.reducedMotion = !!opts.reducedMotion;
    this.onContextRestored = typeof opts.onContextRestored === 'function' ? opts.onContextRestored : null;
    this.explodeTarget = 0;
    this.explode = 0;
    this.hoverT = 0;
    this.hovering = false;
    this.latch = false;
    this.latchT = 0;
    this.irisOpen = 0.72;
    this.irisHole = 0.42;
    this.pointer = new THREE.Vector2(2, 2); // NDC, far off-screen initially
    this.parallax = { x: 0, y: 0 };
    this.animTime = 0;
    this.frames = 0;
    this.ready = false;
    this.disposed = false;
    this.active = true;
    this.dirty = true;
    this.ctxLost = 0;

    const w = Math.max(1, container.clientWidth);
    const h = Math.max(1, container.clientHeight);
    this.width = w;
    this.height = h;
    this.aspect = w / h;
    this.narrow = this.aspect < 0.82;

    this.renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: false,
      stencil: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.setSize(w, h);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.canvas = this.renderer.domElement;
    this.canvas.classList.add('sorel-canvas');
    this.canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(this.canvas);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(FOV, this.aspect, 0.1, 120);
    this.camera.position.set(0, 0, 9);

    // environment (studio HDRI)
    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envRT = this.pmrem.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 0.85;
    this.pmrem.dispose();

    // shared textures
    this.tex = {
      brushed: createBrushedTexture(),
      label: createLabelTexture(),
      glow: createGlowTexture(),
      streak: createStreakTexture(),
    };
    this.tex.brushed.repeat.set(3, 1);

    this.rig = new THREE.Group();
    this.scene.add(this.rig);

    this._buildBackdrop();
    this._buildLights();
    this._buildMaterials();
    this._buildLens();
    this._buildPrism();
    this._buildDust();
    this._buildStreak();

    this._bind();
    this._resize(true);
    this._applyExplode(0);
    this._updateIrisGeometry(0.36, true);

    window.__SOREL_STAGE__ = this;

    this._last = performance.now();
    this._tick = this._tick.bind(this);
    this._raf = requestAnimationFrame(this._tick);
  }

  // ------------------------------------------------------------- backdrop
  _buildBackdrop() {
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {},
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vec3 d = normalize(vDir);
          vec3 lo = vec3(0.052, 0.062, 0.080);
          vec3 hi = vec3(0.086, 0.100, 0.126);
          vec3 col = mix(lo, hi, smoothstep(-0.7, 0.8, d.y));
          float cy = pow(max(0.0, dot(d, normalize(vec3(0.52, 0.40, -0.75)))), 5.0);
          float am = pow(max(0.0, dot(d, normalize(vec3(-0.62, -0.30, -0.72)))), 5.0);
          col += vec3(0.345, 0.769, 0.867) * cy * 0.085;
          col += vec3(0.910, 0.643, 0.290) * am * 0.070;
          // faint vignette toward the screen edge direction
          col *= 1.0 - 0.16 * smoothstep(0.2, 0.95, abs(d.x));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    this.backdrop = new THREE.Mesh(new THREE.SphereGeometry(48, 40, 24), mat);
    this.scene.add(this.backdrop);
  }

  // --------------------------------------------------------------- lights
  _buildLights() {
    this.keyLight = new THREE.DirectionalLight('#fff0dc', 3.0);
    this.keyLight.position.set(3.6, 4.4, 5.4);
    this.scene.add(this.keyLight);

    this.cyanRim = new THREE.DirectionalLight('#58C4DD', 3.4);
    this.cyanRim.position.set(-4.6, 1.8, -2.6);
    this.scene.add(this.cyanRim);

    this.amberRim = new THREE.DirectionalLight('#E8A44A', 2.5);
    this.amberRim.position.set(-2.2, -3.6, 2.4);
    this.scene.add(this.amberRim);

    this.fill = new THREE.DirectionalLight('#bcd3e6', 0.85);
    this.fill.position.set(0.6, 0.8, 6.2);
    this.scene.add(this.fill);
  }

  // ------------------------------------------------------------ materials
  _buildMaterials() {
    const brushed = this.tex.brushed;
    const metal = (color, rough, extra = {}) =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(color),
        metalness: 0.94,
        roughness: rough,
        roughnessMap: brushed,
        bumpMap: brushed,
        bumpScale: 0.005,
        envMapIntensity: 1.0,
        ...extra,
      });

    this.mat = {
      slate: metal('#20262f', 0.92, { side: THREE.DoubleSide }),
      gunmetal: metal('#2b323d', 0.86, { side: THREE.DoubleSide }),
      steel: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#9aa4b0'),
        metalness: 1,
        roughness: 0.24,
        envMapIntensity: 1.15,
      }),
      brass: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#c9943f'),
        metalness: 1,
        roughness: 0.3,
        envMapIntensity: 1.2,
      }),
      amber: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#E8A44A'),
        emissive: new THREE.Color('#E8A44A'),
        emissiveIntensity: 0.55,
        metalness: 0.5,
        roughness: 0.4,
      }),
      cyan: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#58C4DD'),
        emissive: new THREE.Color('#58C4DD'),
        emissiveIntensity: 0.65,
        metalness: 0.4,
        roughness: 0.4,
      }),
      bladeA: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#3a4656'),
        metalness: 0.86,
        roughness: 0.28,
        envMapIntensity: 1.5,
        side: THREE.DoubleSide,
      }),
      bladeB: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#5d6d82'),
        metalness: 0.88,
        roughness: 0.24,
        envMapIntensity: 1.55,
        side: THREE.DoubleSide,
      }),
      cavity: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#05070a'),
        metalness: 0.2,
        roughness: 0.72,
      }),
      label: new THREE.MeshBasicMaterial({ map: this.tex.label, toneMapped: true }),
      coatCyan: new THREE.MeshBasicMaterial({
        color: new THREE.Color('#58C4DD'),
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
      coatAmber: new THREE.MeshBasicMaterial({
        color: new THREE.Color('#E8A44A'),
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    };

    this.mat.glassCyan = (thick = 0.3) =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#e8f7fb'),
        metalness: 0,
        roughness: 0.03,
        transmission: 1,
        thickness: thick,
        ior: 1.52,
        attenuationColor: new THREE.Color('#6fd2e6'),
        attenuationDistance: 0.5,
        clearcoat: 1,
        clearcoatRoughness: 0.03,
        iridescence: 1,
        iridescenceIOR: 1.32,
        iridescenceThicknessRange: [160, 540],
        envMapIntensity: 1.55,
        specularIntensity: 1,
        side: THREE.FrontSide,
      });
    this.mat.glassAmber = (thick = 0.24) =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#fbf2e4'),
        metalness: 0,
        roughness: 0.03,
        transmission: 1,
        thickness: thick,
        ior: 1.52,
        attenuationColor: new THREE.Color('#efae5c'),
        attenuationDistance: 0.55,
        clearcoat: 1,
        clearcoatRoughness: 0.03,
        iridescence: 1,
        iridescenceIOR: 1.36,
        iridescenceThicknessRange: [120, 460],
        envMapIntensity: 1.55,
        specularIntensity: 1,
        side: THREE.FrontSide,
      });
  }

  // --------------------------------------------------------- lens parts
  _part(group, baseZ, ex) {
    group.userData.base = new THREE.Vector3(0, 0, baseZ);
    group.userData.ex = new THREE.Vector3(ex.x || 0, ex.y || 0, ex.z || 0);
    group.userData.exRot = new THREE.Vector3(ex.rx || 0, ex.ry || 0, ex.rz || 0);
    group.position.set(0, 0, baseZ);
    this.lens.add(group);
    this.parts.push(group);
    return group;
  }

  _mesh(geo, mat, x = 0, y = 0, z = 0) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    return m;
  }

  _glassElement(radius, thickness, sagF, sagB, coatMat, bodyMat) {
    const g = new THREE.Group();
    g.add(this._mesh(elementGeo(radius, thickness, sagF, sagB), bodyMat));
    const rimZ = thickness / 2 - sagF;
    const torus = this._mesh(new THREE.TorusGeometry(radius * 0.992, 0.0105, 6, 80), coatMat, 0, 0, rimZ * 0.4);
    g.add(torus);
    return g;
  }

  _addMarks(group, z, r, count, len, opts = {}) {
    const geo = new THREE.BoxGeometry(opts.w || 0.018, len, 0.012);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + (opts.offset || 0);
      let mat = opts.mat;
      let scaleY = 1;
      if (opts.major && i % opts.major === 0) {
        mat = opts.majorMat || opts.mat;
        scaleY = 1.35;
      }
      const m = new THREE.Mesh(geo, mat);
      m.position.set(Math.cos(a) * r, Math.sin(a) * r, z);
      m.rotation.z = a - Math.PI / 2;
      m.scale.y = scaleY;
      group.add(m);
    }
  }

  _buildLens() {
    this.lens = new THREE.Group();
    this.rig.add(this.lens);
    this.parts = [];
    this.blades = [];

    // ---- 1. front ring: knurled front barrel + engraved label band
    {
      const g = new THREE.Group();
      g.add(this._mesh(knurlGeo(1.5, 1.4, 104, 0.28, 0.034), this.mat.gunmetal, 0, 0, 0.01));
      g.add(this._mesh(ringGeo(1.33, 1.5, 0.03), this.mat.slate, 0, 0, 0.15));
      g.add(this._mesh(new THREE.TorusGeometry(1.365, 0.011, 8, 96), this.mat.amber, 0, 0, 0.168));
      // inner baffle
      const baffle = this._mesh(tubeGeo(1.33, 0.12, 72), this.mat.slate, 0, 0, 0.09);
      g.add(baffle);
      // engraved label band facing +Z (theta 0)
      const bandGeo = new THREE.CylinderGeometry(1.478, 1.478, 0.22, 72, 1, true, -0.55, 1.1);
      bandGeo.rotateX(Math.PI / 2);
      g.add(this._mesh(bandGeo, this.mat.label, 0, 0, -0.24));
      // back fill of the label band
      g.add(this._mesh(tubeGeo(1.47, 0.22, 72), this.mat.slate, 0, 0, -0.24));
      g.add(this._mesh(tubeGeo(1.44, 0.07, 72), this.mat.gunmetal, 0, 0, -0.1));
      // fine ticks on the front lip
      this._addMarks(g, 0.168, 1.425, 48, 0.055, { mat: this.mat.brass, w: 0.012 });
      for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2 + Math.PI / 4;
        const m = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.09, 0.014), this.mat.amber);
        m.position.set(Math.cos(a) * 1.42, Math.sin(a) * 1.42, 0.168);
        m.rotation.z = a - Math.PI / 2;
        g.add(m);
      }
      this._part(g, 0.97, { x: 0.08, y: 0.14, z: 1.2, ry: 0.24, rz: 0.05, rx: -0.04 });
      this.frontRing = g;
    }

    // ---- 2. glass A (front biconvex, cyan coat)
    {
      const g = this._glassElement(1.22, 0.3, 0.16, 0.12, this.mat.coatCyan, this.mat.glassCyan(0.3));
      this._part(g, 0.52, { x: -0.1, y: 0.1, z: 0.84, rx: -0.05, ry: 0.08 });
      this.glassA = g;
    }

    // ---- 3. focus ring: chunky knurl + brass / amber index marks
    {
      const g = new THREE.Group();
      g.add(this._mesh(knurlGeo(1.56, 1.45, 76, 0.26, 0.042), this.mat.slate, 0, 0, 0));
      g.add(this._mesh(ringGeo(1.42, 1.56, 0.024), this.mat.gunmetal, 0, 0, 0.142));
      g.add(this._mesh(ringGeo(1.42, 1.56, 0.024), this.mat.gunmetal, 0, 0, -0.142));
      g.add(this._mesh(tubeGeo(1.4, 0.26, 96), this.mat.slate, 0, 0, 0));
      this._addMarks(g, 0.156, 1.49, 36, 0.08, {
        mat: this.mat.brass,
        w: 0.018,
        major: 6,
        majorMat: this.mat.amber,
      });
      // single cyan distance index
      const idx = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.105, 0.016), this.mat.cyan);
      idx.position.set(Math.cos(1.15) * 1.485, Math.sin(1.15) * 1.485, 0.158);
      idx.rotation.z = 1.15 - Math.PI / 2;
      g.add(idx);
      // thin amber witness line on the outer knurl edge
      g.add(this._mesh(new THREE.TorusGeometry(1.565, 0.008, 6, 96), this.mat.amber, 0, 0, -0.02));
      this._part(g, 0.33, { x: 0.05, y: -0.05, z: 0.48, ry: 0.2, rz: 0.1 });
      this.focusRing = g;
    }

    // ---- 4. glass B (meniscus, amber coat)
    {
      const g = this._glassElement(1.08, 0.22, -0.035, 0.1, this.mat.coatAmber, this.mat.glassAmber(0.24));
      this._part(g, 0.13, { x: -0.05, y: 0.09, z: -0.04, rx: 0.04 });
      this.glassB = g;
    }

    // ---- 5. iris unit: seat ring, cavity plate and nine blades
    {
      const g = new THREE.Group();
      g.add(this._mesh(tubeGeo(1.4, 0.24, 96), this.mat.slate, 0, 0, 0));
      g.add(this._mesh(ringGeo(1.13, 1.4, 0.03), this.mat.gunmetal, 0, 0, 0.12));
      g.add(this._mesh(ringGeo(1.13, 1.4, 0.03), this.mat.gunmetal, 0, 0, -0.12));
      const plate = this._mesh(new THREE.CircleGeometry(1.16, 64), this.mat.cavity, 0, 0, -0.09);
      g.add(plate);
      // faint amber witness ring at the lip
      g.add(this._mesh(new THREE.TorusGeometry(1.145, 0.008, 6, 96), this.mat.amber, 0, 0, 0.138));
      const baseGeo = bladeGeo(0.5, 14);
      this.bladeGeos = [];
      for (let i = 0; i < IRIS_BLADES; i++) {
        const geo = baseGeo.clone();
        const mesh = new THREE.Mesh(geo, i % 2 === 0 ? this.mat.bladeA : this.mat.bladeB);
        mesh.position.z = 0.015 + i * 0.0032;
        mesh.userData.baseAngle = (i / IRIS_BLADES) * Math.PI * 2;
        mesh.rotation.z = mesh.userData.baseAngle;
        g.add(mesh);
        this.blades.push(mesh);
        this.bladeGeos.push(geo);
        geo.userData = { rest: Float32Array.from(geo.attributes.position.array) };
      }
      baseGeo.dispose();
      this._part(g, -0.03, { x: 0, y: 0.3, z: -0.44, ry: -0.52 });
      this.irisUnit = g;
    }

    // ---- 6. glass C (biconvex, cyan coat)
    {
      const g = this._glassElement(1.02, 0.24, 0.12, 0.12, this.mat.coatCyan, this.mat.glassCyan(0.26));
      this._part(g, -0.27, { x: 0.07, y: -0.08, z: -0.68, ry: -0.12 });
      this.glassC = g;
    }

    // ---- 7. rear barrel tube
    {
      const g = new THREE.Group();
      g.add(this._mesh(tubeGeo(1.44, 0.34, 96), this.mat.slate, 0, 0, 0));
      g.add(this._mesh(ringGeo(1.29, 1.44, 0.026), this.mat.gunmetal, 0, 0, 0.17));
      g.add(this._mesh(ringGeo(1.29, 1.44, 0.026), this.mat.gunmetal, 0, 0, -0.17));
      g.add(this._mesh(new THREE.TorusGeometry(1.444, 0.011, 6, 96), this.mat.brass, 0, 0, 0.0));
      this._part(g, -0.52, { x: 0, y: 0, z: -0.94 });
      this.barrelRear = g;
    }

    // ---- 8. glass D (rear element, amber coat)
    {
      const g = this._glassElement(0.86, 0.2, 0.1, 0.08, this.mat.coatAmber, this.mat.glassAmber(0.22));
      this._part(g, -0.75, { x: -0.06, y: 0.07, z: -1.3, rx: -0.05 });
      this.glassD = g;
    }

    // ---- 9. mount ring
    {
      const g = new THREE.Group();
      g.add(this._mesh(ringGeo(0.8, 1.06, 0.14, 64), this.mat.steel, 0, 0, 0));
      g.add(this._mesh(tubeGeo(0.8, 0.14, 64), this.mat.gunmetal, 0, 0, 0));
      const lugGeo = new THREE.BoxGeometry(0.11, 0.17, 0.07);
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * Math.PI * 2 + 0.5;
        const m = new THREE.Mesh(lugGeo, this.mat.steel);
        m.position.set(Math.cos(a) * 1.0, Math.sin(a) * 1.0, 0);
        m.rotation.z = a - Math.PI / 2;
        g.add(m);
      }
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.032, 16, 12), this.mat.amber);
      dot.position.set(0, 1.075, 0.045);
      g.add(dot);
      this._part(g, -0.93, { x: 0, y: 0, z: -1.5 });
      this.mountRing = g;
    }
  }

  // ---------------------------------------------------------------- prism
  _buildPrism() {
    const g = new THREE.Group();
    const bodyGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.68, 3, 1);
    bodyGeo.rotateZ(Math.PI / 2); // lie the prism on its side
    const bodyMat = this.mat.glassCyan(0.42);
    bodyMat.dispersion = 2.4;
    bodyMat.attenuationDistance = 0.7;
    bodyMat.roughness = 0.02;
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    g.add(body);
    // thin amber edge wire so the facet catches a line of light
    const edge = new THREE.Mesh(new THREE.BoxGeometry(0.69, 0.02, 0.02), this.mat.amber);
    edge.position.set(0, 0.175, 0.21);
    edge.rotation.x = -0.52;
    g.add(edge);
    const edge2 = edge.clone();
    edge2.position.set(0, -0.175, 0.21);
    edge2.rotation.x = 0.52;
    g.add(edge2);

    this.prism = g;
    this.rig.add(g);
  }

  // ----------------------------------------------------------------- dust
  _buildDust() {
    const count = 70;
    const pos = new Float32Array(count * 3);
    this.dustSeed = new Float32Array(count * 3);
    let s = 1234567;
    const rnd = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rnd() - 0.5) * 7.4;
      pos[i * 3 + 1] = (rnd() - 0.5) * 5.2;
      pos[i * 3 + 2] = (rnd() - 0.5) * 4.6 - 0.2;
      this.dustSeed[i * 3] = rnd() * Math.PI * 2;
      this.dustSeed[i * 3 + 1] = 0.02 + rnd() * 0.05;
      this.dustSeed[i * 3 + 2] = 0.1 + rnd() * 0.3;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.055,
      map: this.tex.glow,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: new THREE.Color('#9fd6e4'),
      sizeAttenuation: true,
    });
    this.dust = new THREE.Points(geo, mat);
    this.dustBase = Float32Array.from(pos);
    this.scene.add(this.dust);
  }

  // --------------------------------------------------------------- streak
  _buildStreak() {
    const mat = new THREE.MeshBasicMaterial({
      map: this.tex.streak,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });
    this.streak = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 1.5), mat);
    this.streak.renderOrder = 5;
    this.scene.add(this.streak);

    const mat2 = mat.clone();
    mat2.opacity = 0.26;
    this.streak2 = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 0.7), mat2);
    this.streak2.renderOrder = 6;
    this.scene.add(this.streak2);
  }

  // --------------------------------------------------------------- events
  _bind() {
    this._onPointerMove = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return;
      this.pointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -(((e.clientY - rect.top) / rect.height) * 2 - 1));
      this.dirty = true;
    };
    this._onPointerLeave = () => {
      this.pointer.set(2, 2);
      this.dirty = true;
    };
    this._onClick = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      this.pointer.set(nx, ny);
      this._hitTest();
      if (this.hovering) {
        this.latch = !this.latch;
        this.dirty = true;
      }
    };
    window.addEventListener('pointermove', this._onPointerMove, { passive: true });
    window.addEventListener('pointerdown', this._onPointerMove, { passive: true });
    document.addEventListener('pointerleave', this._onPointerLeave);
    this.canvas.addEventListener('click', this._onClick);

    this._onResize = () => this._resize(false);
    window.addEventListener('resize', this._onResize);
    if (typeof ResizeObserver !== 'undefined') {
      this._ro = new ResizeObserver(() => this._resize(false));
      this._ro.observe(this.container);
    }

    this._onCtxLost = (e) => {
      e.preventDefault();
      this.ctxLost += 1;
    };
    this._onCtxRestored = () => {
      if (this.onContextRestored) this.onContextRestored();
    };
    this.canvas.addEventListener('webglcontextlost', this._onCtxLost);
    this.canvas.addEventListener('webglcontextrestored', this._onCtxRestored);
  }

  // ----------------------------------------------------------------- sizing
  _resize(force) {
    const w = Math.max(1, this.container.clientWidth);
    const h = Math.max(1, this.container.clientHeight);
    if (!force && w === this.width && h === this.height) return;
    this.width = w;
    this.height = h;
    this.aspect = w / h;
    this.narrow = this.aspect < 0.82;
    this.renderer.setSize(w, h);
    this.camera.aspect = this.aspect;
    this.camera.updateProjectionMatrix();
    this.dirty = true;
  }

  // ------------------------------------------------------------ public API
  setScroll(p) {
    const v = clamp(p, 0, 1);
    if (Math.abs(v - this.explodeTarget) < 0.0002) return;
    this.explodeTarget = v;
    this.dirty = true;
  }

  setActive(on) {
    const v = !!on;
    if (v === this.active) return;
    this.active = v;
    if (v && !this.disposed) {
      this._last = performance.now();
      if (!this._raf) this._raf = requestAnimationFrame(this._tick);
    }
  }

  resetAperture() {
    this.latch = false;
    this.dirty = true;
  }

  getState() {
    return {
      ready: this.ready,
      frames: this.frames,
      explode: +this.explode.toFixed(4),
      explodeTarget: +this.explodeTarget.toFixed(4),
      irisOpen: +this.irisOpen.toFixed(4),
      irisHole: +this.irisHole.toFixed(4),
      hoverT: +this.hoverT.toFixed(3),
      hovering: this.hovering,
      latch: this.latch,
      active: this.active,
      reducedMotion: this.reducedMotion,
      aspect: +this.aspect.toFixed(3),
      dist: +(this.viewDist || 0).toFixed(3),
    };
  }

  _hitTest() {
    this._ray = this._ray || new THREE.Raycaster();
    this._ray.setFromCamera(this.pointer, this.camera);
    const ray = this._ray.ray;
    const inv = this._inv || (this._inv = new THREE.Matrix4());
    inv.copy(this.rig.matrixWorld).invert();
    const o = (this._o || (this._o = new THREE.Vector3())).copy(ray.origin).applyMatrix4(inv);
    const d = (this._d || (this._d = new THREE.Vector3())).copy(ray.direction).transformDirection(inv);
    const local = new THREE.Ray(o, d);
    const ex = this.explode * this.exScale;
    const zA = lerp(-0.95, -2.45, ex);
    const zB = lerp(0.85, 2.05, ex);
    const radius = 1.64;
    const sph = this._sph || (this._sph = new THREE.Sphere());
    const hit = this._hit || (this._hit = new THREE.Vector3());
    const steps = 8;
    for (let i = 0; i <= steps; i++) {
      const z = lerp(zA, zB, i / steps);
      sph.center.set(0, 0, z);
      sph.radius = radius;
      if (local.intersectSphere(sph, hit)) return true;
    }
    return false;
  }

  // ---------------------------------------------------------------- update
  _applyExplode(t) {
    const exs = this.exScale;
    for (const g of this.parts) {
      const b = g.userData.base;
      const e = g.userData.ex;
      const r = g.userData.exRot;
      g.position.set(b.x + e.x * t, b.y + e.y * t, b.z + e.z * exs * t);
      g.rotation.set(r.x * t, r.y * t, r.z * t);
    }
  }

  _updateIrisGeometry(hole, force) {
    const h = clamp(hole, 0.07, IRIS_R_IN);
    if (!force && Math.abs(h - this._lastHole) < 0.0015) return;
    this._lastHole = h;
    const span = IRIS_R_OUT - IRIS_R_IN;
    const k = (IRIS_R_OUT - h) / span;
    for (const geo of this.bladeGeos) {
      const rest = geo.userData.rest;
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = rest[i * 3];
        const y = rest[i * 3 + 1];
        const r = Math.hypot(x, y);
        const rn = h + (r - IRIS_R_IN) * k;
        const s = r > 0.0001 ? rn / r : 0;
        pos.setXY(i, x * s, y * s);
      }
      pos.needsUpdate = true;
    }
    this.irisHole = h;
  }

  _updateRig(dt) {
    const e = this.explode;
    const a = this.aspect;
    const wide = a >= 1.15;

    // --- camera framing
    const R = 1.66;
    const hFit = R / (TAN_HALF * 0.7);
    const wFit = R / (TAN_HALF * a * (this.narrow ? 0.88 : 0.92));
    const distA = Math.max(hFit, wFit);
    // exploded half-width in world units (projected axis + barrel radius)
    const rotYE = wide ? 1.22 : 0.95;
    const exs = this.exScale;
    const frontZ = 2.2 * exs;
    const rearZ = 2.45 * exs;
    const halfW = Math.max(
      frontZ * Math.sin(rotYE) + 1.5 * Math.cos(rotYE),
      rearZ * Math.sin(rotYE) + 1.06 * Math.cos(rotYE),
      1.5
    );
    const wFitE = halfW / (TAN_HALF * a * 0.86);
    const hFitE = 1.72 / (TAN_HALF * 0.86);
    const distE = Math.max(wFitE, hFitE, distA * 0.8);
    const dist = lerp(distA, distE, e);
    this.viewDist = dist;

    // --- rotation (idle drift only when motion is welcome)
    const idle = this.reducedMotion ? 0 : 1;
    const t = this.animTime;
    const idleY = Math.sin(t * 0.34) * 0.032 * idle;
    const idleX = Math.sin(t * 0.26 + 1.1) * 0.018 * idle;
    const rotYA = wide ? 0.44 : 0.3;
    const rotY = lerp(rotYA, rotYE, e) + this.parallax.x * 0.16 + idleY;
    const rotXA = wide ? 0.1 : 0.06;
    const rotX = lerp(rotXA, 0.02, e) - this.parallax.y * 0.11 + idleX;

    this.rig.rotation.set(rotX, rotY, 0);
    const offY = wide ? lerp(0.16, 0.02, e) : lerp(0.3, 0.08, e);
    const offX = wide ? lerp(0.58, 0.0, e) : 0;
    this.rig.position.set(offX, offY, 0);

    this.camera.position.set(0, 0, dist);
    this.camera.lookAt(0, 0, 0);

    // --- prism: parked beside the lens, floats to the rear shoulder while the barrel opens.
    // Targets are given in world space and rotated back into the rig so the flight
    // path stays readable at any rig angle.
    const pe = easeInOut(e);
    const pA = this.narrow ? { x: 1.02, y: -1.55, z: 0.8 } : { x: 2.42, y: -1.12, z: 0.9 };
    const pB = this.narrow ? { x: -0.2, y: 1.82, z: 0.5 } : { x: -2.2, y: -1.42, z: 0.4 };
    const wx = lerp(pA.x, pB.x, pe);
    const wy = lerp(pA.y, pB.y, pe);
    const wz = lerp(pA.z, pB.z, pe);
    const cosR = Math.cos(rotY);
    const sinR = Math.sin(rotY);
    this.prism.position.set(wx * cosR - wz * sinR, wy, wx * sinR + wz * cosR);
    this.prism.rotation.set(lerp(0.55, 0.9, pe) + idleX * 0.5, lerp(0.5, -0.5, pe) + idleY, lerp(0.25, 0.62, pe));
    const ps = this.narrow ? 0.86 : 1;
    this.prism.scale.setScalar(ps);

    // --- streak
    const sy = offY + 0.02;
    this.streak.position.set(0, sy, 0.35);
    const pulse = 1 + Math.sin(t * 0.7) * 0.03 * idle;
    this.streak.scale.set((1 + e * 0.34) * pulse, 0.85 + e * 0.25, 1);
    this.streak.material.opacity = 0.5 + e * 0.22 + Math.sin(t * 0.9) * 0.04 * idle;
    this.streak2.position.set(0.25, sy - 0.62, 0.3);
    this.streak2.scale.set((0.9 + e * 0.4) * pulse, 0.9, 1);
    this.streak2.material.opacity = 0.18 + e * 0.14;
  }

  _updateDust(dt) {
    if (this.reducedMotion || !this.dust) return;
    const pos = this.dust.geometry.attributes.position;
    const t = this.animTime;
    for (let i = 0; i < pos.count; i++) {
      const bx = this.dustBase[i * 3];
      const by = this.dustBase[i * 3 + 1];
      const ph = this.dustSeed[i * 3];
      const amp = this.dustSeed[i * 3 + 2];
      pos.setX(i, bx + Math.sin(t * 0.22 + ph) * amp);
      pos.setY(i, by + Math.sin(t * 0.3 + ph * 1.7) * amp * 0.75);
    }
    pos.needsUpdate = true;
  }

  _tick(now) {
    if (this.disposed) return;
    this._raf = 0;
    if (!this.active) return; // paused while the hero is off screen

    const raw = Math.min(0.5, Math.max(0.001, (now - this._last) / 1000));
    this._last = now;
    const dt = Math.min(0.1, raw);
    this.animTime += dt;

    // hover test (uses the previous frame's matrices, refreshed below)
    const wasHovering = this.hovering;
    this.hovering = this._hitTest();
    if (this.hovering !== wasHovering) this.dirty = true;

    if (this.reducedMotion) {
      // calm mode: snap state, render only when something changed
      const changed =
        Math.abs(this.explode - this.explodeTarget) > 0.0001 ||
        Math.abs(this.latchT - (this.latch ? 1 : 0)) > 0.0001 ||
        Math.abs(this.hoverT - (this.hovering ? 1 : 0)) > 0.0001 ||
        Math.abs(this.parallax.x) > 0.001 ||
        Math.abs(this.parallax.y) > 0.001 ||
        this.dirty;
      this.explode = this.explodeTarget;
      this.latchT = this.latch ? 1 : 0;
      this.hoverT = this.hovering ? 1 : 0;
      this.parallax.x = 0;
      this.parallax.y = 0;
      if (!changed && !this.dirty) {
        this._raf = requestAnimationFrame(this._tick);
        return;
      }
    } else {
      this.explode = damp(this.explode, this.explodeTarget, 4.6, raw);
      if (Math.abs(this.explode - this.explodeTarget) < 0.0008) this.explode = this.explodeTarget;
      this.latchT = damp(this.latchT, this.latch ? 1 : 0, 7, raw);
      this.hoverT = damp(this.hoverT, this.hovering ? 1 : 0, 6, raw);
      const pxT = this.hovering ? clamp(this.pointer.x, -1, 1) : 0;
      const pyT = this.hovering ? clamp(this.pointer.y, -1, 1) : 0;
      this.parallax.x = damp(this.parallax.x, pxT * 0.8, 3.2, raw);
      this.parallax.y = damp(this.parallax.y, pyT * 0.8, 3.2, raw);
    }

    // explode geometry
    this._applyExplode(this.explode);

    // iris: closes as the barrel opens, narrows on hover, opens wide on click
    const baseOpen = lerp(0.76, 0.14, this.explode);
    let openT = baseOpen - 0.3 * this.hoverT * (1 - 0.45 * this.explode) + 1.0 * this.latchT;
    openT = clamp(openT, 0.03, 1);
    if (this.reducedMotion) {
      this.irisOpen = openT;
    } else {
      this.irisOpen = damp(this.irisOpen, openT, 5.5, raw);
    }
    const hole = 0.075 + this.irisOpen * (IRIS_R_IN - 0.075);
    this._updateIrisGeometry(hole, false);
    const sweep = 0.34 * (1 - this.irisOpen);
    for (const m of this.blades) m.rotation.z = m.userData.baseAngle + sweep;

    this.rig.updateMatrixWorld(true);
    this._updateRig(dt);
    this._updateDust(dt);

    this.renderer.render(this.scene, this.camera);
    this.frames += 1;
    if (!this.ready) this.ready = true;
    this.dirty = false;

    this._raf = requestAnimationFrame(this._tick);
  }

  dispose() {
    this.disposed = true;
    if (this._raf) cancelAnimationFrame(this._raf);
    this._raf = 0;
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerdown', this._onPointerMove);
    document.removeEventListener('pointerleave', this._onPointerLeave);
    window.removeEventListener('resize', this._onResize);
    if (this._ro) this._ro.disconnect();
    if (this.canvas) {
      this.canvas.removeEventListener('click', this._onClick);
      this.canvas.removeEventListener('webglcontextlost', this._onCtxLost);
      this.canvas.removeEventListener('webglcontextrestored', this._onCtxRestored);
    }
    this.scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        mats.forEach((m) => {
          Object.keys(m).forEach((k) => {
            const v = m[k];
            if (v && v.isTexture) v.dispose();
          });
          m.dispose();
        });
      }
    });
    if (this.envRT) this.envRT.dispose();
    if (this.tex) Object.values(this.tex).forEach((t) => t && t.dispose && t.dispose());
    this.renderer.dispose();
    if (this.canvas && this.canvas.parentNode) this.canvas.parentNode.removeChild(this.canvas);
    if (window.__SOREL_STAGE__ === this) window.__SOREL_STAGE__ = null;
  }
}

// Explosion scale: narrow portrait screens keep the stack shorter so it stays
// framed without shrinking the lens to a dot.
Object.defineProperty(SorelStage.prototype, 'exScale', {
  get() {
    return this.narrow ? 0.66 : 1;
  },
});
