/* Vespera NYE — the rooftop stage.
   A Three.js scene: deck, skyline, champagne tower, a working stage screen,
   and fireworks you can call down by tapping the sky. */

import * as THREE from '../vendor/three.module.min.js';
import { createRoomSound, bindSoundButton } from './sound.js';

const canvas = document.getElementById('stage-canvas');
if (canvas) boot();

function boot() {
  const stage = document.getElementById('stage');
  const portal = document.getElementById('portal');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sound = createRoomSound();
  bindSoundButton(sound);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (err) {
    stage.classList.add('stage--fallback');
    return;
  }
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.7));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x090B1A, 0.0088);

  const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 400);
  const wide = innerWidth / Math.max(1, innerHeight) > 1;
  const HOME = wide ? new THREE.Vector3(0, 3.6, 23) : new THREE.Vector3(0, 10.5, 46);
  const HOME_LOOK = wide ? new THREE.Vector3(0, 5.4, -10) : new THREE.Vector3(0, 9.6, -6);
  camera.fov = wide ? 46 : 52;
  camera.position.copy(HOME).setY(HOME.y + 3).setZ(HOME.z + 9);
  camera.lookAt(HOME_LOOK);

  /* --------------------------------------------------------------- lights */
  scene.add(new THREE.HemisphereLight(0x38BDF8, 0x090B1A, 0.55));
  const moonLight = new THREE.DirectionalLight(0xC7D2FE, 0.85);
  moonLight.position.set(-38, 46, -30);
  scene.add(moonLight);
  const rim = new THREE.DirectionalLight(0xEC4899, 0.5);
  rim.position.set(26, 16, 18);
  scene.add(rim);

  /* -------------------------------------------------------------- textures */
  const dot = makeDotTexture();
  const windowTextures = [makeWindowTexture(11), makeWindowTexture(23), makeWindowTexture(37)];

  /* ----------------------------------------------------------------- deck */
  const deckMat = new THREE.MeshStandardMaterial({ color: 0x11162E, roughness: 0.42, metalness: 0.5 });
  const deck = new THREE.Mesh(new THREE.PlaneGeometry(150, 110), deckMat);
  deck.rotation.x = -Math.PI / 2;
  deck.position.set(0, 0, -6);
  scene.add(deck);

  const seamMat = new THREE.LineBasicMaterial({ color: 0x2A3158, transparent: true, opacity: 0.5 });
  const seamPts = [];
  for (let x = -48; x <= 48; x += 6) seamPts.push(x, 0.015, 32, x, 0.015, -54);
  for (let z = 32; z >= -54; z -= 6) seamPts.push(-48, 0.015, z, 48, 0.015, z);
  const seamGeo = new THREE.BufferGeometry();
  seamGeo.setAttribute('position', new THREE.Float32BufferAttribute(seamPts, 3));
  scene.add(new THREE.LineSegments(seamGeo, seamMat));

  /* pool of warm light on the deck near the bar */
  const pool = new THREE.Mesh(
    new THREE.CircleGeometry(20, 48),
    new THREE.MeshBasicMaterial({ color: 0xFACC15, transparent: true, opacity: 0.045, depthWrite: false })
  );
  pool.rotation.x = -Math.PI / 2;
  pool.position.set(-8, 0.03, 6);
  scene.add(pool);

  /* ------------------------------------------------------------- parapet */
  const postMat = new THREE.MeshStandardMaterial({ color: 0x2B3152, metalness: 0.8, roughness: 0.35 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x9AD8F5, metalness: 0, roughness: 0.08, transparent: true, opacity: 0.09,
    side: THREE.DoubleSide, depthWrite: false,
  });
  const rail = new THREE.Group();
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(96, 1.15), glassMat);
  glass.position.set(0, 0.58, -30);
  rail.add(glass);
  const toprail = new THREE.Mesh(new THREE.BoxGeometry(96, 0.06, 0.12), postMat);
  toprail.position.set(0, 1.18, -30);
  rail.add(toprail);
  for (let x = -48; x <= 48; x += 6) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.2, 0.07), postMat);
    post.position.set(x, 0.6, -30);
    rail.add(post);
  }
  scene.add(rail);

  /* ------------------------------------------------------- glasshouse bar */
  const house = new THREE.Group();
  house.position.set(-20, 0, -10);
  const houseGlass = new THREE.Mesh(
    new THREE.BoxGeometry(18, 9.5, 16),
    new THREE.MeshPhysicalMaterial({
      color: 0x7DD3FC, metalness: 0.1, roughness: 0.12, transparent: true, opacity: 0.075,
      side: THREE.DoubleSide, depthWrite: false,
    })
  );
  houseGlass.position.y = 4.75;
  house.add(houseGlass);
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x121733, metalness: 0.7, roughness: 0.4 });
  [[-9, 4.75, -8], [9, 4.75, -8], [-9, 4.75, 8], [9, 4.75, 8], [0, 4.75, -8], [0, 4.75, 8]].forEach(([x, y, z]) => {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.22, 9.5, 0.22), frameMat);
    col.position.set(x, y, z);
    house.add(col);
  });
  const houseRoof = new THREE.Mesh(new THREE.BoxGeometry(18.6, 0.16, 16.6), frameMat);
  houseRoof.position.y = 9.6;
  house.add(houseRoof);
  const bar = new THREE.Mesh(
    new THREE.BoxGeometry(13, 1.05, 2.2),
    new THREE.MeshStandardMaterial({ color: 0x3A2A16, emissive: 0xFACC15, emissiveIntensity: 0.55, roughness: 0.5 })
  );
  bar.position.set(0, 1.6, 4);
  house.add(bar);
  const backBar = new THREE.Mesh(
    new THREE.BoxGeometry(13, 2.6, 0.3),
    new THREE.MeshStandardMaterial({ color: 0x1A1420, emissive: 0xF59E0B, emissiveIntensity: 0.3, roughness: 0.8 })
  );
  backBar.position.set(0, 3.4, -7.2);
  house.add(backBar);
  scene.add(house);

  const warm1 = new THREE.PointLight(0xFBBF24, 90, 30, 2);
  warm1.position.set(-20, 5.5, -4);
  scene.add(warm1);
  const warm2 = new THREE.PointLight(0xF472B6, 45, 24, 2);
  warm2.position.set(-13, 4.5, 4);
  scene.add(warm2);

  /* ---------------------------------------------------------------- tables */
  const tableTop = new THREE.MeshStandardMaterial({ color: 0x161B33, roughness: 0.35, metalness: 0.5 });
  const tablePos = [[-4, 8], [1.5, 3], [-9, 13], [4, -2], [-14, 1], [11, 4], [-2, -8]];
  tablePos.forEach(([x, z], i) => {
    const g = new THREE.Group();
    const top = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.09, 24), tableTop);
    top.position.y = 1.0;
    g.add(top);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.2, 1.0, 12), tableTop);
    stem.position.y = 0.5;
    g.add(stem);
    const candle = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xFDE68A })
    );
    candle.position.y = 1.16;
    g.add(candle);
    if (i === 0) {
      const glow = new THREE.PointLight(0xFACC15, 14, 7, 2);
      glow.position.y = 1.5;
      g.add(glow);
    }
    g.position.set(x, 0, z);
    scene.add(g);
  });

  /* -------------------------------------------------------- champagne tower */
  const tower = new THREE.Group();
  tower.position.set(3.6, 0, 7.5);
  tower.scale.setScalar(1.6);
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.4, 0.16, 32), tableTop);
  pedestal.position.y = 1.02;
  tower.add(pedestal);
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.65, 1.0, 16), tableTop);
  ped.position.y = 0.5;
  tower.add(ped);

  const coupePts = [
    [0.0, 0.0], [0.11, 0.004], [0.115, 0.022], [0.032, 0.035], [0.025, 0.15],
    [0.05, 0.2], [0.12, 0.245], [0.22, 0.3], [0.3, 0.355], [0.335, 0.375],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const coupeGeo = new THREE.LatheGeometry(coupePts, 20);
  const glassMatGold = new THREE.MeshPhysicalMaterial({
    color: 0xFFF6D8, metalness: 0.1, roughness: 0.03, transparent: true, opacity: 0.24,
    emissive: 0x6B4E00, emissiveIntensity: 0.35, side: THREE.DoubleSide, depthWrite: false,
  });
  const rimMat = new THREE.MeshBasicMaterial({ color: 0xFDE68A, transparent: true, opacity: 0.5, toneMapped: false });
  const rimGeo = new THREE.TorusGeometry(0.335, 0.008, 5, 26);
  const wineMat = new THREE.MeshBasicMaterial({ color: 0xFACC15, transparent: true, opacity: 0.28, side: THREE.DoubleSide, toneMapped: false });
  const wineGeo = new THREE.CircleGeometry(0.26, 20);
  const tiers = [
    { n: 3, gap: 0.82, y: 1.05 },
    { n: 2, gap: 0.82, y: 1.42 },
    { n: 1, gap: 0.82, y: 1.79 },
  ];
  tiers.forEach((tier) => {
    const span = (tier.n - 1) * tier.gap;
    for (let ix = 0; ix < tier.n; ix++) {
      for (let iz = 0; iz < tier.n; iz++) {
        const px = -span / 2 + ix * tier.gap;
        const pz = -span / 2 + iz * tier.gap;
        const coupe = new THREE.Mesh(coupeGeo, glassMatGold);
        coupe.position.set(px, tier.y, pz);
        tower.add(coupe);
        const rim = new THREE.Mesh(rimGeo, rimMat);
        rim.rotation.x = Math.PI / 2;
        rim.position.set(px, tier.y + 0.375, pz);
        tower.add(rim);
        const wine = new THREE.Mesh(wineGeo, wineMat);
        wine.rotation.x = -Math.PI / 2;
        wine.position.set(px, tier.y + 0.3, pz);
        tower.add(wine);
      }
    }
  });
  const bottle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.2, 0.95, 12),
    new THREE.MeshStandardMaterial({ color: 0x1B2A1F, roughness: 0.25, metalness: 0.4 })
  );
  bottle.position.set(1.6, 1.55, 0.4);
  tower.add(bottle);
  const towerLight = new THREE.PointLight(0xFDE68A, 26, 8, 2);
  towerLight.position.set(0, 2.6, 0.4);
  tower.add(towerLight);
  scene.add(tower);

  /* a soft key light so the deck, tables and glass read at night */
  const deckKey = new THREE.SpotLight(0xFDE68A, 900, 90, 0.85, 0.9, 1.15);
  deckKey.position.set(4, 24, 16);
  deckKey.target.position.set(0, 0, -2);
  scene.add(deckKey, deckKey.target);

  /* warm pool painted onto the deck, so the terrace reads under the city glow */
  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = glowCanvas.height = 256;
  const gctx = glowCanvas.getContext('2d');
  const gg = gctx.createRadialGradient(128, 128, 4, 128, 128, 128);
  gg.addColorStop(0, 'rgba(250,204,21,.75)');
  gg.addColorStop(0.35, 'rgba(236,72,153,.22)');
  gg.addColorStop(1, 'rgba(9,11,26,0)');
  gctx.fillStyle = gg;
  gctx.fillRect(0, 0, 256, 256);
  const glowTex = new THREE.CanvasTexture(glowCanvas);
  glowTex.colorSpace = THREE.SRGBColorSpace;
  const floorGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(80, 60),
    new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  floorGlow.rotation.x = -Math.PI / 2;
  floorGlow.position.set(2, 0.04, 4);
  scene.add(floorGlow);

  /* low velvet seating, to give the roof a floor plan */
  const sofaMat = new THREE.MeshStandardMaterial({ color: 0x1A2140, roughness: 0.7, metalness: 0.15 });
  const sofas = [[-6, 6, 0], [2, -4, 0.4], [-12, 8, -0.5], [9, 3, 0.2]];
  sofas.forEach(([x, z, r]) => {
    const sofa = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.85, 1.3), sofaMat);
    sofa.position.set(x, 0.45, z);
    sofa.rotation.y = r;
    scene.add(sofa);
    const back = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.55, 0.25), sofaMat);
    back.position.set(0, 0.85, -0.62);
    sofa.add(back);
  });

  /* --------------------------------------------------------------- skyline */
  const city = new THREE.Group();
  const rng = mulberry32(90210);
  for (let i = 0; i < 66; i++) {
    const x = (rng() - 0.5) * 250;
    const z = -62 - rng() * 62;
    const w = 6 + rng() * 15;
    const d = 6 + rng() * 13;
    const h = 7 + Math.pow(rng(), 1.9) * 30;
    const tex = windowTextures[i % windowTextures.length].clone();
    tex.needsUpdate = true;
    tex.repeat.set(Math.max(1, Math.round(w / 6)), Math.max(1, Math.round(h / 11)));
    const mat = new THREE.MeshStandardMaterial({
      color: 0x090C1C, roughness: 0.9, metalness: 0.15,
      emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.42, map: tex,
    });
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    b.position.set(x, h / 2 - 1, z);
    city.add(b);
    if (h > 26 && i % 4 === 0) {
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 4, 6),
        new THREE.MeshBasicMaterial({ color: 0xEC4899, transparent: true, opacity: 0.65, toneMapped: false }));
      mast.position.set(x, h + 1, z);
      city.add(mast);
    }
  }
  /* low foreground rooflines, so the skyline reads in layers */
  for (let i = 0; i < 18; i++) {
    const w = 8 + rng() * 16;
    const h = 2.5 + rng() * 7;
    const near = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, 8 + rng() * 8),
      new THREE.MeshStandardMaterial({ color: 0x070A18, roughness: 1, metalness: 0 })
    );
    near.position.set(-120 + i * 14 + rng() * 6, h / 2 - 1, -42 - rng() * 12);
    city.add(near);
  }
  scene.add(city);

  /* --------------------------------------------------------------- lanterns */
  const lanternMat = new THREE.MeshBasicMaterial({ color: 0xFDE68A });
  for (let x = -36; x <= 36; x += 9) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.6, 8), postMat);
    pole.position.set(x, 1.3, -27);
    scene.add(pole);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), lanternMat);
    lamp.position.set(x, 2.65, -27);
    scene.add(lamp);
  }

  /* -------------------------------------------------------------- stage screen */
  const screenGroup = new THREE.Group();
  const screenCanvas = document.createElement('canvas');
  screenCanvas.width = 1024;
  screenCanvas.height = 576;
  const sctx = screenCanvas.getContext('2d');
  const screenTex = new THREE.CanvasTexture(screenCanvas);
  screenTex.colorSpace = THREE.SRGBColorSpace;
  screenTex.anisotropy = 4;

  const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(15, 8.44),
    new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false })
  );
  screenGroup.add(screenMesh);

  const frameMatGlow = new THREE.MeshBasicMaterial({ color: 0xEC4899, toneMapped: false });
  const bars = [
    [15.5, 0.12, 0, 4.3], [15.5, 0.12, 0, -4.3], [0.12, 8.7, -7.7, 0], [0.12, 8.7, 7.7, 0],
  ];
  bars.forEach(([w, h, x, y]) => {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.12), frameMatGlow);
    bar.position.set(x, y, -0.02);
    screenGroup.add(bar);
  });
  const supportMat = new THREE.MeshStandardMaterial({ color: 0x1B2140, metalness: 0.7, roughness: 0.4 });
  [-7, 7].forEach((x) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 8.4, 0.22), supportMat);
    leg.position.set(x, -8.6, -0.3);
    screenGroup.add(leg);
  });
  const base = new THREE.Mesh(new THREE.BoxGeometry(15.4, 0.4, 2.4), supportMat);
  base.position.set(0, -12.9, -0.3);
  screenGroup.add(base);
  screenGroup.position.set(12.5, 11.6, -20);
  screenGroup.lookAt(0, 9, 34);
  screenGroup.visible = wide;
  scene.add(screenGroup);

  const screenGlow = new THREE.PointLight(0x60A5FA, 70, 44, 2);
  screenGlow.position.set(12, 11.4, -13);
  scene.add(screenGlow);

  /* ------------------------------------------------------------------ stars */
  const starGeo = new THREE.BufferGeometry();
  const starPts = [];
  for (let i = 0; i < 900; i++) {
    const theta = rng() * Math.PI * 2;
    const phi = Math.acos(0.05 + rng() * 0.9);
    const r = 170;
    starPts.push(r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi) * 0.7 + 10, r * Math.sin(phi) * Math.sin(theta));
  }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPts, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({
    color: 0xE2E8F0, size: 0.7, sizeAttenuation: true, transparent: true, opacity: 0.75, depthWrite: false,
  }));
  scene.add(stars);

  const moon = new THREE.Mesh(
    new THREE.CircleGeometry(2.6, 32),
    new THREE.MeshBasicMaterial({ color: 0xF1F5F9, transparent: true, opacity: 0.9, toneMapped: false })
  );
  moon.position.set(-52, 42, -95);
  moon.lookAt(0, 10, 30);
  scene.add(moon);
  const moonHalo = new THREE.Mesh(
    new THREE.CircleGeometry(7.5, 32),
    new THREE.MeshBasicMaterial({ color: 0x93C5FD, transparent: true, opacity: 0.07, depthWrite: false })
  );
  moonHalo.position.copy(moon.position).add(new THREE.Vector3(0, 0, -0.4));
  moonHalo.lookAt(0, 10, 30);
  scene.add(moonHalo);

  /* ---------------------------------------------------------------- bursts */
  const bursts = [];
  const rockets = [];
  const skyPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 22);
  const ray = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const clock = new THREE.Clock();
  const lowPower = innerWidth < 700;
  let ambientTimer = 2.4;
  let visible = true;
  let zoom = { mode: 'idle', t: 0, dur: 1.7 };
  const portalTarget = new THREE.Vector3(12.5, 11.6, -13.4);
  const portalLook = new THREE.Vector3(12.5, 11.6, -20);
  const idleLook = HOME_LOOK.clone();
  const tmpV = new THREE.Vector3();
  let pointerX = 0;
  let pointerY = 0;

  function makeBurst(pos, { palette, type, count, power = 1 }) {
    const n = count;
    const positions = new Float32Array(n * 3);
    const colors = new Float32Array(n * 3);
    const velocities = new Float32Array(n * 3);
    const col = new THREE.Color();
    const rand = Math.random;
    let nx = 0, ny = 1, nz = 0;
    if (type === 'ring') {
      nx = rand() - 0.5; ny = rand() - 0.5; nz = rand() - 0.5;
    }
    const normal = new THREE.Vector3(nx, ny, nz).normalize();
    const u = new THREE.Vector3().crossVectors(normal, new THREE.Vector3(0, 1, 0.001)).normalize();
    const v = new THREE.Vector3().crossVectors(normal, u).normalize();

    for (let i = 0; i < n; i++) {
      positions[i * 3] = pos.x;
      positions[i * 3 + 1] = pos.y;
      positions[i * 3 + 2] = pos.z;

      let dir;
      if (type === 'ring') {
        const a = (i / n) * Math.PI * 2 + rand() * 0.05;
        dir = u.clone().multiplyScalar(Math.cos(a)).add(v.clone().multiplyScalar(Math.sin(a)));
      } else {
        const theta = rand() * Math.PI * 2;
        const phi = Math.acos(2 * rand() - 1);
        dir = new THREE.Vector3(Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta));
      }
      const speed = (type === 'willow' ? 5.2 : 9.2) * power * (0.55 + rand() * 0.7);
      velocities[i * 3] = dir.x * speed;
      velocities[i * 3 + 1] = dir.y * speed;
      velocities[i * 3 + 2] = dir.z * speed;

      col.set(palette[Math.floor(rand() * palette.length)]);
      col.offsetHSL((rand() - 0.5) * 0.03, 0, (rand() - 0.5) * 0.12);
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.PointsMaterial({
      size: type === 'willow' ? 0.42 : 0.62,
      map: dot, vertexColors: true, transparent: true, opacity: 1,
      blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    scene.add(points);

    const flash = new THREE.Sprite(new THREE.SpriteMaterial({
      map: dot, color: 0xFFF7D6, transparent: true, opacity: 0.95,
      blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true,
    }));
    flash.position.copy(pos);
    flash.scale.setScalar(5);
    scene.add(flash);

    bursts.push({
      points, geo, mat, flash, velocities,
      age: 0,
      life: type === 'willow' ? 3.6 : 2.9,
      gravity: type === 'willow' ? 5.4 : 3.1,
      drag: type === 'willow' ? 0.7 : 1.15,
      base: pos.clone(),
    });
    if (bursts.length > 10) {
      const old = bursts.shift();
      old.geo.dispose();
      old.mat.dispose();
      scene.remove(old.points);
      if (old.flash) { scene.remove(old.flash); old.flash.material.dispose(); }
    }
    if (sound.enabled) {
      sound.boom(0.55 + power * 0.4);
      sound.crackle();
    }
    return bursts[bursts.length - 1];
  }

  function launchAt(target, { power = 1, type, palette } = {}) {
    const start = new THREE.Vector3(target.x * 0.32, 1.1, -18);
    const rocketGeo = new THREE.SphereGeometry(0.16, 8, 8);
    const rocketMat = new THREE.MeshBasicMaterial({ color: 0xFDE68A, toneMapped: false });
    const mesh = new THREE.Mesh(rocketGeo, rocketMat);
    mesh.position.copy(start);
    scene.add(mesh);
    rockets.push({ mesh, from: start.clone(), to: target.clone(), t: 0, dur: 0.72 + Math.random() * 0.22, power, type, palette });
    if (rockets.length > 8) {
      const old = rockets.shift();
      scene.remove(old.mesh);
      old.mesh.geometry.dispose();
      old.mesh.material.dispose();
    }
  }

  function defaultBurst(target, power = 1) {
    const palettes = [
      [0xFACC15, 0xFDE68A, 0xF59E0B],
      [0x38BDF8, 0xA5F3FC, 0xE0F2FE],
      [0xEC4899, 0xF9A8D4, 0xFB7185],
      [0xFACC15, 0x38BDF8, 0xEC4899],
    ];
    const type = ['peony', 'peony', 'willow', 'ring'][Math.floor(Math.random() * 4)];
    const palette = palettes[Math.floor(Math.random() * palettes.length)];
    makeBurst(target.clone(), {
      palette, type,
      count: Math.round((lowPower ? 110 : 210) * (0.8 + power * 0.4)),
      power,
    });
  }

  /* --------------------------------------------------------------- screen UI */
  let screenBursts = [];
  let lastScreen = 0;
  function drawScreen(now) {
    if (now - lastScreen < 110) return;
    lastScreen = now;
    const w = screenCanvas.width;
    const h = screenCanvas.height;
    const ctx = sctx;
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#0A0E21');
    g.addColorStop(0.55, '#0E1430');
    g.addColorStop(1, '#151B38');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    /* horizon glow */
    const glow = ctx.createRadialGradient(w * 0.72, h * 0.74, 10, w * 0.72, h * 0.74, w * 0.5);
    glow.addColorStop(0, 'rgba(236,72,153,.22)');
    glow.addColorStop(0.5, 'rgba(56,189,248,.08)');
    glow.addColorStop(1, 'rgba(9,11,26,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    /* faint grid */
    ctx.strokeStyle = 'rgba(148,163,184,.10)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= w; x += w / 12) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y <= h; y += h / 7) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    /* skyline silhouette */
    ctx.fillStyle = '#070A16';
    let bx = 0;
    let seed = 7;
    while (bx < w) {
      seed = (seed * 9301 + 49297) % 233280;
      const bw = 35 + (seed / 233280) * 70;
      seed = (seed * 9301 + 49297) % 233280;
      const bh = 40 + (seed / 233280) * 130;
      ctx.fillRect(bx, h - bh, bw - 4, bh);
      ctx.fillStyle = 'rgba(250,204,21,.35)';
      for (let wy = h - bh + 10; wy < h - 12; wy += 18) {
        for (let wx = bx + 8; wx < bx + bw - 12; wx += 16) {
          if (((wx + wy) % 7) < 3) ctx.fillRect(wx, wy, 4, 6);
        }
      }
      ctx.fillStyle = '#070A16';
      bx += bw;
    }

    /* bursts on the screen */
    if (Math.random() < 0.05) {
      screenBursts.push({
        x: w * (0.42 + Math.random() * 0.5),
        y: h * (0.16 + Math.random() * 0.32),
        r: 20 + Math.random() * 48,
        age: 0,
        hue: Math.floor(Math.random() * 3),
      });
    }
    screenBursts.forEach((b) => {
      b.age += 0.016;
      const k = Math.min(1, b.age / 1.5);
      const alpha = (1 - k) * 0.9;
      const cols = [[250, 204, 21], [56, 189, 248], [236, 72, 153]];
      const c = cols[b.hue % 3];
      ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${alpha})`;
      ctx.lineWidth = 1.4;
      for (let i = 0; i < 26; i++) {
        const a = (i / 26) * Math.PI * 2;
        const rr = b.r * (0.35 + k * 1.1);
        ctx.beginPath();
        ctx.moveTo(b.x + Math.cos(a) * rr * 0.35, b.y + Math.sin(a) * rr * 0.35);
        ctx.lineTo(b.x + Math.cos(a) * rr, b.y + Math.sin(a) * rr);
        ctx.stroke();
      }
    });
    screenBursts = screenBursts.filter((b) => b.age < 1.6);

    /* typography */
    ctx.fillStyle = 'rgba(248,250,252,.55)';
    ctx.font = '500 17px "Commit Mono", monospace';
    ctx.letterSpacing = '4px';
    ctx.fillText('VESPERA / SKY 01', 56, 74);
    ctx.fillText('LIVE FEED', 56, 104);

    const now2 = new Date();
    const clock = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(now2);
    ctx.fillStyle = '#F8FAFC';
    ctx.font = '600 132px "Switzer", sans-serif';
    ctx.letterSpacing = '-4px';
    ctx.fillText(clock, 52, h * 0.62);
    ctx.letterSpacing = '0px';
    ctx.fillStyle = 'rgba(148,163,184,.8)';
    ctx.font = '400 20px "Commit Mono", monospace';
    ctx.fillText('ON THE ROOF · 31.12.26', 58, h * 0.62 + 40);

    ctx.fillStyle = 'rgba(148,163,184,.75)';
    ctx.font = '400 17px "Commit Mono", monospace';
    ctx.fillText('SHELL 12  /  240 M  /  GOLD 60 · CYAN 20 · MAG 20', 56, h - 48);
    ctx.fillStyle = 'rgba(56,189,248,.9)';
    ctx.fillRect(56, h - 30, 120 + Math.sin(now / 400) * 12, 2);
    ctx.fillStyle = 'rgba(250,204,21,.75)';
    ctx.font = '400 16px "Commit Mono", monospace';
    ctx.fillText('CH.01', w - 130, h - 44);
    screenTex.needsUpdate = true;
  }

  /* ------------------------------------------------------------- interaction */
  function skyPointFromEvent(e) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    ray.setFromCamera(pointer, camera);
    const hit = new THREE.Vector3();
    if (!ray.ray.intersectPlane(skyPlane, hit)) return null;
    hit.x = THREE.MathUtils.clamp(hit.x, -34, 34);
    hit.y = THREE.MathUtils.clamp(hit.y, 8, 30);
    hit.z = -8 - Math.random() * 10;
    return hit;
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (zoom.mode !== 'idle') return;
    const pt = skyPointFromEvent(e);
    if (!pt) return;
    if (reduced) {
      defaultBurst(pt, 1);
      renderer.render(scene, camera);
      return;
    }
    launchAt(pt, { power: 0.85 + Math.random() * 0.5 });
  });

  addEventListener('pointermove', (e) => {
    pointerX = (e.clientX / innerWidth - 0.5) * 2;
    pointerY = (e.clientY / innerHeight - 0.5) * 2;
  }, { passive: true });

  /* -------------------------------------------------------------- portal */
  const portalClose = portal.querySelector('[data-portal-close]');
  const portalScrim = portal.querySelector('.portal__scrim');
  let lastFocus = null;

  function openPortal() {
    if (zoom.mode === 'in') return;
    lastFocus = document.activeElement;
    zoom = { mode: 'in', t: 0, dur: 1.75 };
    stage.classList.add('is-zooming');
    document.body.classList.add('is-locked');
    portal.setAttribute('aria-hidden', 'false');
    setTimeout(() => {
      if (zoom.mode !== 'in' && zoom.mode !== 'held') return;
      portal.dataset.open = 'true';
      setTimeout(() => portalClose.focus({ preventScroll: true }), 350);
    }, 900);
    sound.chime();
  }
  function closePortal() {
    if (zoom.mode === 'out') return;
    portal.dataset.open = 'false';
    portal.setAttribute('aria-hidden', 'true');
    zoom = { mode: 'out', t: 0, dur: 1.5 };
    stage.classList.remove('is-zooming');
    document.body.classList.remove('is-locked');
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  document.querySelectorAll('[data-portal-open]').forEach((b) => b.addEventListener('click', openPortal));
  portalClose.addEventListener('click', closePortal);
  portalScrim.addEventListener('click', closePortal);
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && portal.dataset.open === 'true') closePortal();
  });

  /* ---------------------------------------------------------------- resize */
  function resize() {
    const w = canvas.clientWidth || stage.clientWidth;
    const h = canvas.clientHeight || stage.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    camera.fov = w < 760 ? 52 : 46;
    camera.updateProjectionMatrix();
  }
  resize();
  addEventListener('resize', resize);
  new ResizeObserver(resize).observe(canvas);

  /* -------------------------------------------------------- visibility gate */
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
  }, { threshold: 0.02 }).observe(stage);

  /* ------------------------------------------------------------------ loop */
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  let frame = 0;
  function advanceBurst(b, dt) {
    const pos = b.geo.attributes.position.array;
    for (let j = 0; j < pos.length / 3; j++) {
      const vi = j * 3;
      b.velocities[vi + 1] -= b.gravity * dt;
      const damp = Math.max(0, 1 - b.drag * dt);
      b.velocities[vi] *= damp;
      b.velocities[vi + 1] *= damp;
      b.velocities[vi + 2] *= damp;
      pos[vi] += b.velocities[vi] * dt;
      pos[vi + 1] += b.velocities[vi + 1] * dt;
      pos[vi + 2] += b.velocities[vi + 2] * dt;
    }
    b.geo.attributes.position.needsUpdate = true;
    if (b.flash) {
      const k = Math.min(1, b.age / 0.45);
      b.flash.material.opacity = Math.max(0, 1 - k) * 0.95;
      b.flash.scale.setScalar(5 + k * 16);
      if (k >= 1) {
        scene.remove(b.flash);
        b.flash.material.dispose();
        b.flash = null;
      }
    }
  }

  const staticBursts = () => {
    [new THREE.Vector3(-16, 21, -26), new THREE.Vector3(4, 25, -32), new THREE.Vector3(22, 18, -24)].forEach((p, i) => {
      const b = makeBurst(p, {
        palette: [[0xFACC15, 0xFDE68A], [0x38BDF8, 0xE0F2FE], [0xEC4899, 0xF9A8D4]][i],
        type: ['peony', 'willow', 'ring'][i],
        count: 130, power: 1,
      });
      for (let s = 0; s < 26; s++) advanceBurst(b, 1 / 60);
      b.age = 0.5;
      b.mat.opacity = 0.85;
    });
  };

  function animate(now) {
    frame = requestAnimationFrame(animate);
    if (!visible || document.hidden) return;
    const dt = Math.min(clock.getDelta(), 0.05);

    /* camera idle drift + zoom */
    if (zoom.mode === 'in' || zoom.mode === 'out') {
      zoom.t = Math.min(1, zoom.t + dt / zoom.dur);
      const k = easeInOut(zoom.t);
      const fromPos = zoom.mode === 'in' ? HOME : portalTarget;
      const toPos = zoom.mode === 'in' ? portalTarget : HOME;
      const fromLook = zoom.mode === 'in' ? idleLook : portalLook;
      const toLook = zoom.mode === 'in' ? portalLook : idleLook;
      camera.position.lerpVectors(fromPos, toPos, k);
      tmpV.lerpVectors(fromLook, toLook, k);
      camera.lookAt(tmpV);
      if (zoom.t >= 1) {
        zoom = zoom.mode === 'in' ? { mode: 'held', t: 1, dur: 1 } : { mode: 'idle', t: 0, dur: 1 };
      }
    } else if (zoom.mode === 'held') {
      camera.position.copy(portalTarget);
      camera.lookAt(portalLook);
    } else { 
      const drift = reduced ? 0 : 1;
      camera.position.x = HOME.x + Math.sin(now * 0.00012) * 1.5 * drift + pointerX * 0.9;
      camera.position.y = HOME.y + Math.sin(now * 0.00018 + 1.2) * 0.5 * drift - pointerY * 0.4;
      camera.position.z = HOME.z + Math.sin(now * 0.00009) * 1.2 * drift;
      tmpV.copy(idleLook);
      tmpV.x += pointerX * 0.7;
      tmpV.y += pointerY * -0.3;
      camera.lookAt(tmpV);
    }

    /* rockets */
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.t += dt;
      const k = Math.min(1, r.t / r.dur);
      r.mesh.position.lerpVectors(r.from, r.to, k * k * (3 - 2 * k));
      if (k >= 1) {
        scene.remove(r.mesh);
        r.mesh.geometry.dispose();
        r.mesh.material.dispose();
        rockets.splice(i, 1);
        defaultBurst(r.to, r.power);
      }
    }

    /* bursts */
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.age += dt;
      advanceBurst(b, dt);
      const k = b.age / b.life;
      b.mat.opacity = Math.max(0, 1 - k * k) * (0.82 + Math.sin(now / 90 + i) * 0.12);
      if (b.age >= b.life) {
        scene.remove(b.points);
        b.geo.dispose();
        b.mat.dispose();
        if (b.flash) { scene.remove(b.flash); b.flash.material.dispose(); b.flash = null; }
        bursts.splice(i, 1);
      }
    }

    /* ambient sky */
    if (!reduced && zoom.mode === 'idle') {
      ambientTimer -= dt;
      if (ambientTimer <= 0) {
        ambientTimer = 3.4 + Math.random() * 3.4;
        const t = new THREE.Vector3(-24 + Math.random() * 52, 15 + Math.random() * 9, -8 - Math.random() * 12);
        launchAt(t, { power: 0.7 + Math.random() * 0.4 });
      }
    }

    /* screen + subtle life */
    drawScreen(now);
    stars.rotation.y = now * 0.000006;

    renderer.render(scene, camera);
  }

  document.fonts?.ready.then(() => drawScreen(performance.now() + 999));
  if (reduced) {
    camera.position.copy(HOME);
    camera.lookAt(idleLook);
    staticBursts();
    drawScreen(performance.now() + 999);
    renderer.render(scene, camera);
  } else {
    requestAnimationFrame(animate);
    setTimeout(() => launchAt(new THREE.Vector3(-4, 20, -12), { power: 1.05 }), 700);
    setTimeout(() => launchAt(new THREE.Vector3(14, 23, -14), { power: 0.9 }), 2100);
  }
  resize();
}

/* ---------------------------------------------------------------- helpers */
function makeDotTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.18, 'rgba(255,255,255,.95)');
  g.addColorStop(0.42, 'rgba(255,255,255,.4)');
  g.addColorStop(0.72, 'rgba(255,255,255,.08)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeWindowTexture(seed) {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#05060E';
  ctx.fillRect(0, 0, 64, 128);
  const rnd = mulberry32(seed);
  for (let y = 6; y < 122; y += 10) {
    for (let x = 5; x < 60; x += 8) {
      if (rnd() < 0.3) {
        const pick = rnd();
        ctx.fillStyle = pick < 0.6 ? 'rgba(250,204,21,.62)' : pick < 0.86 ? 'rgba(226,232,240,.5)' : 'rgba(56,189,248,.5)';
        ctx.fillRect(x, y, 3, 4);
      }
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
