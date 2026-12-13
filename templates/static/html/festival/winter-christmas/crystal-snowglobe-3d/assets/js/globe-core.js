/* ==========================================================================
   FROSTVALE — globe-core.js
   A hand-built Three.js snowglobe: glass dome, brass & velvet pedestal,
   Santa cabin, snowman, pines, gifts, and a swirling blizzard of snow.
   Shared by index.html (showcase) and lab.html (physics lab).
   ========================================================================== */
import * as THREE from '../vendor/three.module.min.js';

const TAU = Math.PI * 2;
const GLOBE_Y = 0.55;      // world height of globe centre
const GLOBE_R = 2.0;       // glass radius

export const THEMES = {
  cabin: {
    name: "Santa's Cabin",
    note: 'Ruby window-light, cedar smoke, snowfall at dusk.',
    dot: '#E11D48',
    key: 0xffb27a, keyI: 2.5,
    rim: 0xe11d48, rimI: 22,
    fill: 0x93c5fd, fillI: 9,
    hemi: 0x9fb4ff, hemiG: 0x2a1020, hemiI: 0.55,
    window: 0xffc46b, windowI: 2.6,
    snow: 0xf6f8ff,
    particle: 0xffffff,
    glass: 0xcfe0ff,
    spark: 0xffe6a8,
    halo: 0xffb066,
    plaque: 0xf3d9a4
  },
  snowman: {
    name: 'Snowman & Gifts',
    note: 'Frost-blue hour, ribboned parcels, a carrot nose.',
    dot: '#93C5FD',
    key: 0xdcecff, keyI: 2.7,
    rim: 0x60a5fa, rimI: 24,
    fill: 0xf1f5f9, fillI: 8,
    hemi: 0xbcd6ff, hemiG: 0x172437, hemiI: 0.7,
    window: 0xffd79a, windowI: 1.9,
    snow: 0xffffff,
    particle: 0xeaf4ff,
    glass: 0xa8ccff,
    spark: 0xdbeafe,
    halo: 0x7fb4ff,
    plaque: 0xdfe9f5
  },
  starlight: {
    name: 'Midnight Starlight',
    note: 'Deep indigo, silver starlight, everything still.',
    dot: '#818CF8',
    key: 0xc7d2fe, keyI: 1.9,
    rim: 0x6366f1, rimI: 26,
    fill: 0x93c5fd, fillI: 6,
    hemi: 0x8b9cff, hemiG: 0x120d2a, hemiI: 0.62,
    window: 0xb7c4ff, windowI: 1.6,
    snow: 0xeef1ff,
    particle: 0xdbe4ff,
    glass: 0xb6b9ff,
    spark: 0xf4f1ff,
    halo: 0x8b8cff,
    plaque: 0xe6e4f7
  },
  gold: {
    name: 'New Year Gold',
    note: 'Champagne haze, gilded ribbon, the last toast.',
    dot: '#FBBF24',
    key: 0xffd591, keyI: 3.0,
    rim: 0xfbbf24, rimI: 26,
    fill: 0xffe6b0, fillI: 8,
    hemi: 0xffce8a, hemiG: 0x2c1a0e, hemiI: 0.6,
    window: 0xffc35c, windowI: 3.1,
    snow: 0xfff7e6,
    particle: 0xffe9b8,
    glass: 0xffe2b0,
    spark: 0xfff0c0,
    halo: 0xffc76a,
    plaque: 0xffe8b8
  }
};

/* ---------------------------------------------------------------- textures */
function radialCanvas(size, stops) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([at, color]) => grd.addColorStop(at, color));
  g.fillStyle = grd;
  g.fillRect(0, 0, size, size);
  return c;
}

