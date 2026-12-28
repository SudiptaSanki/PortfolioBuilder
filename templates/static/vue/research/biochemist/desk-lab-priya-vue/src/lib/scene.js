// Scene assembly: every mesh on Dr. Priya Nair's lab bench, built from the procedural
// Canvas 2D textures in textures.js. Returns the scene, the animation handles the stage
// needs, the lights that cross-fade with the Brightfield ↔ UV mode, and the list of meshes
// that carry `userData.hit` for raycasting.
import * as THREE from 'three';
import { LAYOUT, slideLocal } from './layout.js';
import { SAMPLES, PLATE_GROUPS } from '../data/lab.js';
import { createMicroscopyPainter, MICRO_SIZE } from './microscopy.js';

const L = LAYOUT;

/* ---------------------------------------------------------------- helpers */

// Rounded plate extruded along +Y, bottom at y = 0, top at y = h.
// Caps (group 0) get a planar top-down UV: u = x/w+0.5, v = 1 at -z (canvas top = north).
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
    curveSegments: 10,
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
  geo.clearGroups();
  geo.addGroup(0, geo.index ? geo.index.count : pos.count, 0);
  geo.addGroup(0, 0, 1);
  return geo;
}

function std(opts) {
  return new THREE.MeshStandardMaterial(opts);
}

const UP = new THREE.Vector3(0, 1, 0);

/* ------------------------------------------------------------------ scene */

