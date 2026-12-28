// Scene assembly: every mesh on Oskar Lindqvist's watchmaker bench, built from the
// procedural Canvas 2D textures in textures.js. Returns the scene, the animation handles
// the stage drives, the lights that follow the worklamp, and the meshes that carry a
// `userData.hit` for raycasting.
import * as THREE from 'three';
import { LAYOUT } from './layout.js';

const L = LAYOUT;
const MV = L.mov;

/* ---------------------------------------------------------------- helpers */

// Rounded plate extruded along +Y, bottom at y = 0, top at y = h.
// Top caps (group 0) get a planar top-down UV: u = x/w+0.5, v = 1 at -z (image top = up-screen).
export function plateGeo(w, d, h, r = 0.1, bevel = 0.02) {
  const b = Math.min(bevel, h * 0.45, r * 0.45);
  const hw = w / 2 - b;
  const hd = d / 2 - b;
  const rr = Math.max(0.01, r - b);
  const shape = new THREE.Shape();
  shape.moveTo(-hw + rr, -hd);
  shape.lineTo(hw - rr, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + rr);
  shape.lineTo(hw, hd - rr);
  shape.quadraticCurveTo(hw, hd, hw - rr, hd);
  shape.lineTo(-hw + rr, hd);
  shape.quadraticCurveTo(-hw, hd, -hw, hd - rr);
  shape.lineTo(-hw, -hd + rr);
  shape.quadraticCurveTo(-hw, -hd, -hw + rr, -hd);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.001, h - 2 * b),
    bevelEnabled: true,
    bevelThickness: b,
    bevelSize: b,
    bevelSegments: 2,
    curveSegments: 8,
    steps: 1,
  });
  geo.translate(0, 0, b);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    uv.setXY(i, (x + w / 2) / w, (d / 2 - z) / d);
  }
  uv.needsUpdate = true;
  // ExtrudeGeometry already tags caps (group 0) and sides (group 1) for the two materials.
  return geo;
}

const std = (o) => new THREE.MeshStandardMaterial(o);

function discGeo(r, seg = 64) {
  const g = new THREE.CircleGeometry(r, seg);
  g.rotateX(-Math.PI / 2);
  return g;
}

function planeUp(w, d) {
  const g = new THREE.PlaneGeometry(w, d);
  g.rotateX(-Math.PI / 2);
  return g;
}

// Toothed gear lying flat: radius r, thickness h, bottom at y = 0.
function gearGeo(teeth, r, h, { root = 0.84, bore = 0.16, spokes = 4, holeK = 0.26, holeAt = 0.54 } = {}) {
  const shape = new THREE.Shape();
  const steps = teeth * 4;
  for (let i = 0; i < steps; i += 1) {
    const a = (i / steps) * Math.PI * 2;
    const phase = i % 4;
    const rr = phase === 1 || phase === 2 ? r : r * root;
    const x = Math.cos(a) * rr;
    const y = Math.sin(a) * rr;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const boreHole = new THREE.Path();
  boreHole.absarc(0, 0, Math.max(0.05, bore), 0, Math.PI * 2, true);
  shape.holes.push(boreHole);
  for (let k = 0; k < spokes; k += 1) {
    const a = (k / spokes) * Math.PI * 2;
    const rr = r * holeAt;
    const hole = new THREE.Path();
    hole.absarc(Math.cos(a) * rr, Math.sin(a) * rr, r * holeK, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }
  const geo = new THREE.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false, curveSegments: 10, steps: 1 });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, h, 0);
  return geo;
}

// Flat hand: polygon along +x in the xz plane, thickness h.
function handGeo(len, width, tail, h, leaf = true) {
  const s = new THREE.Shape();
  if (leaf) {
    s.moveTo(-tail, 0);
    s.lineTo(-tail * 0.35, -width * 0.58);
    s.lineTo(len * 0.16, -width);
    s.lineTo(len * 0.7, -width * 0.62);
    s.lineTo(len, 0);
    s.lineTo(len * 0.7, width * 0.62);
    s.lineTo(len * 0.16, width);
    s.lineTo(-tail * 0.35, width * 0.58);
    s.closePath();
  } else {
    s.moveTo(-tail, -width * 0.5);
    s.lineTo(len, 0);
    s.lineTo(-tail, width * 0.5);
    s.closePath();
  }
  const geo = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 6 });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, h, 0);
  return geo;
}

// Ribbon shape along a polyline (shape coords are x, -z so the extruded mesh lands in x, z).
function ribbonShape(points, w) {
  const pts = points.map(([x, z]) => new THREE.Vector2(x, -z));
  const n = pts.length;
  const left = [];
  const right = [];
  for (let i = 0; i < n; i += 1) {
    const p = pts[i];
    const prev = pts[Math.max(0, i - 1)];
    const next = pts[Math.min(n - 1, i + 1)];
    const d = next.clone().sub(prev);
    if (d.length() < 1e-6) d.set(1, 0);
    d.normalize();
    const nx = -d.y;
    const ny = d.x;
    left.push(new THREE.Vector2(p.x + nx * w / 2, p.y + ny * w / 2));
    right.push(new THREE.Vector2(p.x - nx * w / 2, p.y - ny * w / 2));
  }
  const shape = new THREE.Shape();
  shape.moveTo(left[0].x, left[0].y);
  for (let i = 1; i < n; i += 1) shape.lineTo(left[i].x, left[i].y);
  shape.lineTo(right[n - 1].x, right[n - 1].y);
  for (let i = n - 2; i >= 0; i -= 1) shape.lineTo(right[i].x, right[i].y);
  shape.closePath();
  return shape;
}

