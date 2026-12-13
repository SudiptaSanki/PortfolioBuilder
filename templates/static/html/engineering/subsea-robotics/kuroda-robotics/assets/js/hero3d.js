/* Kuroda Robotics — hero scene
   A procedural work-class ROV in a full-bleed abyssal water column.
   Three.js r160, no external models. Orbit-drag, scroll-reactive, marine snow. */

import * as THREE from '../vendor/three.module.min.js';

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function startHero(canvas) {
  if (!canvas) return null;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (err) {
    canvas.closest('[data-hero]')?.classList.add('is-flat');
    return null;
  }

  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.16;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x061019, 0.052);

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 90);

  /* soft studio environment so the metal reads against the dark */
  (function environment() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 64;
    const g = c.getContext('2d');
    const grd = g.createLinearGradient(0, 0, 0, 64);
    grd.addColorStop(0, '#1b3a4e');
    grd.addColorStop(0.38, '#0e2231');
    grd.addColorStop(0.52, '#07131d');
    grd.addColorStop(0.72, '#040c13');
    grd.addColorStop(1, '#02070c');
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 64);
    /* faint horizon glow band */
    const band = g.createLinearGradient(0, 24, 0, 34);
    band.addColorStop(0, 'rgba(34,211,238,0)');
    band.addColorStop(0.5, 'rgba(34,211,238,0.22)');
    band.addColorStop(1, 'rgba(34,211,238,0)');
    g.fillStyle = band;
    g.fillRect(0, 24, 128, 10);
    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    scene.environment = tex;
  })();

  /* ---------------- lights ---------------- */
  scene.add(new THREE.HemisphereLight(0x8fd4ef, 0x04090e, 0.85));
  const key = new THREE.DirectionalLight(0xe6f8ff, 2.4);
  key.position.set(3.4, 6.2, 4.8);
  scene.add(key);
  const rim = new THREE.PointLight(0x06b6d4, 38, 18, 2);
  rim.position.set(-4.4, -0.6, -3.2);
  scene.add(rim);
  const warm = new THREE.PointLight(0xf97316, 9, 12, 2);
  warm.position.set(3.8, -2.6, 2.4);
  scene.add(warm);
  const fill = new THREE.DirectionalLight(0x9fb8cc, 1.1);
  fill.position.set(-2, 1.4, 5);
  scene.add(fill);
  const top = new THREE.SpotLight(0xdff4ff, 26, 22, 0.62, 0.9, 1.6);
  top.position.set(-1.5, 8, 5);
  top.target.position.set(0, 0, 0);
  scene.add(top, top.target);

  /* ---------------- materials ---------------- */
  const mat = {
    frame: new THREE.MeshStandardMaterial({ color: 0x33485a, metalness: 0.9, roughness: 0.4, envMapIntensity: 1.15 }),
    frameDark: new THREE.MeshStandardMaterial({ color: 0x1d2b36, metalness: 0.75, roughness: 0.55, envMapIntensity: 0.9 }),
    hull: new THREE.MeshStandardMaterial({ color: 0xa8bccb, metalness: 0.92, roughness: 0.3, envMapIntensity: 1.5 }),
    hullDark: new THREE.MeshStandardMaterial({ color: 0x415c6e, metalness: 0.85, roughness: 0.42, envMapIntensity: 1.1 }),
    orange: new THREE.MeshStandardMaterial({ color: 0xf97316, metalness: 0.16, roughness: 0.66, envMapIntensity: 0.9, emissive: 0x2a0c00, emissiveIntensity: 0.55 }),
    orangeDeep: new THREE.MeshStandardMaterial({ color: 0xc2410c, metalness: 0.25, roughness: 0.6 }),
    cyan: new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x0e7490, emissiveIntensity: 1.5, metalness: 0.4, roughness: 0.35 }),
    led: new THREE.MeshBasicMaterial({ color: 0xd8fbff }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0x0b2b3a, metalness: 0.1, roughness: 0.08, transmission: 0.55, thickness: 0.4,
      transparent: true, opacity: 0.85, envMapIntensity: 1.4
    }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x121b23, metalness: 0.2, roughness: 0.85 })
  };

  const add = (parent, geo, material, pos, rot) => {
    const m = new THREE.Mesh(geo, material);
    if (pos) m.position.set(pos[0], pos[1], pos[2]);
    if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
    parent.add(m);
    return m;
  };

  const rod = (parent, a, b, r, material) => {
    const from = new THREE.Vector3(...a);
    const to = new THREE.Vector3(...b);
    const dir = new THREE.Vector3().subVectors(to, from);
    const len = dir.length();
    const geo = new THREE.CylinderGeometry(r, r, len, 10, 1, false);
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.copy(from).addScaledVector(dir, 0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    parent.add(mesh);
    return mesh;
  };

  /* ---------------- the vehicle ---------------- */
  const rov = new THREE.Group();
  const body = new THREE.Group();       // bobs / reacts, decoupled from orbit
  body.add(rov);
  scene.add(body);

  const W = 2.74, H = 1.4, D = 2.02;
  const hw = W / 2, hh = H / 2, hd = D / 2;

  /* main frame: rectangular truss */
  const corners = [
    [-hw, -hh, -hd], [hw, -hh, -hd], [hw, -hh, hd], [-hw, -hh, hd],
    [-hw, hh, -hd], [hw, hh, -hd], [hw, hh, hd], [-hw, hh, hd]
  ];
  const edges = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7]
  ];
  edges.forEach(([a, b]) => rod(rov, corners[a], corners[b], 0.036, mat.frame));

  /* cross bracing on the four long sides */
  rod(rov, [-hw, -hh, -hd], [hw, hh, -hd], 0.016, mat.frameDark);
  rod(rov, [hw, -hh, -hd], [-hw, hh, -hd], 0.016, mat.frameDark);
  rod(rov, [-hw, -hh, hd], [hw, hh, hd], 0.016, mat.frameDark);
  rod(rov, [hw, -hh, hd], [-hw, hh, hd], 0.016, mat.frameDark);
  rod(rov, [-hw, hh, -hd], [-hw, hh, hd], 0.014, mat.frameDark);
  rod(rov, [hw, hh, -hd], [hw, hh, hd], 0.014, mat.frameDark);

  /* mid rails for the tool basket */
  rod(rov, [-hw, -hh + 0.42, -hd], [hw, -hh + 0.42, -hd], 0.024, mat.frameDark);
  rod(rov, [-hw, -hh + 0.42, hd], [hw, -hh + 0.42, hd], 0.024, mat.frameDark);

  /* pressure hull, long axis on X */
  const hull = new THREE.Group();
  hull.position.set(0, 0.3, 0);
  rov.add(hull);
  add(hull, new THREE.CylinderGeometry(0.37, 0.37, 1.34, 40, 1), mat.hull, [0, 0, 0], [0, 0, Math.PI / 2]);
  add(hull, new THREE.SphereGeometry(0.37, 32, 20), mat.hull, [0.67, 0, 0]).scale.set(0.55, 1, 1);
  add(hull, new THREE.SphereGeometry(0.37, 32, 20), mat.hull, [-0.67, 0, 0]).scale.set(0.55, 1, 1);
  /* hull bands + end rings */
  [-0.36, 0.36].forEach((x) => {
    add(hull, new THREE.TorusGeometry(0.375, 0.022, 8, 36), mat.frameDark, [x, 0, 0], [0, Math.PI / 2, 0]);
  });
  add(hull, new THREE.CylinderGeometry(0.31, 0.31, 0.05, 32), mat.frameDark, [0.86, 0, 0], [0, 0, Math.PI / 2]);

  /* cyan service band + name rail */
  add(hull, new THREE.CylinderGeometry(0.376, 0.376, 0.045, 40, 1, true), mat.cyan, [-0.1, 0, 0], [0, 0, Math.PI / 2]);
  add(hull, new THREE.BoxGeometry(0.5, 0.05, 0.02), mat.frameDark, [0.18, -0.2, 0.36]);

  /* anodised end cap with LED ring */
  const ledRing = add(hull, new THREE.TorusGeometry(0.2, 0.012, 6, 40), mat.cyan, [0.9, 0, 0], [0, Math.PI / 2, 0]);
  ledRing.material = mat.cyan;

  /* buoyancy blocks (syntactic foam) */
  const floatY = hh - 0.02;
  [-0.86, 0, 0.86].forEach((x, i) => {
    const block = add(rov, new THREE.BoxGeometry(0.78, 0.26, 1.34), i === 1 ? mat.orangeDeep : mat.orange, [x, floatY, 0]);
    block.geometry.translate(0, 0, 0);
    /* chamfer look: thin dark straps */
    add(rov, new THREE.BoxGeometry(0.05, 0.28, 1.38), mat.frameDark, [x - 0.28, floatY, 0]);
    add(rov, new THREE.BoxGeometry(0.05, 0.28, 1.38), mat.frameDark, [x + 0.28, floatY, 0]);
  });

  /* electronics bottles on the lower deck */
  const bottle = (x, z, r, len) => {
    const g = new THREE.Group();
    g.position.set(x, -hh + 0.34, z);
    rov.add(g);
    add(g, new THREE.CylinderGeometry(r, r, len, 24), mat.hullDark, [0, 0, 0], [Math.PI / 2, 0, 0]);
    add(g, new THREE.SphereGeometry(r, 20, 12), mat.hullDark, [0, 0, len / 2]).scale.set(1, 1, 0.55);
    add(g, new THREE.SphereGeometry(r, 20, 12), mat.hullDark, [0, 0, -len / 2]).scale.set(1, 1, 0.55);
    return g;
  };
  bottle(-0.72, 0.18, 0.17, 0.9);
  bottle(0.05, 0.18, 0.15, 0.76);
  bottle(0.72, 0.18, 0.13, 0.62);

  /* tool basket: a few instruments */
  const basket = new THREE.Group();
  basket.position.set(0, -hh + 0.2, -0.62);
  rov.add(basket);
  add(basket, new THREE.BoxGeometry(1.5, 0.3, 0.5), mat.frameDark, [0, 0, 0]);
  add(basket, new THREE.BoxGeometry(0.28, 0.22, 0.34), mat.orange, [-0.5, 0.24, 0]);
  add(basket, new THREE.CylinderGeometry(0.09, 0.09, 0.36, 16), mat.cyan, [0.05, 0.26, 0], [Math.PI / 2, 0, 0]);
  add(basket, new THREE.BoxGeometry(0.34, 0.16, 0.26), mat.hullDark, [0.46, 0.22, 0]);

  /* sonar head, LED bar and doppler pod */
  const sonarHead = new THREE.Group();
  sonarHead.position.set(0, -0.12, 1.02);
  rov.add(sonarHead);
  add(sonarHead, new THREE.BoxGeometry(0.42, 0.16, 0.2), mat.frameDark, [0, 0, 0]);
  add(sonarHead, new THREE.BoxGeometry(0.34, 0.02, 0.03), mat.cyan, [0, -0.09, 0.1]);

  const ledBar = new THREE.Group();
  ledBar.position.set(0, 0.62, 0.98);
  rov.add(ledBar);
  add(ledBar, new THREE.BoxGeometry(0.72, 0.07, 0.08), mat.frameDark, [0, 0, 0]);
  add(ledBar, new THREE.BoxGeometry(0.64, 0.02, 0.02), new THREE.MeshBasicMaterial({ color: 0xdcfbff }), [0, -0.01, 0.045]);

  add(rov, new THREE.CylinderGeometry(0.13, 0.13, 0.24, 20), mat.hullDark, [0.42, -0.62, 0.1]);
  add(rov, new THREE.SphereGeometry(0.13, 18, 12), mat.orange, [0.42, -0.74, 0.1]).scale.set(1, 0.5, 1);

  /* ---------------- thrusters ---------------- */
  const props = [];

  function thruster({ pos, axis, scale = 1 }) {
    const group = new THREE.Group();
    group.position.set(pos[0], pos[1], pos[2]);
    if (axis === 'y') group.rotation.x = Math.PI / 2;
    if (axis === 'x') group.rotation.y = Math.PI / 2;
    rov.add(group);

    const s = scale;
    /* shroud */
    add(group, new THREE.TorusGeometry(0.26 * s, 0.055 * s, 12, 40), mat.hullDark, [0, 0, 0]);
    /* nozzle */
    const nozzle = add(group, new THREE.CylinderGeometry(0.255 * s, 0.205 * s, 0.19 * s, 30, 1, true), mat.frameDark, [0, 0, -0.02 * s], [Math.PI / 2, 0, 0]);
    nozzle.material.side = THREE.DoubleSide;
    /* stator vanes */
    for (let i = 0; i < 4; i++) {
      add(group, new THREE.BoxGeometry(0.012, 0.5 * s, 0.05), mat.frame, [0, 0, 0.05 * s], [0, 0, (i * Math.PI) / 4]);
    }
    /* hub */
    add(group, new THREE.CylinderGeometry(0.055 * s, 0.04 * s, 0.14 * s, 16), mat.orange, [0, 0, 0.02 * s], [Math.PI / 2, 0, 0]);
    /* propeller */
    const prop = new THREE.Group();
    prop.position.z = 0.02 * s;
    group.add(prop);
    for (let i = 0; i < 5; i++) {
      const blade = add(prop, new THREE.BoxGeometry(0.085 * s, 0.2 * s, 0.012), mat.hull, [0, 0, 0]);
      blade.position.set(Math.sin((i / 5) * Math.PI * 2) * 0.12 * s, Math.cos((i / 5) * Math.PI * 2) * 0.12 * s, 0);
      blade.rotation.z = -(i / 5) * Math.PI * 2;
      blade.rotation.y = 0.5;
    }
    props.push(prop);

    /* cyan accent ring on the shroud mouth */
    add(group, new THREE.TorusGeometry(0.235 * s, 0.008, 6, 36), mat.cyan, [0, 0, 0.055 * s]);

    return group;
  }

  thruster({ pos: [-0.92, 0.1, -1.05], axis: 'z', scale: 1.08 });
  thruster({ pos: [0.92, 0.1, -1.05], axis: 'z', scale: 1.08 });
  thruster({ pos: [-0.96, 0.08, 0.62], axis: 'y', scale: 0.92 });
  thruster({ pos: [0.96, 0.08, 0.62], axis: 'y', scale: 0.92 });
  thruster({ pos: [-0.5, 0.02, 1.02], axis: 'y', scale: 0.72 });
  thruster({ pos: [0.5, 0.02, 1.02], axis: 'y', scale: 0.72 });

  /* ---------------- manipulator arm ---------------- */
  /* mounted on the front-left frame, reaching out past the cage so the
     articulation reads in silhouette */
  const arm = new THREE.Group();
  arm.position.set(-0.98, -0.46, 0.98);
  arm.rotation.set(0, 0.32, 1.62);
  arm.scale.setScalar(1.12);
  rov.add(arm);

  add(arm, new THREE.CylinderGeometry(0.11, 0.13, 0.16, 18), mat.frameDark, [0, -0.02, 0], [0, 0, 0]);
  add(arm, new THREE.SphereGeometry(0.105, 20, 14), mat.orange, [0, 0.08, 0]);
  add(arm, new THREE.CylinderGeometry(0.085, 0.09, 0.46, 16), mat.hull, [0, 0.32, 0]);
  add(arm, new THREE.BoxGeometry(0.1, 0.24, 0.14), mat.frameDark, [0.02, 0.2, 0]);

  const elbow = new THREE.Group();
  elbow.position.set(0, 0.56, 0);
  elbow.rotation.z = 0.62;
  arm.add(elbow);
  add(elbow, new THREE.SphereGeometry(0.088, 18, 12), mat.orange, [0, 0, 0]);
  add(elbow, new THREE.CylinderGeometry(0.065, 0.07, 0.42, 14), mat.hull, [0, 0.23, 0]);
  add(elbow, new THREE.CylinderGeometry(0.02, 0.02, 0.34, 8), mat.frameDark, [0.085, 0.2, 0.02]);

  const wrist = new THREE.Group();
  wrist.position.set(0, 0.45, 0);
  wrist.rotation.z = -0.55;
  elbow.add(wrist);
  add(wrist, new THREE.SphereGeometry(0.066, 16, 12), mat.frameDark, [0, 0, 0]);
  add(wrist, new THREE.CylinderGeometry(0.044, 0.05, 0.12, 12), mat.hull, [0, 0.08, 0]);

  const claw = new THREE.Group();
  claw.position.set(0, 0.16, 0);
  wrist.add(claw);
  add(claw, new THREE.BoxGeometry(0.11, 0.05, 0.09), mat.frameDark, [0, 0.01, 0]);
  const fingerA = add(claw, new THREE.BoxGeometry(0.028, 0.19, 0.07), mat.hullDark, [0.045, 0.11, 0], [0, 0, -0.18]);
  const fingerB = add(claw, new THREE.BoxGeometry(0.028, 0.19, 0.07), mat.hullDark, [-0.045, 0.11, 0], [0, 0, 0.18]);
  add(fingerA, new THREE.BoxGeometry(0.026, 0.07, 0.055), mat.orange, [0, 0.1, 0], [-0.55, 0, 0]);
  add(fingerB, new THREE.BoxGeometry(0.026, 0.07, 0.055), mat.orange, [0, 0.1, 0], [-0.55, 0, 0]);

  /* hydraulic hose follows the arm */
  const hose = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.98, 0.02, 0.5),
    new THREE.Vector3(-1.16, 0.02, 0.66),
    new THREE.Vector3(-1.34, 0.14, 0.8),
    new THREE.Vector3(-1.52, 0.5, 0.86),
    new THREE.Vector3(-1.6, 0.86, 0.72)
  ]);
  add(rov, new THREE.TubeGeometry(hose, 30, 0.013, 8, false), mat.rubber);

  /* ---------------- cameras + floodlights ---------------- */
  const dome = new THREE.Group();
  dome.position.set(0, 0.36, 1.0);
  rov.add(dome);
  add(dome, new THREE.CylinderGeometry(0.16, 0.19, 0.16, 24), mat.hullDark, [0, 0, -0.02], [Math.PI / 2, 0, 0]);
  add(dome, new THREE.SphereGeometry(0.155, 24, 18, 0, Math.PI * 2, 0, Math.PI / 2), mat.glass, [0, 0, 0.04], [Math.PI / 2, 0, 0]);
  add(dome, new THREE.CircleGeometry(0.052, 20), mat.led, [0, 0, 0.11]);
  add(dome, new THREE.TorusGeometry(0.142, 0.01, 6, 28), mat.cyan, [0, 0, 0.05], [Math.PI / 2, 0, 0]);

  const beams = [];

  /* soft radial sprite for the lamp itself */
  const glowTex = (() => {
    const c = document.createElement('canvas');
    c.width = 64; c.height = 64;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,255,255,1)');
    grd.addColorStop(0.25, 'rgba(200,248,255,0.55)');
    grd.addColorStop(1, 'rgba(160,235,255,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  })();

  /* soft light shaft: two crossed quads with a wedge gradient */
  const beamTex = (() => {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 128;
    const g = c.getContext('2d');
    const grd = g.createLinearGradient(0, 0, 256, 0);
    grd.addColorStop(0, 'rgba(255,255,255,0.95)');
    grd.addColorStop(0.18, 'rgba(226,250,255,0.55)');
    grd.addColorStop(0.55, 'rgba(190,242,255,0.22)');
    grd.addColorStop(1, 'rgba(170,235,255,0)');
    g.filter = 'blur(14px)';
    g.beginPath();
    g.moveTo(-20, 64);
    g.lineTo(276, -34);
    g.lineTo(276, 162);
    g.closePath();
    g.fillStyle = grd;
    g.fill();
    return new THREE.CanvasTexture(c);
  })();

  function floodlight(x) {
    const lamp = new THREE.Group();
    lamp.position.set(x, 0.4, 1.05);
    lamp.rotation.set(0.16, x > 0 ? 0.1 : -0.1, 0);
    rov.add(lamp);
    add(lamp, new THREE.CylinderGeometry(0.115, 0.1, 0.22, 22), mat.hullDark, [0, 0, 0], [Math.PI / 2, 0, 0]);
    add(lamp, new THREE.CircleGeometry(0.098, 24), mat.led, [0, 0, 0.115]);
    add(lamp, new THREE.TorusGeometry(0.108, 0.012, 6, 24), mat.cyan, [0, 0, 0.1]);

    const beamMat = new THREE.MeshBasicMaterial({
      map: beamTex, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide, color: 0xbfeeff
    });
    const flat = new THREE.PlaneGeometry(3.6, 1.8);
    flat.rotateY(-Math.PI / 2);
    flat.translate(0, 0, 1.84);
    const shaftA = new THREE.Mesh(flat, beamMat);
    shaftA.position.z = 0.12;
    lamp.add(shaftA);

    const upright = new THREE.PlaneGeometry(3.6, 1.1);
    upright.rotateY(-Math.PI / 2);
    upright.rotateZ(Math.PI / 2);
    upright.translate(0, 0, 1.84);
    const shaftB = new THREE.Mesh(upright, beamMat);
    shaftB.position.z = 0.12;
    lamp.add(shaftB);
    beams.push(shaftA, shaftB);

    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTex, color: 0xdffaff, transparent: true, blending: THREE.AdditiveBlending,
      depthWrite: false, opacity: 0.9
    }));
    glow.scale.set(0.62, 0.62, 1);
    glow.position.set(0, 0, 0.16);
    lamp.add(glow);

    const light = new THREE.PointLight(0x9fe8ff, 3.4, 6.5, 2);
    light.position.set(0, 0, 1.3);
    lamp.add(light);
  }
  floodlight(-0.74);
  floodlight(0.74);

  /* sonar transponder puck + beacon strobe */
  add(rov, new THREE.CylinderGeometry(0.1, 0.1, 0.1, 20), mat.cyan, [0.52, 0.72, -0.42]);
  const strobe = add(rov, new THREE.SphereGeometry(0.038, 12, 8), new THREE.MeshBasicMaterial({ color: 0xf97316 }), [-1.12, 0.62, -0.42]);
  const strobeMat = strobe.material;

  /* bottom skids */
  rod(rov, [-hw, -hh - 0.12, -hd + 0.2], [hw, -hh - 0.12, -hd + 0.2], 0.03, mat.frameDark);
  rod(rov, [-hw, -hh - 0.12, hd - 0.2], [hw, -hh - 0.12, hd - 0.2], 0.03, mat.frameDark);
  [-hw + 0.18, hw - 0.18].forEach((x) => {
    rod(rov, [x, -hh, -hd + 0.2], [x, -hh - 0.12, -hd + 0.2], 0.024, mat.frameDark);
    rod(rov, [x, -hh, hd - 0.2], [x, -hh - 0.12, hd - 0.2], 0.024, mat.frameDark);
  });

  /* ---------------- tether ---------------- */
  const tetherCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.5, 0.7, -1.0),
    new THREE.Vector3(1.4, 1.5, -2.2),
    new THREE.Vector3(2.4, 2.7, -4.4),
    new THREE.Vector3(3.6, 4.4, -7.4)
  ]);
  add(scene, new THREE.TubeGeometry(tetherCurve, 40, 0.022, 6, false), mat.rubber);

  /* ---------------- marine snow ---------------- */
  const snowCount = window.innerWidth < 700 ? 620 : 1250;
  const snowGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(snowCount * 3);
  const speeds = new Float32Array(snowCount);
  const spread = { x: 16, y: 11, z: 14 };
  for (let i = 0; i < snowCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * spread.x;
    positions[i * 3 + 1] = (Math.random() - 0.5) * spread.y;
    positions[i * 3 + 2] = (Math.random() - 0.5) * spread.z - 1.5;
    speeds[i] = 0.12 + Math.random() * 0.5;
  }
  snowGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const snowMat = new THREE.PointsMaterial({
    color: 0xd9efff, size: 0.036, sizeAttenuation: true, transparent: true, opacity: 0.62,
    depthWrite: false, blending: THREE.AdditiveBlending
  });
  const snow = new THREE.Points(snowGeo, snowMat);
  scene.add(snow);

  /* suspended silt — bigger, softer specks closer to camera */
  const siltCount = 220;
  const siltGeo = new THREE.BufferGeometry();
  const siltPos = new Float32Array(siltCount * 3);
  for (let i = 0; i < siltCount; i++) {
    siltPos[i * 3] = (Math.random() - 0.5) * 11;
    siltPos[i * 3 + 1] = (Math.random() - 0.5) * 8;
    siltPos[i * 3 + 2] = Math.random() * 7;
  }
  siltGeo.setAttribute('position', new THREE.BufferAttribute(siltPos, 3));
  const silt = new THREE.Points(siltGeo, new THREE.PointsMaterial({
    color: 0x8fd6ef, size: 0.062, transparent: true, opacity: 0.28,
    depthWrite: false, blending: THREE.AdditiveBlending
  }));
  scene.add(silt);

  /* ---------------- camera rig ---------------- */
  const orbit = { yaw: -0.58, pitch: 0.1, radius: 9.3, target: new THREE.Vector3(-1.85, -1.0, 0.2) };
  const wanted = { yaw: -0.58, pitch: 0.1, radius: 9.3 };
  let scrollP = 0;

  function placeCamera() {
    const r = orbit.radius;
    const cy = Math.cos(orbit.pitch);
    camera.position.set(
      orbit.target.x + Math.sin(orbit.yaw) * r * cy,
      orbit.target.y + Math.sin(orbit.pitch) * r,
      orbit.target.z + Math.cos(orbit.yaw) * r * cy
    );
    camera.lookAt(orbit.target);
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(rect.width, rect.height, false);
    camera.aspect = rect.width / Math.max(rect.height, 1);
    camera.updateProjectionMatrix();
    /* frame the vehicle on narrow screens */
    const narrow = rect.width < 620;
    wanted.radius = narrow ? 14.6 : 9.3;
    orbit.target.set(narrow ? -0.05 : -1.85, narrow ? -1.05 : -1.0, 0.2);
    if (!dragging) orbit.radius = wanted.radius;
    placeCamera();
  }

  /* ---------------- orbit input ---------------- */
  let dragging = false;
  let pointerId = null;
  let startX = 0;
  let startY = 0;
  let startYaw = 0;
  let startPitch = 0;
  let interacted = false;
  let lastPointer = { x: 0, y: 0 };

  const hint = document.querySelector('[data-orbit-hint]');

  canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragging = true;
    pointerId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    startYaw = orbit.yaw;
    startPitch = orbit.pitch;
    canvas.setPointerCapture(e.pointerId);
    canvas.classList.add('is-grabbing');
  });

  canvas.addEventListener('pointermove', (e) => {
    lastPointer = { x: e.clientX, y: e.clientY };
    if (!dragging || e.pointerId !== pointerId) return;
    const dx = (e.clientX - startX) / window.innerWidth;
    const dy = (e.clientY - startY) / window.innerHeight;
    orbit.yaw = startYaw - dx * 3.4;
    orbit.pitch = Math.max(-0.22, Math.min(0.62, startPitch + dy * 1.9));
    if (!interacted && Math.hypot(dx, dy) > 0.01) {
      interacted = true;
      if (hint) hint.classList.add('is-gone');
    }
  });

  const endDrag = (e) => {
    if (e.pointerId !== pointerId) return;
    dragging = false;
    pointerId = null;
    canvas.classList.remove('is-grabbing');
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('lostpointercapture', () => {
    dragging = false;
    canvas.classList.remove('is-grabbing');
  });

  /* ---------------- dock readouts ---------------- */
  const dock = {
    depth: document.querySelector('[data-dock="depth"]'),
    pressure: document.querySelector('[data-dock="pressure"]'),
    heading: document.querySelector('[data-dock="heading"]'),
    battery: document.querySelector('[data-dock="battery"]'),
    link: document.querySelector('[data-dock="link"]'),
    pitch: document.querySelector('[data-dock="pitch"]')
  };
  let dockClock = 0;

  function updateDock(t) {
    const p = scrollP;
    const depth = Math.max(0, Math.round(p * 1180 + (dragging ? 0 : Math.sin(t * 0.5) * 1.5)));
    if (dock.depth) dock.depth.textContent = String(depth).padStart(4, '0');
    if (dock.pressure) dock.pressure.textContent = (1 + depth / 10).toFixed(1);
    if (dock.heading) {
      const deg = ((orbit.yaw * 180) / Math.PI * -1 + 214) % 360;
      dock.heading.textContent = String(Math.round((deg + 360) % 360)).padStart(3, '0');
    }
    if (dock.battery) dock.battery.textContent = (97.4 - p * 2.6).toFixed(1);
    if (dock.link) dock.link.textContent = (0.3 + Math.sin(t * 0.7) * 0.06 + p * 0.2).toFixed(2);
    if (dock.pitch) dock.pitch.textContent = (orbit.pitch * 57.3).toFixed(0);
  }

  /* ---------------- loop ---------------- */
  let visible = true;
  let raf = null;
  const clock = new THREE.Clock();

  function tick() {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    if (!dragging) {
      if (!REDUCED) orbit.yaw += 0.00035;
      orbit.pitch += (Math.sin(t * 0.22) * 0.02 + 0.1 - orbit.pitch) * 0.02;
      orbit.radius += (wanted.radius + scrollP * 2.6 - orbit.radius) * 0.05;
    }
    placeCamera();

    if (!REDUCED) {
      body.position.y = Math.sin(t * 0.62) * 0.075;
      body.rotation.z = Math.sin(t * 0.43) * 0.018;
      body.rotation.y = Math.sin(t * 0.31) * 0.05 + scrollP * 0.5;
      rov.rotation.x = scrollP * -0.16;

      props.forEach((p, i) => { p.rotation.z += dt * (6.5 + i * 0.6); });
      arm.rotation.z = 1.62 + Math.sin(t * 0.55) * 0.05;
      arm.rotation.x = Math.sin(t * 0.37) * 0.03;
      elbow.rotation.z = 0.62 + Math.sin(t * 0.8 + 1) * 0.1;
      wrist.rotation.z = -0.55 + Math.sin(t * 0.66) * 0.1;
      fingerA.rotation.z = -0.22 + Math.sin(t * 0.9) * 0.1;
      fingerB.rotation.z = 0.22 - Math.sin(t * 0.9) * 0.1;

      strobeMat.color.setHex(Math.sin(t * 3.4) > 0.86 ? 0xffb27a : 0x40170a);
      beams.forEach((b, i) => {
        b.material.opacity = 0.46 + Math.sin(t * 1.3 + i) * 0.03;
      });

      /* marine snow drift */
      const pos = snowGeo.attributes.position.array;
      for (let i = 0; i < snowCount; i++) {
        pos[i * 3 + 1] -= speeds[i] * dt * 0.6;
        pos[i * 3] += Math.sin(t * 0.3 + i) * dt * 0.03;
        if (pos[i * 3 + 1] < -spread.y / 2) {
          pos[i * 3 + 1] = spread.y / 2;
          pos[i * 3] = (Math.random() - 0.5) * spread.x;
        }
      }
      snowGeo.attributes.position.needsUpdate = true;
      silt.rotation.y += dt * 0.006;
    }

    dockClock += dt;
    if (dockClock > 0.12) {
      dockClock = 0;
      updateDock(t);
    }

    renderer.render(scene, camera);
    canvas.dataset.ready = '1';
  }

  /* scroll progress through the hero */
  const hero = canvas.closest('[data-hero]');
  function onScroll() {
    if (!hero) return;
    const r = hero.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, -r.top / Math.max(r.height * 0.92, 1)));
    scrollP = p;
    hero.style.setProperty('--hero-p', p.toFixed(4));
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const resizeObs = new ResizeObserver(() => resize());
  resizeObs.observe(canvas);
  window.addEventListener('resize', resize);
  resize();
  placeCamera();

  /* pause when out of view or tab hidden */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        visible = entry.isIntersecting;
        if (visible && !raf) tick();
        if (!visible && raf) { cancelAnimationFrame(raf); raf = null; }
      });
    }, { rootMargin: '120px' }).observe(hero || canvas);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (raf) { cancelAnimationFrame(raf); raf = null; } }
    else if (visible && !raf) tick();
  });

  if (REDUCED) {
    /* one composed frame, still orbitable; the dock stays live on scroll */
    updateDock(0);
    renderer.render(scene, camera);
    canvas.dataset.ready = '1';
    window.addEventListener('scroll', () => { onScroll(); updateDock(performance.now() / 1000); }, { passive: true });
    canvas.addEventListener('pointermove', () => {
      if (!dragging) return;
      placeCamera();
      updateDock(performance.now() / 1000);
      renderer.render(scene, camera);
    });
    canvas.addEventListener('pointerup', () => { placeCamera(); renderer.render(scene, camera); });
  } else {
    tick();
  }

  /* expose for the page script */
  return {
    camera, scene, renderer, rov, orbit,
    setDepthProgress: (p) => { scrollP = Math.max(0, Math.min(1, p)); },
    renderOnce: () => renderer.render(scene, camera)
  };
}

export { REDUCED };