export function buildScene(T) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x10161b);

  const root = new THREE.Group();
  scene.add(root);

  const hitMeshes = [];
  const hit = (mesh, data) => {
    mesh.userData = Object.assign({}, mesh.userData, data);
    hitMeshes.push(mesh);
    return mesh;
  };
  const padMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false });

  // material families that cross-fade with the light mode
  const lit = { enamel: [], teal: [], lime: [], glass: [], paper: [], alu: [] };
  const E = (m) => { m.userData.lit = 'enamel'; lit.enamel.push(m); return m; };
  const Teal = (m) => { m.userData.lit = 'teal'; lit.teal.push(m); return m; };
  const Lime = (m) => { m.userData.lit = 'lime'; lit.lime.push(m); return m; };
  const Glass = (m) => { m.userData.lit = 'glass'; lit.glass.push(m); return m; };
  const Paper = (m) => { m.userData.lit = 'paper'; lit.paper.push(m); return m; };
  const Alu = (m) => { m.userData.lit = 'alu'; lit.alu.push(m); return m; };

  /* ---------------------------------------------------------------- bench */

  const deskGeo = new THREE.PlaneGeometry(40, 32);
  deskGeo.rotateX(-Math.PI / 2);
  const deskMat = std({ map: T.bench, roughness: 0.5, metalness: 0.22, envMapIntensity: 0.45 });
  const desk = new THREE.Mesh(deskGeo, deskMat);
  desk.position.set(0.05, 0, 0.1);
  desk.receiveShadow = true;
  root.add(desk);

  // crisp white bench liner
  const matTopMat = std({
    map: T.mat, roughness: 0.64, metalness: 0.02, envMapIntensity: 0.25,
    emissive: new THREE.Color(0x14b8a6), emissiveMap: T.mat, emissiveIntensity: 0,
  });
  const matSideMat = std({ color: 0xcddde0, roughness: 0.7, metalness: 0.02 });
  const matMesh = new THREE.Mesh(plateGeo(L.mat.w, L.mat.d, 0.02, 0.18, 0.006), [matTopMat, matSideMat]);
  matMesh.position.set(L.mat.x, 0.002, L.mat.z);
  matMesh.receiveShadow = true;
  root.add(matMesh);

  // UV spill halo on the liner (additive, fades in with UV mode)
  const spillMat = new THREE.MeshBasicMaterial({
    map: T.glowSpill,
    color: new THREE.Color(0x5eead4),
    transparent: true,
    opacity: 0.05,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const spillGeo = new THREE.PlaneGeometry(5.6, 5.6);
  spillGeo.rotateX(-Math.PI / 2);
  const spill = new THREE.Mesh(spillGeo, spillMat);
  spill.position.set(0.3, 0.032, 1.14);
  spill.renderOrder = 1;
  root.add(spill);

  /* ------------------------------------------------------------- microscope */

  const micro = new THREE.Group();
  micro.position.set(L.microscope.x, 0, L.microscope.z);
  micro.scale.setScalar(L.microScale);
  root.add(micro);

  // materials
  const enamelTopMat = E(std({ map: T.microBase, roughness: 0.42, metalness: 0.06, envMapIntensity: 0.4 }));
  const enamelMat = E(std({ color: 0xf0f6f7, roughness: 0.38, metalness: 0.06, envMapIntensity: 0.45 }));
  const anodizedMat = Alu(std({ color: 0x2c353e, roughness: 0.42, metalness: 0.72, envMapIntensity: 0.8 }));
  const aluMat = Alu(std({ color: 0x8a99a8, roughness: 0.3, metalness: 0.88, envMapIntensity: 1.05 }));
  const aluDark = Alu(std({ color: 0x56646f, roughness: 0.4, metalness: 0.8, envMapIntensity: 0.85 }));
  const rubberMat = std({ color: 0x141b20, roughness: 0.84, metalness: 0.02 });
  const tealMat = Teal(std({ color: 0x14b8a6, roughness: 0.34, metalness: 0.55, envMapIntensity: 0.8, emissive: 0x14b8a6, emissiveIntensity: 0 }));
  const limeMat = Lime(std({ color: 0x84cc16, roughness: 0.4, metalness: 0.2, emissive: 0x84cc16, emissiveIntensity: 0 }));
  const stageTopMat = std({ map: T.stageTop, roughness: 0.46, metalness: 0.6, envMapIntensity: 0.7 });
  const armTopMat = E(std({ map: T.armTop, roughness: 0.42, metalness: 0.06, envMapIntensity: 0.4 }));
  const knurlMat = Alu(std({ map: T.knurl, color: 0x9aa8b6, roughness: 0.36, metalness: 0.85, envMapIntensity: 0.9 }));

  // base
  const baseMesh = new THREE.Mesh(plateGeo(3.8, 3.9, 0.14, 0.36, 0.04), [enamelTopMat, anodizedMat]);
  baseMesh.position.set(0, 0, 0.1);
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  hit(baseMesh, { hit: 'microscope' });
  micro.add(baseMesh);

  // stage block
  const stageBlock = new THREE.Mesh(plateGeo(2.6, 2.6, 0.16, 0.14, 0.03), [stageTopMat, anodizedMat]);
  stageBlock.position.set(0, 0.14, 0.48);
  stageBlock.castShadow = true;
  stageBlock.receiveShadow = true;
  hit(stageBlock, { hit: 'microscope' });
  micro.add(stageBlock);

  // animated microscopy field on the circular stage
  const microCanvas = document.createElement('canvas');
  microCanvas.width = MICRO_SIZE;
  microCanvas.height = MICRO_SIZE;
  const microTex = new THREE.CanvasTexture(microCanvas);
  microTex.colorSpace = THREE.SRGBColorSpace;
  microTex.anisotropy = 8;
  microTex.generateMipmaps = true;
  microTex.minFilter = THREE.LinearMipmapLinearFilter;
  microTex.magFilter = THREE.LinearFilter;
  const painter = createMicroscopyPainter(microCanvas, MICRO_SIZE);
  const discMat = new THREE.MeshBasicMaterial({ map: microTex, toneMapped: false });
  const discGeo = new THREE.CircleGeometry(L.disc.r, 96);
  discGeo.rotateX(-Math.PI / 2);
  const disc = new THREE.Mesh(discGeo, discMat);
  disc.position.set(L.disc.x, L.disc.y, L.disc.z);
  hit(disc, { hit: 'microscope' });
  micro.add(disc);

  // teal anodised bezel + outer aluminium ring
  const bezelMat = Teal(std({ color: 0x14b8a6, roughness: 0.3, metalness: 0.78, envMapIntensity: 0.9, emissive: 0x14b8a6, emissiveIntensity: 0 }));
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.845, 0.062, 16, 96), bezelMat);
  bezel.rotation.x = Math.PI / 2;
  bezel.position.set(L.disc.x, 0.322, L.disc.z);
  bezel.castShadow = true;
  micro.add(bezel);
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(1.04, 0.022, 10, 96), aluMat);
  outerRing.rotation.x = Math.PI / 2;
  outerRing.position.set(L.disc.x, 0.306, L.disc.z);
  micro.add(outerRing);
  // four small stage clips on the outer ring
  [0.5, 2.1, 3.9, 5.4].forEach((a) => {
    const clip = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.05, 0.09), aluDark);
    clip.position.set(L.disc.x + Math.cos(a) * 1.0, 0.318, L.disc.z + Math.sin(a) * 1.0);
    clip.rotation.y = -a;
    clip.castShadow = true;
    micro.add(clip);
  });

  // additive fluorescence halo around the stage
  const haloMat = new THREE.MeshBasicMaterial({
    map: T.halo,
    color: new THREE.Color(0x5eead4),
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const haloGeo = new THREE.PlaneGeometry(3.7, 3.7);
  haloGeo.rotateX(-Math.PI / 2);
  const halo = new THREE.Mesh(haloGeo, haloMat);
  halo.position.set(L.disc.x, 0.33, L.disc.z);
  halo.renderOrder = 2;
  micro.add(halo);

  // column (north)
  const column = new THREE.Mesh(plateGeo(0.72, 0.56, 1.16, 0.12, 0.03), [enamelMat, enamelMat]);
  column.position.set(0, 0.14, -1.28);
  column.castShadow = true;
  column.receiveShadow = true;
  hit(column, { hit: 'microscope' });
  micro.add(column);
  const colPanel = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.5, 0.05), tealMat);
  colPanel.position.set(0, 0.56, -0.99);
  micro.add(colPanel);
  const colLamp = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.03), limeMat);
  colLamp.position.set(0, 0.86, -0.995);
  micro.add(colLamp);

  // arm head
  const head = new THREE.Mesh(plateGeo(1.15, 1.35, 0.30, 0.2, 0.045), [armTopMat, enamelMat]);
  head.position.set(0, 0.98, -0.95);
  head.castShadow = true;
  head.receiveShadow = true;
  hit(head, { hit: 'microscope' });
  micro.add(head);

  // UV illuminator port (click = toggle Brightfield ↔ UV)
  const uvCapMat = new THREE.MeshBasicMaterial({ map: T.uvCap, color: new THREE.Color(0x8fa3a6), toneMapped: false });
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.225, 0.1, 40), [aluDark, uvCapMat, aluDark]);
  lamp.position.set(L.uvLamp.x, 1.28 + 0.05, L.uvLamp.z);
  lamp.castShadow = true;
  hit(lamp, { hit: 'uv' });
  micro.add(lamp);
  const lampRing = new THREE.Mesh(new THREE.TorusGeometry(0.245, 0.026, 10, 48), aluDark);
  lampRing.rotation.x = Math.PI / 2;
  lampRing.position.set(L.uvLamp.x, 1.292, L.uvLamp.z);
  micro.add(lampRing);
  // generous invisible target over the lamp + label ring
  const lampPad = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 24), padMat);
  lampPad.position.set(L.uvLamp.x, 1.36, L.uvLamp.z);
  hit(lampPad, { hit: 'uv' });
  micro.add(lampPad);

  // nosepiece (revolving turret) + 4 objectives
  const nose = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.17, 40), anodizedMat);
  nose.position.set(0, 0.915, -0.24);
  nose.castShadow = true;
  hit(nose, { hit: 'microscope' });
  micro.add(nose);
  const noseRing = new THREE.Mesh(new THREE.TorusGeometry(0.345, 0.026, 10, 48), tealMat);
  noseRing.rotation.x = Math.PI / 2;
  noseRing.position.set(0, 0.85, -0.24);
  micro.add(noseRing);
  const objectives = [
    { x: 0, z: -0.01, len: 0.4, band: limeMat, r: 0.108 },
    { x: 0.23, z: -0.24, len: 0.3, band: tealMat, r: 0.095 },
    { x: -0.23, z: -0.24, len: 0.34, band: tealMat, r: 0.1 },
    { x: 0, z: -0.47, len: 0.26, band: aluMat, r: 0.092 },
  ];
  objectives.forEach((o) => {
    const g = new THREE.Group();
    g.position.set(o.x, 0.85, o.z);
    micro.add(g);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(o.r * 0.9, o.r, o.len, 28), aluMat);
    barrel.position.y = -0.02 - o.len / 2;
    barrel.castShadow = true;
    hit(barrel, { hit: 'microscope' });
    g.add(barrel);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(o.r * 1.04, o.r * 1.04, 0.06, 28), o.band);
    band.position.y = -0.02 - o.len * 0.72;
    g.add(band);
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(o.r * 0.98, o.r * 0.62, 0.09, 28), aluDark);
    tip.position.y = -0.02 - o.len - 0.04;
    g.add(tip);
  });

  // binocular eyepieces
  const eyeGlassMat = std({ color: 0x082630, roughness: 0.12, metalness: 0.55, envMapIntensity: 1.1, emissive: 0x14b8a6, emissiveIntensity: 0.1 });
  [-0.235, 0.235].forEach((sx) => {
    const A = new THREE.Vector3(sx, 1.22, -0.62);
    const B = new THREE.Vector3(sx, 1.73, -0.08);
    const D = B.clone().sub(A);
    const len = D.length();
    const q = new THREE.Quaternion().setFromUnitVectors(UP, D.clone().normalize());
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.172, len, 36), enamelMat);
    tube.position.copy(A).addScaledVector(D, 0.5);
    tube.quaternion.copy(q);
    tube.castShadow = true;
    hit(tube, { hit: 'microscope' });
    micro.add(tube);
    // teal band near the eyecup
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.153, 0.153, 0.07, 36), tealMat);
    band.position.copy(A).addScaledVector(D, 0.86);
    band.quaternion.copy(q);
    micro.add(band);
    // rubber eyecup
    const cup = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.042, 14, 36), rubberMat);
    cup.position.copy(B).addScaledVector(D, 0.01);
    cup.quaternion.copy(q);
    cup.castShadow = true;
    micro.add(cup);
    // eye lens facing the viewer
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.128, 36), eyeGlassMat);
    lens.position.copy(B).addScaledVector(D, 0.012);
    lens.quaternion.copy(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), D.clone().normalize()));
    micro.add(lens);
    // hit pad along the eyepiece (upper half only, so it never blocks the UV lamp)
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.52), padMat);
    pad.position.copy(A).addScaledVector(D, 0.72);
    pad.quaternion.copy(q);
    hit(pad, { hit: 'microscope' });
    micro.add(pad);
  });

  // focus knobs (both sides of the column)
  [-1, 1].forEach((sx) => {
    const kx = sx * 0.56;
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.17, 40), [knurlMat, aluMat, aluMat]);
    knob.rotation.z = Math.PI / 2;
    knob.position.set(kx, 0.8, -1.28);
    knob.castShadow = true;
    hit(knob, { hit: 'microscope' });
    micro.add(knob);
    const fine = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.14, 28), [knurlMat, tealMat, tealMat]);
    fine.rotation.z = Math.PI / 2;
    fine.position.set(kx + sx * 0.14, 0.8, -1.28);
    micro.add(fine);
  });

  // live LED on the base
  const ledMat = new THREE.MeshBasicMaterial({ color: 0x9be8b0, toneMapped: false });
  const led = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 18), ledMat);
  led.position.set(1.5, 0.155, 0.45);
  micro.add(led);

  // power cable snaking off the north-east corner
  const cableCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.62, 0.07, -1.7),
    new THREE.Vector3(1.95, 0.06, -2.35),
    new THREE.Vector3(2.85, 0.055, -2.75),
    new THREE.Vector3(3.55, 0.055, -2.2),
    new THREE.Vector3(4.05, 0.05, -2.9),
    new THREE.Vector3(4.35, 0.05, -3.9),
  ]);
  const cable = new THREE.Mesh(new THREE.TubeGeometry(cableCurve, 72, 0.05, 10, false), rubberMat);
  cable.castShadow = true;
  micro.add(cable);

  /* ------------------------------------------------------------- slide rack */

  const rack = new THREE.Group();
  rack.position.set(L.rack.x, 0, L.rack.z);
  rack.rotation.y = L.rack.rot;
  root.add(rack);

  const rackSideMat = std({ color: 0x0c6a63, roughness: 0.42, metalness: 0.5, envMapIntensity: 0.6 });
  const rackTopMat = std({ map: T.rackTop, roughness: 0.42, metalness: 0.5, envMapIntensity: 0.6 });
  const rackBase = new THREE.Mesh(plateGeo(L.rackDims.w, L.rackDims.d, 0.24, 0.2, 0.035), [rackTopMat, rackSideMat]);
  rackBase.castShadow = true;
  rackBase.receiveShadow = true;
  rack.add(rackBase);

  // slot dividers (between the six slots)
  for (let k = 0; k < 5; k += 1) {
    const z = L.slide.dz0 + L.slide.gap * (k + 0.5);
    const div = new THREE.Mesh(new THREE.BoxGeometry(3.02, 0.11, 0.06), rackSideMat);
    div.position.set(0, 0.295, z);
    div.castShadow = true;
    div.receiveShadow = true;
    rack.add(div);
  }
  // north lip
  const lip = new THREE.Mesh(new THREE.BoxGeometry(3.14, 0.16, 0.09), rackSideMat);
  lip.position.set(0, 0.33, L.slide.dz0 - 0.42);
  lip.castShadow = true;
  rack.add(lip);

  const slideGroups = [];
  const slideTopMats = [];
  const slideSideMats = [];
  const glassSideMat = Glass(std({ color: 0xbfe0e4, roughness: 0.2, metalness: 0.08, transparent: true, opacity: 0.6, emissive: 0x9fd9d4, emissiveIntensity: 0.08, depthWrite: false }));
  const slideBottomMat = std({ color: 0x9fc6cc, roughness: 0.3, metalness: 0.1, transparent: true, opacity: 0.55, depthWrite: false });
  SAMPLES.forEach((s, i) => {
    const g = new THREE.Group();
    const pos = slideLocal(i);
    g.position.set(pos.x, 0.365, pos.z);
    g.rotation.x = L.slide.tilt;
    rack.add(g);
    const topMat = std({
      map: T.slideLabels[i],
      emissive: new THREE.Color(0xc8f2ea),
      emissiveMap: T.slideLabels[i],
      emissiveIntensity: 0.04,
      roughness: 0.3,
      metalness: 0.05,
      envMapIntensity: 0.5,
    });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(L.slide.w, L.slide.h, L.slide.d), [glassSideMat, glassSideMat, topMat, slideBottomMat, glassSideMat, glassSideMat]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    hit(mesh, { hit: 'slide', index: i });
    g.add(mesh);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.4, 0.5), padMat);
    pad.position.set(0, 0.25, 0);
    hit(pad, { hit: 'slide', index: i });
    g.add(pad);
    slideGroups.push(g);
    slideTopMats.push(topMat);
    slideSideMats.push(glassSideMat);
  });

  /* ------------------------------------------------ pipette stand + 96-well plate */

  const plateG = new THREE.Group();
  plateG.position.set(L.plate.x, 0, L.plate.z);
  plateG.rotation.y = L.plate.rot;
  root.add(plateG);

  const PS = L.plateSlot;
  const plateTopMat = std({ map: T.plateTop, roughness: 0.32, metalness: 0.08, envMapIntensity: 0.6 });
  const plateSideMat = std({ color: 0xb7ccd1, roughness: 0.4, metalness: 0.1, emissive: 0x9fd9d4, emissiveIntensity: 0.0 });
  const plateBody = new THREE.Mesh(plateGeo(PS.w, PS.d, PS.h, 0.18, 0.03), [plateTopMat, plateSideMat]);
  plateBody.position.set(PS.x, 0, PS.z);
  plateBody.castShadow = true;
  plateBody.receiveShadow = true;
  hit(plateBody, { hit: 'plate' });
  plateG.add(plateBody);

  // well positions + per-well group colours
  const groupColor = {
    ctrl: new THREE.Color(0.80, 0.92, 0.94),
    si10: new THREE.Color(0.075, 0.72, 0.65),
    si25: new THREE.Color(0.52, 0.80, 0.09),
    dn: new THREE.Color(0.28, 0.86, 0.80),
  };
  const wellIndex = [];
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 12; c += 1) {
      const grp = PLATE_GROUPS.find((gg) => gg.cols.includes(c + 1));
      wellIndex.push({ r, c, group: grp.key });
    }
  }
  const ringGeo = new THREE.CylinderGeometry(0.082, 0.082, 0.022, 18);
  const wellRings = new THREE.InstancedMesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0x13272d, toneMapped: false }), 96);
  const liqGeo = new THREE.CircleGeometry(0.074, 18);
  liqGeo.rotateX(-Math.PI / 2);
  const wellLiquids = new THREE.InstancedMesh(liqGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), 96);
  const m4 = new THREE.Matrix4();
  wellIndex.forEach((w, i) => {
    const x = PS.x - 1.1 + w.c * 0.2;
    const z = PS.z - 0.7 + w.r * 0.2;
    m4.makeTranslation(x, PS.h + 0.012, z);
    wellRings.setMatrixAt(i, m4);
    m4.makeTranslation(x, PS.h + 0.026, z);
    wellLiquids.setMatrixAt(i, m4);
    const base = groupColor[w.group];
    wellLiquids.setColorAt(i, base);
  });
  wellRings.instanceMatrix.needsUpdate = true;
  wellLiquids.instanceMatrix.needsUpdate = true;
  wellLiquids.instanceColor.needsUpdate = true;
  wellRings.frustumCulled = false;
  wellLiquids.frustumCulled = false;
  plateG.add(wellRings);
  plateG.add(wellLiquids);
  // invisible pad over the plate so clicks land easily
  const platePad = new THREE.Mesh(new THREE.BoxGeometry(PS.w + 0.2, 0.2, PS.d + 0.2), padMat);
  platePad.position.set(PS.x, PS.h + 0.05, PS.z);
  hit(platePad, { hit: 'plate' });
  plateG.add(platePad);

  // pipette stand carousel — three pipettes leaning out from a teal-anodised hub
  const stand = new THREE.Group();
  stand.position.set(L.pipetteStand.x, 0, L.pipetteStand.z);
  plateG.add(stand);
  const standTopMat = Teal(std({ color: 0x118478, roughness: 0.62, metalness: 0.1, envMapIntensity: 0.3, emissive: 0x14b8a6, emissiveIntensity: 0 }));
  const standBase = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.76, 0.12, 48), [anodizedMat, standTopMat, anodizedMat]);
  standBase.position.y = 0.06;
  standBase.castShadow = true;
  standBase.receiveShadow = true;
  hit(standBase, { hit: 'plate' });
  stand.add(standBase);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.5, 28), aluMat);
  post.position.y = 0.34;
  post.castShadow = true;
  hit(post, { hit: 'plate' });
  stand.add(post);
  const postCap = new THREE.Mesh(new THREE.SphereGeometry(0.13, 24, 16), Lime(std({ color: 0x84cc16, roughness: 0.55, metalness: 0.05, emissive: 0x84cc16, emissiveIntensity: 0 })));
  postCap.position.y = 0.62;
  postCap.castShadow = true;
  stand.add(postCap);
  const tipMat = Glass(std({ color: 0xe6f3f4, roughness: 0.3, metalness: 0.02, transparent: true, opacity: 0.78, emissive: 0xcfeeee, emissiveIntensity: 0.05 }));
  const pipCfg = [
    { ang: 3.55, body: tealMat, btn: limeMat },
    { ang: 4.71, body: enamelMat, btn: tealMat },
    { ang: 5.87, body: aluMat, btn: limeMat },
  ];
  pipCfg.forEach((p) => {
    const pg = new THREE.Group();
    pg.position.set(Math.cos(p.ang) * 0.42, 0.12, Math.sin(p.ang) * 0.42);
    pg.rotation.set(Math.sin(p.ang) * 0.34, 0, -Math.cos(p.ang) * 0.34);
    stand.add(pg);
    // tip (narrow at the bottom) → barrel → handle → button → plunger
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.026, 0.4, 18), tipMat);
    tip.position.y = 0.32;
    tip.userData.hit = 'plate';
    pg.add(tip);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.06, 0.44, 22), aluDark);
    barrel.position.y = 0.74;
    barrel.castShadow = true;
    hit(barrel, { hit: 'plate' });
    pg.add(barrel);
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.11, 0.56, 28), p.body);
    handle.position.y = 1.24;
    handle.castShadow = true;
    hit(handle, { hit: 'plate' });
    pg.add(handle);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.114, 0.114, 0.07, 28), aluDark);
    collar.position.y = 0.97;
    pg.add(collar);
    const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.105, 0.14, 28), p.btn);
    btn.position.y = 1.59;
    btn.castShadow = true;
    hit(btn, { hit: 'plate' });
    pg.add(btn);
    const plunger = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.16, 18), aluMat);
    plunger.position.y = 1.73;
    pg.add(plunger);
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.7, 12), padMat);
    pad.position.y = 0.95;
    hit(pad, { hit: 'plate' });
    pg.add(pad);
  });

  // pipette tip box
  const tb = L.tipBox;
  const tbTopMat = std({ color: 0x0f7a71, roughness: 0.62, metalness: 0.15, envMapIntensity: 0.4 });
  const tipBox = new THREE.Mesh(plateGeo(1.12, 0.86, 0.44, 0.1, 0.02), [tbTopMat, anodizedMat]);
  tipBox.position.set(tb.x, 0, tb.z);
  tipBox.castShadow = true;
  tipBox.receiveShadow = true;
  hit(tipBox, { hit: 'plate' });
  plateG.add(tipBox);
  for (let r = 0; r < 2; r += 1) {
    for (let c = 0; c < 5; c += 1) {
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.045, 0.36, 16), tipMat);
      t.position.set(tb.x - 0.38 + c * 0.19, 0.44 + 0.18, tb.z - 0.16 + r * 0.24);
      t.castShadow = true;
      hit(t, { hit: 'plate' });
      plateG.add(t);
    }
  }

  /* ------------------------------------------------------- protocol binder */

  const binder = new THREE.Group();
  binder.position.set(L.binder.x, 0, L.binder.z);
  binder.rotation.y = L.binder.rot;
  root.add(binder);

  const B = L.binder;
  const clothMat = std({ color: 0x0e655e, roughness: 0.78, metalness: 0.03, envMapIntensity: 0.35 });
  const edgeMat = std({ map: T.pageEdge, roughness: 0.85, metalness: 0 });
  const pagesTopMat = std({ map: T.binderPages, roughness: 0.86, metalness: 0 });
  const coverMat = std({ map: T.binderCover, roughness: 0.6, metalness: 0.05, envMapIntensity: 0.45 });
  const coverInsideMat = std({ map: T.binderInside, roughness: 0.86, metalness: 0 });

  const blockMesh = new THREE.Mesh(
    new THREE.BoxGeometry(B.blockW, B.blockH, B.blockD),
    [edgeMat, edgeMat, pagesTopMat, clothMat, edgeMat, edgeMat],
  );
  blockMesh.position.set(0, B.blockH / 2, 0);
  blockMesh.castShadow = true;
  blockMesh.receiveShadow = true;
  hit(blockMesh, { hit: 'binder' });
  binder.add(blockMesh);

  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.12, B.blockH + 0.1, B.d), clothMat);
  spine.position.set(B.hingeX + 0.02, (B.blockH + 0.1) / 2, 0);
  spine.castShadow = true;
  spine.receiveShadow = true;
  hit(spine, { hit: 'binder' });
  binder.add(spine);

  const coverPivot = new THREE.Group();
  coverPivot.position.set(B.hingeX, B.blockH + B.coverT / 2 + 0.01, 0);
  binder.add(coverPivot);
  const coverMesh = new THREE.Mesh(
    new THREE.BoxGeometry(B.w, B.coverT, B.d),
    [clothMat, clothMat, coverMat, coverInsideMat, clothMat, clothMat],
  );
  coverMesh.position.set(B.w / 2, 0, 0);
  coverMesh.castShadow = true;
  coverMesh.receiveShadow = true;
  hit(coverMesh, { hit: 'binder' });
  coverPivot.add(coverMesh);
  const coverRound = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, B.d, 16), clothMat);
  coverRound.rotation.x = Math.PI / 2;
  coverRound.position.set(B.w / 2 - 1.42, 0, 0);
  coverPivot.add(coverRound);
  // lime index tab peeking out of the pages at the south edge
  const tab = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.03, 0.24), limeMat);
  tab.position.set(0.72, 0.1, B.blockD / 2 + 0.08);
  binder.add(tab);
  const tab2 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.03, 0.2), tealMat);
  tab2.position.set(0.05, 0.14, B.blockD / 2 + 0.06);
  binder.add(tab2);

  const spreadAnchor = new THREE.Object3D();
  spreadAnchor.position.set(0.02, B.blockH + 0.09, 0);
  binder.add(spreadAnchor);

  /* -------------------------------------------------------- laminated badge */

  const badge = new THREE.Group();
  badge.position.set(L.badge.x, 0, L.badge.z);
  badge.rotation.y = L.badge.rot;
  root.add(badge);

  const BS = L.badgeSize;
  const badgeMat = std({ map: T.badge, roughness: 0.3, metalness: 0.06, envMapIntensity: 0.7, emissive: 0xbff5ee, emissiveMap: T.badge, emissiveIntensity: 0.0 });
  const cardSide = std({ color: 0xd5e4e7, roughness: 0.42, metalness: 0.05 });
  const card = new THREE.Mesh(plateGeo(BS.w, BS.d, BS.h, 0.16, 0.018), [badgeMat, cardSide]);
  card.position.set(0, 0.02, 0);
  card.castShadow = true;
  card.receiveShadow = true;
  hit(card, { hit: 'badge' });
  badge.add(card);
  const cardPad = new THREE.Mesh(new THREE.BoxGeometry(BS.w + 0.1, 0.2, BS.d + 0.1), padMat);
  cardPad.position.set(0, 0.1, 0);
  hit(cardPad, { hit: 'badge' });
  badge.add(cardPad);

  // clip + ring
  const clip = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.11, 0.3), aluMat);
  clip.position.set(0, 0.115, -BS.d / 2 - 0.02);
  clip.castShadow = true;
  hit(clip, { hit: 'badge' });
  badge.add(clip);
  const clipRing = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.032, 12, 32), aluMat);
  clipRing.position.set(0, 0.15, -BS.d / 2 - 0.24);
  clipRing.rotation.x = 0;
  badge.add(clipRing);
  // lanyard cord curling away to the right
  const cordCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 0.14, -BS.d / 2 - 0.32),
    new THREE.Vector3(0.3, 0.07, -2.6),
    new THREE.Vector3(1.15, 0.055, -2.95),
    new THREE.Vector3(2.05, 0.055, -2.45),
    new THREE.Vector3(2.5, 0.055, -1.45),
    new THREE.Vector3(2.62, 0.055, -0.2),
  ]);
  const cord = new THREE.Mesh(new THREE.TubeGeometry(cordCurve, 80, 0.045, 8, false), std({ color: 0x0e655e, roughness: 0.8 }));
  cord.castShadow = true;
  badge.add(cord);

  /* ------------------------------------------------------- ambient dressing */

  // sticky bench note
  const noteMat = std({ map: T.sticky, roughness: 0.82, metalness: 0 });
  const noteGeo = new THREE.PlaneGeometry(0.86, 0.86);
  noteGeo.rotateX(-Math.PI / 2);
  const note = new THREE.Mesh(noteGeo, noteMat);
  note.position.set(-3.32, 0.225, 2.28);
  note.rotation.y = 0.14;
  note.castShadow = true;
  note.receiveShadow = true;
  root.add(note);
  const noteBack = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.02, 0.86), std({ color: 0xdcefc4, roughness: 0.85 }));
  noteBack.position.set(-3.32, 0.213, 2.28);
  noteBack.rotation.y = 0.14;
  root.add(noteBack);

  // two stacked petri dishes on the liner corner
  const petriGlass = Glass(std({ color: 0xd6ecef, roughness: 0.14, metalness: 0.12, transparent: true, opacity: 0.55, emissive: 0xa6dde0, emissiveIntensity: 0.04, depthWrite: false }));
  const agarMat = Teal(std({ color: 0x0e6b64, roughness: 0.5, metalness: 0.02, emissive: 0x14b8a6, emissiveIntensity: 0.0 }));
  [[-2.66, 2.52, 0.44, 0], [-1.92, 2.8, 0.36, 1]].forEach(([px, pz, pr, k]) => {
    const dg = new THREE.Group();
    dg.position.set(px, 0.02, pz);
    root.add(dg);
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(pr, pr, 0.11, 40, 1, true), petriGlass);
    dish.position.y = 0.055;
    dish.castShadow = true;
    dg.add(dish);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(pr, 0.035, 10, 44), Glass(std({ color: 0xe2f2f4, roughness: 0.16, metalness: 0.1, transparent: true, opacity: 0.8, emissive: 0xa6dde0, emissiveIntensity: 0.04 })));
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.115;
    dg.add(rim);
    const agar = new THREE.Mesh(new THREE.CircleGeometry(pr - 0.02, 40), agarMat);
    agar.rotation.x = -Math.PI / 2;
    agar.position.y = 0.045;
    dg.add(agar);
    // lid offset slightly, revealing the agar
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(pr + 0.015, pr + 0.015, 0.03, 40), petriGlass);
    lid.position.set(0.1 + k * 0.06, 0.17, -0.06 - k * 0.04);
    dg.add(lid);
    const lidRim = new THREE.Mesh(new THREE.TorusGeometry(pr + 0.015, 0.03, 8, 44), Glass(std({ color: 0xe2f2f4, roughness: 0.16, metalness: 0.1, transparent: true, opacity: 0.8 })));
    lidRim.rotation.x = Math.PI / 2;
    lidRim.position.copy(lid.position).setY(0.186);
    dg.add(lidRim);
  });

  /* ------------------------------------------------------------- lights */

  const hemi = new THREE.HemisphereLight(0xf0f6f7, 0x1c242b, 0.62);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xf4fafb, 1.28);
  key.position.set(6.5, 15, -5.5);
  key.target.position.set(0.3, 0, 0.3);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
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

  const fill = new THREE.DirectionalLight(0xcfe6ea, 0.34);
  fill.position.set(-9, 8, 9);
  scene.add(fill);

  const glowLight = new THREE.PointLight(0xeaf6f7, 4, 26, 2);
  glowLight.position.set(0.3, 1.9, 1.25);
  scene.add(glowLight);

  return {
    scene,
    root,
    hitMeshes,
    lights: { hemi, key, fill, glowLight },
    deskMat,
    matTopMat,
    spillMat,
    lit,
    g: {
      matMesh,
      micro: {
        group: micro,
        discMat,
        microTex,
        painter,
        bezelMat,
        uvCapMat,
        eyeGlassMat,
        haloMat,
        lamp,
        ledMat,
      },
      rack: { group: rack, slideGroups, slideTopMats, slideSideMats },
      plate: {
        group: plateG,
        wellLiquids,
        wellRings,
        wellIndex,
        groupColor,
        baseColors: wellIndex.map((w) => groupColor[w.group].clone()),
        heights: PS.h,
        slot: PS,
      },
      binder: { group: binder, coverPivot, spreadAnchor },
      badge: { group: badge, cardMat: badgeMat },
      petri: { agarMat, petriGlass },
    },
  };
}
