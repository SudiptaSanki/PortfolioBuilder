// Vespera 58 — procedural Three.js mechanical watch, exploded calibre, colourway ring,
// articulated bracelet and movement dust. Every mesh is generated in code; nothing is fetched.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import * as T from './textures.js';
import { COLOURWAYS, PARTS, seeded } from '../data/content.js';

const DEG = Math.PI / 180;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function lathe(pairs, segs = 96) {
  const pts = pairs.map(([r, z]) => new THREE.Vector2(r, z));
  const g = new THREE.LatheGeometry(pts, segs);
  g.rotateX(Math.PI / 2);
  return g;
}

function gearGeometry(radius, teeth, toothDepth, thickness, holeR, spokes) {
  const shape = new THREE.Shape();
  const N = teeth * 4;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const phase = i % 4;
    const r = phase === 0 || phase === 1 ? radius : radius - toothDepth;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  if (holeR) {
    const h = new THREE.Path();
    h.absarc(0, 0, holeR, 0, Math.PI * 2, true);
    shape.holes.push(h);
  }
  if (spokes) {
    for (let k = 0; k < spokes; k++) {
      const a = (k / spokes) * Math.PI * 2 + 0.3;
      const rr = radius * 0.56;
      const h = new THREE.Path();
      h.absarc(Math.cos(a) * rr, Math.sin(a) * rr, radius * 0.19, 0, Math.PI * 2, true);
      shape.holes.push(h);
    }
  }
  const g = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false, curveSegments: 14 });
  g.translate(0, 0, -thickness / 2);
  return g;
}

