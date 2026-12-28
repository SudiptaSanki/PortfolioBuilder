// Scene assembly: every mesh on Leo Vance's risograph studio desk, built from the procedural
// Canvas 2D textures in textures.js. Returns the scene, the animation handles the stage needs,
// the lights that cross-fade with Daylight ↔ Blacklight proofing, and the meshes carrying
// `userData.hit` for raycasting.
import * as THREE from 'three';
import { LAYOUT, tabLocal } from './layout.js';
import { PLATES } from '../data/riso.js';
import { paintPlate, INK } from './plates.js';
import { tex, rng } from './util.js';

const L = LAYOUT;
const PRINT_W = 1100;
const PRINT_H = 796;

/* ---------------------------------------------------------------- helpers */

// Rounded plate extruded along +Y, bottom at y = 0, top at y = h.
// Material 0 = caps (planar top-down UV, canvas top = north), material 1 = sides.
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
  return geo;
}

function std(opts) {
  return new THREE.MeshStandardMaterial(opts);
}
function basic(opts) {
  return new THREE.MeshBasicMaterial(opts);
}

const UP = new THREE.Vector3(0, 1, 0);

/* ------------------------------------------------------------------ scene */

export function buildScene(T) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x12161b);

  const root = new THREE.Group();
  scene.add(root);

  const hitMeshes = [];
  const hit = (mesh, data) => {
    mesh.userData = Object.assign({}, mesh.userData, data);
    hitMeshes.push(mesh);
    return mesh;
  };
  const padMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false });

  /* ------------------------------------------------------------------ desk */

  const deskGeo = new THREE.PlaneGeometry(40, 32);
  deskGeo.rotateX(-Math.PI / 2);
  const deskMat = std({ map: T.desk, roughness: 0.62, metalness: 0.12, envMapIntensity: 0.35 });
  const desk = new THREE.Mesh(deskGeo, deskMat);
  desk.position.set(0.05, 0, 0.1);
  desk.receiveShadow = true;
  root.add(desk);

  // cutting mat under the lightbox
  const matTopMat = std({
    map: T.mat, roughness: 0.7, metalness: 0.04, envMapIntensity: 0.25,
    emissive: new THREE.Color(0x5a7dff), emissiveMap: T.mat, emissiveIntensity: 0,
  });
  const matSideMat = std({ color: 0x1b1f25, roughness: 0.7, metalness: 0.05 });
  const matMesh = new THREE.Mesh(plateGeo(L.mat.w, L.mat.d, L.mat.h, 0.16, 0.006), [matTopMat, matSideMat]);
  matMesh.position.set(L.mat.x, 0.006, L.mat.z);
  matMesh.receiveShadow = true;
  root.add(matMesh);

  /* ------------------------------------------------------- 1 · registration lightbox */

  const lb = L.lb;
  const lightbox = new THREE.Group();
  lightbox.position.set(L.lightbox.x, 0, L.lightbox.z);
  lightbox.rotation.y = L.lightbox.rot;
  root.add(lightbox);

  const lbTopMat = basic({ map: T.lightboxTop, toneMapped: false });
  const lbSideMat = std({ color: 0x252a32, roughness: 0.46, metalness: 0.35, envMapIntensity: 0.5 });
  const lbBody = new THREE.Mesh(plateGeo(lb.w, lb.d, lb.h, 0.16, 0.035), [lbTopMat, lbSideMat]);
  lbBody.castShadow = true;
  lbBody.receiveShadow = true;
  hit(lbBody, { hit: 'print' });
  lightbox.add(lbBody);

  // front label strip on the south face
  const lbLabelMat = basic({ map: T.lightboxSide, toneMapped: true, color: 0xffffff });
  const lbLabel = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 0.24), lbLabelMat);
  lbLabel.position.set(-0.9, 0.2, lb.d / 2 + 0.004);
  lightbox.add(lbLabel);
  // power dot
  const lbLedMat = basic({ color: new THREE.Color(0xff48b0), toneMapped: false });
  const lbLed = new THREE.Mesh(new THREE.CircleGeometry(0.055, 20), lbLedMat);
  lbLed.position.set(2.42, 0.2, lb.d / 2 + 0.004);
  lightbox.add(lbLed);

  // glass hit pad (keeps clicks on the margins going to 'print')
  const lbPad = new THREE.Mesh(new THREE.BoxGeometry(lb.w + 0.06, 0.1, lb.d + 0.06), padMat);
  lbPad.position.set(0, lb.h + 0.02, 0);
  hit(lbPad, { hit: 'print' });
  lightbox.add(lbPad);

  // spill halo on the mat / desk (additive)
  const spillMat = new THREE.MeshBasicMaterial({
    map: T.glowSpill, color: new THREE.Color(0xffffff), transparent: true, opacity: 0.3,
    blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  });
  const spillGeo = new THREE.PlaneGeometry(11.5, 9.0);
  spillGeo.rotateX(-Math.PI / 2);
  const spill = new THREE.Mesh(spillGeo, spillMat);
  spill.position.set(L.lightbox.x, 0.045, L.lightbox.z + 0.1);
  spill.renderOrder = 1;
  root.add(spill);

  // halo plane hugging the print on the glass (additive)
  const haloMat = new THREE.MeshBasicMaterial({
    map: T.halo, color: new THREE.Color(0xffffff), transparent: true, opacity: 0.0,
    blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  });
  const haloGeo = new THREE.PlaneGeometry(6.6, 5.2);
  haloGeo.rotateX(-Math.PI / 2);
  const halo = new THREE.Mesh(haloGeo, haloMat);
  halo.position.set(0, lb.h + 0.035, 0.1);
  halo.renderOrder = 2;
  lightbox.add(halo);

  // print stack block
  const P = L.print;
  const stackMat = std({ map: T.pageEdge, roughness: 0.9, metalness: 0 });
  const stackTopMat = std({ color: 0xe7eae9, roughness: 0.88, metalness: 0 });
  const stackMesh = new THREE.Mesh(plateGeo(L.stack.w, L.stack.d, L.stack.h, 0.03, 0.012), [stackTopMat, stackMat]);
  stackMesh.position.set(0, lb.h, P.dz);
  stackMesh.castShadow = true;
  stackMesh.receiveShadow = true;
  lightbox.add(stackMesh);

  // two loose under-sheets peeking from the stack
  const underMats = [];
  [[-0.045, 0.035, 0.045, 0xe2e6e5], [0.06, -0.03, 0.03, 0xd9dedd]].forEach(([rz, dx, dz, col], i) => {
    const m = std({ color: col, roughness: 0.9, metalness: 0 });
    const g2 = new THREE.PlaneGeometry(P.w, P.d);
    g2.rotateX(-Math.PI / 2);
    const sheet = new THREE.Mesh(g2, m);
    sheet.position.set(dx, lb.h + L.stack.h + 0.004 + i * 0.003, P.dz + dz);
    sheet.rotation.y = rz;
    sheet.receiveShadow = true;
    lightbox.add(sheet);
    underMats.push(m);
  });

  // print canvases + textures
  const dayCanvas = document.createElement('canvas');
  dayCanvas.width = PRINT_W;
  dayCanvas.height = PRINT_H;
  const neonCanvas = document.createElement('canvas');
  neonCanvas.width = PRINT_W;
  neonCanvas.height = PRINT_H;
  paintPlate(dayCanvas, PLATES[0].kind, { misreg: 2, mode: 'day' });
  paintPlate(neonCanvas, PLATES[0].kind, { misreg: 2, mode: 'neon' });
  const dayTex = tex(dayCanvas, { aniso: 8 });
  const neonTex = tex(neonCanvas, { aniso: 8 });

  // print pivot (peels from the south edge on a plate flip)
  const printPivot = new THREE.Group();
  printPivot.position.set(0, lb.h + L.stack.h + 0.014, P.dz - P.d / 2);
  lightbox.add(printPivot);

  const dayMat = basic({ map: dayTex, toneMapped: false });
  const printDay = new THREE.Mesh(new THREE.PlaneGeometry(P.w, P.d), dayMat);
  printDay.rotation.x = -Math.PI / 2;
  printDay.position.set(0, 0, P.d / 2);
  printDay.castShadow = true;
  hit(printDay, { hit: 'print' });
  printPivot.add(printDay);

  const neonMat = new THREE.MeshBasicMaterial({
    map: neonTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending,
    depthWrite: false, toneMapped: false,
  });
  const printNeon = new THREE.Mesh(new THREE.PlaneGeometry(P.w, P.d), neonMat);
  printNeon.rotation.x = -Math.PI / 2;
  printNeon.position.set(0, 0.004, P.d / 2);
  printNeon.renderOrder = 3;
  printPivot.add(printNeon);

  // print hit pad (a little above the stack)
  const printPad = new THREE.Mesh(new THREE.BoxGeometry(P.w, 0.06, P.d), padMat);
  printPad.position.set(0, lb.h + L.stack.h + 0.07, P.dz);
  hit(printPad, { hit: 'print' });
  lightbox.add(printPad);

  // lightbox proofing scanner — a soft additive sheen band gliding across the print
  const sweepMat = new THREE.MeshBasicMaterial({
    map: T.sweep, color: new THREE.Color(0xffffff), transparent: true, opacity: 0.15,
    blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  });
  const sweepGeo = new THREE.PlaneGeometry(1.7, P.d);
  sweepGeo.rotateX(-Math.PI / 2);
  const sweepMesh = new THREE.Mesh(sweepGeo, sweepMat);
  sweepMesh.position.set(0, lb.h + L.stack.h + 0.03, P.dz);
  sweepMesh.renderOrder = 4;
  lightbox.add(sweepMesh);

  // six plate tabs along the north edge
  const tabSideMat = std({ color: 0xe9eceb, roughness: 0.84, metalness: 0 });
  const tabs = [];
  PLATES.forEach((p, i) => {
    const t = L.tab;
    const loc = tabLocal(i);
    const topMat = std({
      map: T.tabTops[i], roughness: 0.8, metalness: 0,
      emissive: new THREE.Color(0xffffff), emissiveMap: T.tabTops[i], emissiveIntensity: 0.0,
    });
    const grp = new THREE.Group();
    grp.position.set(loc.x, t.y, t.dz);
    lightbox.add(grp);
    const mesh = new THREE.Mesh(plateGeo(t.w, t.d, t.h, 0.05, 0.012), [topMat, tabSideMat]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    hit(mesh, { hit: 'tab', index: i });
    grp.add(mesh);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(t.w + 0.06, 0.2, t.d + 0.08), padMat);
    pad.position.set(0, 0.12, 0);
    hit(pad, { hit: 'tab', index: i });
    grp.add(pad);
    tabs.push({ group: grp, topMat, baseY: t.y, baseZ: t.dz, index: i });
  });

  /* ------------------------------------------------------- 2 · ink layer drums */

  const drumGroups = [];
  PLATES[0]; // (data touch)
  const DRUM_HEX = [0xff48b0, 0x0078bf, 0xffe800];
  const drumsRoot = new THREE.Group();
  drumsRoot.position.set(L.drums.x, 0, L.drums.z);
  root.add(drumsRoot);
  L.drumOff.forEach((oz, i) => {
    const d = L.drum;
    const grp = new THREE.Group();
    grp.position.set(0, 0, oz);
    drumsRoot.add(grp);

    const cradleTopMat = std({ map: T.drumLabels[i], roughness: 0.6, metalness: 0.1, envMapIntensity: 0.4 });
    const cradleSideMat = std({ color: 0x242930, roughness: 0.5, metalness: 0.3 });
    const cradle = new THREE.Mesh(plateGeo(1.36, 1.02, 0.1, 0.08, 0.02), [cradleTopMat, cradleSideMat]);
    cradle.position.set(0, 0, 0);
    cradle.receiveShadow = true;
    cradle.castShadow = true;
    hit(cradle, { hit: 'drum', index: i });
    grp.add(cradle);

    const spin = new THREE.Group();
    spin.position.set(0, 0.42, 0);
    grp.add(spin);
    const inkMat = std({
      color: DRUM_HEX[i], roughness: 0.42, metalness: 0.28, envMapIntensity: 0.65,
      emissive: new THREE.Color(DRUM_HEX[i]), emissiveIntensity: 0,
    });
    const aluMat = std({ color: 0x9aa7b4, roughness: 0.28, metalness: 0.9, envMapIntensity: 1.0 });
    const darkAlu = std({ color: 0x4a5560, roughness: 0.4, metalness: 0.8, envMapIntensity: 0.8 });
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(d.r, d.r, d.len, 40), [inkMat, aluMat, aluMat]);
    drum.rotation.z = Math.PI / 2;
    drum.castShadow = true;
    drum.receiveShadow = true;
    hit(drum, { hit: 'drum', index: i });
    spin.add(drum);
    [-1, 1].forEach((sx) => {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(d.r * 1.08, d.r * 1.08, 0.055, 40), aluMat);
      cap.rotation.z = Math.PI / 2;
      cap.position.x = sx * (d.len / 2 + 0.02);
      cap.castShadow = true;
      hit(cap, { hit: 'drum', index: i });
      spin.add(cap);
    });
    // axle + crank
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.42, 16), darkAlu);
    axle.rotation.z = Math.PI / 2;
    axle.position.x = 0.05;
    spin.add(axle);
    const crank = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.4), darkAlu);
    crank.position.set(0.74, 0.2, 0.12);
    spin.add(crank);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), inkMat);
    knob.position.set(0.74, 0.2, 0.32);
    spin.add(knob);

    // status LED bar on the front of the cradle
    const ledMat = basic({ color: new THREE.Color(0xffffff), toneMapped: false });
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.035, 0.05), ledMat);
    led.position.set(0, 0.115, 0.44);
    grp.add(led);

    // generous invisible hit pad
    const pad = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.6, 1.08), padMat);
    pad.position.set(0, 0.36, 0);
    hit(pad, { hit: 'drum', index: i });
    grp.add(pad);

    drumGroups.push({ group: grp, spin, inkMat, ledMat, cradleTopMat, knobMat: inkMat, baseZ: oz });
  });

  /* ------------------------------------------------------- 3 · ink drum switch */

  const inkSwitch = new THREE.Group();
  inkSwitch.position.set(L.inkSwitch.x, 0, L.inkSwitch.z);
  inkSwitch.rotation.y = L.inkSwitch.rot;
  root.add(inkSwitch);

  const swTopMat = std({ map: T.switchTop, roughness: 0.5, metalness: 0.35, envMapIntensity: 0.5 });
  const swSideMat = std({ color: 0x1c2026, roughness: 0.5, metalness: 0.4 });
  const swBase = new THREE.Mesh(plateGeo(1.66, 1.66, 0.12, 0.12, 0.026), [swTopMat, swSideMat]);
  swBase.position.y = 0.01;
  swBase.castShadow = true;
  swBase.receiveShadow = true;
  hit(swBase, { hit: 'switch' });
  inkSwitch.add(swBase);

  const knob = new THREE.Group();
  knob.position.set(0, 0.13, 0);
  inkSwitch.add(knob);
  const knurlMat = std({ map: T.knurl, color: 0xb6c0ca, roughness: 0.36, metalness: 0.82, envMapIntensity: 0.9 });
  const knobTopMat = std({
    map: T.knobTop, roughness: 0.36, metalness: 0.2, envMapIntensity: 0.5,
    emissive: new THREE.Color(0xff48b0), emissiveMap: T.knobTop, emissiveIntensity: 0,
  });
  const knobBody = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.42, 0.32, 40), [knurlMat, knobTopMat, swSideMat]);
  knobBody.position.y = 0.16;
  knobBody.castShadow = true;
  hit(knobBody, { hit: 'switch' });
  knob.add(knobBody);

  const ringMat = basic({ color: new THREE.Color(0x98a6b3), toneMapped: false });
  const swRing = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.034, 12, 64), ringMat);
  swRing.rotation.x = Math.PI / 2;
  swRing.position.set(0, 0.14, 0);
  inkSwitch.add(swRing);

  const swPad = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.6, 1.7), padMat);
  swPad.position.set(0, 0.36, 0);
  hit(swPad, { hit: 'switch' });
  inkSwitch.add(swPad);

  /* ------------------------------------------------------- 4 · squeegee, roller & dip pens */

  const press = new THREE.Group();
  press.position.set(L.press.x, 0, L.press.z);
  press.rotation.y = L.press.rot;
  root.add(press);

  const handleMat = std({ map: T.handle, roughness: 0.52, metalness: 0.18, envMapIntensity: 0.45 });
  const aluMatP = std({ color: 0x9aa7b4, roughness: 0.3, metalness: 0.88, envMapIntensity: 1.0 });
  const rubberMat = std({ color: 0x161a1f, roughness: 0.78, metalness: 0.05 });
  const slateMat = std({ color: 0x2c323b, roughness: 0.5, metalness: 0.22 });

  // squeegee
  const sq = new THREE.Group();
  sq.position.set(-0.12, 0, -0.78);
  sq.rotation.y = -0.34;
  press.add(sq);
  const sqHandle = new THREE.Mesh(new THREE.BoxGeometry(2.56, 0.22, 0.34), handleMat);
  sqHandle.position.set(0, 0.3, 0);
  sqHandle.castShadow = true;
  sqHandle.receiveShadow = true;
  hit(sqHandle, { hit: 'press' });
  sq.add(sqHandle);
  const sqFerrule = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.06, 0.2), aluMatP);
  sqFerrule.position.set(0, 0.2, 0.12);
  sq.add(sqFerrule);
  const sqBlade = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.3, 0.07), rubberMat);
  sqBlade.position.set(0, 0.12, 0.17);
  sqBlade.castShadow = true;
  sqBlade.receiveShadow = true;
  hit(sqBlade, { hit: 'press' });
  sq.add(sqBlade);
  [-0.96, 0.96].forEach((sx) => {
    const br = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.2, 0.34), aluMatP);
    br.position.set(sx, 0.18, 0.06);
    sq.add(br);
  });
  const sqPad = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.5, 0.7), padMat);
  sqPad.position.set(0, 0.25, 0.05);
  hit(sqPad, { hit: 'press' });
  sq.add(sqPad);

  // brushed ink roller (brayer)
  const br = new THREE.Group();
  br.position.set(0.18, 0, 0.5);
  br.rotation.y = 0.1;
  press.add(br);
  const rollerMat = std({
    color: 0xff48b0, roughness: 0.5, metalness: 0.18, envMapIntensity: 0.5,
    emissive: new THREE.Color(0xff48b0), emissiveIntensity: 0,
  });
  const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.12, 36), rollerMat);
  roller.rotation.z = Math.PI / 2;
  roller.position.set(-0.32, 0.245, 0);
  roller.castShadow = true;
  roller.receiveShadow = true;
  hit(roller, { hit: 'press' });
  br.add(roller);
  [-0.9, 0.24].forEach((sx) => {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.32, 0.16), aluMatP);
    arm.position.set(sx, 0.27, 0);
    arm.castShadow = true;
    br.add(arm);
  });
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.96, 14), aluMatP);
  axle.rotation.z = Math.PI / 2;
  axle.position.set(0.14, 0.245, 0);
  br.add(axle);
  const brHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.105, 0.96, 24), handleMat);
  brHandle.rotation.z = Math.PI / 2;
  brHandle.position.set(0.82, 0.245, 0);
  brHandle.castShadow = true;
  hit(brHandle, { hit: 'press' });
  br.add(brHandle);
  const brPad = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.5, 0.62), padMat);
  brPad.position.set(0.2, 0.25, 0);
  hit(brPad, { hit: 'press' });
  br.add(brPad);

  // dip pens in a jar
  const jar = new THREE.Group();
  jar.position.set(-1.24, 0, 0.78);
  press.add(jar);
  const jarMat = std({ color: 0x343b45, roughness: 0.38, metalness: 0.45, envMapIntensity: 0.6 });
  const jarBody = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.3, 0.6, 36), jarMat);
  jarBody.position.y = 0.3;
  jarBody.castShadow = true;
  jarBody.receiveShadow = true;
  hit(jarBody, { hit: 'press' });
  jar.add(jarBody);
  const jarBandMat = std({
    color: 0xffe800, roughness: 0.5, metalness: 0.1,
    emissive: new THREE.Color(0xffe800), emissiveIntensity: 0,
  });
  const jarBand = new THREE.Mesh(new THREE.CylinderGeometry(0.345, 0.335, 0.13, 36), jarBandMat);
  jarBand.position.y = 0.4;
  jar.add(jarBand);
  const jarRim = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.035, 10, 40), aluMatP);
  jarRim.rotation.x = Math.PI / 2;
  jarRim.position.y = 0.6;
  jar.add(jarRim);
  [0x0078bf, 0xff48b0, 0x1b1f25].forEach((col, i) => {
    const pg = new THREE.Group();
    const ang = (i / 3) * Math.PI * 2 + 0.5;
    pg.position.set(Math.cos(ang) * 0.14, 0.52, Math.sin(ang) * 0.14);
    pg.rotation.set(Math.sin(ang) * 0.34, 0, -Math.cos(ang) * 0.34);
    jar.add(pg);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 1.0, 14), std({ color: 0x2a3038, roughness: 0.5, metalness: 0.35 }));
    shaft.position.y = 0.42;
    shaft.castShadow = true;
    hit(shaft, { hit: 'press' });
    pg.add(shaft);
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.05, 0.3, 16), std({ color: col, roughness: 0.45, metalness: 0.2 }));
    grip.position.y = 1.02;
    pg.add(grip);
    const nib = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.2, 14), aluMatP);
    nib.position.y = -0.18;
    nib.rotation.x = Math.PI;
    pg.add(nib);
  });
  const jarPad = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 1.5, 14), padMat);
  jarPad.position.y = 0.7;
  hit(jarPad, { hit: 'press' });
  jar.add(jarPad);

  // ink bottle
  const bottle = new THREE.Group();
  bottle.position.set(1.28, 0, 0.86);
  bottle.rotation.y = -0.14;
  press.add(bottle);
  const bottleTopMat = std({ map: T.inkBottle, roughness: 0.6, metalness: 0.05 });
  const bottleSideMat = std({ color: 0xff48b0, roughness: 0.5, metalness: 0.08, emissive: new THREE.Color(0xff48b0), emissiveIntensity: 0 });
  const bottleBody = new THREE.Mesh(plateGeo(0.72, 0.72, 0.44, 0.08, 0.02), [bottleTopMat, bottleSideMat]);
  bottleBody.castShadow = true;
  bottleBody.receiveShadow = true;
  hit(bottleBody, { hit: 'press' });
  bottle.add(bottleBody);
  const capMat = std({ color: 0x1d2127, roughness: 0.5, metalness: 0.3 });
  const bcap = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.2, 0.14, 24), capMat);
  bcap.position.y = 0.5;
  bcap.castShadow = true;
  hit(bcap, { hit: 'press' });
  bottle.add(bcap);

  // generous parent pad so any click between the tools lands on the press group
  const pressPad = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.5, 3.2), padMat);
  pressPad.position.set(0, 0.36, 0);
  hit(pressPad, { hit: 'press' });
  press.add(pressPad);

  /* ------------------------------------------------------- 5 · stapled zine rack */

  const Z = L.zine;
  const rackG = new THREE.Group();
  rackG.position.set(Z.x, 0, Z.z);
  rackG.rotation.y = Z.rot;
  root.add(rackG);

  const rackMat = std({ color: 0x2a3038, roughness: 0.55, metalness: 0.2, envMapIntensity: 0.4 });
  const rackBase = new THREE.Mesh(plateGeo(3.24, 3.9, 0.12, 0.14, 0.024), [rackMat, rackMat]);
  rackBase.receiveShadow = true;
  rackBase.castShadow = true;
  rackG.add(rackBase);
  [-1.58, 1.58].forEach((sx) => {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.56, 3.74), rackMat);
    wall.position.set(sx, 0.34, 0);
    wall.castShadow = true;
    wall.receiveShadow = true;
    rackG.add(wall);
  });
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(3.24, 0.6, 0.1), rackMat);
  backWall.position.set(0, 0.36, -1.88);
  backWall.castShadow = true;
  rackG.add(backWall);
  const frontLip = new THREE.Mesh(new THREE.BoxGeometry(3.24, 0.2, 0.09), rackMat);
  frontLip.position.set(0, 0.18, 1.9);
  frontLip.castShadow = true;
  rackG.add(frontLip);
  const lipTrimMat = std({ color: 0x00a95c, roughness: 0.5, metalness: 0.1, emissive: new THREE.Color(0x00a95c), emissiveIntensity: 0 });
  const lipTrim = new THREE.Mesh(new THREE.BoxGeometry(3.24, 0.055, 0.1), lipTrimMat);
  lipTrim.position.set(0, 0.305, 1.9);
  rackG.add(lipTrim);

  // two back zines (decor) inside the rack
  const backZineTop = std({ map: T.zinePages, roughness: 0.86, metalness: 0 });
  const edgeMat = std({ map: T.pageEdge, roughness: 0.9, metalness: 0 });
  [[0.06, 0.07, 0.1], [-0.05, -0.06, 0.16]].forEach(([dx, rz, y]) => {
    const m = new THREE.Mesh(plateGeo(Z.blockW, Z.blockD, 0.2, 0.03, 0.012), [backZineTop, edgeMat]);
    m.position.set(dx, y, 0.04);
    m.rotation.y = rz;
    m.castShadow = true;
    m.receiveShadow = true;
    rackG.add(m);
  });

  // the front zine (hinged cover) — slides out of the rack to the desk centre when opened
  const zineG = new THREE.Group();
  zineG.position.set(Z.x, 0.12, Z.z);
  zineG.rotation.y = Z.rot;
  root.add(zineG);

  const coverMat = std({ map: T.zineCover, roughness: 0.72, metalness: 0.02, envMapIntensity: 0.3 });
  const coverInsideMat = std({ map: T.zineInside, roughness: 0.86, metalness: 0 });
  const pagesTopMat = std({ map: T.zinePages, roughness: 0.86, metalness: 0 });
  const zineBlock = new THREE.Mesh(
    new THREE.BoxGeometry(Z.blockW, Z.blockH, Z.blockD),
    [edgeMat, edgeMat, pagesTopMat, edgeMat, edgeMat, edgeMat],
  );
  zineBlock.position.set(0, Z.blockH / 2, 0);
  zineBlock.castShadow = true;
  zineBlock.receiveShadow = true;
  hit(zineBlock, { hit: 'zines' });
  zineG.add(zineBlock);

  const zineSpine = new THREE.Mesh(new THREE.BoxGeometry(0.1, Z.blockH + 0.08, Z.d), std({ color: 0x0078bf, roughness: 0.6, metalness: 0.05 }));
  zineSpine.position.set(Z.hingeX + 0.02, (Z.blockH + 0.08) / 2, 0);
  zineSpine.castShadow = true;
  hit(zineSpine, { hit: 'zines' });
  zineG.add(zineSpine);
  [-1.05, 1.05].forEach((sz) => {
    const staple = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 0.2), aluMatP);
    staple.position.set(Z.hingeX - 0.035, Z.blockH * 0.62, sz);
    zineG.add(staple);
  });

  const coverPivot = new THREE.Group();
  coverPivot.position.set(Z.hingeX, Z.blockH + Z.coverT / 2 + 0.012, 0);
  zineG.add(coverPivot);
  const coverMesh = new THREE.Mesh(
    new THREE.BoxGeometry(Z.w, Z.coverT, Z.d),
    [coverMat, coverMat, coverMat, coverInsideMat, coverMat, coverMat],
  );
  coverMesh.position.set(Z.w / 2, 0, 0);
  coverMesh.castShadow = true;
  coverMesh.receiveShadow = true;
  hit(coverMesh, { hit: 'zines' });
  coverPivot.add(coverMesh);
  // green index tab peeking from the south edge
  const zTabMat = std({ color: 0x00a95c, roughness: 0.5, metalness: 0.1, emissive: new THREE.Color(0x00a95c), emissiveIntensity: 0 });
  const zTab = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.03, 0.22), zTabMat);
  zTab.position.set(0.66, 0.06, Z.blockD / 2 + 0.08);
  zineG.add(zTab);
  const zTab2 = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.03, 0.2), std({ color: 0xff48b0, roughness: 0.5, metalness: 0.1 }));
  zTab2.position.set(0.02, 0.1, Z.blockD / 2 + 0.06);
  zineG.add(zTab2);

  const spreadAnchor = new THREE.Object3D();
  spreadAnchor.position.set(Z.hingeX, Z.blockH + 0.07, 0);
  zineG.add(spreadAnchor);

  // invisible pad over the zine so taps land easily
  const zinePad = new THREE.Mesh(new THREE.BoxGeometry(Z.w + 0.1, 0.24, Z.d + 0.12), padMat);
  zinePad.position.set(0, Z.blockH + 0.16, 0);
  hit(zinePad, { hit: 'zines' });
  zineG.add(zinePad);

  /* ------------------------------------------------------- 6 · stamped order slip */

  const O = L.order;
  const OS = L.orderSize;
  const orderG = new THREE.Group();
  orderG.position.set(O.x, 0, O.z);
  orderG.rotation.y = O.rot;
  root.add(orderG);

  const slipMat = std({ map: T.orderSlip, roughness: 0.86, metalness: 0 });
  const padBody = new THREE.Mesh(plateGeo(OS.w, OS.d, OS.h, 0.06, 0.02), [slipMat, edgeMat]);
  padBody.position.y = 0.02;
  padBody.castShadow = true;
  padBody.receiveShadow = true;
  hit(padBody, { hit: 'order' });
  orderG.add(padBody);

  // rubber stamp resting diagonally on the pad
  const stamp = new THREE.Group();
  stamp.position.set(0.46, OS.h + 0.04, -0.18);
  stamp.rotation.y = -0.5;
  orderG.add(stamp);
  const stampTopMat = std({ map: T.stampTop, roughness: 0.5, metalness: 0.25, envMapIntensity: 0.5 });
  const stampWoodMat = std({ color: 0x2c323b, roughness: 0.5, metalness: 0.22 });
  const stampRubberMat = std({
    color: 0xff48b0, roughness: 0.62, metalness: 0.05,
    map: T.stampRubber, emissive: new THREE.Color(0xff48b0), emissiveMap: T.stampRubber, emissiveIntensity: 0,
  });
  const sBlock = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.16, 0.6), [stampWoodMat, stampWoodMat, stampTopMat, stampRubberMat, stampWoodMat, stampWoodMat]);
  sBlock.position.y = 0.09;
  sBlock.castShadow = true;
  sBlock.receiveShadow = true;
  hit(sBlock, { hit: 'order' });
  stamp.add(sBlock);
  const sNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.14, 24), stampWoodMat);
  sNeck.position.y = 0.24;
  sNeck.castShadow = true;
  stamp.add(sNeck);
  const sHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.3, 24), stampWoodMat);
  sHandle.position.y = 0.44;
  sHandle.castShadow = true;
  hit(sHandle, { hit: 'order' });
  stamp.add(sHandle);
  const sKnob = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16), stampWoodMat);
  sKnob.position.y = 0.64;
  sKnob.scale.y = 0.8;
  sKnob.castShadow = true;
  hit(sKnob, { hit: 'order' });
  stamp.add(sKnob);
  const stampPad = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.7, 0.9), padMat);
  stampPad.position.set(0, 0.35, 0);
  hit(stampPad, { hit: 'order' });
  stamp.add(stampPad);

  // pink ink pad beside the stamp
  const inkPadG = new THREE.Group();
  inkPadG.position.set(-0.68, OS.h + 0.03, 0.96);
  inkPadG.rotation.y = 0.18;
  orderG.add(inkPadG);
  const inkPadTop = std({ map: T.inkPad, roughness: 0.66, metalness: 0.05 });
  const inkPadBody = new THREE.Mesh(plateGeo(1.0, 0.84, 0.08, 0.08, 0.02), [inkPadTop, swSideMat]);
  inkPadBody.castShadow = true;
  inkPadBody.receiveShadow = true;
  hit(inkPadBody, { hit: 'order' });
  inkPadG.add(inkPadBody);

  const orderPad = new THREE.Mesh(new THREE.BoxGeometry(OS.w + 0.1, 0.3, OS.d + 0.1), padMat);
  orderPad.position.set(0, OS.h + 0.12, 0);
  hit(orderPad, { hit: 'order' });
  orderG.add(orderPad);

  /* ------------------------------------------------------- ambient dressing */

  // ink test strip
  const stripMat = std({ map: T.swatchStrip, roughness: 0.86, metalness: 0 });
  const stripGeo = new THREE.PlaneGeometry(1.9, 0.475);
  stripGeo.rotateX(-Math.PI / 2);
  const strip = new THREE.Mesh(stripGeo, stripMat);
  strip.position.set(-3.86, 0.034, 3.18);
  strip.rotation.y = 0.24;
  strip.receiveShadow = true;
  root.add(strip);

  // ink swatch card
  const cardMat = std({ map: T.swatchCard, roughness: 0.84, metalness: 0 });
  const cardGeo = new THREE.PlaneGeometry(0.96, 1.28);
  cardGeo.rotateX(-Math.PI / 2);
  const card = new THREE.Mesh(cardGeo, cardMat);
  card.position.set(4.02, 0.034, 3.08);
  card.rotation.y = -0.3;
  card.receiveShadow = true;
  root.add(card);

  // sticky note
  const noteMat = std({ map: T.sticky, roughness: 0.86, metalness: 0, emissive: new THREE.Color(0xfff08a), emissiveMap: T.sticky, emissiveIntensity: 0 });
  const noteGeo = new THREE.PlaneGeometry(0.98, 0.98);
  noteGeo.rotateX(-Math.PI / 2);
  const note = new THREE.Mesh(noteGeo, noteMat);
  note.position.set(-4.06, 0.036, -2.14);
  note.rotation.y = 0.13;
  note.receiveShadow = true;
  root.add(note);

  // washi tape roll
  const tapeMat = std({ color: 0x00a95c, roughness: 0.55, metalness: 0.05, emissive: new THREE.Color(0x00a95c), emissiveIntensity: 0 });
  const tape = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.125, 16, 40), tapeMat);
  tape.rotation.x = Math.PI / 2;
  tape.position.set(3.86, 0.125, -2.3);
  tape.castShadow = true;
  root.add(tape);
  const tapeCore = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.22, 28), std({ color: 0xe4e7e6, roughness: 0.8 }));
  tapeCore.position.set(3.86, 0.125, -2.3);
  root.add(tapeCore);

  // pencil
  const pencilG = new THREE.Group();
  pencilG.position.set(3.66, 0.065, 3.72);
  pencilG.rotation.y = 0.55;
  root.add(pencilG);
  const pencilBody = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 1.72, 6), std({ color: 0xffe800, roughness: 0.5, metalness: 0.1 }));
  pencilBody.rotation.z = Math.PI / 2;
  pencilBody.castShadow = true;
  pencilG.add(pencilBody);
  const pencilTip = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.18, 6), std({ color: 0xe9eceb, roughness: 0.7 }));
  pencilTip.rotation.z = -Math.PI / 2;
  pencilTip.position.x = 0.95;
  pencilG.add(pencilTip);
  const pencilLead = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.06, 6), std({ color: 0x21252c, roughness: 0.5 }));
  pencilLead.rotation.z = -Math.PI / 2;
  pencilLead.position.x = 1.05;
  pencilG.add(pencilLead);
  const pencilEraser = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.14, 16), std({ color: 0xff48b0, roughness: 0.6 }));
  pencilEraser.rotation.z = Math.PI / 2;
  pencilEraser.position.x = -0.93;
  pencilG.add(pencilEraser);

  /* ------------------------------------------------------------------ lights */

  const hemi = new THREE.HemisphereLight(0xf1f4f6, 0x1c2026, 0.7);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xf6f8fa, 1.3);
  key.position.set(6.5, 15, -5.5);
  key.target.position.set(0.2, 0, 0.3);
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

  const fill = new THREE.DirectionalLight(0xc9d6e2, 0.36);
  fill.position.set(-9, 8, 9);
  scene.add(fill);

  const glowLight = new THREE.PointLight(0xffffff, 5, 28, 2);
  glowLight.position.set(L.lightbox.x, 2.1, L.lightbox.z + 0.1);
  scene.add(glowLight);

  const neonGlow = new THREE.PointLight(0xff48b0, 0, 30, 2);
  neonGlow.position.set(L.lightbox.x - 0.4, 2.4, L.lightbox.z + 0.2);
  scene.add(neonGlow);

  return {
    scene,
    root,
    hitMeshes,
    lights: { hemi, key, fill, glowLight, neonGlow },
    deskMat,
    matTopMat,
    spillMat,
    g: {
      matMesh,
      lightbox: {
        group: lightbox, topMat: lbTopMat, sideMat: lbSideMat, labelMat: lbLabelMat, ledMat: lbLedMat,
        spillMat, spillMesh: spill, haloMat, printPivot, dayMat, neonMat, dayTex, neonTex, dayCanvas, neonCanvas,
        sweepMat, sweepMesh,
        stackTopMat, stackMat, underMats, tabs,
      },
      drums: drumGroups,
      inkSwitch: { group: inkSwitch, knob, knobTopMat, ringMat, topMat: swTopMat },
      press: { group: press, rollerMat, jarBandMat, bottleSideMat },
      zine: { group: zineG, coverPivot, spreadAnchor, coverMat, insideMat: coverInsideMat, pagesMat: pagesTopMat, spineMat: zineSpine.material, tabMat: zTabMat },
      rack: { group: rackG, lipTrimMat, lipTrim },
      order: { group: orderG, slipMat, stampTopMat, stampRubberMat, inkPadTop, padBody },
      ambient: { stripMat, cardMat, noteMat, tapeMat },
    },
  };
}

void rng;
void INK;
void UP;