// Smooth samples along a quadratic bezier between two points.
function curvePts(p0, c, p1, n = 9) {
  const out = [];
  for (let i = 0; i <= n; i += 1) {
    const t = i / n;
    const u = 1 - t;
    out.push([u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1]]);
  }
  return out;
}

function ribbonGeo(points, w, h, bevel = 0.022) {
  const geo = new THREE.ExtrudeGeometry(ribbonShape(points, w), {
    depth: h,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 6,
    steps: 1,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, h + bevel, 0);
  return geo;
}

// A cylinder between two points.
function strut(a, b, r, mat, seg = 12) {
  const va = new THREE.Vector3(...a);
  const vb = new THREE.Vector3(...b);
  const dir = new THREE.Vector3().subVectors(vb, va);
  const len = dir.length();
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), mat);
  mesh.position.copy(va).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  mesh.castShadow = true;
  return mesh;
}

/* ------------------------------------------------------------------ scene */

export function buildScene(T, info) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x122018);

  const root = new THREE.Group();
  scene.add(root);

  const hitMeshes = [];
  const hit = (mesh, data) => {
    mesh.userData = Object.assign({}, mesh.userData, data);
    hitMeshes.push(mesh);
    return mesh;
  };

  /* ------------------------------------------------------------ bench mat */

  const floor = new THREE.Mesh(planeUp(80, 80), std({ color: 0x0f1b15, roughness: 0.9, metalness: 0.02 }));
  floor.position.set(0, -0.02, 0.6);
  floor.receiveShadow = true;
  root.add(floor);

  const deskMat = std({ map: T.desk, roughness: 0.82, metalness: 0.03, envMapIntensity: 0.25 });
  const desk = new THREE.Mesh(planeUp(30, 26), deskMat);
  desk.position.set(0.05, 0, 0.75);
  desk.receiveShadow = true;
  root.add(desk);

  /* ------------------------------------------ shared materials */

  const steelBright = std({ color: 0xb9c2c9, roughness: 0.26, metalness: 0.92, envMapIntensity: 1.15 });
  const steelMid = std({ color: 0x8a959d, roughness: 0.34, metalness: 0.88, envMapIntensity: 1.0 });
  const steelDark = std({ color: 0x4c5a63, roughness: 0.42, metalness: 0.8, envMapIntensity: 0.85 });
  const brassMat = std({ color: 0xc8a14b, roughness: 0.3, metalness: 0.95, envMapIntensity: 1.15 });
  const brassDark = std({ color: 0x8a6c28, roughness: 0.4, metalness: 0.9, envMapIntensity: 0.95 });
  const bluedMat = std({ color: 0x33659c, roughness: 0.22, metalness: 0.88, envMapIntensity: 1.3 });
  const rubyMat = std({ color: 0xb52343, roughness: 0.18, metalness: 0.25, envMapIntensity: 1.2, emissive: 0x3a0712, emissiveIntensity: 0.5 });
  const darkMat = std({ color: 0x18261f, roughness: 0.7, metalness: 0.2 });
  const leatherMat = std({ map: T.leather, color: 0xffffff, roughness: 0.72, metalness: 0.04, envMapIntensity: 0.35 });
  const enamelMat = std({ color: 0xdfe4e6, roughness: 0.62, metalness: 0.02 });
  const paperMat = std({ color: 0xe6eaec, roughness: 0.78, metalness: 0.0 });

  /* ===================================================== 1. MOVEMENT (centre) */

  const movementGroup = new THREE.Group();
  root.add(movementGroup);

  const HR = MV.holderR;
  const PR = MV.plateR;
  const TOP = MV.top;

  // --- brass holder: barrel, ring face with engraving, recess floor
  const holderBody = new THREE.Mesh(
    new THREE.CylinderGeometry(HR, HR + 0.05, 0.36, 96, 1, false),
    [brassDark, darkMat, brassDark],
  );
  holderBody.position.y = 0.18;
  holderBody.castShadow = true;
  holderBody.receiveShadow = true;
  hit(holderBody, { hit: 'movement' });
  movementGroup.add(holderBody);

  const ringMesh = new THREE.Mesh(
    new THREE.RingGeometry(2.4, HR - 0.005, 128, 1).rotateX(-Math.PI / 2),
    std({ map: T.ring, roughness: 0.32, metalness: 0.9, envMapIntensity: 1.1, transparent: true }),
  );
  // planar UVs over 2*HR square (canvas top = -z)
  {
    const pos = ringMesh.geometry.attributes.position;
    const uv = ringMesh.geometry.attributes.uv;
    for (let i = 0; i < pos.count; i += 1) {
      uv.setXY(i, (pos.getX(i) + HR) / (2 * HR), (HR - pos.getZ(i)) / (2 * HR));
    }
    uv.needsUpdate = true;
  }
  ringMesh.position.y = 0.365;
  ringMesh.receiveShadow = true;
  hit(ringMesh, { hit: 'movement' });
  movementGroup.add(ringMesh);

  // two brass clamp jaws on the holder ring (left & right)
  [Math.PI, 0].forEach((a) => {
    const jaw = new THREE.Mesh(plateGeo(0.62, 0.34, 0.2, 0.06, 0.025), [brassMat, brassDark]);
    jaw.position.set(Math.cos(a) * 2.62, 0.36, -Math.sin(a) * 2.62);
    jaw.rotation.y = a + Math.PI / 2;
    jaw.castShadow = true;
    hit(jaw, { hit: 'movement' });
    movementGroup.add(jaw);
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.12, 20), bluedMat);
    knob.position.set(Math.cos(a) * 2.88, 0.42, -Math.sin(a) * 2.88);
    knob.castShadow = true;
    hit(knob, { hit: 'movement' });
    movementGroup.add(knob);
  });

  // three rubber feet peeking under the holder
  [0.5, 2.6, 4.7].forEach((a) => {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.06, 24), darkMat);
    foot.position.set(Math.cos(a) * 2.5, 0.03, Math.sin(a) * 2.5);
    movementGroup.add(foot);
  });

  // --- main plate (texture swaps per calibre)
  const plateMat = std({ map: T.plates[0], roughness: 0.34, metalness: 0.82, envMapIntensity: 1.05 });
  const plateBody = new THREE.Mesh(new THREE.CylinderGeometry(PR, PR, 0.13, 96, 1, true), steelMid);
  plateBody.position.y = TOP - 0.075;
  plateBody.castShadow = true;
  plateBody.receiveShadow = true;
  hit(plateBody, { hit: 'movement' });
  movementGroup.add(plateBody);

  const plateTop = new THREE.Mesh(discGeo(PR, 96), plateMat);
  plateTop.position.y = TOP;
  plateTop.receiveShadow = true;
  hit(plateTop, { hit: 'movement' });
  movementGroup.add(plateTop);

  // --- gear train (the escapement cluster: click → calibre dossier)
  const gearDefs = [
    { x: 0.64, z: 0.1, r: 0.62, teeth: 28, root: 0.8, spokes: 5, h: 0.05, mat: brassMat, speed: 0.17, y: TOP + 0.03, holeK: 0.21 },
    { x: 1.34, z: -0.2, r: 0.48, teeth: 24, root: 0.8, spokes: 4, h: 0.05, mat: steelBright, speed: -0.31, y: TOP + 0.03, holeK: 0.24 },
    { x: 1.14, z: 0.88, r: 0.42, teeth: 20, root: 0.78, spokes: 4, h: 0.05, mat: brassMat, speed: 0.56, y: TOP + 0.03, holeK: 0.24 },
    { x: 0.4, z: 0.94, r: 0.34, teeth: 15, root: 0.68, spokes: 3, h: 0.055, mat: bluedMat, speed: -2.7, y: TOP + 0.03, holeK: 0.22 },
  ];
  const gears = [];
  gearDefs.forEach((d, i) => {
    const mesh = new THREE.Mesh(gearGeo(d.teeth, d.r, d.h, { spokes: d.spokes, bore: d.r * 0.14, root: d.root || 0.84, holeK: d.holeK || 0.25 }), d.mat);
    mesh.position.set(d.x, d.y, d.z);
    mesh.rotation.y = i * 0.4;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    hit(mesh, { hit: 'gear' });
    movementGroup.add(mesh);
    // pivot pin
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.16, 12), steelBright);
    pin.position.set(d.x, d.y + 0.1, d.z);
    hit(pin, { hit: 'gear' });
    movementGroup.add(pin);
    gears.push({ mesh, speed: d.speed, base: i * 0.4 });
  });

  // barrel wheel (upper-left of the plate; belongs to the movement cycle target)
  const barrelDef = { x: -0.12, z: -1.02, r: 0.88, teeth: 36, spokes: 6, h: 0.055, mat: brassMat, speed: -0.085 };
  const barrelGear = new THREE.Mesh(gearGeo(barrelDef.teeth, barrelDef.r, barrelDef.h, { spokes: barrelDef.spokes, bore: 0.2, root: 0.88, holeK: 0.17, holeAt: 0.56 }), barrelDef.mat);
  barrelGear.position.set(barrelDef.x, TOP + 0.03, barrelDef.z);
  barrelGear.castShadow = true;
  barrelGear.receiveShadow = true;
  hit(barrelGear, { hit: 'movement' });
  movementGroup.add(barrelGear);
  // ratchet wheel + crown wheel sitting on the barrel
  const ratchet = new THREE.Mesh(gearGeo(22, 0.34, 0.045, { spokes: 3, bore: 0.06, root: 0.8, holeK: 0.16, holeAt: 0.55 }), steelMid);
  ratchet.position.set(barrelDef.x + 0.12, TOP + 0.115, barrelDef.z + 0.06);
  hit(ratchet, { hit: 'movement' });
  ratchet.castShadow = true;
  movementGroup.add(ratchet);
  const barrelScrew = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.06, 16), bluedMat);
  barrelScrew.position.set(barrelDef.x + 0.12, TOP + 0.19, barrelDef.z + 0.06);
  hit(barrelScrew, { hit: 'movement' });
  movementGroup.add(barrelScrew);

  // --- bridges (narrow bevelled arms with polished bosses at each end; click cycles the calibre)
  const bridgeMat = std({ map: T.brushed, color: 0xdfe6ea, roughness: 0.3, metalness: 0.93, envMapIntensity: 1.05 });
  const bridges = [
    // balance cock: from the top-left edge to the balance pivot
    curvePts([-0.34, -2.08], [-1.06, -1.3], [-1.12, -0.34]),
    // barrel bridge: over the barrel, top-right
    curvePts([0.62, -2.06], [0.18, -1.56], [-0.12, -1.02]),
    // centre bridge: lower-left
    curvePts([-2.04, 0.92], [-1.46, 1.5], [-0.5, 1.66]),
  ];
  bridges.forEach((pts, i) => {
    const br = new THREE.Mesh(ribbonGeo(pts, 0.3, 0.06, 0.022), bridgeMat);
    br.position.y = TOP + 0.1;
    br.castShadow = true;
    br.receiveShadow = true;
    hit(br, { hit: 'movement' });
    movementGroup.add(br);
    // polished bosses with a ruby cap at both ends of the arm
    [pts[0], pts[pts.length - 1]].forEach(([bx, bz]) => {
      if (i === 0 && Math.hypot(bx + 1.12, bz + 0.32) < 0.02) return; // balance cock end sits on the main boss
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.21, 0.075, 28), bridgeMat);
      b.position.set(bx, TOP + 0.155, bz);
      b.castShadow = true;
      hit(b, { hit: 'movement' });
      movementGroup.add(b);
      const j = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.04, 18), rubyMat);
      j.position.set(bx, TOP + 0.205, bz);
      hit(j, { hit: 'movement' });
      movementGroup.add(j);
    });
  });
  // balance-cock boss + ruby cap
  const boss = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.1, 32), bridgeMat);
  boss.position.set(-1.12, TOP + 0.2, -0.32);
  boss.castShadow = true;
  hit(boss, { hit: 'movement' });
  movementGroup.add(boss);
  const bossJewel = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.05, 20), rubyMat);
  bossJewel.position.set(-1.12, TOP + 0.27, -0.32);
  hit(bossJewel, { hit: 'movement' });
  movementGroup.add(bossJewel);
  const bossRing = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.028, 8, 24).rotateX(Math.PI / 2), brassMat);
  bossRing.position.set(-1.12, TOP + 0.255, -0.32);
  movementGroup.add(bossRing);

  // --- balance wheel + hairspring + pallet fork (lower-left)
  const BX = MV.balance.x;
  const BZ = MV.balance.z;
  const balanceGroup = new THREE.Group();
  balanceGroup.position.set(BX, TOP + 0.16, BZ);
  movementGroup.add(balanceGroup);
  const rimMat = std({ color: 0xc4ccd2, roughness: 0.2, metalness: 0.96, envMapIntensity: 1.3 });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(MV.balance.r, 0.058, 12, 56).rotateX(Math.PI / 2), rimMat);
  rim.castShadow = true;
  hit(rim, { hit: 'movement' });
  balanceGroup.add(rim);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.1, 20), steelBright);
  hit(hub, { hit: 'movement' });
  balanceGroup.add(hub);
  for (let k = 0; k < 3; k += 1) {
    const a = (k / 3) * Math.PI;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(MV.balance.r * 2 - 0.08, 0.045, 0.055), rimMat);
    spoke.rotation.y = a;
    spoke.castShadow = true;
    hit(spoke, { hit: 'movement' });
    balanceGroup.add(spoke);
  }
  // gold timing screws around the rim
  for (let k = 0; k < 12; k += 1) {
    const a = (k / 12) * Math.PI * 2;
    const sc = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.12, 8), brassMat);
    sc.position.set(Math.cos(a) * (MV.balance.r + 0.08), 0, Math.sin(a) * (MV.balance.r + 0.08));
    sc.rotation.z = Math.PI / 2;
    sc.rotation.y = -a;
    balanceGroup.add(sc);
  }
  // hairspring: flat spiral tube under the balance (blued steel)
  const spiralPts = [];
  for (let a = 0; a < Math.PI * 2 * 3.6; a += 0.16) {
    const rr = 0.07 + (a / (Math.PI * 2 * 3.6)) * 0.4;
    spiralPts.push(new THREE.Vector3(Math.cos(a) * rr, 0, Math.sin(a) * rr));
  }
  const spiralCurve = new THREE.CatmullRomCurve3(spiralPts);
  const hairspring = new THREE.Mesh(new THREE.TubeGeometry(spiralCurve, 160, 0.015, 5, false), bluedMat);
  hairspring.position.set(BX, TOP + 0.075, BZ);
  movementGroup.add(hairspring);

  // pallet fork: small lever between the balance and the escape wheel
  const palletPivot = new THREE.Group();
  palletPivot.position.set(-0.5, TOP + 0.1, 0.42);
  movementGroup.add(palletPivot);
  const fork = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.045, 0.09), steelBright);
  fork.position.x = 0.12;
  fork.castShadow = true;
  hit(fork, { hit: 'movement' });
  palletPivot.add(fork);
  const forkShoe = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.05, 0.26), rubyMat);
  forkShoe.position.set(0.42, 0, 0);
  palletPivot.add(forkShoe);

  // --- accent ring at the centre (takes the calibre's accent colour)
  const accentMat = std({ color: 0x2d588a, roughness: 0.3, metalness: 0.85, envMapIntensity: 1.0, emissive: 0x000000 });
  const accentRing = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.022, 8, 56).rotateX(Math.PI / 2), accentMat);
  accentRing.position.set(0, TOP + 0.012, 0);
  movementGroup.add(accentRing);

  // --- sweeping blued-steel hands (set to the real local time, seconds sweep smoothly)
  const hourHand = new THREE.Mesh(handGeo(0.92, 0.1, 0.16, 0.026, true), bluedMat);
  hourHand.position.set(0, TOP + 0.3, 0);
  hourHand.castShadow = true;
  // Hands are deliberately left out of the raycast list so a click passes through to the
  // plate (cycle the calibre) or the gear beneath (open the dossier).
  movementGroup.add(hourHand);
  const minuteHand = new THREE.Mesh(handGeo(1.42, 0.075, 0.2, 0.026, true), bluedMat);
  minuteHand.position.set(0, TOP + 0.33, 0);
  minuteHand.castShadow = true;
  movementGroup.add(minuteHand);
  const secondHand = new THREE.Mesh(handGeo(1.8, 0.038, 0.34, 0.022, false), bluedMat);
  secondHand.position.set(0, TOP + 0.36, 0);
  secondHand.castShadow = true;
  movementGroup.add(secondHand);
  const secWeight = new THREE.Mesh(discGeo(0.1, 20), bluedMat);
  secWeight.position.set(-0.34, 0.024, 0);
  secondHand.add(secWeight);
  // centre cap
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.07, 24), brassMat);
  cap.position.set(0, TOP + 0.41, 0);
  hit(cap, { hit: 'movement' });
  movementGroup.add(cap);

  // --- INSPECT plaque on the mat in front of the holder
  const plaqueFrame = new THREE.Mesh(plateGeo(2.02, 0.74, 0.05, 0.09, 0.02), [brassDark, brassDark]);
  plaqueFrame.position.set(MV.inspect.x, 0.0, MV.inspect.z);
  plaqueFrame.castShadow = true;
  plaqueFrame.receiveShadow = true;
  hit(plaqueFrame, { hit: 'inspect' });
  movementGroup.add(plaqueFrame);
  const plaqueFace = new THREE.Mesh(plateGeo(1.9, 0.62, 0.02, 0.05, 0.008), [std({ map: T.inspect, roughness: 0.34, metalness: 0.86, envMapIntensity: 1.1 }), brassMat]);
  plaqueFace.position.set(MV.inspect.x, 0.05, MV.inspect.z);
  hit(plaqueFace, { hit: 'inspect' });
  movementGroup.add(plaqueFace);

  /* ===================================================== 2. BENCH WORKLAMP (top-left) */

  const lampGroup = new THREE.Group();
  root.add(lampGroup);
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.7, 0.15, 40), steelDark);
  lampBase.position.y = 0.075;
  lampBase.castShadow = true;
  hit(lampBase, { hit: 'lamp' });
  lampGroup.add(lampBase);
  const lampBaseCap = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.09, 28), brassMat);
  lampBaseCap.position.y = 0.19;
  hit(lampBaseCap, { hit: 'lamp' });
  lampGroup.add(lampBaseCap);
  const lampKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.1, 20), bluedMat);
  lampKnob.position.set(-0.4, 0.2, 0.16);
  hit(lampKnob, { hit: 'lamp' });
  lampGroup.add(lampKnob);

  // articulated arms: post up from the base, elbow, then reaching toward the movement (+x)
  const elbow = [0.2, 2.05, 0.0];
  const wrist = [1.12, 2.58, 0.32];
  const headPos = [2.18, 2.46, 0.66];
  const armMat = std({ color: 0x8e9aa3, roughness: 0.3, metalness: 0.9, envMapIntensity: 1.05 });
  const post = strut([0.06, 0.12, 0.0], elbow, 0.06, armMat);
  hit(post, { hit: 'lamp' });
  lampGroup.add(post);
  const arm2 = strut(elbow, wrist, 0.052, armMat);
  hit(arm2, { hit: 'lamp' });
  lampGroup.add(arm2);
  const arm3 = strut(wrist, headPos, 0.048, armMat);
  hit(arm3, { hit: 'lamp' });
  lampGroup.add(arm3);
  const jointA = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.24, 20), brassMat);
  jointA.position.set(elbow[0], elbow[1], elbow[2]);
  jointA.rotation.x = Math.PI / 2;
  hit(jointA, { hit: 'lamp' });
  lampGroup.add(jointA);
  const jointB = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.22, 20), brassMat);
  jointB.position.set(wrist[0], wrist[1], wrist[2]);
  jointB.rotation.x = Math.PI / 2;
  hit(jointB, { hit: 'lamp' });
  lampGroup.add(jointB);

  // shade, bulb and cone beam pivot at the head (tilted toward the movement and the camera)
  const shadePivot = new THREE.Group();
  shadePivot.position.set(headPos[0], headPos[1], headPos[2]);
  shadePivot.rotation.z = 0.82;
  shadePivot.rotation.x = -0.14;
  lampGroup.add(shadePivot);

  const shadeOuter = std({ color: 0x21473a, roughness: 0.38, metalness: 0.45, envMapIntensity: 0.75, side: THREE.DoubleSide });
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.72, 0.78, 40, 1, true), shadeOuter);
  shade.position.y = -0.4;
  shade.castShadow = true;
  hit(shade, { hit: 'lamp' });
  shadePivot.add(shade);
  const shadeInner = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.7, 0.74, 36, 1, true), std({ color: 0xf3e6c6, roughness: 0.5, metalness: 0.3, side: THREE.BackSide, emissive: 0x3a2a12, emissiveIntensity: 0.25 }));
  shadeInner.position.y = -0.41;
  shadePivot.add(shadeInner);
  const shadeTop = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.19, 0.16, 24), brassMat);
  shadeTop.position.y = 0.06;
  hit(shadeTop, { hit: 'lamp' });
  shadePivot.add(shadeTop);
  const shadeRim = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.032, 10, 48).rotateX(Math.PI / 2), brassMat);
  shadeRim.position.y = -0.79;
  hit(shadeRim, { hit: 'lamp' });
  shadePivot.add(shadeRim);

  const bulbMat = std({ color: 0xfff3dd, emissive: 0xffc27a, emissiveIntensity: 0.35, roughness: 0.3, metalness: 0.0 });
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 18), bulbMat);
  bulb.position.y = -0.55;
  shadePivot.add(bulb);

  const beamMat = new THREE.MeshBasicMaterial({
    map: T.beam,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 1.12, 2.35, 32, 1, true), beamMat);
  beam.position.y = -2.06;
  beam.renderOrder = 4;
  shadePivot.add(beam);

  // the real warm spotlight, parented so it follows the tilted shade
  const lampSpot = new THREE.SpotLight(0xffc07a, 0, 28, 0.82, 0.66, 1.35);
  lampSpot.position.set(0, -0.6, 0);
  const spotTarget = new THREE.Object3D();
  spotTarget.position.set(0, -7, 0);
  shadePivot.add(spotTarget);
  lampSpot.target = spotTarget;
  shadePivot.add(lampSpot);

  // warm pool of light on the mat under the shade
  const matGlowMat = new THREE.MeshBasicMaterial({
    map: T.glow,
    color: 0xffbf78,
    transparent: true,
    opacity: 0.05,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
  const matGlow = new THREE.Mesh(planeUp(7.4, 7.4), matGlowMat);
  matGlow.position.set(0.55, 0.02, 0.35);
  matGlow.renderOrder = 2;
  root.add(matGlow);

  /* ===================================================== 3. LOUPE & SCREWDRIVERS (top-right) */

  const toolsGroup = new THREE.Group();
  root.add(toolsGroup);

  const tray = new THREE.Mesh(plateGeo(3.0, 2.72, 0.14, 0.2, 0.035), [std({ color: 0x273e33, roughness: 0.72, metalness: 0.12 }), darkMat]);
  tray.position.y = 0;
  tray.castShadow = true;
  tray.receiveShadow = true;
  hit(tray, { hit: 'tools' });
  toolsGroup.add(tray);
  const trayRim = new THREE.Mesh(plateGeo(3.06, 2.78, 0.05, 0.22, 0.02), [brassDark, brassDark]);
  trayRim.position.y = 0.0;
  toolsGroup.add(trayRim);

  // --- brass eyepiece loupe, lying on its side
  const loupeGroup = new THREE.Group();
  loupeGroup.position.set(-0.62, 0.42, 0.05);
  loupeGroup.rotation.set(0, 0.5, 1.12);
  toolsGroup.add(loupeGroup);
  const loupeCone = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.74, 0.86, 40, 1, true),
    std({ color: 0xc8a14b, roughness: 0.28, metalness: 0.95, envMapIntensity: 1.2, side: THREE.DoubleSide }),
  );
  hit(loupeCone, { hit: 'tools' });
  loupeGroup.add(loupeCone);
  const loupeCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.18, 32), std({ map: T.knurl, color: 0xffffff, roughness: 0.36, metalness: 0.85, envMapIntensity: 1.1 }));
  loupeCollar.position.y = 0.46;
  hit(loupeCollar, { hit: 'tools' });
  loupeGroup.add(loupeCollar);
  const loupeEye = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.05, 10, 32).rotateX(Math.PI / 2), brassMat);
  loupeEye.position.y = 0.56;
  hit(loupeEye, { hit: 'tools' });
  loupeGroup.add(loupeEye);
  const loupeLens = new THREE.Mesh(new THREE.CircleGeometry(0.27, 32).rotateX(-Math.PI / 2), std({ color: 0x16273a, roughness: 0.05, metalness: 0.9, envMapIntensity: 1.6 }));
  loupeLens.position.y = 0.53;
  loupeGroup.add(loupeLens);
  const loupeLens2 = new THREE.Mesh(new THREE.CircleGeometry(0.6, 36).rotateX(-Math.PI / 2), std({ color: 0x1c3247, roughness: 0.06, metalness: 0.85, envMapIntensity: 1.4, transparent: true, opacity: 0.85 }));
  loupeLens2.position.y = -0.4;
  loupeGroup.add(loupeLens2);
  const loupeRim = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.045, 10, 44).rotateX(Math.PI / 2), brassMat);
  loupeRim.position.y = -0.43;
  hit(loupeRim, { hit: 'tools' });
  loupeGroup.add(loupeRim);

  // --- four precision screwdrivers laid in a row
  const handles = [0xc8a14b, 0x2d588a, 0xb52343, 0xa8b2ba];
  for (let k = 0; k < 4; k += 1) {
    const x = 0.12 + k * 0.37;
    const sd = new THREE.Group();
    sd.position.set(x, 0.36, 0);
    sd.rotation.y = 0.02 * (k - 1.5);
    toolsGroup.add(sd);
    const hMat = k === 0
      ? std({ map: T.knurl, color: 0xffffff, roughness: 0.32, metalness: 0.9, envMapIntensity: 1.15 })
      : std({ color: handles[k], roughness: 0.3, metalness: 0.85, envMapIntensity: 1.15 });
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.84, 20), hMat);
    handle.rotation.x = Math.PI / 2;
    handle.position.z = 0.46;
    handle.castShadow = true;
    hit(handle, { hit: 'tools' });
    sd.add(handle);
    const capA = new THREE.Mesh(new THREE.SphereGeometry(0.125, 16, 12), hMat);
    capA.position.z = 0.88;
    hit(capA, { hit: 'tools' });
    sd.add(capA);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.14, 20), brassMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.z = 0.0;
    hit(collar, { hit: 'tools' });
    sd.add(collar);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.04, 10), steelBright);
    shaft.rotation.x = Math.PI / 2;
    shaft.position.z = -0.56;
    shaft.castShadow = true;
    hit(shaft, { hit: 'tools' });
    sd.add(shaft);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.02, 0.16), steelBright);
    blade.position.z = -1.14;
    hit(blade, { hit: 'tools' });
    sd.add(blade);
  }

  /* ===================================================== 4. LEATHER SERVICE LEDGER (bottom-left) */

  const ledgerGroup = new THREE.Group();
  root.add(ledgerGroup);
  const LW = L.ledgerSize.w;
  const LD = L.ledgerSize.d;

  const backCover = new THREE.Mesh(plateGeo(LW, LD, 0.1, 0.07, 0.025), [leatherMat, leatherMat]);
  backCover.position.y = 0;
  backCover.castShadow = true;
  backCover.receiveShadow = true;
  hit(backCover, { hit: 'ledger' });
  ledgerGroup.add(backCover);

  // pages block with the ruled restoration-log texture on top
  const pageEdgeMat = std({ color: 0xcfd6da, roughness: 0.8, metalness: 0.0 });
  const pages = new THREE.Mesh(plateGeo(LW - 0.16, LD - 0.16, 0.25, 0.03, 0.012), [std({ map: T.ledgerPages, roughness: 0.78, metalness: 0.0 }), pageEdgeMat]);
  pages.position.y = 0.1;
  pages.receiveShadow = true;
  hit(pages, { hit: 'ledger' });
  ledgerGroup.add(pages);

  // ribbon bookmark, just peeking past the fore-edge
  const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.012, 0.52), std({ color: 0xb52343, roughness: 0.6, metalness: 0.05 }));
  ribbon.position.set(0.42, 0.362, LD / 2 + 0.05);
  ledgerGroup.add(ribbon);

  // front cover on a hinge at the spine (local x = -LW/2)
  const coverPivot = new THREE.Group();
  coverPivot.position.set(-LW / 2, 0.355, 0);
  ledgerGroup.add(coverPivot);
  const coverMat = std({ map: T.ledgerCover, roughness: 0.66, metalness: 0.06, envMapIntensity: 0.4 });
  const coverBody = new THREE.Mesh(plateGeo(LW, LD, 0.11, 0.07, 0.028), [coverMat, leatherMat]);
  coverBody.position.set(LW / 2, 0, 0);
  coverBody.castShadow = true;
  coverBody.receiveShadow = true;
  hit(coverBody, { hit: 'ledger' });
  coverPivot.add(coverBody);
  // inside face of the front cover (seen once the ledger hinges open 180° about the spine);
  // the texture is rotated half a turn so the ex-libris plate reads upright once the cover flips
  T.ledgerInside.center.set(0.5, 0.5);
  T.ledgerInside.rotation = Math.PI;
  const coverInside = new THREE.Mesh(planeUp(LW - 0.06, LD - 0.06), std({ map: T.ledgerInside, roughness: 0.72, metalness: 0.05 }));
  coverInside.rotation.x = Math.PI;
  coverInside.position.set(LW / 2, -0.004, 0);
  coverPivot.add(coverInside);
  // elastic strap + brass pin across the cover
  const strap = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.026, LD + 0.06), std({ color: 0x24161b, roughness: 0.72, metalness: 0.05 }));
  strap.position.set(LW - 0.24, 0.125, 0);
  coverPivot.add(strap);
  const strapPin = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.05, 18), brassMat);
  strapPin.position.set(LW - 0.24, 0.145, 0.4);
  coverPivot.add(strapPin);

  /* ===================================================== 5. STAMPED SERVICE ENVELOPE (bottom-right) */

  const envelopeGroup = new THREE.Group();
  root.add(envelopeGroup);
  const EW = L.envelopeSize.w;
  const ED = L.envelopeSize.d;

  const envBody = new THREE.Mesh(plateGeo(EW, ED, 0.1, 0.035, 0.014), [std({ map: T.envelope, roughness: 0.68, metalness: 0.02 }), enamelMat]);
  envBody.position.y = 0.012;
  envBody.castShadow = true;
  envBody.receiveShadow = true;
  hit(envBody, { hit: 'envelope' });
  envelopeGroup.add(envBody);

  // ruby wax seal at the flap tip
  const waxSeal = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.07, 28), rubyMat);
  waxSeal.position.set(0, 0.15, -0.16);
  waxSeal.castShadow = true;
  hit(waxSeal, { hit: 'envelope' });
  envelopeGroup.add(waxSeal);
  const waxRing = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.025, 8, 24).rotateX(Math.PI / 2), brassMat);
  waxRing.position.set(0, 0.19, -0.16);
  hit(waxRing, { hit: 'envelope' });
  envelopeGroup.add(waxRing);

  // "Commission & service" card peeking out from under the top edge
  const card = new THREE.Mesh(plateGeo(1.62, 0.5, 0.03, 0.05, 0.01), [std({ map: T.serviceCard, roughness: 0.66, metalness: 0.02 }), paperMat]);
  card.position.set(-0.55, 0.036, -ED / 2 - 0.2);
  card.rotation.y = 0.16;
  card.castShadow = true;
  card.receiveShadow = true;
  hit(card, { hit: 'envelope' });
  envelopeGroup.add(card);

  /* ===================================================== decorative bench dressing */

  const ruleGroup = new THREE.Group();
  root.add(ruleGroup);
  const rule = new THREE.Mesh(plateGeo(4.5, 0.42, 0.05, 0.03, 0.012), [std({ map: T.rule, roughness: 0.3, metalness: 0.88, envMapIntensity: 1.05 }), steelMid]);
  rule.castShadow = true;
  rule.receiveShadow = true;
  ruleGroup.add(rule);

  const dishGroup = new THREE.Group();
  root.add(dishGroup);
  const dishBody = new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.62, 0.17, 44, 1, true), brassDark);
  dishBody.position.y = 0.085;
  dishBody.castShadow = true;
  dishGroup.add(dishBody);
  const dishBottom = new THREE.Mesh(new THREE.CircleGeometry(0.64, 40).rotateX(-Math.PI / 2), brassDark);
  dishBottom.position.y = 0.02;
  dishGroup.add(dishBottom);
  const dishTop = new THREE.Mesh(discGeo(0.72, 44), std({ map: T.dish, transparent: true, roughness: 0.6, metalness: 0.35 }));
  dishTop.position.y = 0.15;
  dishTop.receiveShadow = true;
  dishGroup.add(dishTop);
  const dishRim = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.035, 10, 44).rotateX(Math.PI / 2), brassMat);
  dishRim.position.y = 0.17;
  dishGroup.add(dishRim);

  const oilGroup = new THREE.Group();
  root.add(oilGroup);
  const jarMat = std({ color: 0xbfd8e4, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.45 });
  const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.27, 0.34, 24), jarMat);
  jar.position.set(0, 0.17, 0);
  jar.castShadow = true;
  oilGroup.add(jar);
  const oilFill = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.21, 0.17, 20), std({ color: 0xb52343, roughness: 0.3, metalness: 0.1, emissive: 0x2c0510, emissiveIntensity: 0.4 }));
  oilFill.position.set(0, 0.1, 0);
  oilGroup.add(oilFill);
  const jarLid = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.1, 24), brassMat);
  jarLid.position.set(0, 0.39, 0);
  oilGroup.add(jarLid);
  // oiler: brass handle with a ruby tip
  const oiler = strut([0.36, 0.04, -0.3], [0.72, 0.04, 0.52], 0.032, brassMat, 8);
  oilGroup.add(oiler);
  const oilerTip = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.22, 8), rubyMat);
  oilerTip.position.set(0.75, 0.04, 0.62);
  oilerTip.rotation.x = 1.35;
  oilGroup.add(oilerTip);

  const strapGroup = new THREE.Group();
  root.add(strapGroup);
  const strapMesh = new THREE.Mesh(discGeo(0.86, 40), new THREE.MeshStandardMaterial({ map: T.strap, transparent: true, roughness: 0.62, metalness: 0.05, envMapIntensity: 0.5 }));
  strapMesh.position.y = 0.022;
  strapMesh.receiveShadow = true;
  strapGroup.add(strapMesh);

  /* ------------------------------------------------------------- lights */

  const hemi = new THREE.HemisphereLight(0xdfe9ee, 0x14231c, 0.62);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xeaf3f8, 1.45);
  key.position.set(6.5, 15, -5.5);
  key.target.position.set(0.3, 0, 0.4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -11.5;
  key.shadow.camera.right = 11.5;
  key.shadow.camera.top = 8.5;
  key.shadow.camera.bottom = -8.5;
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 42;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.025;
  key.shadow.radius = 2.5;
  scene.add(key);
  scene.add(key.target);

  const fill = new THREE.DirectionalLight(0x9fb6c4, 0.3);
  fill.position.set(-9, 8, 9);
  scene.add(fill);

  const benchLight = new THREE.PointLight(0xf2f7fa, 3.4, 20, 2);
  benchLight.position.set(0.1, 4.4, 0.8);
  scene.add(benchLight);

  return {
    scene,
    root,
    hitMeshes,
    lights: { hemi, key, fill, benchLight, lampSpot },
    deskMat,
    g: {
      movementGroup,
      plateMat,
      plateTop,
      ringMesh,
      accentMat,
      gears,
      barrelGear,
      ratchet,
      balanceGroup,
      rim,
      hairspring,
      palletPivot,
      hourHand,
      minuteHand,
      secondHand,
      plaqueFace,
      lampGroup,
      shadePivot,
      bulbMat,
      beamMat,
      matGlowMat,
      matGlow,
      toolsGroup,
      loupeGroup,
      tray,
      ledgerGroup,
      coverPivot,
      coverMat,
      pages,
      envelopeGroup,
      envBody,
      card,
      ruleGroup,
      dishGroup,
      oilGroup,
      strapGroup,
    },
  };
}

