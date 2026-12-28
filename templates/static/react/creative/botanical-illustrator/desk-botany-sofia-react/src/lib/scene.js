// Builds the whole herbarium desk out of procedural textures: moss-slate felt desk, slatted
// oak plant press (+ wingnuts, threaded rods, six mounted specimen sheets), greenhouse sun-lamp
// (+ sunbeam spot), wooden seed-jar tray with brass magnifier, linen field notebook that opens
// flat, etched brass herbarium tag with pencil, and a small mounting-paper stack.
import * as THREE from 'three';
import { LAYOUT, PALETTE, PRESS, NOTEBOOK, TRAY, propsLayout } from './layout.js';
import { SPECIMENS } from '../data/profile.js';
import { makeCanvas, toTexture, downscale } from './canvas.js';
import { makeDeskTexture } from './texDesk.js';
import { makeSheet } from './texSpecimens.js';
import * as Props from './texProps.js';
import { makeShade, makeRoundedPlate, makeLeafGeometry } from './geometry.js';

const UP = new THREE.Vector3(0, 1, 0);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

function rod(a, b, rA, rB, mat, radial = 12) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const g = new THREE.CylinderGeometry(rB, rA, len, radial);
  const m = new THREE.Mesh(g, mat);
  m.position.copy(a).addScaledVector(dir, 0.5);
  m.quaternion.setFromUnitVectors(UP, dir.normalize());
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function box(w, h, d, mat) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function makeWingnut(mat, rodMat) {
  const g = new THREE.Group();
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.1, 18), mat);
  hub.position.y = 0.03;
  hub.castShadow = true;
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 10), mat);
  cap.position.y = 0.08;
  cap.scale.y = 0.55;
  const thread = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.07, 12), rodMat);
  thread.position.y = -0.05;
  g.add(hub, cap, thread);
  for (const s of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), mat);
    wing.scale.set(0.2, 0.042, 0.088);
    wing.position.set(s * 0.185, 0.045, 0);
    wing.rotation.z = s * 0.38;
    wing.castShadow = true;
    g.add(wing);
  }
  return g;
}

