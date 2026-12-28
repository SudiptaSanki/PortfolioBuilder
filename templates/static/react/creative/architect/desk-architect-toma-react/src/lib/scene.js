// Builds the whole drafting desk out of procedural textures:
// cutting mat, T-square & set square, swing-arm lamp (+ lamp/day lights), three rolled
// blueprint sheets, folded-site scale model with six massings, vellum stack, brass compass
// & scale rulers, redline contact card + pen.
import * as THREE from 'three';
import { LAYOUT, PALETTE, SHEET, DESK_MAT } from './layout.js';
import { makeCanvas, toTexture, downscale } from './canvas.js';
import { makeMatTexture, DESK_PLANE } from './texMat.js';
import { drawSitePlan, drawSections, drawElevations } from './texDrawings.js';
import * as Misc from './texMisc.js';
import { createRibbon, makeGable, makeHip, makeVault, makeShade, makeSetSquare } from './geometry.js';
import { BLUEPRINTS } from '../data/profile.js';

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

export async function buildScene() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0E1926');
  scene.fog = null;

  const hitMeshes = [];
  const hits = { blueprint: [], model: [], lamp: [], vellum: [], tools: [], card: [] };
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
  const matCanvas = downscale(makeMatTexture(false), 0.86);
  const matTex = toTexture(matCanvas, { anisotropy: 8 });

  const sheetCanvases = [drawSitePlan(), drawSections(), drawElevations()].map((cv) => downscale(cv, 0.8));
  const sheetTex = sheetCanvases.map((cv) => toTexture(cv, { anisotropy: 8 }));
  const rollBackTex = BLUEPRINTS.map((b, i) => toTexture(downscale(Misc.makeRollBack(i, b.title, b.drawing, b.scale), 0.8), { anisotropy: 8 }));

  const vellumTex = toTexture(downscale(Misc.makeVellumSketch(), 0.8), { anisotropy: 8 });
  const cardTex = toTexture(downscale(Misc.makeRedlineCard(), 0.9), { anisotropy: 8 });
  const rulerStripTex = toTexture(Misc.makeScaleRulerStrip(), { anisotropy: 8 });
  const steelRulerTex = toTexture(Misc.makeSteelRuler(), { anisotropy: 8 });
  const plinthTex = toTexture(downscale(Misc.makePlinthTop(), 0.8), { anisotropy: 8 });
  const plaqueTex = toTexture(Misc.makePlaque(), { anisotropy: 8 });
  const siteTex = toTexture(downscale(Misc.makeSiteSheet(), 0.8), { anisotropy: 8 });
  const timberTex = toTexture(Misc.makeTimberTex(), { repeat: true, anisotropy: 4 });
  const foamTex = toTexture(Misc.makeFoamTex(), { repeat: true, anisotropy: 4 });
  const brassTex = toTexture(Misc.makeBrassTex(), { anisotropy: 4 });

  /* ----------------------------------------------------------- materials */
  const M = {
    desk: new THREE.MeshStandardMaterial({ map: matTex, roughness: 0.84, metalness: 0.04 }),
    steel: new THREE.MeshStandardMaterial({ color: '#AEB9C3', roughness: 0.34, metalness: 0.86 }),
    steelDark: new THREE.MeshStandardMaterial({ color: '#2A3947', roughness: 0.42, metalness: 0.66 }),
    brass: new THREE.MeshStandardMaterial({ color: '#D4A84B', map: brassTex, roughness: 0.32, metalness: 0.82 }),
    brassSoft: new THREE.MeshStandardMaterial({ color: '#C79F49', roughness: 0.45, metalness: 0.7 }),
    inkNavy: new THREE.MeshStandardMaterial({ color: '#17304A', roughness: 0.78, metalness: 0.05 }),
    paperCore: new THREE.MeshStandardMaterial({ color: '#1A3550', roughness: 0.86 }),
    foam: new THREE.MeshStandardMaterial({ color: '#F2F4F6', map: foamTex, roughness: 0.94, metalness: 0 }),
    foamWarm: new THREE.MeshStandardMaterial({ color: '#EDEFF1', map: foamTex, roughness: 0.95 }),
    timber: new THREE.MeshStandardMaterial({ color: '#FFF2E2', map: timberTex, roughness: 0.8, metalness: 0 }),
    timberLight: new THREE.MeshStandardMaterial({ color: '#FFFAF4', map: timberTex, roughness: 0.82 }),
    timberDark: new THREE.MeshStandardMaterial({ color: '#A17E58', map: timberTex, roughness: 0.8 }),
    glass: new THREE.MeshStandardMaterial({ color: '#2F567A', roughness: 0.18, metalness: 0.35 }),
    water: new THREE.MeshStandardMaterial({ color: '#3E84AC', roughness: 0.12, metalness: 0.2, transparent: true, opacity: 0.88 }),
    stone: new THREE.MeshStandardMaterial({ color: '#B4B9BC', roughness: 0.88 }),
    stoneDark: new THREE.MeshStandardMaterial({ color: '#6E777D', roughness: 0.85 }),
    foliage: new THREE.MeshStandardMaterial({ color: '#75917A', roughness: 0.9 }),
    trunk: new THREE.MeshStandardMaterial({ color: '#5B4636', roughness: 0.9 }),
    charcoal: new THREE.MeshStandardMaterial({ color: '#1A2837', roughness: 0.5, metalness: 0.3 }),
    vermilion: new THREE.MeshStandardMaterial({ color: '#E04A32', roughness: 0.44, metalness: 0.05 }),
    vellumSheet: new THREE.MeshStandardMaterial({ color: '#F2F3F0', roughness: 0.92, metalness: 0, transparent: true, opacity: 0.52, depthWrite: false, side: THREE.DoubleSide }),
    acrylic: new THREE.MeshStandardMaterial({ color: '#8FC8E8', roughness: 0.12, metalness: 0.05, transparent: true, opacity: 0.4, side: THREE.DoubleSide }),
  };

  /* ------------------------------------------------------------- the desk */
  const desk = new THREE.Mesh(new THREE.PlaneGeometry(DESK_PLANE.w, DESK_PLANE.d), M.desk);
  desk.rotation.x = -Math.PI / 2;
  desk.receiveShadow = true;
  scene.add(desk);

  // the dark drafting table under the blueprint reading stage (z = 40)
  const stageTable = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 22),
    new THREE.MeshStandardMaterial({ map: toTexture(Misc.makeStageTable(), { anisotropy: 4 }), roughness: 0.88, metalness: 0.04 })
  );
  stageTable.rotation.x = -Math.PI / 2;
  stageTable.position.set(0, -0.01, LAYOUT.stage.z);
  stageTable.receiveShadow = true;
  scene.add(stageTable);

  /* ----------------------------------------------------------- T-square */
  const tSquare = new THREE.Group();
  const blade = new THREE.Mesh(new THREE.BoxGeometry(1, 0.05, 0.15), M.steel);
  blade.position.set(0.5, 0, 0);
  blade.castShadow = true;
  blade.receiveShadow = true;
  const bladeTop = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.15), new THREE.MeshStandardMaterial({ map: steelRulerTex, roughness: 0.4, metalness: 0.5 }));
  bladeTop.rotation.x = -Math.PI / 2;
  bladeTop.position.set(0.5, 0.0275, 0);
  bladeTop.receiveShadow = true;
  const tHead = box(0.44, 0.06, 1.36, new THREE.MeshStandardMaterial({ color: '#73828F', roughness: 0.46, metalness: 0.72 }));
  tHead.position.set(0.1, 0.005, 0.42);
  const tHeadCap = box(0.06, 0.07, 1.36, M.brass);
  tHeadCap.position.set(0.33, 0.005, 0.42);
  tSquare.add(blade, bladeTop, tHead, tHeadCap);
  scene.add(tSquare);

  /* --------------------------------------------------------- set square */
  const setSquare = new THREE.Mesh(makeSetSquare(1.55, 0.035), M.acrylic);
  setSquare.position.y = 0.006;
  scene.add(setSquare);

  /* -------------------------------------------------------------- pencil */
  const pencil = new THREE.Group();
  {
    const bodyM = new THREE.MeshStandardMaterial({ color: '#E04A32', roughness: 0.5 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 1.38, 6), bodyM);
    body.rotation.z = Math.PI / 2;
    body.position.x = -0.08;
    body.castShadow = true;
    const ferrule = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.12, 16), M.brass);
    ferrule.rotation.z = Math.PI / 2;
    ferrule.position.x = 0.67;
    const eraser = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.13, 16), new THREE.MeshStandardMaterial({ color: '#D8B7A2', roughness: 0.9 }));
    eraser.rotation.z = Math.PI / 2;
    eraser.position.x = 0.79;
    const wood = new THREE.Mesh(new THREE.ConeGeometry(0.058, 0.2, 16), new THREE.MeshStandardMaterial({ color: '#E3C9A0', roughness: 0.85 }));
    wood.rotation.z = -Math.PI / 2;
    wood.position.x = -0.87;
    const lead = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.075, 12), new THREE.MeshStandardMaterial({ color: '#20242A', roughness: 0.5 }));
    lead.rotation.z = -Math.PI / 2;
    lead.position.x = -1.005;
    pencil.add(body, ferrule, eraser, wood, lead);
  }
  scene.add(pencil);

  /* ---------------------------------------------------- swing-arm lamp */
  const lampGroup = new THREE.Group();
  const lampShade = new THREE.Group();
  const bulbMat = new THREE.MeshStandardMaterial({ color: '#FFF4DF', emissive: '#FFC77A', emissiveIntensity: 0, roughness: 0.35 });
  const shadeInnerMat = new THREE.MeshStandardMaterial({ color: '#F4EFE3', emissive: '#FFBE70', emissiveIntensity: 0, roughness: 0.6, side: THREE.FrontSide });
  const shadeOuterMat = new THREE.MeshStandardMaterial({ color: '#27465F', roughness: 0.42, metalness: 0.35, side: THREE.BackSide });
  let bulbWorld = new THREE.Vector3();
  {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.57, 0.11, 44), M.charcoal);
    base.position.y = 0.055;
    base.castShadow = true; base.receiveShadow = true;
    const baseRing = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.026, 10, 44), M.brass);
    baseRing.rotation.x = Math.PI / 2; baseRing.position.y = 0.115;
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.08, 14), M.brass);
    knob.position.set(0.3, 0.14, 0.26);
    const post = rod(V3(0, 0.11, 0), V3(0, 0.3, 0), 0.075, 0.06, M.steelDark);
    const A = V3(0, 0.3, 0);
    const E = V3(0.58, 1.84, 0.42);
    const Hd = V3(1.98, 2.6, 1.34);
    const arm1 = rod(A, E, 0.05, 0.042, M.brass);
    const arm2 = rod(E, Hd, 0.044, 0.036, M.brass);
    const brace1 = rod(V3(0.14, 0.34, 0.1), V3(0.62, 1.5, 0.36), 0.017, 0.017, M.steelDark);
    const brace2 = rod(V3(0.78, 1.62, 0.5), V3(1.9, 2.36, 1.22), 0.015, 0.015, M.steelDark);
    const j0 = new THREE.Mesh(new THREE.SphereGeometry(0.1, 18, 14), M.steelDark); j0.position.copy(A);
    const j1 = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.2, 18), M.steelDark); j1.position.copy(E); j1.rotation.z = Math.PI / 2;
    const j1c = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.245, 14), M.brass); j1c.position.copy(E); j1c.rotation.z = Math.PI / 2;
    const j2 = new THREE.Mesh(new THREE.SphereGeometry(0.1, 18, 14), M.steelDark); j2.position.copy(Hd);
    lampGroup.add(base, baseRing, knob, post, arm1, arm2, brace1, brace2, j0, j1, j1c, j2);

    // shade: lathe opening downward, aimed at the middle of the desk
    const S = V3(2.3, 2.58, 1.64);
    const aim = V3(1.25, 0, 1.02);
    const dir = new THREE.Vector3().subVectors(aim, S).normalize();
    const neck = rod(Hd, S.clone().addScaledVector(dir, -0.32), 0.05, 0.05, M.steelDark);
    lampGroup.add(neck);
    const SH = 0.52;
    const outer = new THREE.Mesh(makeShade(0.16, 0.54, SH, 40), shadeOuterMat);
    const inner = new THREE.Mesh(makeShade(0.16, 0.52, SH, 40), shadeInnerMat);
    inner.scale.setScalar(0.965);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.535, 0.022, 10, 44), M.brass);
    rim.rotation.x = Math.PI / 2; rim.position.y = 0.01;
    const capMat = new THREE.MeshStandardMaterial({ color: '#27465F', roughness: 0.4, metalness: 0.4 });
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.17, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), capMat);
    cap.position.y = SH - 0.004;
    // soft volumetric beam that shows while the lamp is on
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xffc47c, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const beam = new THREE.Mesh(new THREE.ConeGeometry(2.15, 2.9, 40, 1, true), beamMat);
    beam.position.y = -1.45;
    beam.renderOrder = 4;
    lampShade.add(beam);
    lampGroup.userData.beamMat = beamMat;
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.145, 20, 14), bulbMat);
    bulb.position.y = SH * 0.52;
    bulb.userData.bulb = true;
    lampShade.add(outer, inner, rim, cap, bulb);
    lampShade.position.copy(S);
    lampShade.quaternion.setFromUnitVectors(V3(0, -1, 0), dir);
    lampGroup.add(lampShade);
    bulbWorld = S.clone().addScaledVector(dir, SH * 0.52);
    lampShade.traverse((o) => { if (o.isMesh) { o.castShadow = true; } });
    lampGroup.position.set(LAYOUT.lamp.x, 0, LAYOUT.lamp.z);
    lampGroup.rotation.y = LAYOUT.lamp.rotY;
    tag(lampGroup, 'lamp');
    scene.add(lampGroup);
  }

  /* ------------------------------------------------- rolled blueprints */
  const rollGroups = [];
  const rollCores = [];
  const ribbons = [];
  const rollMats = sheetTex.map((t) => new THREE.MeshStandardMaterial({ map: t, roughness: 0.86, metalness: 0.0, side: THREE.FrontSide }));
  const rollBackMats = rollBackTex.map((t) => new THREE.MeshStandardMaterial({ map: t, roughness: 0.86, metalness: 0.0, side: THREE.BackSide }));
  for (let i = 0; i < 3; i += 1) {
    const grp = new THREE.Group();
    const coreGroup = new THREE.Group();
    const core = new THREE.Mesh(new THREE.CylinderGeometry(SHEET.core - 0.012, SHEET.core - 0.012, SHEET.rollLen, 28), M.paperCore);
    core.rotation.x = Math.PI / 2;
    core.castShadow = true; core.receiveShadow = true;
    const knobA = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.26, 16), M.brass);
    knobA.rotation.x = Math.PI / 2; knobA.position.set(0, 0, SHEET.rollLen / 2 + 0.1);
    const knobB = knobA.clone();
    knobB.position.set(0, 0, -SHEET.rollLen / 2 - 0.1);
    // end caps for the core
    const capMat = new THREE.MeshStandardMaterial({ color: '#E7EAED', roughness: 0.8 });
    const capA = new THREE.Mesh(new THREE.CircleGeometry(SHEET.core - 0.014, 28), capMat);
    capA.position.set(0, 0, SHEET.rollLen / 2 + 0.001);
    const capB = new THREE.Mesh(new THREE.CircleGeometry(SHEET.core - 0.014, 28), capMat);
    capB.rotation.y = Math.PI; capB.position.set(0, 0, -SHEET.rollLen / 2 - 0.001);
    coreGroup.add(core, knobA, knobB, capA, capB);
    coreGroup.position.set(0, SHEET.core + 0.022 + SHEET.spiral, 0);
    rollCores.push(coreGroup);

    const rib = createRibbon({ L: SHEET.L, H: SHEET.H, core: SHEET.core, spiral: SHEET.spiral, lift: 0.022, segX: 140, segZ: 1 });
    const ribMesh = new THREE.Mesh(rib.geo, rollMats[i]);
    ribMesh.castShadow = true;
    ribMesh.receiveShadow = true;
    ribMesh.frustumCulled = false;
    const ribBack = new THREE.Mesh(rib.geo, rollBackMats[i]);
    ribBack.castShadow = true;
    ribBack.receiveShadow = true;
    ribBack.frustumCulled = false;

    grp.add(coreGroup, ribMesh, ribBack);
    grp.position.set(LAYOUT.bundle.x + LAYOUT.bundle.dx[i], 0, LAYOUT.bundle.z);
    grp.rotation.y = LAYOUT.bundle.rot[i];
    tag(grp, 'blueprint');
    scene.add(grp);
    rollGroups.push(grp);
    ribbons.push(rib);
  }
  // the brass band and paper tag tying the bundle (desk view only)
  const strapGroup = new THREE.Group();
  {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.045, 10, 56), M.brass);
    ring.scale.set(1.32, 0.47, 1);
    ring.position.set(0, 0.43, 0);
    ring.castShadow = true;
    const bandCanvas = makeCanvas(512, 156);
    const bg = bandCanvas.getContext('2d');
    bg.fillStyle = '#E04A32'; bg.fillRect(0, 0, 512, 156);
    bg.fillStyle = '#F5F6F8';
    bg.font = '700 44px "JetBrains Mono", monospace';
    bg.textAlign = 'center'; bg.textBaseline = 'middle';
    bg.fillText('TK-26-165', 256, 54);
    bg.font = '600 28px "JetBrains Mono", monospace';
    bg.fillText('SITE · SECTIONS · ELEVATIONS', 256, 110);
    const bandTex = toTexture(bandCanvas, { anisotropy: 4 });
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.02, 0.34), new THREE.MeshStandardMaterial({ map: bandTex, roughness: 0.78 }));
    band.position.set(0, 0.885, 0);
    band.rotation.y = 0;
    band.castShadow = true;
    strapGroup.add(ring, band);
    strapGroup.position.set(LAYOUT.bundle.x, 0, LAYOUT.bundle.z + 0.75);
    scene.add(strapGroup);
  }

  /* ----------------------------------------------------------- scale model */
  const modelGroup = new THREE.Group();
  const spinRoot = new THREE.Group();
  const massingPivot = new THREE.Group();
  {
    const sideMat = new THREE.MeshStandardMaterial({ color: '#2C2622', roughness: 0.72, metalness: 0.06 });
    const topMat = new THREE.MeshStandardMaterial({ map: plinthTex, roughness: 0.66, metalness: 0.05 });
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.26, 3.0), [sideMat, sideMat, topMat, sideMat, sideMat, sideMat]);
    plinth.position.y = 0.13;
    plinth.castShadow = true; plinth.receiveShadow = true;
    const plaque = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.2), new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.3, metalness: 0.7 }));
    plaque.position.set(0, 0.135, 1.503);
    const site = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 2.6), new THREE.MeshStandardMaterial({ map: siteTex, roughness: 0.9 }));
    site.rotation.x = -Math.PI / 2;
    site.position.y = 0.264;
    site.receiveShadow = true;
    spinRoot.add(plinth, plaque, site);

    // folded paper hills on the site sheet
    const hill1 = new THREE.Mesh(makeHip(1.0, 0.72, 0.14, 0, 0), M.foamWarm);
    hill1.position.set(-1.3, 0.266, -0.86);
    hill1.rotation.y = 0.24;
    hill1.castShadow = true; hill1.receiveShadow = true;
    const hill2 = new THREE.Mesh(makeGable(1.15, 0.1, 0.5), M.foamWarm);
    hill2.position.set(1.12, 0.266, 0.88);
    hill2.rotation.y = -0.32;
    hill2.castShadow = true; hill2.receiveShadow = true;
    spinRoot.add(hill1, hill2);

    const Y0 = 0.266;
    const B = (parent, x, y, z, w, h, d, mat, ry = 0) => {
      const m = box(w, h, d, mat);
      m.position.set(x, y + h / 2, z);
      m.rotation.y = ry;
      parent.add(m);
      return m;
    };
    const tree = (parent, x, z, s = 1) => {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.022 * s, 0.03 * s, 0.22 * s, 8), M.trunk);
      trunk.position.set(x, Y0 + 0.11 * s, z);
      trunk.castShadow = true;
      const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(0.125 * s, 1), M.foliage);
      blob.position.set(x, Y0 + 0.3 * s, z);
      blob.rotation.set(0.4, x * 3, 0.2);
      blob.castShadow = true;
      parent.add(trunk, blob);
    };
    const fig = (parent, x, z) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.026, 0.13, 8), M.charcoal);
      m.position.set(x, Y0 + 0.065, z);
      m.castShadow = true;
      parent.add(m);
    };
    const slats = (parent, x0, z0, n, dx, dz, w, h, d, mat, y = Y0) => {
      for (let i = 0; i < n; i += 1) B(parent, x0 + dx * i, y, z0 + dz * i, w, h, d, mat);
    };

    const massings = [];

    /* 0 — Kamo Timber Library */
    {
      const g = new THREE.Group();
      B(g, -0.05, Y0, -0.54, 2.35, 0.46, 0.56, M.foam);
      B(g, -0.05, Y0, 0.54, 2.35, 0.46, 0.56, M.foam);
      const r1 = new THREE.Mesh(makeGable(2.3, 0.22, 0.54), M.timberLight); r1.position.set(-0.05, Y0 + 0.465, -0.54); r1.castShadow = true;
      const r2 = new THREE.Mesh(makeGable(2.3, 0.22, 0.54), M.timberLight); r2.position.set(-0.05, Y0 + 0.465, 0.54); r2.castShadow = true;   // keep foam edges showing around the roof
      g.add(r1, r2);
      B(g, -1.29, Y0, 0, 0.3, 0.34, 1.66, M.foam);
      B(g, -1.29, Y0 + 0.34, 0, 0.44, 0.05, 1.8, M.timberDark);
      B(g, 0.02, Y0, 0, 1.95, 0.014, 0.5, M.stone);
      slats(g, -0.86, -0.245, 8, 0.24, 0, 0.045, 0.46, 0.045, M.timber, Y0 + 0.02);
      slats(g, -0.86, 0.245, 8, 0.24, 0, 0.045, 0.46, 0.045, M.timber, Y0 + 0.02);
      B(g, 1.12, Y0, 0.54, 0.5, 0.012, 0.3, M.stone); // entry steps
      B(g, 1.26, Y0 - 0.02, 0.54, 0.22, 0.012, 0.36, M.stone);
      tree(g, 0.42, 0.0, 0.95);
      tree(g, -0.52, 0.04, 0.7);
      fig(g, 0.7, 0.16);
      massings.push(g);
    }
    /* 1 — Sora Courtyard House */
    {
      const g = new THREE.Group();
      B(g, -0.12, Y0, -0.66, 2.5, 0.34, 0.48, M.foam);
      B(g, -0.12, Y0 + 0.34, -0.66, 2.7, 0.045, 0.66, M.foamWarm);
      B(g, -1.14, Y0, 0.14, 0.46, 0.34, 1.1, M.foam);
      B(g, -1.14, Y0 + 0.34, 0.14, 0.64, 0.045, 1.28, M.foamWarm);
      B(g, 0.98, Y0, 0.14, 0.44, 0.34, 1.1, M.foam);
      B(g, 0.98, Y0 + 0.34, 0.14, 0.62, 0.045, 1.28, M.foamWarm);
      B(g, -0.1, Y0, 0.14, 1.56, 0.014, 1.02, M.stone);
      // courtyard tree and a stepping path
      tree(g, -0.36, 0.1, 1.05);
      B(g, 0.3, Y0 + 0.006, 0.16, 0.06, 0.02, 0.72, M.stoneDark);
      // timber screen along the west wing
      slats(g, -0.86, -0.34, 7, 0, 0.155, 0.022, 0.34, 0.07, M.timber, Y0 + 0.02);
      B(g, 0.42, Y0 + 0.34, 0.4, 0.02, 0.012, 0.5, M.glass);
      fig(g, 0.16, 0.42);
      massings.push(g);
    }
    /* 2 — Tsubame Ferry Terminal */
    {
      const g = new THREE.Group();
      B(g, 0, Y0, 0.1, 3.0, 0.09, 1.3, M.timber);
      B(g, 0.28, Y0 + 0.09, 0.16, 1.55, 0.34, 0.6, M.foam);
      B(g, 0.28, Y0 + 0.18, 0.47, 1.3, 0.2, 0.02, M.glass);
      const vault = new THREE.Mesh(makeVault(2.94, 0.56, 24), M.foam);
      vault.scale.set(1, 0.62, 1.18);
      vault.position.set(0, Y0 + 0.56, 0.12);
      vault.castShadow = true; vault.receiveShadow = true;
      g.add(vault);
      // columns under the canopy
      for (let i = 0; i < 5; i += 1) {
        const x = -1.2 + i * 0.6;
        B(g, x, Y0 + 0.09, -0.42, 0.05, 0.46, 0.05, M.timber);
        B(g, x, Y0 + 0.09, 0.52, 0.05, 0.46, 0.05, M.timber);
      }
      // pier fingers + bay water
      B(g, -1.02, Y0, 1.02, 0.22, 0.05, 0.6, M.timber);
      B(g, 1.02, Y0, 1.02, 0.22, 0.05, 0.6, M.timber);
      const water = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.012, 0.36), M.water);
      water.position.set(0, Y0 + 0.014, 0.94);
      water.receiveShadow = true;
      g.add(water);
      fig(g, 0.0, 0.9);
      fig(g, -0.7, 0.02);
      massings.push(g);
    }
    /* 3 — Nijo Tea Pavilion */
    {
      const g = new THREE.Group();
      B(g, 0.08, Y0, 0.02, 1.5, 0.12, 1.08, M.stone);
      B(g, 0.08, Y0 + 0.12, 0.07, 1.36, 0.05, 0.96, M.timber);
      B(g, 0.08, Y0 + 0.17, 0.0, 0.64, 0.34, 0.5, M.foam);
      B(g, 0.08, Y0 + 0.3, 0.255, 0.34, 0.2, 0.012, M.glass);
      const roof = new THREE.Mesh(makeHip(1.34, 1.02, 0.32, 0.46, 0), M.timberDark);
      roof.position.set(0.08, Y0 + 0.51, 0.0);
      roof.castShadow = true; roof.receiveShadow = true;
      g.add(roof);
      const ridge = B(g, 0.08, Y0 + 0.82, 0, 0.52, 0.035, 0.06, M.charcoal);
      void ridge;
      // corner posts under the eaves
      [[-0.42, -0.34], [0.58, -0.34], [-0.42, 0.4], [0.58, 0.4]].forEach(([x, z]) => B(g, x, Y0 + 0.17, z, 0.045, 0.34, 0.045, M.timber));
      // moss mounds
      const m1 = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), M.foliage); m1.scale.set(1, 0.36, 0.8); m1.position.set(-0.86, Y0 + 0.05, 0.42); m1.castShadow = true;
      const m2 = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 10), M.foliage); m2.scale.set(1, 0.36, 0.8); m2.position.set(0.94, Y0 + 0.04, -0.4); m2.castShadow = true;
      g.add(m1, m2);
      tree(g, -0.9, -0.52, 0.9);
      fig(g, 0.72, 0.5);
      massings.push(g);
    }
    /* 4 — Higashiyama Gallery */
    {
      const g = new THREE.Group();
      B(g, 0.05, Y0, 0.1, 2.35, 0.44, 1.0, M.foam);
      B(g, 0.5, Y0 + 0.44, -0.1, 1.55, 0.36, 0.82, M.foam);
      B(g, 0.5, Y0 + 0.8, -0.1, 1.66, 0.04, 0.92, M.foamWarm);
      B(g, -1.02, Y0, 0.16, 0.44, 0.8, 0.62, M.foam);
      B(g, -1.02, Y0 + 0.8, 0.16, 0.54, 0.035, 0.74, M.timberDark);
      // timber louvres on the cantilevered room
      slats(g, 0.16, 0.312, 8, 0.13, 0, 0.05, 0.35, 0.035, M.timber, Y0 + 0.445);
      // ground-floor glazing
      B(g, -0.12, Y0 + 0.06, 0.605, 1.1, 0.24, 0.02, M.glass);
      B(g, 1.28, Y0 + 0.44 - 0.03, 0.05, 0.02, 0.26, 0.5, M.glass);
      // rooftop lantern
      B(g, 0.72, Y0 + 0.84, -0.12, 0.34, 0.1, 0.3, M.glass);
      B(g, 0.72, Y0 + 0.94, -0.12, 0.42, 0.03, 0.38, M.timberDark);
      fig(g, -0.5, 0.62);
      fig(g, 0.92, 0.45);
      tree(g, -1.3, 0.78, 0.75);
      massings.push(g);
    }
    /* 5 — Arashi Bathhouse */
    {
      const g = new THREE.Group();
      B(g, -0.54, Y0, -0.12, 1.02, 0.44, 0.98, M.foam);
      B(g, 0.58, Y0, -0.12, 0.86, 0.44, 0.98, M.foam);
      const roof = new THREE.Mesh(makeGable(2.5, 0.22, 1.3), M.timberLight);
      roof.position.set(0.02, Y0 + 0.44, -0.12);
      roof.castShadow = true; roof.receiveShadow = true;
      g.add(roof);
      B(g, -0.0, Y0 + 0.46, -0.12, 2.56, 0.03, 0.07, M.charcoal);
      // timber screen wall to the east
      slats(g, 1.13, -0.6, 9, 0, 0.14, 0.035, 0.46, 0.075, M.timber, Y0);
      B(g, 1.13, Y0 + 0.46, 0.0, 0.06, 0.045, 1.34, M.timberDark);
      // basin garden
      B(g, 0.1, Y0, 0.7, 1.9, 0.05, 0.52, M.stone);
      const basin = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.014, 0.34), M.water);
      basin.position.set(0.36, Y0 + 0.06, 0.7);
      basin.receiveShadow = true;
      g.add(basin);
      B(g, 0.36, Y0 + 0.03, 0.7, 0.9, 0.026, 0.38, M.stoneDark);
      const basinWater = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.016, 0.28), M.water);
      basinWater.position.set(0.36, Y0 + 0.052, 0.7);
      g.add(basinWater);
      tree(g, -0.76, 0.78, 0.85);
      fig(g, 0.98, 0.86);
      fig(g, -0.2, 0.86);
      massings.push(g);
    }

    massings.forEach((g, i) => {
      g.visible = i === 0;
      g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      massingPivot.add(g);
    });
    spinRoot.add(massingPivot);
    modelGroup.add(spinRoot);
    tag(modelGroup, 'model');
    scene.add(modelGroup);
  }

  /* ------------------------------------------------------- vellum stack */
  const vellumGroup = new THREE.Group();
  {
    const W = LAYOUT.vellum.w, D = LAYOUT.vellum.d;
    const offs = [0.05, -0.045, 0.03, -0.02, 0];
    for (let i = 0; i < 5; i += 1) {
      const isTop = i === 4;
      const mat = isTop
        ? new THREE.MeshStandardMaterial({ map: vellumTex, roughness: 0.93, metalness: 0, transparent: true, opacity: 0.95, side: THREE.DoubleSide })
        : M.vellumSheet;
      const p = new THREE.Mesh(new THREE.PlaneGeometry(W, D), mat);
      p.rotation.x = -Math.PI / 2;
      p.rotation.z = offs[i];
      p.position.set(Math.sin(offs[i]) * -0.3, 0.008 + i * 0.006, Math.cos(offs[i]) * 0.05 - 0.05);
      p.receiveShadow = true;
      p.castShadow = !isTop && i > 2;
      vellumGroup.add(p);
    }
    // tracing-paper pad edge: a thin stack block under the sheets
    const pad = box(W * 0.99, 0.006, D * 0.99, new THREE.MeshStandardMaterial({ color: '#D9DEDF', roughness: 0.9 }));
    pad.position.set(0, 0.003, 0);
    vellumGroup.add(pad);
    // brass binder clip at the north edge
    const clip = new THREE.Group();
    const j1 = box(0.66, 0.2, 0.022, M.brass); j1.position.set(0, 0.1, 0); j1.rotation.x = 0.3;
    const j2 = box(0.66, 0.2, 0.022, M.brass); j2.position.set(0, 0.05, -0.12); j2.rotation.x = -0.42;
    const spring = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.7, 12), M.steelDark);
    spring.rotation.z = Math.PI / 2; spring.position.set(0, 0.01, -0.02);
    const h1 = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.014, 8, 20, Math.PI), M.steel);
    h1.position.set(-0.17, 0.05, -0.2); h1.rotation.set(-0.5, 0, 0.5);
    const h2 = h1.clone(); h2.position.x = 0.17; h2.rotation.z = -0.5;
    clip.add(j1, j2, spring, h1, h2);
    clip.position.set(0.06, 0.025, -D / 2 + 0.14);
    vellumGroup.add(clip);
    vellumGroup.position.set(LAYOUT.vellum.x, 0.004, LAYOUT.vellum.z);
    vellumGroup.rotation.y = LAYOUT.vellum.rotY;
    tag(vellumGroup, 'vellum');
    scene.add(vellumGroup);
  }

  /* ------------------------------------------- compass, scale & rulers */
  const toolsGroup = new THREE.Group();
  {
    // triangular scale ruler
    const triGeo = new THREE.CylinderGeometry(0.118, 0.118, 3.15, 3, 1, false);
    triGeo.rotateZ(Math.PI / 2);
    const tri = new THREE.Mesh(triGeo, new THREE.MeshStandardMaterial({ map: rulerStripTex, roughness: 0.5, metalness: 0.05 }));
    tri.position.set(0.0, 0.104, -0.52);
    tri.rotation.x = 0;
    tri.rotation.y = -0.1;
    tri.castShadow = true; tri.receiveShadow = true;
    toolsGroup.add(tri);

    // steel ruler
    const sr = new THREE.Group();
    const srBody = box(2.75, 0.022, 0.27, M.steel);
    srBody.position.y = 0.011;
    const srTop = new THREE.Mesh(new THREE.PlaneGeometry(2.75, 0.27), new THREE.MeshStandardMaterial({ map: steelRulerTex, roughness: 0.4, metalness: 0.55 }));
    srTop.rotation.x = -Math.PI / 2; srTop.position.y = 0.0235; srTop.receiveShadow = true;
    sr.add(srBody, srTop);
    sr.position.set(0.08, 0, 0.2);
    sr.rotation.y = 0.16;
    toolsGroup.add(sr);

    // brass drafting compass, lying flat
    const compassWrap = new THREE.Group();
    const comp = new THREE.Group(); // built in XY then laid flat
    const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.17, 20), M.brass);
    hinge.rotation.x = Math.PI / 2;
    comp.add(hinge);
    const hingeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.24, 14), M.steelDark);
    hingeCap.rotation.x = Math.PI / 2;
    comp.add(hingeCap);
    const ang = 0.4;
    const len = 1.24;
    const tipL = V3(-Math.sin(ang) * len, -Math.cos(ang) * len, 0);
    const tipR = V3(Math.sin(ang) * len, -Math.cos(ang) * len, 0);
    const legL = rod(V3(-0.015, -0.02, 0), tipL.clone().multiplyScalar(0.9), 0.052, 0.026, M.brass, 14);
    const legR = rod(V3(0.015, -0.02, 0), tipR.clone().multiplyScalar(0.9), 0.052, 0.026, M.brass, 14);
    const needle = rod(tipL.clone().multiplyScalar(0.9), tipL, 0.022, 0.004, M.steel, 10);
    const lead = rod(tipR.clone().multiplyScalar(0.9), tipR, 0.026, 0.024, M.charcoal, 10);
    const leadTip = rod(tipR.clone().multiplyScalar(1.0), tipR.clone().add(V3(0.035, -0.11, 0)), 0.02, 0.002, M.charcoal, 8);
    // adjustment rod + knurled wheel
    const wheelY = -0.6;
    const wl = wheelY / -Math.cos(ang) * Math.sin(ang) * 1.0;
    void wl;
    const xAt = Math.abs(Math.tan(ang) * wheelY) + 0.1;
    const cross = rod(V3(-xAt, wheelY, 0), V3(xAt, wheelY, 0), 0.018, 0.018, M.steelDark, 10);
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.06, 20), M.brass);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(0, wheelY, 0.02);
    const wheel2 = wheel.clone(); wheel2.position.z = 0.075;
    comp.add(legL, legR, needle, lead, leadTip, cross, wheel, wheel2);
    comp.rotation.z = 0.55;
    const flat = new THREE.Group();
    flat.rotation.x = -Math.PI / 2;
    flat.add(comp);
    // lift the compass to rest on its leg thickness
    flat.position.set(0.14, 0.13, -0.98);
    compassWrap.add(flat);
    toolsGroup.add(compassWrap);

    // brass protractor arc under the rulers
    const prot = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.66, 36, 1, Math.PI * 0.08, Math.PI * 0.84), M.brassSoft);
    prot.rotation.x = -Math.PI / 2;
    prot.position.set(1.02, 0.012, -0.2);
    prot.receiveShadow = true; prot.castShadow = true;
    toolsGroup.add(prot);

    toolsGroup.position.set(LAYOUT.tools.x, 0, LAYOUT.tools.z);
    toolsGroup.rotation.y = LAYOUT.tools.rotY;
    tag(toolsGroup, 'tools');
    scene.add(toolsGroup);
  }

  /* ------------------------------------------------- redline card + pen */
  const cardGroup = new THREE.Group();
  {
    const W = LAYOUT.card.w, D = LAYOUT.card.d;
    const edge = new THREE.MeshStandardMaterial({ color: '#E9ECEF', roughness: 0.9 });
    const top = new THREE.MeshStandardMaterial({ map: cardTex, roughness: 0.86 });
    const card = new THREE.Mesh(new THREE.BoxGeometry(W, 0.03, D), [edge, edge, top, edge, edge, edge]);
    card.position.y = 0.015;
    card.castShadow = true; card.receiveShadow = true;
    cardGroup.add(card);
    // the red pen
    const pen = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.05, 1.25, 16), M.vermilion);
    body.rotation.z = Math.PI / 2; body.position.x = 0.02;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.36, 16), M.charcoal);
    cap.rotation.z = Math.PI / 2; cap.position.x = 0.78;
    const clip = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.02, 0.035), M.brass);
    clip.position.set(0.74, 0.068, 0);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 14), M.steel);
    tip.rotation.z = Math.PI / 2; tip.position.x = -0.68;
    pen.add(body, cap, clip, tip);
    pen.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    pen.position.set(0.12, 0.1, 0.16);
    pen.rotation.y = -0.24;
    cardGroup.add(pen);
    cardGroup.position.set(LAYOUT.card.x, 0, LAYOUT.card.z);
    cardGroup.rotation.y = LAYOUT.card.rotY;
    tag(cardGroup, 'card');
    scene.add(cardGroup);
  }

  /* --------------------------------------------------------------- lights */
  const hemi = new THREE.HemisphereLight(0xd4e5ff, 0x35485c, 1.25);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xfff1dd, 2.35);
  key.position.set(-7.5, 13.5, -5.5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -11.5;
  key.shadow.camera.right = 11.5;
  key.shadow.camera.top = 10.5;
  key.shadow.camera.bottom = -10.5;
  key.shadow.camera.near = 2;
  key.shadow.camera.far = 40;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.03;
  key.shadow.radius = 2.2;
  scene.add(key);
  scene.add(key.target);
  key.target.position.set(0, 0, 0);

  const fill = new THREE.DirectionalLight(0x9fc2ff, 0.5);
  fill.position.set(8, 7, 7);
  scene.add(fill);
  scene.add(fill.target);
  fill.target.position.set(0, 0, 0);

  const rim = new THREE.DirectionalLight(0xffe4c6, 0.28);
  rim.position.set(1, 5, 10);
  scene.add(rim);
  scene.add(rim.target);
  rim.target.position.set(0, 0, 0);

  const spot = new THREE.SpotLight(0xffb96e, 0, 30, 0.82, 0.62, 1.25);
  spot.castShadow = true;
  spot.shadow.mapSize.set(1024, 1024);
  spot.shadow.camera.near = 0.6;
  spot.shadow.camera.far = 26;
  spot.shadow.bias = -0.0008;
  spot.shadow.normalBias = 0.02;
  spot.visible = false;
  scene.add(spot);
  scene.add(spot.target);

  const bulbPoint = new THREE.PointLight(0xffc47c, 0, 6.5, 1.5);
  scene.add(bulbPoint);

  // warm work light for the reading stage when the drafting lamp is on
  const stageLight = new THREE.SpotLight(0xffd2a0, 0, 36, 0.95, 0.7, 1.2);
  stageLight.position.set(0.6, 8.6, LAYOUT.stage.z - 3.6);
  stageLight.target.position.set(0, 0, LAYOUT.stage.z);
  stageLight.visible = false;
  scene.add(stageLight);
  scene.add(stageLight.target);
  stageLight.target.updateMatrixWorld();

  scene.updateMatrixWorld(true);
  const lampWorldPos = new THREE.Vector3();
  lampShade.getWorldPosition(lampWorldPos);
  spot.position.copy(bulbWorld);
  spot.target.position.set(lampWorldPos.x + 2.4, 0, lampWorldPos.z + 1.9);
  bulbPoint.position.copy(bulbWorld);

  return {
    scene,
    hitMeshes,
    hits,
    parts: {
      desk, tSquare, setSquare, pencil,
      lampGroup, lampShade, bulbMat, shadeInnerMat, shadeOuterMat, bulbWorld, lampWorldPos, beamMat: lampGroup.userData.beamMat,
      rollGroups, rollCores, ribbons, strapGroup,
      modelGroup, spinRoot, massingPivot, massings: massingPivot.children,
      vellumGroup, toolsGroup, cardGroup,
    },
    lights: { hemi, key, fill, rim, spot, bulbPoint, stageLight },
    hl: (() => {
      // a soft ring highlight mesh reused under hovered props
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.92, 1.0, 48), new THREE.MeshBasicMaterial({ color: '#D4A84B', transparent: true, opacity: 0, depthWrite: false }));
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.02;
      scene.add(ring);
      return ring;
    })(),
  };
}