// Apply the active orientation's prop positions.
export function applyPropLayout(g, layout) {
  g.movementGroup.position.set(layout.mov.x, 0, layout.mov.z);
  g.lampGroup.position.set(layout.lamp.x, 0, layout.lamp.z);
  g.lampGroup.rotation.y = layout.lamp.rotY;
  g.toolsGroup.position.set(layout.tools.x, 0, layout.tools.z);
  g.toolsGroup.rotation.y = layout.tools.rotY;
  g.ledgerGroup.position.set(layout.ledger.x, 0, layout.ledger.z);
  g.ledgerGroup.rotation.y = layout.ledger.rotY;
  g.envelopeGroup.position.set(layout.envelope.x, 0, layout.envelope.z);
  g.envelopeGroup.rotation.y = layout.envelope.rotY;
  g.ruleGroup.position.set(layout.rule.x, 0.012, layout.rule.z);
  g.ruleGroup.rotation.y = layout.rule.rotY;
  g.dishGroup.position.set(layout.dish.x, 0, layout.dish.z);
  g.dishGroup.rotation.y = layout.dish.rotY;
  g.oilGroup.position.set(layout.oil.x, 0, layout.oil.z);
  g.oilGroup.rotation.y = layout.oil.rotY;
  g.strapGroup.position.set(layout.strap.x, 0.012, layout.strap.z);
  g.strapGroup.rotation.y = layout.strap.rotY;
}