export async function buildScene() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#10150f');
  scene.fog = null;

  const hitMeshes = [];
  const hits = { press: [], sunlamp: [], jars: [], notebook: [], tag: [] };
  const tag = (obj, kind) => {
    obj.traverse((o) => {
      if (o.isMesh) {
        o.userData.hit = kind;
        hitMeshes.push(o);
        hits[kind].push(o);
      }
    });
    return obj;
  };

  /* ------------------------------------------------------------ textures */
  const deskTex = toTexture(downscale(makeDeskTexture(), 0.92), { anisotropy: 8 });

  const sheetTex = SPECIMEN_INDICES().map((i) => toTexture(downscale(makeSheet(i), 0.74), { anisotropy: 8 }));
  const oakTex = toTexture(Props.makeOakTex(), { repeat: true, anisotropy: 4 });
  const plaqueTex = toTexture(downscale(Props.makePressPlaque(), 0.9), { anisotropy: 4 });
  const jarLabelTex = [0, 1, 2, 3].map((i) => toTexture(Props.makeJarLabel(i), { anisotropy: 4 }));
  const seedTex = toTexture(Props.makeSeedTex(), { repeat: true, anisotropy: 2 });
  const coverTex = toTexture(downscale(Props.makeNotebookCover(), 0.85), { anisotropy: 8 });
  const insideTex = toTexture(downscale(Props.makeNotebookInside(), 0.85), { anisotropy: 8 });
  insideTex.center.set(0.5, 0.5);
  insideTex.rotation = Math.PI;
  const pageTex = {
    method: toTexture(downscale(Props.makeNotebookPage('method'), 0.8), { anisotropy: 8 }),
    plates: toTexture(downscale(Props.makeNotebookPage('plates'), 0.8), { anisotropy: 8 }),
    publications: toTexture(downscale(Props.makeNotebookPage('publications'), 0.8), { anisotropy: 8 }),
  };
  const brassTagTex = toTexture(downscale(Props.makeBrassTag(), 0.78), { anisotropy: 8 });
  const smallTagTex = toTexture(Props.makeSmallTag(), { anisotropy: 4 });
  const paperSheetTex = toTexture(downscale(Props.makePaperSheetTop(), 0.8), { anisotropy: 4 });
  const lensTex = toTexture(Props.makeLensTex(), { anisotropy: 4 });
  const lensFieldTex = [0, 1, 2, 3].map((i) => toTexture(Props.makeMagnifiedLabel(i), { anisotropy: 4 }));

  /* ----------------------------------------------------------- materials */
  const M = {
    desk: new THREE.MeshStandardMaterial({ map: deskTex, roughness: 0.93, metalness: 0.0 }),
    oak: new THREE.MeshStandardMaterial({ color: '#e8c79d', map: oakTex, roughness: 0.72, metalness: 0.02 }),
    oakLid: new THREE.MeshStandardMaterial({ color: '#f2d5ad', map: oakTex, roughness: 0.66, metalness: 0.02 }),
    oakDark: new THREE.MeshStandardMaterial({ color: '#a88762', map: oakTex, roughness: 0.78, metalness: 0.02 }),
    oakInner: new THREE.MeshStandardMaterial({ color: '#d9b98e', map: oakTex, roughness: 0.78, metalness: 0.02 }),
    baize: new THREE.MeshStandardMaterial({ color: '#3d4b3f', roughness: 0.96, metalness: 0.0 }),
    brass: new THREE.MeshStandardMaterial({ color: '#c2a25f', roughness: 0.34, metalness: 0.82 }),
    brassSoft: new THREE.MeshStandardMaterial({ color: '#b3944f', roughness: 0.48, metalness: 0.68 }),
    steel: new THREE.MeshStandardMaterial({ color: '#9aa39a', roughness: 0.36, metalness: 0.85 }),
    parchment: new THREE.MeshStandardMaterial({ color: '#e6ece7', roughness: 0.92, metalness: 0 }),
    parchmentSide: new THREE.MeshStandardMaterial({ color: '#d9e2da', roughness: 0.92 }),
    leather: new THREE.MeshStandardMaterial({ color: '#4a3524', roughness: 0.78, metalness: 0.04 }),
    cork: new THREE.MeshStandardMaterial({ color: '#b9905c', roughness: 0.92 }),
    linen: new THREE.MeshStandardMaterial({ color: '#6a8a6e', roughness: 0.94 }),
    linenEdge: new THREE.MeshStandardMaterial({ color: '#5b7a60', roughness: 0.94 }),
    enamel: new THREE.MeshStandardMaterial({ color: '#3f5a45', roughness: 0.42, metalness: 0.3 }),
    graphite: new THREE.MeshStandardMaterial({ color: '#2b302c', roughness: 0.6 }),
    eraser: new THREE.MeshStandardMaterial({ color: '#d8c2b0', roughness: 0.92 }),
    pencilWood: new THREE.MeshStandardMaterial({ color: '#e3c9a0', roughness: 0.86 }),
    pencilBody: new THREE.MeshStandardMaterial({ color: '#6f8f72', roughness: 0.52, metalness: 0.04 }),
    pencilBody2: new THREE.MeshStandardMaterial({ color: '#c87d28', roughness: 0.52, metalness: 0.04 }),
    glassAmber: new THREE.MeshStandardMaterial({ color: '#c87d28', roughness: 0.12, metalness: 0.06, transparent: true, opacity: 0.58, side: THREE.DoubleSide, depthWrite: false }),
    glassClear: new THREE.MeshStandardMaterial({ color: '#cfe0d4', roughness: 0.08, metalness: 0.05, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false }),
    jarBaseAmber: new THREE.MeshStandardMaterial({ color: '#9a5d1e', roughness: 0.3, metalness: 0.1 }),
    jarBaseClear: new THREE.MeshStandardMaterial({ color: '#8ba394', roughness: 0.22, metalness: 0.12 }),
  };

  /* ------------------------------------------------------------- the desk */
  const desk = new THREE.Mesh(new THREE.PlaneGeometry(22.4, 14.9), M.desk);
  desk.rotation.x = -Math.PI / 2;
  desk.receiveShadow = true;
  scene.add(desk);

  /* ------------------------------------------------- mounting-paper stack */
  const paperStack = new THREE.Group();
  {
    const n = 4;
    for (let i = 0; i < n; i += 1) {
      const p = box(1.62, 0.018, 2.12, i === n - 1 ? new THREE.MeshStandardMaterial({ map: paperSheetTex, roughness: 0.9 }) : M.parchment);
      p.position.set(0.012 * i, 0.012 + i * 0.018, -0.01 * i);
      p.rotation.y = 0.015 * i;
      paperStack.add(p);
    }
  }
  paperStack.position.set(LAYOUT.paperStack.x, 0.004, LAYOUT.paperStack.z);
  paperStack.rotation.y = LAYOUT.paperStack.rotY;
  scene.add(paperStack);

  /* ------------------------------------------------------------- pencils */
  const makePencil = (bodyMat) => {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 1.34, 6), bodyMat);
    body.rotation.z = Math.PI / 2;
    body.position.x = -0.08;
    body.castShadow = true;
    body.receiveShadow = true;
    const ferrule = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.12, 16), M.brass);
    ferrule.rotation.z = Math.PI / 2;
    ferrule.position.x = 0.65;
    ferrule.castShadow = true;
    const eraser = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.13, 16), M.eraser);
    eraser.rotation.z = Math.PI / 2;
    eraser.position.x = 0.77;
    const wood = new THREE.Mesh(new THREE.ConeGeometry(0.058, 0.2, 16), M.pencilWood);
    wood.rotation.z = -Math.PI / 2;
    wood.position.x = -0.85;
    const lead = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.08, 12), M.graphite);
    lead.rotation.z = -Math.PI / 2;
    lead.position.x = -0.99;
    g.add(body, ferrule, eraser, wood, lead);
    return g;
  };
  const pencil = makePencil(M.pencilBody);
  const pencil2 = makePencil(M.pencilBody2);
  pencil2.scale.setScalar(0.82);
  pencil2.position.set(0.2, -0.28, 0.7);
  pencil2.rotation.y = 0.35;
  pencil.add(pencil2);
  scene.add(pencil);

  /* -------------------------------------------------------- greenhouse sun-lamp */
  const sunlampGroup = new THREE.Group();
  const sunShade = new THREE.Group();
  const globeMat = new THREE.MeshStandardMaterial({ color: '#ffe2a8', emissive: '#ffb254', emissiveIntensity: 0.2, roughness: 0.32 });
  const sunInnerMat = new THREE.MeshStandardMaterial({ color: '#f4ecd8', emissive: '#ffc56e', emissiveIntensity: 0.06, roughness: 0.55, side: THREE.FrontSide });
  const sunBeamMat = new THREE.MeshBasicMaterial({ color: 0xffb454, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  let sunGlobe;
  {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.58, 0.12, 40), M.oakDark);
    base.position.y = 0.06;
    base.castShadow = true;
    base.receiveShadow = true;
    const baseRing = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.028, 10, 44), M.brass);
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = 0.124;
    const stem = rod(V3(0, 0.1, 0), V3(0, 0.52, 0), 0.085, 0.062, M.brass);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.09, 16), M.brassSoft);
    collar.position.y = 0.5;
    // gooseneck arm
    const curve = new THREE.CatmullRomCurve3([
      V3(0, 0.5, 0), V3(0.02, 0.86, 0.05), V3(0.24, 1.32, 0.22), V3(0.66, 1.72, 0.5), V3(1.12, 1.9, 0.82), V3(1.34, 1.9, 0.98),
    ]);
    const neck = new THREE.Mesh(new THREE.TubeGeometry(curve, 44, 0.056, 10, false), M.brass);
    neck.castShadow = true;
    const knuckle = new THREE.Mesh(new THREE.SphereGeometry(0.11, 18, 12), M.brassSoft);
    knuckle.position.set(1.34, 1.9, 0.98);
    const spring = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.022, 8, 22, Math.PI * 1.5), M.brass);
    spring.position.set(0.1, 0.86, 0.1);
    spring.rotation.set(0.4, 0.2, 0.6);
    sunlampGroup.add(base, baseRing, stem, collar, neck, knuckle, spring);

    // shade at the end of the neck, aimed at the press
    const S = V3(1.34, 1.86, 0.98);
    const aim = V3(LAYOUT.press.x - LAYOUT.sunlamp.x, 0, LAYOUT.press.z - LAYOUT.sunlamp.z);
    aim.applyAxisAngle(UP, -LAYOUT.sunlamp.rotY);
    const dir = aim.clone().normalize();
    const SH = 0.5;
    const outer = new THREE.Mesh(makeShade(0.16, 0.56, SH, 40), M.enamel);

    const innerMat = sunInnerMat;
    const inner = new THREE.Mesh(makeShade(0.16, 0.54, SH, 40), innerMat);
    inner.scale.setScalar(0.965);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.555, 0.024, 10, 44), M.brass);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.01;
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.17, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.enamel);
    cap.position.y = SH - 0.004;
    sunGlobe = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16), globeMat);
    sunGlobe.position.y = SH * 0.5;
    sunGlobe.userData.globe = true;
    // faint warm halo inside the shade
    const beam = new THREE.Mesh(new THREE.ConeGeometry(1.55, 1.5, 32, 1, true), sunBeamMat);
    beam.position.y = -0.72;
    beam.renderOrder = 3;
    sunShade.add(outer, inner, rim, cap, sunGlobe);
    sunShade.position.copy(S);
    sunShade.quaternion.setFromUnitVectors(V3(0, -1, 0), dir);
    sunShade.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    sunlampGroup.add(sunShade);
    sunlampGroup.position.set(LAYOUT.sunlamp.x, 0.004, LAYOUT.sunlamp.z);
    sunlampGroup.rotation.y = LAYOUT.sunlamp.rotY;
    tag(sunlampGroup, 'sunlamp');
    scene.add(sunlampGroup);
  }
  // the long golden sunbeam cone from the lamp toward the press (world space)
  let sunBeamBig = null;
  {
    sunlampGroup.updateWorldMatrix(true, true);
    const gpos = new THREE.Vector3();
    sunGlobe.getWorldPosition(gpos);
    const target = new THREE.Vector3(LAYOUT.press.x, 0.1, LAYOUT.press.z);
    const dir = target.clone().sub(gpos);
    const len = dir.length();
    dir.normalize();
    const beam = new THREE.Mesh(new THREE.ConeGeometry(2.1, len * 0.94, 40, 1, true), sunBeamMat);
    beam.position.copy(gpos).addScaledVector(dir, len * 0.47);
    beam.quaternion.setFromUnitVectors(V3(0, -1, 0), dir);
    beam.renderOrder = 4;
    beam.visible = false;
    scene.add(beam);
    sunBeamBig = beam;
  }

  /* -------------------------------------------------------------- plant press */
  const pressRoot = new THREE.Group();
  const W = PRESS.w;
  const D = PRESS.d;
  const rail = PRESS.rail;

  // base frame + slats
  {
    // bottom slats
    for (let i = 0; i < 5; i += 1) {
      const s = box(W - 0.1, 0.07, 0.5, M.oakDark);
      s.position.set(0, 0.035, -D / 2 + 0.45 + i * ((D - 0.9) / 4));
      pressRoot.add(s);
    }
    const bed = box(W - 0.14, 0.09, D - 0.14, M.oak);
    bed.position.set(0, 0.115, 0);
    pressRoot.add(bed);
    // baize bed mat
    const mat = box(PRESS.bedW, 0.03, PRESS.bedD, M.baize);
    mat.position.set(0, PRESS.bedY - 0.015, 0);
    pressRoot.add(mat);
    // rails
    const railH = PRESS.railH;
    const railY = 0.2 + railH / 2;
    for (const s of [-1, 1]) {
      const side = box(rail, railH, D, M.oak);
      side.position.set(s * (W / 2 - rail / 2), railY, 0);
      pressRoot.add(side);
      const end = box(W - rail * 2 + 0.02, railH, rail, M.oak);
      end.position.set(0, railY, s * (D / 2 - rail / 2));
      pressRoot.add(end);
    }
    // brass corner straps on the frame
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const p1 = box(0.5, 0.03, 0.085, M.brass);
        p1.position.set(sx * (W / 2 - 0.27), 0.2 + railH + 0.012, sz * (D / 2 - rail / 2));
        const p2 = box(0.085, 0.03, 0.5, M.brass);
        p2.position.set(sx * (W / 2 - rail / 2), 0.2 + railH + 0.012, sz * (D / 2 - 0.27));
        pressRoot.add(p1, p2);
        // threaded rod
        const rodM = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.74, 12), M.steel);
        rodM.position.set(sx * PRESS.rodInsetX, 0.56, sz * PRESS.rodInsetZ);
        rodM.castShadow = true;
        rodM.receiveShadow = true;
        const washer = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.022, 18), M.brassSoft);
        washer.position.set(sx * PRESS.rodInsetX, PRESS.nutRestY - 0.056, sz * PRESS.rodInsetZ);
        pressRoot.add(rodM, washer);
      }
    }
  }

  // six mounted specimen sheets inside the bed
  const sheetGroups = [];
  {
    for (let i = 0; i < 6; i += 1) {
      const g = new THREE.Group();
      const backing = box(PRESS.sheetW + 0.04, 0.014, PRESS.sheetD + 0.04, M.parchmentSide);
      backing.position.y = 0.007;
      backing.castShadow = false;
      const mat = new THREE.MeshStandardMaterial({ map: sheetTex[i], roughness: 0.9, metalness: 0.0 });
      const sheet = new THREE.Mesh(new THREE.PlaneGeometry(PRESS.sheetW, PRESS.sheetD), mat);
      sheet.rotation.x = -Math.PI / 2;
      sheet.position.y = 0.016;
      sheet.receiveShadow = true;
      g.add(backing, sheet);
      g.position.set(0, PRESS.bedY, 0);
      g.visible = i === 0;
      pressRoot.add(g);
      sheetGroups.push(g);
    }
  }

  // the slatted oak lid, hinged on its rear edge
  const pressLidPivot = new THREE.Group();
  const lid = new THREE.Group();
  const HINGE_Z = -D / 2;
  {
    const lw = W - 0.02;
    const ld = D - 0.02;
    const t = 0.13;
    // perimeter rails
    for (const s of [-1, 1]) {
      const side = box(0.32, t, ld, M.oakLid);
      side.position.set(s * (lw / 2 - 0.17), 0, 0);
      lid.add(side);
      const end = box(lw - 0.66, t, 0.32, M.oakLid);
      end.position.set(0, 0, s * (ld / 2 - 0.17));
      lid.add(end);
    }
    // six slats across the interior
    const innerD = ld - 0.64;
    const gap = 0.17;
    const slatD = (innerD - gap * 5) / 6;
    for (let i = 0; i < 6; i += 1) {
      const s = box(lw - 0.68, 0.11, slatD, M.oakLid);
      s.position.set(0, 0.008, -innerD / 2 + slatD / 2 + i * (slatD + gap));
      lid.add(s);
    }
    // inner cross battens
    for (const zz of [-1.25, 0, 1.25]) {
      const b = box(lw - 0.72, 0.05, 0.16, M.oakInner);
      b.position.set(0, -0.075, zz);
      lid.add(b);
    }
    // brass corner plates on top
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const plate = new THREE.Mesh(makeRoundedPlate(0.52, 0.52, 0.08, 0.018), M.brass);
        plate.position.set(sx * (lw / 2 - 0.29), t / 2 - 0.0, sz * (ld / 2 - 0.29));
        plate.castShadow = true;
        lid.add(plate);
      }
    }
    // etched brass plaque at the centre of the lid
    const plaque = new THREE.Mesh(
      new THREE.BoxGeometry(1.92, 0.03, 0.6),
      [M.brassSoft, M.brassSoft, new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.36, metalness: 0.72 }), M.brassSoft, M.brassSoft, M.brassSoft]
    );
    plaque.position.set(0, t / 2 + 0.012, 0.0);
    plaque.castShadow = true;
    lid.add(plaque);
    // leather lifting tab at the front edge
    const tab = box(0.86, 0.045, 0.16, M.leather);
    tab.position.set(0, t / 2 + 0.03, ld / 2 - 0.36);
    const buckle = box(0.16, 0.06, 0.2, M.brass);
    buckle.position.set(0, t / 2 + 0.032, ld / 2 - 0.36);
    lid.add(tab, buckle);
    pressLidPivot.add(lid); // lid centred on the pivot; the stage lifts it and sets it aside
    pressLidPivot.position.set(0, PRESS.lidY, 0);
    pressRoot.add(pressLidPivot);
  }

  // four brass wingnuts on the threaded rods
  const nuts = [];
  {
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const n = makeWingnut(M.brass, M.steel);
        n.position.set(sx * PRESS.rodInsetX, PRESS.nutRestY, sz * PRESS.rodInsetZ);
        n.rotation.y = 0.5 + sx * 0.2 + sz * 0.12;
        pressRoot.add(n);
        nuts.push(n);
      }
    }
  }
  pressRoot.position.set(LAYOUT.press.x, 0.004, LAYOUT.press.z);
  tag(pressRoot, 'press');
  scene.add(pressRoot);

  /* ---------------------------------------------------- seed jars & magnifier */
  const jarGroup = new THREE.Group();
  let magnifier;
  {
    const tw = TRAY.w;
    const td = TRAY.d;
    const trayBase = box(tw, 0.09, td, M.oakDark);
    trayBase.position.y = 0.045;
    const trayFloor = box(tw - 0.2, 0.03, td - 0.2, M.parchmentSide);
    trayFloor.position.y = 0.104;
    trayFloor.material = new THREE.MeshStandardMaterial({ color: '#4c5a4c', roughness: 0.95 });
    jarGroup.add(trayBase, trayFloor);
    // rim
    for (const s of [-1, 1]) {
      const r1 = box(tw, 0.14, 0.09, M.oakDark);
      r1.position.set(0, 0.11, s * (td / 2 - 0.045));
      const r2 = box(0.09, 0.14, td, M.oakDark);
      r2.position.set(s * (tw / 2 - 0.045), 0.11, 0);
      jarGroup.add(r1, r2);
    }
    // jars
    TRAY.jars.forEach((j, i) => {
      const jg = new THREE.Group();
      const glassMat = j.kind === 'amber' ? M.glassAmber : M.glassClear;
      const baseMat = j.kind === 'amber' ? M.jarBaseAmber : M.jarBaseClear;
      const bodyH = j.h;
      const body = new THREE.Mesh(new THREE.CylinderGeometry(j.r, j.r, bodyH, 30, 1, true), glassMat);
      body.position.y = bodyH / 2 + 0.02;
      body.renderOrder = 2;
      const bottom = new THREE.Mesh(new THREE.CylinderGeometry(j.r * 0.98, j.r * 0.98, 0.05, 30), baseMat);
      bottom.position.y = 0.045;
      bottom.castShadow = true;
      bottom.receiveShadow = true;
      // shoulder ring
      const shoulder = new THREE.Mesh(new THREE.TorusGeometry(j.r - 0.01, 0.03, 8, 30), glassMat);
      shoulder.rotation.x = Math.PI / 2;
      shoulder.position.y = 0.02 + bodyH;
      // seeds inside: a low fill cylinder + top disc
      const fillH = 0.2 + (i % 2) * 0.08;
      const seedMat = new THREE.MeshStandardMaterial({ map: seedTex, color: i === 0 ? '#b98a4a' : i === 1 ? '#7c8a72' : i === 2 ? '#d8b56a' : '#6a7a5e', roughness: 0.85 });
      seedMat.map = seedTex;
      const fill = new THREE.Mesh(new THREE.CylinderGeometry(j.r - 0.045, j.r - 0.045, fillH, 24), seedMat);
      fill.position.y = 0.07 + fillH / 2;
      // cork
      const cork = new THREE.Mesh(new THREE.CylinderGeometry(j.r - 0.06, j.r - 0.03, 0.17, 24), M.cork);
      cork.position.y = bodyH + 0.095;
      cork.castShadow = true;
      // round label on the cork
      const lab = new THREE.Mesh(new THREE.CircleGeometry(j.r - 0.075, 36), new THREE.MeshStandardMaterial({ map: jarLabelTex[i], roughness: 0.86, transparent: true }));
      lab.rotation.x = -Math.PI / 2;
      lab.position.y = bodyH + 0.186;
      lab.receiveShadow = true;
      // tiny rim highlight
      const corkRim = new THREE.Mesh(new THREE.TorusGeometry(j.r - 0.055, 0.018, 8, 26), M.cork);
      corkRim.rotation.x = Math.PI / 2;
      corkRim.position.y = bodyH + 0.17;
      jg.add(body, bottom, shoulder, fill, cork, lab, corkRim);
      jg.position.set(j.x, 0.12, j.z);
      jarGroup.add(jg);
    });
    // a few loose seeds on the tray
    const seedGeo = new THREE.SphereGeometry(1, 8, 6);
    const loose = [];
    for (let i = 0; i < 9; i += 1) {
      const m = new THREE.Mesh(seedGeo, new THREE.MeshStandardMaterial({ color: i % 2 ? '#b48a4a' : '#7a6642', roughness: 0.85 }));
      m.scale.set(0.045, 0.022, 0.032);
      m.position.set(-0.9 + ((i * 37) % 17) * 0.1, 0.128, -0.4 + ((i * 53) % 13) * 0.06);
      m.rotation.y = i * 1.3;
      loose.push(m);
    }
    jarGroup.add(...loose);
    // two folded seed packets lying in the front of the tray
    const pkt1 = box(0.56, 0.05, 0.78, M.parchment);
    pkt1.position.set(-0.52, 0.145, 1.0);
    pkt1.rotation.y = 0.22;
    const pkt1Band = box(0.58, 0.012, 0.16, M.linen);
    pkt1Band.position.set(0, 0.032, -0.12);
    pkt1.add(pkt1Band);
    const pkt2 = box(0.52, 0.05, 0.72, M.parchment);
    pkt2.position.set(0.12, 0.15, 1.14);
    pkt2.rotation.y = -0.16;
    const pkt2Band = box(0.54, 0.012, 0.15, new THREE.MeshStandardMaterial({ color: '#c87d28', roughness: 0.7 }));
    pkt2Band.position.set(0, 0.032, -0.1);
    pkt2.add(pkt2Band);
    jarGroup.add(pkt1, pkt2);

    magnifier = new THREE.Group();
    {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.05, 14, 48), M.brass);
      ring.rotation.x = Math.PI / 2;
      ring.castShadow = true;
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.022, 10, 48), M.brassSoft);
      ring2.rotation.x = Math.PI / 2;
      ring2.position.y = -0.012;
      const lensMat = new THREE.MeshStandardMaterial({
        map: lensTex, transparent: true, roughness: 0.06, metalness: 0.1, depthWrite: false, side: THREE.DoubleSide,
      });
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.56, 44), lensMat);
      lens.userData.lens = true;
      lens.rotation.x = -Math.PI / 2;
      lens.position.y = 0.005;
      lens.renderOrder = 5;
      const socket = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.2, 16), M.brass);
      socket.rotation.z = Math.PI / 2;
      socket.position.set(0.68, 0, 0);
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.085, 0.92, 16), M.oakDark);
      handle.rotation.z = Math.PI / 2;
      handle.position.set(1.2, 0, 0);
      handle.castShadow = true;
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.095, 16, 12), M.brass);
      knob.position.set(1.68, 0, 0);
      magnifier.add(ring, ring2, lens, socket, handle, knob);
      magnifier.userData.ring = ring;
      magnifier.userData.lens = lens;
    }
  }
  jarGroup.position.set(LAYOUT.jars.x, 0.004, LAYOUT.jars.z);
  jarGroup.rotation.y = LAYOUT.jars.rotY;
  tag(jarGroup, 'jars');
  scene.add(jarGroup);
  scene.add(magnifier);

  /* ------------------------------------------------------- linen field notebook */
  const notebookGroup = new THREE.Group();
  let coverPivot;
  let pageMat;
  {
    const nb = NOTEBOOK;
    const back = box(nb.w + 0.06, 0.045, nb.d + 0.06, M.linenEdge);
    back.position.y = 0.024;
    const pages = box(nb.w - 0.12, nb.pagesT, nb.d - 0.1, M.parchment);
    pages.position.y = 0.046 + nb.pagesT / 2;
    // page-edge striping on the sides (subtle)
    const edgeL = box(0.012, nb.pagesT - 0.02, nb.d - 0.14, M.parchmentSide);
    edgeL.position.set(-(nb.w - 0.12) / 2 - 0.004, 0.046 + nb.pagesT / 2, 0);
    pageMat = new THREE.MeshStandardMaterial({ map: pageTex.method, roughness: 0.93, metalness: 0 });
    const pagePlane = new THREE.Mesh(new THREE.PlaneGeometry(nb.w - 0.14, nb.d - 0.12), pageMat);
    pagePlane.rotation.x = -Math.PI / 2;
    pagePlane.position.y = 0.046 + nb.pagesT + 0.003;
    pagePlane.receiveShadow = true;
    notebookGroup.add(back, pages, edgeL, pagePlane);

    // cover pivoting on the spine (left edge)
    coverPivot = new THREE.Group();
    coverPivot.position.set(-(nb.w + 0.06) / 2, nb.coverPivotY, 0);
    const cover = new THREE.Mesh(
      new THREE.BoxGeometry(nb.w + 0.06, nb.coverT, nb.d + 0.06),
      [M.linenEdge, M.linenEdge, new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.92 }), new THREE.MeshStandardMaterial({ map: insideTex, roughness: 0.92 }), M.linenEdge, M.linenEdge]
    );
    cover.position.set((nb.w + 0.06) / 2, 0, 0);
    cover.castShadow = true;
    cover.receiveShadow = true;
    // elastic strap on the cover
    const strap = box(0.13, 0.012, nb.d + 0.08, M.leather);
    strap.position.set((nb.w + 0.06) / 2 + 0.78, nb.coverT / 2 + 0.008, 0);
    // spine hinge
    const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, nb.d + 0.04, 12), M.linenEdge);
    hinge.rotation.x = Math.PI / 2;
    hinge.position.set(0.0, -nb.coverPivotY + 0.06, 0);
    coverPivot.add(cover, strap, hinge);
    notebookGroup.add(coverPivot);
    // ribbon bookmark
    const ribbon = new THREE.Mesh(new THREE.PlaneGeometry(0.085, 3.3), new THREE.MeshStandardMaterial({ color: '#c87d28', roughness: 0.8, side: THREE.DoubleSide }));
    ribbon.rotation.x = -Math.PI / 2;
    ribbon.rotation.z = 0.0;
    ribbon.position.set(-0.1, 0.046 + nb.pagesT + 0.006, 0.35);
    ribbon.visible = true;
    notebookGroup.add(ribbon);
    void ribbon;
  }
  notebookGroup.position.set(LAYOUT.notebook.x, 0.004, LAYOUT.notebook.z);
  notebookGroup.rotation.y = LAYOUT.notebook.rotY;
  tag(notebookGroup, 'notebook');
  scene.add(notebookGroup);

  /* ------------------------------------------------- brass herbarium tag & pencil */
  const tagGroup = new THREE.Group();
  {
    const plate = new THREE.Mesh(makeRoundedPlate(2.46, 1.66, 0.17, 0.05), new THREE.MeshStandardMaterial({ map: brassTagTex, roughness: 0.36, metalness: 0.72 }));
    plate.castShadow = true;
    plate.receiveShadow = true;
    // eyelet at the left end
    const eyelet = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.032, 10, 26), M.brass);
    eyelet.position.set(-1.33, 0.06, 0.0);
    eyelet.rotation.x = Math.PI / 2;
    // waxed cord to the small paper tag
    const cordCurve = new THREE.CatmullRomCurve3([
      V3(-1.42, 0.05, 0), V3(-1.68, 0.05, 0.15), V3(-1.88, 0.04, 0.27), V3(-1.98, 0.04, 0.3),
    ]);
    const cord = new THREE.Mesh(new THREE.TubeGeometry(cordCurve, 18, 0.022, 6, false), M.leather);
    cord.castShadow = true;
    // small paper tag
    const small = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.58), new THREE.MeshStandardMaterial({ map: smallTagTex, roughness: 0.9, side: THREE.DoubleSide }));
    small.rotation.x = -Math.PI / 2;
    small.rotation.z = 0.16;
    small.position.set(-2.04, 0.02, 0.32);
    small.receiveShadow = true;
    tagGroup.add(plate, eyelet, cord, small);
    // tiny leaf sprig pressed beside the tag? keep it clean
  }
  // leaf-veined pressed sprig near the pencil
  {
    const sprig = new THREE.Group();
    const stem = rod(V3(0, 0.02, 0), V3(1.1, 0.02, 0.35), 0.02, 0.012, M.pencilWood, 6);
    sprig.add(stem);
    for (let i = 0; i < 4; i += 1) {
      const lf = new THREE.Mesh(makeLeafGeometry(0.36, 0.11), new THREE.MeshStandardMaterial({ color: i % 2 ? '#7d8f62' : '#8ea072', roughness: 0.9, side: THREE.DoubleSide }));
      lf.position.set(0.16 + i * 0.23, 0.026 + i * 0.002, 0.05 + i * 0.07);
      lf.rotation.y = (i % 2 ? 1 : -1) * 0.75;
      lf.rotation.x = -Math.PI / 2 + 0.04;
      sprig.add(lf);
    }
    sprig.position.set(-1.1, 0.0, -1.25);
    tagGroup.add(sprig);
  }
  tagGroup.position.set(LAYOUT.tag.x, 0.006, LAYOUT.tag.z);
  tagGroup.rotation.y = LAYOUT.tag.rotY;
  tag(tagGroup, 'tag');
  scene.add(tagGroup);

  /* --------------------------------------------------------------- lights */
  const hemi = new THREE.HemisphereLight(0xd5e2da, 0x2c382f, 1.22);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xf1f6f1, 2.15);
  key.position.set(-7.5, 13.5, 7.0);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.left = -11.5;
  key.shadow.camera.right = 11.5;
  key.shadow.camera.top = 9.5;
  key.shadow.camera.bottom = -9.5;
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 42;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.03;
  key.shadow.radius = 3;
  scene.add(key);
  scene.add(key.target);
  key.target.position.set(0, 0, 0);

  const fill = new THREE.DirectionalLight(0xb9d2c4, 0.5);
  fill.position.set(9, 7, 8);
  scene.add(fill);
  scene.add(fill.target);
  fill.target.position.set(0, 0, 0);

  const rim = new THREE.DirectionalLight(0xe4ecd9, 0.26);
  rim.position.set(0.5, 5, -11);
  scene.add(rim);
  scene.add(rim.target);
  rim.target.position.set(0, 0, 0);

  // golden sunbeam spotlight (off in overcast daylight)
  const sunSpot = new THREE.SpotLight(0xffb454, 0, 34, 0.72, 0.78, 1.25);
  sunSpot.castShadow = false;
  sunSpot.visible = false;
  scene.add(sunSpot);
  scene.add(sunSpot.target);
  const sunPoint = new THREE.PointLight(0xffbe6a, 0, 8, 1.5);
  scene.add(sunPoint);

  scene.updateMatrixWorld(true);
  const gpos = new THREE.Vector3();
  sunGlobe.getWorldPosition(gpos);
  sunSpot.position.copy(gpos);
  sunSpot.target.position.set(LAYOUT.press.x, 0, LAYOUT.press.z);
  sunSpot.target.updateMatrixWorld();
  sunPoint.position.copy(gpos);

  return {
    scene,
    hitMeshes,
    hits,
    parts: {
      desk,
      paperStack,
      pencil,
      sunlampGroup, sunShade, sunGlobe, globeMat, sunInnerMat, sunBeamMat, sunBeamBig,
      pressRoot, pressLidPivot, lid, nuts, sheetGroups,
      jarGroup, magnifier, lensTex, lensFieldTex,
      notebookGroup, coverPivot, pageMat, pageTex,
      tagGroup,
    },
    lights: { hemi, key, fill, rim, sunSpot, sunPoint },
    hl: (() => {
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.0, 56), new THREE.MeshBasicMaterial({ color: '#c9d8cb', transparent: true, opacity: 0, depthWrite: false }));
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.02;
      ring.renderOrder = 1;
      scene.add(ring);
      return ring;
    })(),
  };
}

function SPECIMEN_INDICES() { return SPECIMENS.map((_, i) => i); }