function softDotTexture() {
  const canvas = radialCanvas(64, [
    [0, 'rgba(255,255,255,1)'],
    [0.25, 'rgba(255,255,255,0.95)'],
    [0.55, 'rgba(255,255,255,0.45)'],
    [1, 'rgba(255,255,255,0)']
  ]);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function glowTexture(r, g, b) {
  const canvas = radialCanvas(256, [
    [0, `rgba(${r},${g},${b},0.55)`],
    [0.35, `rgba(${r},${g},${b},0.18)`],
    [1, `rgba(${r},${g},${b},0)`]
  ]);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function snowBumpTexture() {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  g.fillStyle = '#808080';
  g.fillRect(0, 0, size, size);
  for (let i = 0; i < 1600; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = Math.random() * 9 + 1;
    const v = 118 + Math.random() * 24;
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, `rgba(${v},${v},${v},0.5)`);
    grd.addColorStop(1, 'rgba(128,128,128,0)');
    g.fillStyle = grd;
    g.beginPath();
    g.arc(x, y, r, 0, TAU);
    g.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  return tex;
}

function plaqueTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, c.height);
  grad.addColorStop(0, '#2a1a10');
  grad.addColorStop(0.45, '#40280f');
  grad.addColorStop(1, '#241408');
  g.fillStyle = grad;
  g.fillRect(0, 0, c.width, c.height);

  // engraved hairline frame
  g.strokeStyle = 'rgba(222, 184, 116, 0.5)';
  g.lineWidth = 3;
  g.strokeRect(26, 26, c.width - 52, c.height - 52);
  g.strokeStyle = 'rgba(222, 184, 116, 0.22)';
  g.lineWidth = 1.5;
  g.strokeRect(38, 38, c.width - 76, c.height - 76);

  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#f0d7a4';
  g.font = '600 74px Helvetica, Arial, sans-serif';
  if ('letterSpacing' in g) g.letterSpacing = '18px';
  g.fillText('FROSTVALE', c.width / 2 + 9, 112);
  g.fillStyle = 'rgba(232, 208, 164, 0.72)';
  g.font = '500 26px Helvetica, Arial, sans-serif';
  if ('letterSpacing' in g) g.letterSpacing = '8px';
  g.fillText('CRYSTAL HOUSE  ·  MMXXVI', c.width / 2 + 4, 178);

  // tiny snowflake marks
  g.fillStyle = 'rgba(240, 215, 164, 0.8)';
  [0.14, 0.86].forEach((x) => {
    g.beginPath();
    g.arc(c.width * x, 128, 4, 0, TAU);
    g.fill();
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/* ---------------------------------------------------------------- helpers */
const C = (hex) => new THREE.Color(hex);
const mat = (params) => new THREE.MeshStandardMaterial(params);

function box(w, h, d, material) {
  return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
}

/* ==========================================================================
   Snowglobe
   ========================================================================== */
export class Snowglobe {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.opts = Object.assign({
      snowCount: 900,
      turbulence: 0.45,
      glassTint: 0.35,
      pedestalGlow: 0.45,
      theme: 'cabin',
      interactive: true,
      autoSpin: true,
      quality: 1
    }, options);

    this.themeKey = THEMES[this.opts.theme] ? this.opts.theme : 'cabin';
    this.theme = THEMES[this.themeKey];
    this.clock = new THREE.Clock();
    this.shakeT = 0;
    this.spin = 0;
    this.azimuth = 0.26;
    this.polar = 0.06;
    this.velA = 0;
    this.velP = 0;
    this.dragging = false;
    this.pointerId = null;
    this.lastPointer = { x: 0, y: 0 };
    this.visible = true;
    this.running = false;
    this.disposed = false;
    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.onShake = null;

    this._initRenderer();
    this._initScene();
    this._buildPedestal();
    this._buildGlass();
    this._buildInterior();
    this._buildSnow(this.opts.snowCount);
    this._bindPointer();
    this._bindResize();
    this._bindVisibility();

    this.setTheme(this.themeKey, true);
    this.running = true;
    this._loop();
  }

  /* ------------------------------------------------------------ renderer */
  _initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.setClearColor(0x000000, 0);
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
    this.target = new THREE.Vector3(0, -0.12, 0);
    this.root = new THREE.Group();
    this.scene.add(this.root);

    this.hemi = new THREE.HemisphereLight(0x9fb4ff, 0x35243f, 0.62);
    this.scene.add(this.hemi);

    this.ambient = new THREE.AmbientLight(0x8fa2c6, 0.26);
    this.scene.add(this.ambient);

    this.key = new THREE.DirectionalLight(0xffb27a, 2.5);
    this.key.position.set(4.2, 5.4, 4.4);
    this.scene.add(this.key);

    this.rim = new THREE.DirectionalLight(0xe11d48, 2.2);
    this.rim.position.set(-4.6, 1.4, -3.2);
    this.scene.add(this.rim);

    this.fill = new THREE.DirectionalLight(0x93c5fd, 0.9);
    this.fill.position.set(2.2, -0.6, -4.2);
    this.scene.add(this.fill);

    // bounce from the snow bed, so the underside of the drift reads as snow
    this.bounce = new THREE.DirectionalLight(0xd8c8f2, 1.15);
    this.bounce.position.set(-1.2, -4.5, 2.6);
    this.scene.add(this.bounce);

    this.underLight = new THREE.PointLight(0xfbbf24, 1.2, 3.4, 2);
    this.underLight.position.set(0, -1.55, 1.1);
    this.root.add(this.underLight);

    // warm interior light for the cabin windows
    this.cabinLight = new THREE.PointLight(0xffc46b, 2.2, 3.0, 2);
    this.cabinLight.position.set(-0.55, -0.05, 0.55);
    this.root.add(this.cabinLight);

    // backdrop wash
    this.haloSprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTexture(255, 176, 102),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.85
    }));
    this.haloSprite.scale.setScalar(9.5);
    this.haloSprite.position.set(0, 0.2, -3.6);
    this.scene.add(this.haloSprite);

    // ground shadow
    const shadowTex = new THREE.CanvasTexture(radialCanvas(256, [
      [0, 'rgba(6,3,10,0.72)'],
      [0.55, 'rgba(6,3,10,0.32)'],
      [1, 'rgba(6,3,10,0)']
    ]));
    shadowTex.colorSpace = THREE.SRGBColorSpace;
    this.shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(4.6, 1.6),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    );
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.position.y = -2.34;
    this.root.add(this.shadow);
  }

  /* ------------------------------------------------------------ pedestal */
  _buildPedestal() {
    const g = new THREE.Group();
    g.position.y = 0;

    const brass = mat({ color: 0x9c7139, metalness: 0.92, roughness: 0.34 });
    const brassDark = mat({ color: 0x6b4a22, metalness: 0.9, roughness: 0.44 });
    const velvet = mat({ color: 0x4A1024, roughness: 0.98, metalness: 0.02 });

    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.28, 0.14, 64), brassDark);
    plinth.position.y = -2.07;
    g.add(plinth);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.035, 10, 72), brass);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -1.99;
    g.add(ring);

    const band = new THREE.Mesh(new THREE.CylinderGeometry(1.07, 1.12, 0.44, 64), velvet);
    band.position.y = -1.82;
    g.add(band);

    const topRim = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.08, 0.1, 64), brass);
    topRim.position.y = -1.56;
    g.add(topRim);

    const fillet = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.05, 12, 72), brass);
    fillet.rotation.x = Math.PI / 2;
    fillet.position.y = -1.5;
    g.add(fillet);

    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 1.0, 0.1, 64), brassDark);
    collar.position.y = -1.45;
    g.add(collar);

    // engraved plaque wrapped on the velvet band
    const plaqueTex = plaqueTexture();
    const plaqueMat = new THREE.MeshStandardMaterial({
      map: plaqueTex,
      emissiveMap: plaqueTex,
      emissive: new THREE.Color(0xf0d7a4),
      emissiveIntensity: 0.12,
      metalness: 0.82,
      roughness: 0.42
    });
    const plaque = new THREE.Mesh(
      new THREE.CylinderGeometry(1.125, 1.132, 0.29, 64, 1, true, -0.52, 1.04),
      plaqueMat
    );
    plaque.position.y = -1.82;
    g.add(plaque);
    this.plaqueMat = plaqueMat;

    // little brass feet
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * TAU + 0.4;
      const foot = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), brass);
      foot.position.set(Math.sin(a) * 1.06, -2.15, Math.cos(a) * 1.06);
      g.add(foot);
    }

    // under-glow ring
    this.underRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.14, 0.018, 8, 80),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending })
    );
    this.underRing.rotation.x = Math.PI / 2;
    this.underRing.position.y = -1.99;
    g.add(this.underRing);

    this.pedestal = g;
    this.root.add(g);
  }

  /* --------------------------------------------------------------- glass */
  _buildGlass() {
    this.dome = new THREE.Mesh(
      new THREE.SphereGeometry(GLOBE_R, 64, 48),
      new THREE.MeshPhysicalMaterial({
        color: 0xcfe0ff,
        transparent: true,
        opacity: 0.07,
        roughness: 0.03,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.03,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    this.dome.position.y = GLOBE_Y;
    this.root.add(this.dome);

    // fresnel rim — the thing that reads as glass
    this.rimUniform = { value: new THREE.Color(0xcfe0ff) };
    const fresnel = new THREE.Mesh(
      new THREE.SphereGeometry(GLOBE_R * 1.002, 64, 48),
      new THREE.ShaderMaterial({
        uniforms: { uTint: this.rimUniform },
        vertexShader: `
          varying vec3 vN;
          varying vec3 vV;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vN = normalize(normalMatrix * normal);
            vV = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: `
          uniform vec3 uTint;
          varying vec3 vN;
          varying vec3 vV;
          void main() {
            float f = 1.0 - abs(dot(normalize(vN), normalize(vV)));
            float rim = pow(f, 2.6);
            float top = smoothstep(0.35, 1.0, normalize(vN).y) * pow(f, 1.5) * 0.55;
            vec3 c = mix(uTint, vec3(1.0), 0.5 * rim + 0.55 * top);
            gl_FragColor = vec4(c, rim * 0.9 + top * 0.5);
          }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.FrontSide
      })
    );
    fresnel.position.y = GLOBE_Y;
    this.root.add(fresnel);

    // specular highlight
    this.highlight = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTexture(255, 255, 255),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.4
    }));
    this.highlight.scale.set(1.7, 0.95, 1);
    this.highlight.position.set(-1.25, 1.95, 1.2);
    this.root.add(this.highlight);

    const spark = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTexture(255, 255, 255),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.32
    }));
    spark.scale.set(0.55, 0.32, 1);
    spark.position.set(1.4, 1.1, 1.35);
    this.root.add(spark);
    this.sparkle = spark;
  }

  /* ------------------------------------------------------------- interior */
  _buildInterior() {
    const inner = new THREE.Group();
    inner.position.y = GLOBE_Y;
    this.inner = inner;
    this.root.add(inner);

    // snow floor — a drifted bowl that meets the glass wall
    const profile = [
      [0.0, -0.62], [0.6, -0.63], [1.05, -0.67], [1.4, -0.73],
      [1.62, -0.81], [1.74, -0.92], [1.66, -1.06], [1.57, -1.20],
      [1.45, -1.34], [1.32, -1.48], [1.14, -1.62], [0.92, -1.76],
      [0.71, -1.86], [0.5, -1.92], [0.35, -1.96], [0.18, -1.985], [0.0, -1.99]
    ].map(([r, y]) => new THREE.Vector2(r, y));
    const snowGeo = new THREE.LatheGeometry(profile, 80);
    // soften the drift: nudge vertices so the surface is not a perfect revolve
    const pos = snowGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const r = Math.hypot(x, z);
      if (r < 0.02) continue;
      const a = Math.atan2(z, x);
      const n = Math.sin(a * 5.0 + 1.3) * 0.012 + Math.sin(a * 11.0 - 0.7) * 0.006;
      const lift = Math.sin(a * 3.0) * 0.008 + Math.sin(r * 4.0) * 0.006;
      pos.setX(i, x + Math.cos(a) * n);
      pos.setZ(i, z + Math.sin(a) * n);
      pos.setY(i, y + lift);
    }
    snowGeo.computeVertexNormals();
    this.snowFloor = new THREE.Mesh(
      snowGeo,
      mat({
        color: 0xf0f4fb, roughness: 0.97, metalness: 0,
        side: THREE.DoubleSide,
        emissive: 0x2b3550, emissiveIntensity: 0.45,
        bumpMap: snowBumpTexture(), bumpScale: 0.018
      })
    );
    inner.add(this.snowFloor);

    // cabin ------------------------------------------------------------
    this.cabin = this._buildCabin();
    this.cabin.position.set(-0.62, -0.645, 0.12);
    this.cabin.rotation.y = 0.34;
    this.cabin.scale.setScalar(1.12);
    // scale reference: cabin is ~1.0 wide
    this.cabin.scale.setScalar(1.12);
    inner.add(this.cabin);

    // snowman ----------------------------------------------------------
    this.snowman = this._buildSnowman();
    this.snowman.position.set(0.66, -0.675, 0.62);
    this.snowman.rotation.y = -0.5;
    inner.add(this.snowman);

    // pines ------------------------------------------------------------
    [[-1.12, -0.735, 0.72, 0.96], [1.16, -0.74, -0.32, 1.12], [-0.3, -0.665, -1.02, 0.84], [1.02, -0.70, -0.95, 0.7], [-1.32, -0.79, -0.55, 0.62]].forEach(([x, y, z, s]) => {
      const t = this._buildPine(s);
      t.position.set(x, y, z);
      inner.add(t);
    });

    // gifts ------------------------------------------------------------
    const gifts = [
      [0.98, 0.22, 0.42, 0.2, 0.2, 0xe11d48, 0xfbbf24],
      [1.12, 0.55, 0.28, 0.17, 0.26, 0x93c5fd, 0xf1f5f9],
      [0.42, 1.08, 0.3, 0.16, 0.16, 0xfbbf24, 0x9f1239],
      [0.9, 0.7, -0.22, 0.15, 0.15, 0x3f7a5c, 0xfbbf24],
      [-1.0, 0.42, -0.42, 0.18, 0.18, 0xf1f5f9, 0xe11d48]
    ];
    gifts.forEach(([x, z, y, s, h, wrap, ribbon]) => {
      const g = this._buildGift(s * 1.12, h * 1.12, wrap, ribbon);
      g.position.set(x, -0.70 + y * 0.12, z);
      g.rotation.y = (x + z) * 1.7;
      inner.add(g);
    });

    // lamp post --------------------------------------------------------
    const lamp = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.78, 8), mat({ color: 0x2a1c2e, roughness: 0.6, metalness: 0.6 }));
    pole.position.y = 0.39;
    lamp.add(pole);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.062, 12, 10), new THREE.MeshStandardMaterial({ color: 0xffdca5, emissive: 0xffb757, emissiveIntensity: 2.6 }));
    bulb.position.y = 0.82;
    lamp.add(bulb);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.07, 8), mat({ color: 0x2a1c2e, metalness: 0.7, roughness: 0.5 }));
    cap.position.y = 0.9;
    lamp.add(cap);
    const lampGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(255, 200, 130), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.8 }));
    lampGlow.scale.setScalar(0.62);
    lampGlow.position.y = 0.82;
    lamp.add(lampGlow);
    lamp.position.set(-1.18, -0.80, -0.15);
    inner.add(lamp);

    // sparkles ---------------------------------------------------------
    this.sparkGroup = new THREE.Group();
    this.sparkGeo = new THREE.OctahedronGeometry(0.024, 0);
    this.sparkMat = new THREE.MeshBasicMaterial({ color: 0xffe6a8, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });
    this.sparkles = [];
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * TAU;
      const r = 0.5 + Math.random() * 1.2;
      const y = -0.1 + Math.random() * 1.5;
      const s = new THREE.Mesh(this.sparkGeo, this.sparkMat);
      s.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      const base = 0.4 + Math.random() * 0.7;
      s.userData = { base, phase: Math.random() * TAU, speed: 0.7 + Math.random() };
      this.sparkGroup.add(s);
      this.sparkles.push(s);
    }
    inner.add(this.sparkGroup);

    // stone path from the cabin door toward the front of the dome
    const path = new THREE.Group();
    const stoneMat = mat({ color: 0x8e8798, roughness: 0.95, metalness: 0.05 });
    const stonePositions = [
      [-0.28, 0.95, -0.655], [-0.12, 1.15, -0.685], [0.06, 1.32, -0.715], [0.26, 1.47, -0.755]
    ];
    stonePositions.forEach(([x, z, y], i) => {
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.13 - i * 0.008, 0.13 - i * 0.008, 0.02, 12), stoneMat);
      st.scale.z = 0.72;
      st.position.set(x, y, z);
      path.add(st);
    });
    inner.add(path);

    // low fence along the back-left rim
    const fence = new THREE.Group();
    const wood = mat({ color: 0x5a3a26, roughness: 0.95 });
    for (let i = 0; i < 7; i++) {
      const a = 3.55 + i * 0.17;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.28, 6), wood);
      post.position.set(Math.cos(a) * 1.46, -0.755, Math.sin(a) * 1.46);
      post.rotation.z = Math.cos(a) * 0.12;
      fence.add(post);
    }
    for (let i = 0; i < 2; i++) {
      const rail = new THREE.Mesh(new THREE.TorusGeometry(1.46, 0.012, 5, 28, 1.02), wood);
      rail.rotation.x = Math.PI / 2;
      rail.rotation.z = 3.55;
      rail.position.y = -0.69 + i * 0.1;
      fence.add(rail);
    }
    inner.add(fence);

    // string lights along the cabin eaves
    const garland = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.30, 0.20, 0.58),
      new THREE.Vector3(-0.98, 0.10, 0.70),
      new THREE.Vector3(-0.62, 0.07, 0.74),
      new THREE.Vector3(-0.26, 0.10, 0.70),
      new THREE.Vector3(0.06, 0.20, 0.58)
    ]);
    const bulbColors = [0xffc06a, 0xff6b86, 0x9fd0ff, 0xffe3a1];
    const bulbGeo = new THREE.SphereGeometry(0.024, 8, 6);
    garland.getPoints(16).forEach((pt, i) => {
      const col = bulbColors[i % bulbColors.length];
      const bulb = new THREE.Mesh(bulbGeo, new THREE.MeshStandardMaterial({
        color: col, emissive: col, emissiveIntensity: 2.2, roughness: 0.4
      }));
      bulb.position.copy(pt);
      inner.add(bulb);
    });
    const wire = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(garland.getPoints(40)),
      new THREE.LineBasicMaterial({ color: 0x2a1c2e, transparent: true, opacity: 0.7 })
    );
    inner.add(wire);

    // wreath on the cabin door
    const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.032, 8, 18), mat({ color: 0x2f6b4f, roughness: 0.9 }));
    wreath.position.set(-0.22 * 1.12, 0.24, 0.46);
    inner.add(wreath);

    // snow mounds for objects to sit on
    [[-0.62, -0.62, 0.12, 0.62], [0.66, -0.64, 0.62, 0.52], [0.98, -0.67, 0.42, 0.36]].forEach(([x, y, z, s]) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(s, 20, 12), mat({ color: 0xf6f8ff, roughness: 1 }));
      m.scale.y = 0.16;
      m.position.set(x, y - 0.05, z);
      inner.add(m);
    });
  }

  _buildCabin() {
    const g = new THREE.Group();
    const timber = mat({ color: 0x6d4531, roughness: 0.85, metalness: 0.02 });
    const trim = mat({ color: 0x3a2620, roughness: 0.8 });
    const snowMat = mat({ color: 0xf7faff, roughness: 0.95 });
    const windowMat = new THREE.MeshStandardMaterial({
      color: 0xffd58c,
      emissive: 0xffab4d,
      emissiveIntensity: 1.7,
      roughness: 0.35
    });
    this.windowMat = windowMat;

    const body = box(1.06, 0.68, 0.82, timber);
    body.position.y = 0.34;
    g.add(body);

    // log lines
    for (let i = 0; i < 4; i++) {
      const line = box(1.08, 0.012, 0.84, mat({ color: 0x4d2f21, roughness: 1 }));
      line.position.y = 0.1 + i * 0.17;
      g.add(line);
    }

    // gable end (front + back) triangles
    const tri = new THREE.Shape();
    tri.moveTo(-0.53, 0);
    tri.lineTo(0.53, 0);
    tri.lineTo(0, 0.42);
    tri.closePath();
    const gableGeo = new THREE.ExtrudeGeometry(tri, { depth: 0.06, bevelEnabled: false });
    const front = new THREE.Mesh(gableGeo, timber);
    front.position.set(0, 0.68, 0.38);
    g.add(front);
    const back = new THREE.Mesh(gableGeo, timber);
    back.position.set(0, 0.68, -0.44);
    g.add(back);

    // roof slabs (pitched along z)
    const roofMat = mat({ color: 0x2e1c28, roughness: 0.7 });
    [-1, 1].forEach((s) => {
      const slab = box(1.16, 0.055, 0.62, roofMat);
      slab.position.set(0, 0.94, s * 0.26);
      slab.rotation.x = s * 0.94;
      g.add(slab);

      const snowSlab = box(1.19, 0.07, 0.64, snowMat);
      snowSlab.position.set(0, 1.0, s * 0.27);
      snowSlab.rotation.x = s * 0.94;
      g.add(snowSlab);
    });

    const ridge = box(1.18, 0.075, 0.13, snowMat);
    ridge.position.set(0, 1.14, 0);
    g.add(ridge);

    // chimney
    const chimney = box(0.15, 0.34, 0.15, mat({ color: 0x4a3330, roughness: 0.9 }));
    chimney.position.set(0.34, 1.02, -0.16);
    g.add(chimney);
    const chimneyCap = box(0.19, 0.05, 0.19, snowMat);
    chimneyCap.position.set(0.34, 1.2, -0.16);
    g.add(chimneyCap);

    // door
    const door = box(0.26, 0.4, 0.03, trim);
    door.position.set(-0.22, 0.2, 0.42);
    g.add(door);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), mat({ color: 0xfbbf24, metalness: 0.9, roughness: 0.3 }));
    knob.position.set(-0.12, 0.2, 0.44);
    g.add(knob);

    // windows
    const w1 = box(0.24, 0.22, 0.02, windowMat);
    w1.position.set(0.27, 0.42, 0.42);
    g.add(w1);
    const w2 = box(0.02, 0.2, 0.22, windowMat);
    w2.position.set(0.53, 0.42, 0.1);
    g.add(w2);
    const w3 = box(0.16, 0.16, 0.02, windowMat);
    w3.position.set(-0.22, 0.44, -0.42);
    g.add(w3);

    // window mullions
    [[0.27, 0.42, 0.43], [0.54, 0.42, 0.1]].forEach(([x, y, z], i) => {
      const m = i === 0 ? box(0.02, 0.22, 0.012, trim) : box(0.012, 0.2, 0.02, trim);
      m.position.set(x, y, z);
      g.add(m);
    });

    // snow drift against the wall
    const drift = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 12), snowMat);
    drift.scale.set(1.25, 0.22, 1.0);
    drift.position.set(0, 0.03, 0.2);
    g.add(drift);

    // icicles under the eaves
    for (let i = 0; i < 5; i++) {
      const ic = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.09 + Math.random() * 0.06, 6), mat({ color: 0xdceaff, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.85 }));
      ic.rotation.x = Math.PI;
      ic.position.set(-0.44 + i * 0.22, 0.72, 0.55);
      g.add(ic);
    }

    // smoke
    this.smoke = [];
    for (let i = 0; i < 3; i++) {
      const puff = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 10, 8),
        new THREE.MeshBasicMaterial({ color: 0xcfc6dd, transparent: true, opacity: 0.18, depthWrite: false })
      );
      puff.position.set(0.34, 1.3, -0.16);
      puff.userData = { t: i / 3 };
      g.add(puff);
      this.smoke.push(puff);
    }

    return g;
  }

  _buildSnowman() {
    const g = new THREE.Group();
    const snow = mat({ color: 0xffffff, roughness: 0.92 });
    const coal = mat({ color: 0x1a1220, roughness: 0.7 });
    const base = new THREE.Mesh(new THREE.SphereGeometry(0.33, 24, 18), snow);
    base.position.y = 0.32;
    g.add(base);
    const mid = new THREE.Mesh(new THREE.SphereGeometry(0.25, 24, 18), snow);
    mid.position.y = 0.66;
    g.add(mid);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.185, 24, 18), snow);
    head.position.y = 0.94;
    g.add(head);

    // eyes
    [-1, 1].forEach((s) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.023, 8, 8), coal);
      eye.position.set(s * 0.062, 0.98, 0.168);
      g.add(eye);
    });
    // mouth dots
    for (let i = 0; i < 4; i++) {
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 6), coal);
      dot.position.set(-0.06 + i * 0.04, 0.9 - Math.abs(i - 1.5) * 0.012, 0.174);
      g.add(dot);
    }
    // carrot
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.15, 10), mat({ color: 0xe8731c, roughness: 0.7 }));
    nose.rotation.x = Math.PI / 2;
    nose.position.set(0, 0.945, 0.24);
    g.add(nose);

    // hat
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.028, 20), mat({ color: 0x241426, roughness: 0.8 }));
    brim.position.y = 1.085;
    g.add(brim);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.112, 0.2, 20), mat({ color: 0x241426, roughness: 0.8 }));
    crown.position.y = 1.19;
    g.add(crown);
    const hatBand = new THREE.Mesh(new THREE.CylinderGeometry(0.101, 0.114, 0.04, 20), mat({ color: 0xe11d48, roughness: 0.8 }));
    hatBand.position.y = 1.115;
    g.add(hatBand);

    // scarf
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.196, 0.05, 8, 22), mat({ color: 0xe11d48, roughness: 0.95 }));
    scarf.rotation.x = Math.PI / 2;
    scarf.position.y = 0.82;
    g.add(scarf);
    const tail = box(0.09, 0.24, 0.035, mat({ color: 0xe11d48, roughness: 0.95 }));
    tail.position.set(0.1, 0.7, 0.18);
    tail.rotation.z = -0.16;
    g.add(tail);

    // buttons
    [0.72, 0.6, 0.47].forEach((y) => {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), coal);
      b.position.set(0, y, 0.25 - Math.abs(y - 0.6) * 0.3);
      g.add(b);
    });

    // stick arms
    [[-1, 0.35], [1, -0.5]].forEach(([s, tilt]) => {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.34, 6), mat({ color: 0x4a2f22, roughness: 0.95 }));
      arm.position.set(s * 0.28, 0.68, 0);
      arm.rotation.z = s * (1.2 + tilt * 0.2);
      arm.rotation.x = 0.12;
      g.add(arm);
    });

    g.scale.setScalar(0.78);
    return g;
  }

  _buildPine(scale) {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.045, 0.26, 8), mat({ color: 0x4a3020, roughness: 1 }));
    trunk.position.y = 0.13;
    g.add(trunk);
    const green = mat({ color: 0x2c5f47, roughness: 0.94 });
    const snow = mat({ color: 0xf7faff, roughness: 1 });
    const tiers = [
      [0.34, 0.56, 0.5],
      [0.27, 0.46, 0.78],
      [0.19, 0.36, 1.02]
    ];
    tiers.forEach(([r, h, y], i) => {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 12), green);
      cone.position.y = y;
      g.add(cone);
      const capHeight = 0.17 - i * 0.02;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.58, capHeight, 12), snow);
      cap.position.y = y + h / 2 - capHeight / 2 + 0.005;
      g.add(cap);
    });
    g.scale.setScalar(scale);
    return g;
  }

  _buildGift(size, height, wrapColor, ribbonColor) {
    const g = new THREE.Group();
    const wrap = mat({ color: wrapColor, roughness: 0.62, metalness: 0.06 });
    const ribbon = mat({ color: ribbonColor, roughness: 0.4, metalness: 0.25 });

    const b = box(size, height, size, wrap);
    b.position.y = height / 2;
    g.add(b);

    const r1 = box(size * 1.02, height * 1.01, size * 0.16, ribbon);
    r1.position.y = height / 2;
    g.add(r1);
    const r2 = box(size * 0.16, height * 1.01, size * 1.02, ribbon);
    r2.position.y = height / 2;
    g.add(r2);

    const bow = new THREE.Mesh(new THREE.TorusGeometry(size * 0.22, size * 0.055, 8, 16), ribbon);
    bow.rotation.x = Math.PI / 2;
    bow.position.y = height + 0.005;
    g.add(bow);

    return g;
  }

  /* ---------------------------------------------------------------- snow */
  _buildSnow(count) {
    if (this.snow) {
      this.inner.remove(this.snow);
      this.snow.geometry.dispose();
      this.snow.material.dispose();
    }
    this.snowCount = count;
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count * 4);
    this.snowData = new Array(count);

    for (let i = 0; i < count; i++) {
      const y = -1.25 + Math.random() * 3.1;
      const maxR = Math.sqrt(Math.max(0.04, (GLOBE_R - 0.12) ** 2 - y * y));
      const r = Math.sqrt(Math.random()) * maxR * 0.96;
      const a = Math.random() * TAU;
      const data = {
        y0: y, y, r0: r, r, a,
        fall: 0.09 + Math.random() * 0.24,
        swirl: 0.16 + Math.random() * 0.5,
        phase: Math.random() * TAU,
        size: 0.5 + Math.random() * 0.9
      };
      this.snowData[i] = data;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(a) * r;
      seeds[i * 4] = data.y0;
      seeds[i * 4 + 1] = data.r0;
      seeds[i * 4 + 2] = data.a;
      seeds[i * 4 + 3] = data.phase;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('seed', new THREE.BufferAttribute(seeds, 4));

    const material = new THREE.PointsMaterial({
      size: 0.052,
      map: softDotTexture(),
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      sizeAttenuation: true,
      color: 0xffffff
    });

    this.snow = new THREE.Points(geo, material);
    this.snow.frustumCulled = false;
    this.inner.add(this.snow);
  }

  /* ------------------------------------------------------------- pointer */
  _bindPointer() {
    if (!this.opts.interactive) return;
    const el = this.canvas;
    const down = (e) => {
      this.dragging = true;
      this.pointerId = e.pointerId;
      this.lastPointer = { x: e.clientX, y: e.clientY };
      el.setPointerCapture && el.setPointerCapture(e.pointerId);
    };
    const move = (e) => {
      if (!this.dragging || (this.pointerId !== null && e.pointerId !== this.pointerId)) return;
      const dx = e.clientX - this.lastPointer.x;
      const dy = e.clientY - this.lastPointer.y;
      this.lastPointer = { x: e.clientX, y: e.clientY };
      this.velA = dx * 0.0042;
      this.velP = dy * 0.0032;
      this.azimuth += this.velA;
      this.polar = Math.max(-0.34, Math.min(0.42, this.polar + this.velP));
      this.userMoved = true;
    };
    const up = (e) => {
      this.dragging = false;
      if (this.pointerId !== null && el.releasePointerCapture) {
        try { el.releasePointerCapture(this.pointerId); } catch (err) { /* already released */ }
      }
      this.pointerId = null;
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('pointerleave', (e) => { if (this.dragging && e.buttons === 0) up(e); });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') this.azimuth -= 0.12;
      if (e.key === 'ArrowRight') this.azimuth += 0.12;
      if (e.key === 'ArrowUp') this.polar = Math.max(-0.34, this.polar - 0.08);
      if (e.key === 'ArrowDown') this.polar = Math.min(0.42, this.polar + 0.08);
    });
  }

  _bindResize() {
    const measure = () => {
      const parent = this.canvas.parentElement || this.canvas;
      const w = Math.max(1, parent.clientWidth);
      const h = Math.max(1, parent.clientHeight);
      this.renderer.setSize(w, h, false);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this._fitCamera();
    };
    this._measure = measure;
    measure();
    if ('ResizeObserver' in window) {
      this.ro = new ResizeObserver(measure);
      this.ro.observe(this.canvas.parentElement || this.canvas);
    } else {
      window.addEventListener('resize', measure);
    }
  }

  _fitCamera() {
    const vFov = (this.camera.fov * Math.PI) / 180;
    const aspect = this.camera.aspect;
    const fitH = 5.35;
    const fitW = 4.55;
    const distH = fitH / 2 / Math.tan(vFov / 2);
    const distW = fitW / 2 / (Math.tan(vFov / 2) * aspect);
    this.distance = Math.max(distH, distW) * 1.02;
  }

  _bindVisibility() {
    if (!('IntersectionObserver' in window)) return;
    this.io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { this.visible = entry.isIntersecting; });
    }, { rootMargin: '120px' });
    this.io.observe(this.canvas);
  }

  /* ---------------------------------------------------------------- api */
  setTheme(key, silent) {
    if (!THEMES[key]) return;
    this.themeKey = key;
    this.theme = THEMES[key];
    const t = this.theme;

    this.key.color.copy(C(t.key));
    this.key.intensity = t.keyI;
    this.rim.color.copy(C(t.rim));
    this.rim.intensity = t.rimI > 12 ? 2.4 : 1.2;
    this.fill.color.copy(C(t.fill));
    this.fill.intensity = t.fillI > 7 ? 1.0 : 0.7;
    this.hemi.color.copy(C(t.hemi));
    this.hemi.groundColor.copy(C(t.hemiG));
    this.hemi.intensity = t.hemiI;
    this.windowMat.color.copy(C(t.window));
    this.windowMat.emissive.copy(C(t.window));
    this.windowMat.emissiveIntensity = t.windowI;
    this.cabinLight.color.copy(C(t.window));
    this.cabinLight.intensity = t.windowI * 0.8;
    this.snowFloor.material.color.copy(C(t.snow));
    if (this.snow) this.snow.material.color.copy(C(t.particle));
    this.sparkMat.color.copy(C(t.spark));
    this.rimUniform.value.copy(C(t.glass));
    this.dome.material.color.copy(C(t.glass));
    this.plaqueMat.emissive.copy(C(t.plaque));
    this.haloSprite.material.color.copy(C(t.halo));
    this.underRing.material.color.copy(C(t.halo));

    // subtle pedestal change for gold theme
    if (key === 'gold') {
      this.underLight.intensity = 2.6;
      this.underLight.color.set(0xffc76a);
    } else {
      this.underLight.intensity = 1.2;
      this.underLight.color.set(0xfbbf24);
    }

    this.canvas.setAttribute('data-theme', key);
    if (!silent && window.Frostvale) window.Frostvale.audio.play(key);
  }

  shake() {
    this.shakeT = 1;
    this.shakeCount = (this.shakeCount || 0) + 1;
    if (window.Frostvale) window.Frostvale.audio.play('shake');
    if (typeof this.onShake === 'function') this.onShake(this.shakeCount);
  }

  setParams(params) {
    if (params.snowCount != null && params.snowCount !== this.snowCount) {
      this._buildSnow(Math.max(120, Math.min(2600, Math.round(params.snowCount))));
      if (this.theme) this.snow.material.color.copy(C(this.theme.particle));
    }
    if (params.turbulence != null) this.opts.turbulence = params.turbulence;
    if (params.pedestalGlow != null) this.opts.pedestalGlow = params.pedestalGlow;
    if (params.glassTint != null) {
      this.opts.glassTint = params.glassTint;
      const warm = new THREE.Color(0xffcf8a);
      const cool = new THREE.Color(0xcfe0ff);
      const c = cool.clone().lerp(warm, params.glassTint);
      this.dome.material.color.copy(c);
      this.rimUniform.value.copy(c);
    }
  }

  /* --------------------------------------------------------------- loop */
  _loop() {
    if (this.disposed) return;
    requestAnimationFrame(() => this._loop());
    const dt = Math.min(this.clock.getDelta(), 0.05);
    if (!this.visible) return;
    const t = this.clock.elapsedTime;

    // orbit inertia
    if (!this.dragging) {
      this.azimuth += this.velA;
      this.polar = Math.max(-0.34, Math.min(0.42, this.polar + this.velP));
      this.velA *= 0.94;
      this.velP *= 0.94;
      if (this.opts.autoSpin && !this.reduced) this.azimuth += 0.0006;
    }

    const shake = this.shakeT;
    this.shakeT = Math.max(0, this.shakeT - dt * 0.55);

    // camera
    const px = Math.sin(this.azimuth) * Math.cos(this.polar) * this.distance;
    const py = Math.sin(this.polar) * this.distance;
    const pz = Math.cos(this.azimuth) * Math.cos(this.polar) * this.distance;
    const jitter = shake > 0.02 && !this.reduced ? shake * 0.055 : 0;
    this.camera.position.set(
      px + (Math.random() - 0.5) * jitter,
      this.target.y + py + (Math.random() - 0.5) * jitter,
      pz + (Math.random() - 0.5) * jitter
    );
    this.camera.lookAt(this.target);

    // pedestal glow
    const glow = this.opts.pedestalGlow;
    this.opts.glowCur = this.opts.glowCur == null ? glow : this.opts.glowCur + (glow - this.opts.glowCur) * Math.min(1, dt * 6);
    this.underLight.intensity = 0.4 + this.opts.glowCur * 6.5;
    this.underRing.material.opacity = 0.15 + this.opts.glowCur * 0.75;
    this.underRing.scale.setScalar(1 + this.opts.glowCur * 0.02);
    this.plaqueMat.emissiveIntensity = 0.06 + this.opts.glowCur * 0.22;

    // shake wobble of interior
    if (this.cabin) {
      this.cabin.rotation.z = Math.sin(t * 26) * 0.012 * shake;
      this.snowman.rotation.z = Math.sin(t * 22 + 1.2) * 0.03 * shake;
    }

    // smoke
    if (this.smoke) {
      this.smoke.forEach((puff) => {
        puff.userData.t += dt * 0.16;
        if (puff.userData.t > 1) puff.userData.t -= 1;
        const k = puff.userData.t;
        puff.position.y = 1.3 + k * 0.62;
        puff.position.x = 0.34 + Math.sin(k * 6 + puff.id) * 0.035 * k;
        puff.scale.setScalar(0.7 + k * 2.4);
        puff.material.opacity = 0.22 * (1 - k) * (1 - k);
      });
    }

    // floating sparkles
    if (this.sparkles) {
      this.sparkles.forEach((s) => {
        const d = s.userData;
        const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * d.speed * 1.6 + d.phase));
        s.scale.setScalar(d.base * tw * 1.4);
        s.rotation.y += dt * 0.6;
        s.rotation.x += dt * 0.35;
        s.position.y += Math.sin(t * d.speed + d.phase) * 0.0006;
      });
    }

    // snow
    if (this.snow) {
      const pos = this.snow.geometry.attributes.position.array;
      const turb = this.opts.turbulence;
      const swirlBoost = 1 + shake * 6.5;
      const lift = shake * 0.9;
      for (let i = 0; i < this.snowCount; i++) {
        const d = this.snowData[i];
        d.y -= d.fall * dt * (0.55 + turb * 0.9) * (1 + shake * 3.2);
        d.y += lift * dt * (0.4 + (i % 7) * 0.08);
        d.a += d.swirl * dt * (0.35 + turb * 1.8) * swirlBoost;
        const wob = 1 + Math.sin(t * (0.6 + turb * 2.2) + d.phase) * (0.08 + turb * 0.22) + shake * 0.18;
        let r = d.r0 * wob;
        let y = d.y;
        if (y < -1.26) {
          y = -1.26 + 3.05 + Math.random() * 0.1;
          d.y = y;
          d.a = Math.random() * TAU;
          r = d.r0 * (0.5 + Math.random() * 0.5);
        }
        if (y > 1.9) { y = 1.9; d.y = 1.9; }
        const maxR = Math.sqrt(Math.max(0.04, (GLOBE_R - 0.1) ** 2 - y * y));
        if (r > maxR) r = maxR;
        pos[i * 3] = Math.cos(d.a) * r;
        pos[i * 3 + 1] = y;
        pos[i * 3 + 2] = Math.sin(d.a) * r;
      }
      this.snow.geometry.attributes.position.needsUpdate = true;
    }

    // glass highlight drift
    if (this.highlight) {
      this.highlight.position.x = -1.25 + Math.sin(t * 0.22) * 0.06;
      this.highlight.material.opacity = 0.5 + Math.sin(t * 0.7) * 0.08;
    }

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.disposed = true;
    if (this.ro) this.ro.disconnect();
    if (this.io) this.io.disconnect();
    this.renderer.dispose();
  }
}

export function snowflakePath() {
  return 'M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1';
}