export function createWorld(renderer) {
  const scene = new THREE.Scene();
  const tex = {
    backdrop: T.makeBackdropTexture(),
    brush: T.makeBrushTexture(),
    perlage: T.makePerlageTexture(),
    geneva: T.makeGenevaTexture(),
    glow: T.makeGlowTexture(),
    halo: T.makeHaloGlowTexture(),
    shadow: T.makeShadowTexture(),
    dialPrint: T.makeDialPrintTexture(),
    rotorPrint: T.makeRotorPrintTexture()
  };

  /* ------------------------------------------------------------------ materials */
  const matState = [];
  const accentColor = new THREE.Color(COLOURWAYS[0].three.accent);
  function reg(key, mat, opts = {}) {
    matState.push({
      key,
      mat,
      cur: mat.color.clone(),
      target: mat.color.clone(),
      emissive: !!opts.emissive
    });
    return mat;
  }
  const std = (o) => new THREE.MeshStandardMaterial(o);
  const M = {
    case: reg('case', std({ color: '#BFC4CB', metalness: 1, roughness: 0.3, roughnessMap: tex.brush, envMapIntensity: 0.95, side: THREE.DoubleSide })),
    bezel: reg('bezel', std({ color: '#D8DDE3', metalness: 1, roughness: 0.16, roughnessMap: tex.brush, envMapIntensity: 1.0, side: THREE.DoubleSide })),
    bracelet: reg('bracelet', std({ color: '#AEB3BA', metalness: 1, roughness: 0.4, roughnessMap: tex.brush, envMapIntensity: 0.78 })),
    braceletCenter: reg('braceletCenter', std({ color: '#CBD0D6', metalness: 1, roughness: 0.27, envMapIntensity: 0.82 })),
    dial: reg('dial', std({ color: '#20242A', metalness: 0.62, roughness: 0.4, roughnessMap: tex.brush })),
    dialRing: reg('dialRing', std({ color: '#2B3037', metalness: 1, roughness: 0.24, side: THREE.DoubleSide })),
    marker: reg('marker', std({ color: '#EEF0F3', metalness: 1, roughness: 0.14 })),
    hand: reg('hand', std({ color: '#F4F5F7', metalness: 1, roughness: 0.16 })),
    accent: reg('accent', std({ color: '#E2682E', metalness: 0.55, roughness: 0.26, emissive: '#E2682E', emissiveIntensity: 0.35 }), { emissive: true }),
    movement: reg('movement', std({ color: '#2C3036', metalness: 0.88, roughness: 0.52, map: tex.perlage, side: THREE.DoubleSide })),
    gear: reg('gear', std({ color: '#C9A25C', metalness: 1, roughness: 0.26, envMapIntensity: 0.95, side: THREE.DoubleSide })),
    bridge: reg('bridge', std({ color: '#8F959F', metalness: 1, roughness: 0.22, map: tex.geneva, envMapIntensity: 0.9, side: THREE.DoubleSide })),
    rotor: reg('rotor', std({ color: '#BCC1C9', metalness: 1, roughness: 0.28, roughnessMap: tex.brush, map: tex.geneva, envMapIntensity: 0.85, side: THREE.DoubleSide })),
    spring: reg('spring', std({ color: '#4C69A8', metalness: 0.92, roughness: 0.34 })),
    ruby: std({ color: '#B5143D', metalness: 0.25, roughness: 0.08, emissive: '#5E0A20', emissiveIntensity: 0.55 })
  };
  const crystalMat = new THREE.MeshPhysicalMaterial({
    color: '#ffffff',
    metalness: 0,
    roughness: 0.04,
    transparent: true,
    opacity: 0.13,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
    envMapIntensity: 1.9,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const dialPrintMat = new THREE.MeshBasicMaterial({ map: tex.dialPrint, transparent: true, depthWrite: false, opacity: 0.86 });
  const rotorPrintMat = new THREE.MeshBasicMaterial({ map: tex.rotorPrint, transparent: true, depthWrite: false, opacity: 0.8 });
  const printMats = [dialPrintMat, rotorPrintMat];

  /* ---------------------------------------------------------------- backdrop */
  const backdropMat = new THREE.MeshBasicMaterial({ map: tex.backdrop, toneMapped: false, depthTest: false });
  const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(70, 42), backdropMat);
  backdrop.position.z = -9;
  backdrop.renderOrder = -100;
  backdrop.visible = false; // the page paints the studio ground in CSS so giant type can sit behind the WebGL canvas
  scene.add(backdrop);
  const bgCur = new THREE.Color(COLOURWAYS[0].bg);
  const bgTarget = new THREE.Color(COLOURWAYS[0].bg);
  const DARK_BG = new THREE.Color('#0D0E11');

  // Soft luminous bloom behind the watch in the dark movement scenes.
  const glowMat = new THREE.MeshBasicMaterial({
    map: tex.halo,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
    color: new THREE.Color('#F2C38E')
  });
  const glowPlane = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 7.2), glowMat);
  glowPlane.position.set(0, 0, -2.6);
  glowPlane.visible = false;
  scene.add(glowPlane);

  // Soft contact shadow behind the watch (pale studio acts only).
  const shadowMat = new THREE.MeshBasicMaterial({ map: tex.shadow, transparent: true, opacity: 0.32, depthWrite: false, toneMapped: false });
  const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 5.7), shadowMat);
  shadowPlane.position.set(0.14, -0.05, -0.7);
  shadowPlane.visible = true;
  scene.add(shadowPlane);

  /* ------------------------------------------------------------------ watch */
  const watchRoot = new THREE.Group();
  scene.add(watchRoot);
  const shell = new THREE.Group();
  watchRoot.add(shell);

  // --- case band (lathe) + bezel + rehaut + crystal
  const caseMesh = new THREE.Mesh(
    lathe([
      [0.885, -0.245],
      [0.975, -0.228],
      [1.005, -0.16],
      [1.02, -0.06],
      [1.02, 0.04],
      [0.995, 0.105],
      [0.95, 0.13]
    ]),
    M.case
  );
  shell.add(caseMesh);

  const bezelMesh = new THREE.Mesh(
    lathe([
      [0.802, 0.112],
      [0.83, 0.166],
      [0.888, 0.194],
      [0.962, 0.196],
      [1.006, 0.172],
      [1.028, 0.118],
      [1.006, 0.096],
      [0.945, 0.116]
    ]),
    M.bezel
  );
  shell.add(bezelMesh);

  const rehaut = new THREE.Mesh(lathe([[0.8, 0.02], [0.806, 0.118]], 72), M.dialRing);
  shell.add(rehaut);

  const crystalPts = [];
  for (let i = 0; i <= 22; i++) {
    const r = 0.8 * (i / 22);
    const z = 0.2 + 0.024 * (1 - (r / 0.8) ** 2);
    crystalPts.push(new THREE.Vector2(r, z));
  }
  const crystalGeo = new THREE.LatheGeometry(crystalPts, 72);
  crystalGeo.rotateX(Math.PI / 2);
  const crystal = new THREE.Mesh(crystalGeo, crystalMat);
  crystal.renderOrder = 12;
  shell.add(crystal);

  // --- crown at 3 o'clock
  const crown = new THREE.Group();
  crown.position.set(1.02, 0, 0.0);
  const knurlMat = M.bezel.clone();
  knurlMat.flatShading = true;
  const knurl = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.118, 0.13, 16, 1), knurlMat);
  knurl.rotation.z = Math.PI / 2;
  knurl.position.x = 0.07;
  crown.add(knurl);
  const crownRing = new THREE.Mesh(new THREE.TorusGeometry(0.108, 0.016, 10, 32), M.bezel);
  crownRing.rotation.y = Math.PI / 2;
  crownRing.position.x = 0.145;
  crown.add(crownRing);
  const crownCap = new THREE.Mesh(new THREE.SphereGeometry(0.062, 24, 16), M.marker);
  crownCap.scale.set(0.55, 1, 1);
  crownCap.position.x = 0.15;
  crown.add(crownCap);
  shell.add(crown);

  // --- lugs
  const lugGeo = new RoundedBoxGeometry(0.235, 0.46, 0.27, 2, 0.06);
  [
    [-0.435, 0.985, -0.035, -0.2, 0.05],
    [0.435, 0.985, -0.035, -0.2, -0.05],
    [-0.435, -0.985, -0.035, 0.2, 0.05],
    [0.435, -0.985, -0.035, 0.2, -0.05]
  ].forEach(([x, y, z, rx, rz]) => {
    const lug = new THREE.Mesh(lugGeo, M.case);
    lug.position.set(x, y, z);
    lug.rotation.x = rx;
    lug.rotation.z = rz;
    shell.add(lug);
  });

  // --- caseback ring, screws, back crystal
  const casebackRing = new THREE.Mesh(new THREE.RingGeometry(0.675, 0.985, 80), M.case);
  casebackRing.position.z = -0.228;
  casebackRing.rotation.y = Math.PI;
  shell.add(casebackRing);
  const casebackLip = new THREE.Mesh(new THREE.CylinderGeometry(0.675, 0.675, 0.055, 80, 1, true), M.case);
  casebackLip.rotation.x = Math.PI / 2;
  casebackLip.position.z = -0.205;
  shell.add(casebackLip);
  const screwGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.02, 14);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.35;
    const sc = new THREE.Mesh(screwGeo, M.bezel);
    sc.rotation.x = Math.PI / 2;
    sc.position.set(Math.cos(a) * 0.84, Math.sin(a) * 0.84, -0.232);
    shell.add(sc);
  }
  const backCrystal = new THREE.Mesh(new THREE.CircleGeometry(0.7, 64), crystalMat);
  backCrystal.rotation.y = Math.PI;
  backCrystal.position.z = -0.248;
  backCrystal.renderOrder = 12;
  shell.add(backCrystal);

  /* --------------------------------------------------------- articulated bracelet */
  const braceletGroup = new THREE.Group();
  shell.add(braceletGroup);
  const linkCenterGeo = new RoundedBoxGeometry(0.305, 0.258, 0.11, 2, 0.03);
  const linkSideGeo = new RoundedBoxGeometry(0.202, 0.252, 0.102, 2, 0.028);
  const BR_ROWS = 10;
  for (const side of [1, -1]) {
    for (let i = 0; i < BR_ROWS; i++) {
      const phi = 0.15 + (i / (BR_ROWS - 1)) * 1.87;
      const y = side * (1.0 + 1.15 * Math.sin(phi));
      const z = -1.15 * (1 - Math.cos(phi)) - 0.045;
      const row = new THREE.Group();
      row.position.set(0, y, z);
      row.rotation.x = -side * phi;
      row.add(new THREE.Mesh(linkCenterGeo, M.braceletCenter));
      const left = new THREE.Mesh(linkSideGeo, M.bracelet);
      left.position.x = -0.253;
      row.add(left);
      const right = new THREE.Mesh(linkSideGeo, M.bracelet);
      right.position.x = 0.253;
      row.add(right);
      braceletGroup.add(row);
    }
  }
  // Deployant clasp seen from behind, at the end of the bottom run.
  const clasp = new THREE.Mesh(new RoundedBoxGeometry(0.7, 0.42, 0.075, 2, 0.03), M.bracelet);
  clasp.position.set(0, -2.02, -1.62);
  clasp.rotation.x = 0.5;
  braceletGroup.add(clasp);

  /* ------------------------------------------------------------- part: DIAL */
  const partDial = new THREE.Group();
  watchRoot.add(partDial);
  {
    const dialShape = new THREE.Shape();
    dialShape.absarc(0, 0, 0.8, 0, Math.PI * 2, false);
    const holes = [
      [0, -0.34, 0.215],
      [-0.43, 0.1, 0.142],
      [0.43, 0.1, 0.142],
      [0, 0.365, 0.1]
    ];
    holes.forEach(([hx, hy, hr]) => {
      const p = new THREE.Path();
      p.absarc(hx, hy, hr, 0, Math.PI * 2, true);
      dialShape.holes.push(p);
    });
    const dialGeo = new THREE.ExtrudeGeometry(dialShape, {
      depth: 0.03,
      bevelEnabled: true,
      bevelSize: 0.006,
      bevelThickness: 0.006,
      bevelSegments: 2,
      curveSegments: 48
    });
    dialGeo.translate(0, 0, -0.015);
    partDial.add(new THREE.Mesh(dialGeo, M.dial));

    // polished chapter ring + minute track
    const chapter = new THREE.Mesh(new THREE.RingGeometry(0.768, 0.802, 96), M.dialRing);
    chapter.position.z = 0.034;
    partDial.add(chapter);
    const track = new THREE.Mesh(new THREE.RingGeometry(0.735, 0.739, 128), M.marker);
    track.position.z = 0.035;
    partDial.add(track);

    // applied baton hour indices (double at twelve)
    const batonGeo = new THREE.BoxGeometry(0.044, 0.14, 0.03);
    const baton12Geo = new THREE.BoxGeometry(0.03, 0.15, 0.03);
    for (let h = 0; h < 12; h++) {
      if (h === 6) continue; // open-heart aperture at six o'clock carries the calibre print instead
      const a = h * 30 * DEG;
      const g = new THREE.Group();
      g.position.set(Math.sin(a) * 0.662, Math.cos(a) * 0.662, 0.046);
      g.rotation.z = -a;
      if (h === 0) {
        const b1 = new THREE.Mesh(baton12Geo, M.marker);
        b1.position.x = -0.036;
        const b2 = new THREE.Mesh(baton12Geo, M.marker);
        b2.position.x = 0.036;
        g.add(b1, b2);
      } else {
        g.add(new THREE.Mesh(batonGeo, M.marker));
      }
      partDial.add(g);
    }

    // dial print decal
    const print = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 1.36), dialPrintMat);
    print.position.set(0, 0, 0.037);
    partDial.add(print);

    // hands
    const hourShape = new THREE.Shape();
    hourShape.moveTo(0, -0.1);
    hourShape.lineTo(0.036, -0.02);
    hourShape.lineTo(0.022, 0.29);
    hourShape.lineTo(0, 0.4);
    hourShape.lineTo(-0.022, 0.29);
    hourShape.lineTo(-0.036, -0.02);
    hourShape.closePath();
    const hourGeo = new THREE.ExtrudeGeometry(hourShape, { depth: 0.014, bevelEnabled: false });
    const minuteShape = new THREE.Shape();
    minuteShape.moveTo(0, -0.12);
    minuteShape.lineTo(0.028, -0.02);
    minuteShape.lineTo(0.017, 0.46);
    minuteShape.lineTo(0, 0.6);
    minuteShape.lineTo(-0.017, 0.46);
    minuteShape.lineTo(-0.028, -0.02);
    minuteShape.closePath();
    const minuteGeo = new THREE.ExtrudeGeometry(minuteShape, { depth: 0.013, bevelEnabled: false });

    const hourPivot = new THREE.Group();
    hourPivot.position.z = 0.055;
    hourPivot.add(new THREE.Mesh(hourGeo, M.hand));
    partDial.add(hourPivot);

    const minutePivot = new THREE.Group();
    minutePivot.position.z = 0.074;
    minutePivot.add(new THREE.Mesh(minuteGeo, M.hand));
    partDial.add(minutePivot);

    const secondPivot = new THREE.Group();
    secondPivot.position.z = 0.094;
    const needle = new THREE.Mesh(new THREE.BoxGeometry(0.013, 0.75, 0.012), M.accent);
    needle.position.y = 0.225;
    secondPivot.add(needle);
    const tail = new THREE.Mesh(new THREE.CircleGeometry(0.038, 20), M.accent);
    tail.position.set(0, -0.13, 0);
    secondPivot.add(tail);
    partDial.add(secondPivot);

    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.03, 28), M.marker);
    cap.rotation.x = Math.PI / 2;
    cap.position.z = 0.108;
    partDial.add(cap);
    const capDot = new THREE.Mesh(new THREE.CircleGeometry(0.02, 16), M.accent);
    capDot.position.z = 0.125;
    partDial.add(capDot);

    partDial.userData.anim = { hourPivot, minutePivot, secondPivot };
  }

  /* ----------------------------------------------------- part: BALANCE WHEEL */
  const partBalance = new THREE.Group();
  watchRoot.add(partBalance);
  {
    const inner = new THREE.Group();
    partBalance.add(inner);

    const balanceSpin = new THREE.Group();
    balanceSpin.add(new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.022, 12, 56), M.gear));
    for (let k = 0; k < 3; k++) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.292, 0.016), M.gear);
      spoke.rotation.z = (k * Math.PI) / 3;
      balanceSpin.add(spoke);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.034, 20), M.gear);
    hub.rotation.x = Math.PI / 2;
    balanceSpin.add(hub);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      const sc = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.014, 10), M.marker);
      sc.rotation.x = Math.PI / 2;
      sc.position.set(Math.cos(a) * 0.15, Math.sin(a) * 0.15, 0.024);
      balanceSpin.add(sc);
    }
    inner.add(balanceSpin);

    const springSpin = new THREE.Group();
    const spiralPts = [];
    for (let i = 0; i <= 110; i++) {
      const tt = i / 110;
      const ang = tt * Math.PI * 2 * 3.6;
      const rr = 0.03 + tt * 0.092;
      spiralPts.push(new THREE.Vector3(Math.cos(ang) * rr, Math.sin(ang) * rr, -0.024));
    }
    const spiralCurve = new THREE.CatmullRomCurve3(spiralPts);
    springSpin.add(new THREE.Mesh(new THREE.TubeGeometry(spiralCurve, 150, 0.0045, 6), M.spring));
    inner.add(springSpin);

    const cageSpin = new THREE.Group();
    const cageRing = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.0085, 8, 48), M.marker);
    cageRing.position.z = 0.046;
    cageSpin.add(cageRing);
    for (let k = 0; k < 3; k++) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.014, 0.012), M.marker);
      arm.rotation.z = (k * Math.PI) / 3;
      arm.position.z = 0.046;
      cageSpin.add(arm);
    }
    const cageHub = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.03, 16), M.gear);
    cageHub.rotation.x = Math.PI / 2;
    cageHub.position.z = 0.048;
    cageSpin.add(cageHub);
    inner.add(cageSpin);

    partBalance.userData.anim = { balanceSpin, springSpin, cageSpin, inner };
  }

  /* --------------------------------------------------------- part: MAINPLATE */
  const partMainplate = new THREE.Group();
  watchRoot.add(partMainplate);
  {
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.032, 96), M.movement);
    plate.rotation.x = Math.PI / 2;
    partMainplate.add(plate);

    // ruby jewel bearings in gold chatons
    const jewelPos = [
      [-0.4, 0.14],
      [-0.16, 0.42],
      [0.22, 0.42],
      [0.42, -0.17],
      [-0.24, -0.2]
    ];
    jewelPos.forEach(([x, y]) => {
      const chaton = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.011, 8, 24), M.gear);
      chaton.position.set(x, y, 0.02);
      partMainplate.add(chaton);
      const ruby = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.016, 16), M.ruby);
      ruby.rotation.x = Math.PI / 2;
      ruby.position.set(x, y, 0.022);
      partMainplate.add(ruby);
    });

    // going train
    const train = [];
    const gearDefs = [
      { r: 0.185, teeth: 36, td: 0.024, th: 0.022, x: -0.4, y: 0.14, speed: 0.5, spokes: 5 },
      { r: 0.115, teeth: 24, td: 0.018, th: 0.02, x: -0.16, y: 0.42, speed: -0.9, spokes: 4 },
      { r: 0.1, teeth: 20, td: 0.016, th: 0.02, x: 0.22, y: 0.42, speed: 1.2, spokes: 0 },
      { r: 0.088, teeth: 18, td: 0.014, th: 0.018, x: 0.42, y: -0.17, speed: -1.5, spokes: 0 },
      { r: 0.07, teeth: 16, td: 0.012, th: 0.018, x: -0.1, y: -0.12, speed: 1.9, spokes: 0 }
    ];
    gearDefs.forEach((d) => {
      const geo = gearGeometry(d.r, d.teeth, d.td, d.th, d.r * 0.16, d.spokes);
      const mesh = new THREE.Mesh(geo, M.gear);
      mesh.position.set(d.x, d.y, 0.032 + d.th / 2);
      partMainplate.add(mesh);
      train.push({ mesh, speed: d.speed });
    });
    partMainplate.userData.anim = { train };
  }

  /* ------------------------------------------------------------ part: BARREL */
  const partBarrel = new THREE.Group();
  watchRoot.add(partBarrel);
  {
    const inner = new THREE.Group();
    partBarrel.add(inner);
    const spin = new THREE.Group();
    inner.add(spin);
    const teeth = new THREE.Mesh(gearGeometry(0.208, 46, 0.02, 0.032, 0.19, 0), M.gear);
    teeth.position.z = 0;
    spin.add(teeth);
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.196, 0.196, 0.056, 64, 1, true), M.gear);
    drum.rotation.x = Math.PI / 2;
    spin.add(drum);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(0.196, 48), M.movement);
    floor.position.z = -0.028;
    floor.rotation.y = Math.PI;
    spin.add(floor);
    const springPts = [];
    for (let i = 0; i <= 140; i++) {
      const tt = i / 140;
      const ang = tt * Math.PI * 2 * 4.6;
      const rr = 0.036 + tt * 0.145;
      springPts.push(new THREE.Vector3(Math.cos(ang) * rr, Math.sin(ang) * rr, 0.022 - tt * 0.03));
    }
    const coil = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(springPts), 220, 0.006, 6), M.spring);
    spin.add(coil);
    const ratchet = new THREE.Mesh(gearGeometry(0.15, 28, 0.02, 0.016, 0.03, 4), M.bridge);
    ratchet.position.z = 0.04;
    spin.add(ratchet);
    const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.03, 16), M.marker);
    screw.rotation.x = Math.PI / 2;
    screw.position.z = 0.052;
    spin.add(screw);
    partBarrel.userData.anim = { spin, inner };
  }

  /* ------------------------------------------------------------ part: BRIDGE */
  const partBridge = new THREE.Group();
  watchRoot.add(partBridge);
  {
    // outer ring
    const ringShape = new THREE.Shape();
    ringShape.absarc(0, 0, 0.8, 0, Math.PI * 2, false);
    const hole = new THREE.Path();
    hole.absarc(0, 0, 0.715, 0, Math.PI * 2, true);
    ringShape.holes.push(hole);
    const ringGeo = new THREE.ExtrudeGeometry(ringShape, { depth: 0.028, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.005, bevelSegments: 2, curveSegments: 48 });
    ringGeo.translate(0, 0, -0.014);
    partBridge.add(new THREE.Mesh(ringGeo, M.bridge));

    // three tapered arms (clear of the balance aperture at 6 o'clock)
    const armShape = new THREE.Shape();
    armShape.moveTo(0.05, -0.062);
    armShape.lineTo(0.8, -0.105);
    armShape.lineTo(0.8, 0.105);
    armShape.lineTo(0.05, 0.062);
    armShape.closePath();
    const armGeo = new THREE.ExtrudeGeometry(armShape, { depth: 0.028, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 2 });
    armGeo.translate(0, 0, -0.014);
    [55, 175, 295].forEach((deg) => {
      const arm = new THREE.Mesh(armGeo, M.bridge);
      arm.rotation.z = deg * DEG;
      partBridge.add(arm);
      // jewel setting part-way along each arm
      const a = deg * DEG;
      const jx = Math.cos(a) * 0.36;
      const jy = Math.sin(a) * 0.36;
      const chaton = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.012, 8, 24), M.gear);
      chaton.position.set(jx, jy, 0.02);
      partBridge.add(chaton);
      const ruby = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.016, 16), M.ruby);
      ruby.rotation.x = Math.PI / 2;
      ruby.position.set(jx, jy, 0.022);
      partBridge.add(ruby);
      // polished screw near the rim
      const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.02, 16), M.marker);
      screw.rotation.x = Math.PI / 2;
      screw.position.set(Math.cos(a + 0.12) * 0.72, Math.sin(a + 0.12) * 0.72, 0.02);
      partBridge.add(screw);
    });
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.034, 32), M.bridge);
    hub.rotation.x = Math.PI / 2;
    partBridge.add(hub);
    const hubJewel = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.02, 16), M.ruby);
    hubJewel.rotation.x = Math.PI / 2;
    hubJewel.position.z = 0.022;
    partBridge.add(hubJewel);
  }

  /* ------------------------------------------------------------- part: ROTOR */
  const partRotor = new THREE.Group();
  watchRoot.add(partRotor);
  {
    const spin = new THREE.Group();
    partRotor.add(spin);
    const shape = new THREE.Shape();
    shape.absarc(0, 0, 0.655, -0.32, Math.PI + 0.32, false);
    shape.absarc(0, 0, 0.15, Math.PI + 0.32, -0.32, true);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.03, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 2, curveSegments: 48 });
    geo.translate(0, 0, -0.015);
    spin.add(new THREE.Mesh(geo, M.rotor));

    // tungsten rim along the outer arc
    const arcPts = [];
    for (let i = 0; i <= 48; i++) {
      const a = -0.32 + (i / 48) * (Math.PI + 0.64);
      arcPts.push(new THREE.Vector3(Math.cos(a) * 0.625, Math.sin(a) * 0.625, 0));
    }
    const rim = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arcPts), 90, 0.03, 10), M.bridge);
    spin.add(rim);

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.06, 40), M.rotor);
    hub.rotation.x = Math.PI / 2;
    spin.add(hub);
    const bearing = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.016, 10, 32), M.marker);
    bearing.position.z = 0.032;
    spin.add(bearing);
    const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.03, 6), M.marker);
    screw.rotation.x = Math.PI / 2;
    screw.position.z = 0.04;
    spin.add(screw);

    // engraving on the caseback face
    const print = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.115), rotorPrintMat);
    print.position.set(0, 0.44, -0.034);
    print.rotation.y = Math.PI;
    spin.add(print);

    partRotor.userData.anim = { spin };
  }

  /* ------------------------------------------- back-side decor (assembled only) */
  const backDetails = new THREE.Group();
  watchRoot.add(backDetails);
  {
    const barGeo = new RoundedBoxGeometry(0.7, 0.15, 0.022, 2, 0.02);
    const b1 = new THREE.Mesh(barGeo, M.bridge);
    b1.position.set(-0.2, 0.3, -0.152);
    b1.rotation.z = 0.62;
    backDetails.add(b1);
    const b2 = new THREE.Mesh(barGeo, M.bridge);
    b2.position.set(0.24, -0.26, -0.152);
    b2.rotation.z = -0.5;
    backDetails.add(b2);
    const bg1 = new THREE.Mesh(gearGeometry(0.135, 24, 0.018, 0.02, 0.03, 4), M.gear);
    bg1.position.set(0.3, 0.34, -0.14);
    backDetails.add(bg1);
    const bg2 = new THREE.Mesh(gearGeometry(0.11, 20, 0.016, 0.02, 0.026, 0), M.gear);
    bg2.position.set(-0.32, -0.3, -0.14);
    backDetails.add(bg2);
    [
      [-0.2, 0.3],
      [0.24, -0.26],
      [0.0, -0.02]
    ].forEach(([x, y]) => {
      const chaton = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.011, 8, 24), M.gear);
      chaton.position.set(x, y, -0.168);
      backDetails.add(chaton);
      const ruby = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.016, 16), M.ruby);
      ruby.rotation.x = Math.PI / 2;
      ruby.position.set(x, y, -0.168);
      backDetails.add(ruby);
    });
    backDetails.userData.anim = { bg1, bg2 };
  }

  /* -------------------------------------------------------- exploded part rigs */
  const partRigs = [];
  const haloGeoCache = {};
  const haloMats = [];
  PARTS.forEach((p, i) => {
    const group = i === 0 ? partDial : i === 1 ? partBalance : i === 2 ? partMainplate : i === 3 ? partBarrel : i === 4 ? partBridge : partRotor;
    const inner = (group.userData.anim && group.userData.anim.inner) || null;
    const haloR = i === 1 ? 0.48 : i === 3 ? 0.6 : i === 5 ? 0.76 : 0.94;
    const hgKey = haloR.toFixed(2);
    if (!haloGeoCache[hgKey]) haloGeoCache[hgKey] = new THREE.RingGeometry(haloR - 0.014, haloR, 72);
    const haloMat = new THREE.MeshBasicMaterial({ color: COLOURWAYS[0].three.accent, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
    haloMats.push(haloMat);
    const halo = new THREE.Mesh(haloGeoCache[hgKey], haloMat);
    halo.position.z = -0.06;
    group.add(halo);

    const hit = new THREE.Mesh(
      new THREE.CircleGeometry(haloR + 0.05, 32),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })
    );
    hit.position.z = -0.04;
    hit.userData.partIndex = i;
    group.add(hit);

    partRigs.push({
      part: p,
      group,
      inner,
      halo,
      haloMat,
      hit,
      anchor: new THREE.Vector3(...p.anchor),
      explodePos: new THREE.Vector3(),
      curPos: new THREE.Vector3(...p.anchor),
      hover: 0,
      sel: 0,
      haloR
    });
  });
  const hitDiscs = partRigs.map((r) => r.hit);

  /* ------------------------------------------------------------- colourway ring */
  const RING_Z = -0.34;
  const RING_R = 1.79;
  const RING_SPANS = [
    [3, 84],
    [93, 84],
    [183, 84],
    [273, 84]
  ];
  const ringGroup = new THREE.Group();
  ringGroup.position.z = RING_Z;
  scene.add(ringGroup);
  const ringHotMats = [];
  const ringSegs = RING_SPANS.map(([start, len], i) => {
    const baseMat = new THREE.MeshBasicMaterial({ color: COLOURWAYS[0].three.ring, transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
    const base = new THREE.Mesh(new THREE.RingGeometry(RING_R - 0.016, RING_R + 0.004, 64, 1, start * DEG, len * DEG), baseMat);
    ringGroup.add(base);
    const hotMat = new THREE.MeshBasicMaterial({ color: COLOURWAYS[0].three.accent, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
    ringHotMats.push(hotMat);
    const hot = new THREE.Mesh(new THREE.RingGeometry(RING_R - 0.028, RING_R + 0.02, 64, 1, (start + 1.5) * DEG, (len - 3) * DEG), hotMat);
    ringGroup.add(hot);
    // midpoint pip
    const mid = (start + len / 2) * DEG;
    const pipMat = new THREE.MeshBasicMaterial({ color: COLOURWAYS[0].three.accent, transparent: true, opacity: 0.22, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
    ringHotMats.push(pipMat);
    const pip = new THREE.Mesh(new THREE.CircleGeometry(0.036, 20), pipMat);
    pip.position.set(Math.cos(mid) * RING_R, Math.sin(mid) * RING_R, 0.002);
    ringGroup.add(pip);
    // end ticks
    const ends = [start - 3.5, start + len + 3.5].map((deg) => {
      const a = deg * DEG;
      const tick = new THREE.Mesh(new THREE.CircleGeometry(0.02, 12), baseMat);
      tick.position.set(Math.cos(a) * RING_R, Math.sin(a) * RING_R, 0.001);
      return tick;
    });
    ringGroup.add(...ends);
    return { i, baseMat, hotMat, pipMat, baseOp: 0.55, hot: 0, base, hotMesh: hot, pip, ends };
  });
  // outer track hairline
  const ringTrackMat = new THREE.MeshBasicMaterial({ color: COLOURWAYS[0].three.ring, transparent: true, opacity: 0.28, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
  const ringTrack = new THREE.Mesh(new THREE.RingGeometry(RING_R + 0.085, RING_R + 0.094, 128), ringTrackMat);
  ringGroup.add(ringTrack);

  /* ---------------------------------------------------- bracelet assembly act */
  const braceletRoot = new THREE.Group();
  braceletRoot.visible = false;
  scene.add(braceletRoot);
  const A_ROWS = 23;
  const A_R = 1.58;
  const A_LINK_H = 0.335;
  const assemblyGeos = {
    center: new RoundedBoxGeometry(0.305, A_LINK_H, 0.115, 2, 0.032),
    side: new RoundedBoxGeometry(0.202, A_LINK_H, 0.106, 2, 0.03)
  };
  const rng = seeded(580138);
  const assemblyLinks = [];
  const arcFrom = -132 * DEG;
  const arcTo = 132 * DEG;
  for (let row = 0; row < A_ROWS; row++) {
    const a = arcFrom + (row / (A_ROWS - 1)) * (arcTo - arcFrom);
    const ax = Math.sin(a) * A_R;
    const ay = -Math.cos(a) * A_R + 0.05;
    const az = 0;
    const rotZ = a - Math.PI / 2;
    for (let k = 0; k < 3; k++) {
      const isCenter = k === 1;
      const geo = isCenter ? assemblyGeos.center : assemblyGeos.side;
      const mat = isCenter ? M.braceletCenter : M.bracelet;
      const mesh = new THREE.Mesh(geo, mat);
      // local offset across the strap (radial to the arc)
      const offset = (k - 1) * 0.253;
      const px = ax + Math.cos(rotZ) * offset - Math.cos(rotZ) * 0;
      // local X of the rotated row points along radial direction (cos rotZ, sin rotZ)
      const tx = ax + Math.cos(rotZ) * offset;
      const ty = ay + Math.sin(rotZ) * offset;
      const assembled = new THREE.Vector3(tx, ty, az);
      const assembledRot = new THREE.Euler(0, 0, rotZ);
      // scattered pose
      const sr = 2.4 + rng() * 2.6;
      const sa = rng() * Math.PI * 2;
      const sx = Math.cos(sa) * sr * (0.9 + rng() * 0.4);
      const sy = Math.sin(sa) * sr * 0.72;
      const sz = (rng() - 0.5) * 3.2;
      const srot = new THREE.Euler((rng() - 0.5) * 2.6, (rng() - 0.5) * 2.6, (rng() - 0.5) * 3.4);
      const delay = (row / A_ROWS) * 0.26 + rng() * 0.14;
      braceletRoot.add(mesh);
      assemblyLinks.push({
        mesh,
        assembled,
        assembledRot,
        scatter: new THREE.Vector3(sx, sy, sz),
        scatterRot: srot,
        delay,
        lift: 0.25 + rng() * 0.5,
        phase: rng() * Math.PI * 2
      });
    }
  }

  /* -------------------------------------------------------------- dust particles */
  const DUST_N = 300;
  const dustPos = new Float32Array(DUST_N * 3);
  const dustSize = new Float32Array(DUST_N);
  const drng = seeded(99218);
  for (let i = 0; i < DUST_N; i++) {
    const a = drng() * Math.PI * 2;
    const rad = 1.55 + Math.pow(drng(), 0.72) * 3.9;
    dustPos[i * 3] = Math.cos(a) * rad;
    dustPos[i * 3 + 1] = Math.sin(a) * rad * 1.08 + (drng() - 0.5) * 0.9;
    dustPos[i * 3 + 2] = (drng() - 0.5) * 3.4 - 0.3;
    dustSize[i] = 0.5 + drng();
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  dustGeo.setAttribute('aSize', new THREE.BufferAttribute(dustSize, 1));
  const dustMat = new THREE.PointsMaterial({
    map: tex.glow,
    color: new THREE.Color('#FFE3BD'),
    size: 0.1,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  dust.visible = false;
  scene.add(dust);

  /* ------------------------------------------------------------------ colourways */
  let cwIndex = 0;
  let reduced = false;
  let accentCur = new THREE.Color(COLOURWAYS[0].three.accent);

  function setColourway(index, immediate = false) {
    cwIndex = clamp(index, 0, COLOURWAYS.length - 1);
    const cw = COLOURWAYS[cwIndex];
    matState.forEach((s) => {
      const hex = cw.three[s.key];
      if (hex) s.target.set(hex);
      if (immediate) s.cur.copy(s.target);
    });
    bgTarget.set(cw.bg);
    if (immediate) bgCur.copy(bgTarget);
    accentCur.set(cw.three.accent);
    haloMats.forEach((m) => m.color.set(cw.three.accent));
    ringHotMats.forEach((m) => m.color.set(cw.three.accent));
    ringSegs.forEach((s) => s.baseMat.color.set(cw.three.ring));
    ringTrackMat.color.set(cw.three.ring);
    printMats[0].color.set(cw.three.marker);
    printMats[1].color.set(cw.three.rotor);
  }
  setColourway(0, true);

  function updateColourway(dt, reducedNow) {
    const k = reducedNow ? 1 : 1 - Math.exp(-5.2 * dt);
    matState.forEach((s) => {
      s.cur.lerp(s.target, k);
      s.mat.color.copy(s.cur);
      if (s.emissive) s.mat.emissive.copy(s.cur);
    });
    bgCur.lerp(bgTarget, k);
  }

  /* ------------------------------------------------------------------ animation */
  const clock = { t: 0, phase: 0, cage: 0, rotor: 0, barrel: 0 };
  function tick(dt, dark, reducedNow) {
    reduced = reducedNow;
    const t = clock.t;
    if (!reduced) clock.t += dt;

    // --- dial hands (real local time; continuous sweeping second hand)
    const anim = partDial.userData.anim;
    const now = reduced ? world._frozenDate : new Date();
    const sec = now.getSeconds() + now.getMilliseconds() / 1000;
    const min = now.getMinutes() + sec / 60;
    const hr = (now.getHours() % 12) + min / 60;
    anim.hourPivot.rotation.z = -(hr / 12) * Math.PI * 2;
    anim.minutePivot.rotation.z = -(min / 60) * Math.PI * 2;
    anim.secondPivot.rotation.z = -(reduced ? now.getSeconds() : sec) / 60 * Math.PI * 2;

    // --- balance wheel oscillation (4 Hz = 28,800 vph) + one-minute tourbillon
    const ba = partBalance.userData.anim;
    if (!reduced) {
      clock.phase += dt * Math.PI * 2 * 4.0;
      clock.cage += dt * 0.52;
    }
    ba.balanceSpin.rotation.z = reduced ? 0.55 : Math.sin(clock.phase) * 1.85;
    ba.springSpin.rotation.z = reduced ? 0.25 : -Math.sin(clock.phase) * 0.55 + 0.3;
    ba.cageSpin.rotation.z = reduced ? 0.4 : clock.cage;

    // --- going train + barrel
    partMainplate.userData.anim.train.forEach((g) => {
      if (!reduced) g.mesh.rotation.z += dt * g.speed;
    });
    const b = partBarrel.userData.anim;
    if (!reduced) b.spin.rotation.z += dt * 0.16;

    // --- rotor (visible on the caseback during the Mechanical Heart act)
    const r = partRotor.userData.anim;
    if (!reduced) clock.rotor += dt * (0.85 + 0.45 * Math.sin(t * 0.8));
    r.spin.rotation.z = reduced ? 0.6 : clock.rotor;

    backDetails.userData.anim.bg1.rotation.z += reduced ? 0 : dt * -0.5;
    backDetails.userData.anim.bg2.rotation.z += reduced ? 0 : dt * 0.8;

    // --- dust orbit
    if (dust.visible && !reduced) {
      dust.rotation.z += dt * 0.042;
      dust.rotation.x = Math.sin(t * 0.22) * 0.12;
    }
  }

  const world = {
    scene,
    tex,
    M,
    crystalMat,
    watchRoot,
    shell,
    partRigs,
    partDial,
    partBalance,
    partMainplate,
    partBarrel,
    partBridge,
    partRotor,
    backDetails,
    braceletGroup,
    braceletRoot,
    assemblyLinks,
    ringGroup,
    ringSegs,
    ringHotMats,
    ringTrack,
    ringTrackMat,
    ringMeta: { z: RING_Z, radius: RING_R, spans: RING_SPANS },
    dust,
    dustMat,
    glowPlane,
    glowMat,
    shadowPlane,
    shadowMat,
    backdrop,
    backdropMat,
    haloMats,
    hitDiscs,
    bgCur,
    bgTarget,
    DARK_BG,
    accentCur,
    accentColor,
    setColourway,
    updateColourway,
    tick,
    _frozenDate: new Date(),
    get cwIndex() {
      return cwIndex;
    },
    get t() {
      return clock.t;
    }
  };
  return world;
}
