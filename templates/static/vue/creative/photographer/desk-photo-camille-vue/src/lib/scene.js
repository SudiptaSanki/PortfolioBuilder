// Scene assembly: every mesh on Camille Beauregard's light-table desk, built from the
// procedural Canvas 2D textures in textures.js. Returns the scene, the animation
// handles the stage needs, the lights that animate with the light-table mode, and the
// list of meshes that carry a `userData.hit` for raycasting.
import * as THREE from 'three';
import { LAYOUT, slideLocal } from './layout.js';

const L = LAYOUT;
const TBL = L.table;

/* ---------------------------------------------------------------- helpers */

// Rounded plate extruded along +Y, bottom at y = 0, top at y = h.
// Caps (group 0) get a planar top-down UV: u = x/w+0.5, v = 1 at -z (image top = up-screen).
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
  // ExtrudeGeometry groups: 0 = caps, 1 = sides
  const count = pos.count;
  const idx = geo.index ? geo.index.count : count;
  geo.addGroup(0, idx, 0);
  geo.addGroup(0, 0, 1);
  return geo;
}

function std(opts) {
  return new THREE.MeshStandardMaterial(opts);
}

/* ------------------------------------------------------------------ scene */

export function buildScene(T, texInfo) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0f1115);

  const root = new THREE.Group();
  scene.add(root);

  const hitMeshes = [];
  const hit = (mesh, data) => {
    mesh.userData = Object.assign({}, mesh.userData, data);
    hitMeshes.push(mesh);
    return mesh;
  };

  /* ---------------------------------------------------------------- desk */

  const deskGeo = new THREE.PlaneGeometry(26, 16.25);
  deskGeo.rotateX(-Math.PI / 2);
  const deskMat = std({ map: T.desk, roughness: 0.56, metalness: 0.34, envMapIntensity: 0.55 });
  const desk = new THREE.Mesh(deskGeo, deskMat);
  desk.position.set(0.05, 0, 0.1);
  desk.receiveShadow = true;
  root.add(desk);

  /* ---------------------------------------------------------- light table */

  const tableGroup = new THREE.Group();
  tableGroup.position.set(TBL.x, 0, TBL.z);
  root.add(tableGroup);

  const frameSideMat = std({ color: 0x191c21, roughness: 0.42, metalness: 0.62, envMapIntensity: 0.7 });
  const frameCapMat = std({ map: T.tableTop, roughness: 0.44, metalness: 0.6, envMapIntensity: 0.65 });
  const tableGeo = plateGeo(TBL.w, TBL.d, TBL.h, 0.16, 0.035);
  const tableMesh = new THREE.Mesh(tableGeo, [frameCapMat, frameSideMat]);
  tableMesh.castShadow = true;
  tableMesh.receiveShadow = true;
  tableGroup.add(tableMesh);

  // glowing glass panel
  const glassMat = std({
    map: T.glass,
    color: 0xffffff,
    emissive: new THREE.Color(0xf0f4f8),
    emissiveMap: T.glass,
    emissiveIntensity: 1.55,
    roughness: 0.3,
    metalness: 0.0,
    envMapIntensity: 0.4,
  });
  const glassGeo = new THREE.PlaneGeometry(TBL.glassW, TBL.glassD);
  glassGeo.rotateX(-Math.PI / 2);
  const glass = new THREE.Mesh(glassGeo, glassMat);
  glass.position.y = TBL.glassY;
  tableGroup.add(glass);

  // halo that spills onto the anodised desk around the table
  const glowMat = new THREE.MeshBasicMaterial({
    map: T.glowSpill,
    color: new THREE.Color(0xdce9fb),
    transparent: true,
    opacity: 0.5,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const glowGeo = new THREE.PlaneGeometry(TBL.w * 1.6, TBL.d * 1.62);
  glowGeo.rotateX(-Math.PI / 2);
  const glow = new THREE.Mesh(glowGeo, glowMat);
  glow.position.y = 0.012;
  glow.renderOrder = 1;
  tableGroup.add(glow);

  // slides
  const slideMeshes = [];
  const slideTopMats = [];
  const slideSideMats = [];
  const slideRest = [];
  const slideRot = [0.012, -0.016, 0.01, -0.008, -0.014, 0.011, -0.009, 0.014];
  texInfo.byKey.forEach((s, i) => {
    const pos = slideLocal(i);
    const isSq = s.square;
    const w = isSq ? TBL.sqMount : TBL.mountW;
    const d = isSq ? TBL.sqMount : TBL.mountD;
    const h = TBL.mountT;
    const g = new THREE.BoxGeometry(w, h, d);
    const topMat = std({
      map: T.slides[i].map,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: T.slides[i].emissive,
      emissiveIntensity: 0.95,
      roughness: 0.44,
      metalness: 0.04,
      envMapIntensity: 0.5,
    });
    const sideMat = std({ color: new THREE.Color(T.slides[i].edge), roughness: 0.62, metalness: 0.05 });
    const bottomMat = std({ color: 0x1a1c20, roughness: 0.7 });
    const mesh = new THREE.Mesh(g, [sideMat, sideMat, topMat, bottomMat, sideMat, sideMat]);
    mesh.position.set(pos.x, TBL.glassY + h / 2 + 0.004, pos.z);
    mesh.rotation.y = slideRot[i];
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    hit(mesh, { hit: 'slide', index: i });
    tableGroup.add(mesh);
    slideMeshes.push(mesh);
    slideTopMats.push(topMat);
    slideSideMats.push(sideMat);
    slideRest.push({ x: pos.x, z: pos.z, ry: slideRot[i] });
  });

  // power switch plate + rocker + pilot LED
  const powerGroup = new THREE.Group();
  powerGroup.position.set(TBL.power.x, TBL.glassY, TBL.power.z);
  tableGroup.add(powerGroup);
  const plateMat = std({ map: T.powerPlate, roughness: 0.5, metalness: 0.3 });
  const plateGeoP = new THREE.BoxGeometry(0.66, 0.028, 0.36);
  const plateMesh = new THREE.Mesh(plateGeoP, [frameSideMat, frameSideMat, plateMat, frameSideMat, frameSideMat, frameSideMat]);
  plateMesh.position.y = 0.016;
  plateMesh.castShadow = true;
  plateMesh.receiveShadow = true;
  hit(plateMesh, { hit: 'power' });
  powerGroup.add(plateMesh);

  const rockerPivot = new THREE.Group();
  rockerPivot.position.set(0, 0.062, 0);
  powerGroup.add(rockerPivot);
  const rockerMat = std({ color: 0xd7dce2, roughness: 0.34, metalness: 0.45, emissive: new THREE.Color(0xf29f05), emissiveIntensity: 0.55 });
  const rocker = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.07, 0.16), rockerMat);
  rocker.castShadow = true;
  hit(rocker, { hit: 'power' });
  rockerPivot.add(rocker);
  const rockerBar = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.012, 0.02), std({ color: 0x23272d, roughness: 0.5 }));
  rockerBar.position.y = 0.04;
  rockerPivot.add(rockerBar);

  const ledMat = new THREE.MeshBasicMaterial({ color: 0xffb340, toneMapped: false });
  const led = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.02, 20), ledMat);
  led.position.set(0.245, 0.04, -0.11);
  hit(led, { hit: 'power' });
  powerGroup.add(led);

  // generous invisible hit pad so the switch is an easy 64 px target
  const padMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false });
  const powerPad = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.1, 0.56), padMat);
  powerPad.position.y = 0.05;
  hit(powerPad, { hit: 'power' });
  powerGroup.add(powerPad);

  // power cable curling off the top edge of the table
  const cableCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(3.32, 0.12, -1.9),
    new THREE.Vector3(3.72, 0.075, -2.48),
    new THREE.Vector3(4.42, 0.06, -2.98),
    new THREE.Vector3(4.98, 0.06, -3.78),
    new THREE.Vector3(4.38, 0.06, -4.68),
    new THREE.Vector3(4.86, 0.06, -5.7),
  ]);
  const cable = new THREE.Mesh(
    new THREE.TubeGeometry(cableCurve, 72, 0.055, 10, false),
    std({ color: 0x14161a, roughness: 0.72, metalness: 0.05 }),
  );
  cable.castShadow = true;
  tableGroup.add(cable);

  /* ---------------------------------------------------------------- loupe */

  const loupeGroup = new THREE.Group();
  root.add(loupeGroup);
  const brassMat = std({ color: 0xc59a45, roughness: 0.3, metalness: 0.92, envMapIntensity: 1.15 });
  const brassDark = std({ color: 0x7c5c22, roughness: 0.45, metalness: 0.85, envMapIntensity: 0.9 });
  const LY = L.loupe.y;

  // lathed brass ring
  const ringPts = [
    new THREE.Vector2(0.7, 0),
    new THREE.Vector2(0.7, 0.13),
    new THREE.Vector2(0.725, 0.17),
    new THREE.Vector2(0.875, 0.17),
    new THREE.Vector2(0.9, 0.13),
    new THREE.Vector2(0.9, 0.01),
    new THREE.Vector2(0.86, 0),
  ];
  const ring = new THREE.Mesh(new THREE.LatheGeometry(ringPts, 72), brassMat);
  ring.position.y = LY - 0.05;
  ring.castShadow = true;
  ring.receiveShadow = true;
  loupeGroup.add(ring);
  const ringInner = new THREE.Mesh(new THREE.TorusGeometry(0.705, 0.022, 10, 72), brassDark);
  ringInner.rotation.x = Math.PI / 2;
  ringInner.position.y = LY + 0.118;
  loupeGroup.add(ringInner);
  // knurled outer band
  const bandMat = std({ map: T.knurlBand, color: 0xc59a45, roughness: 0.36, metalness: 0.9, envMapIntensity: 1.0 });
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.905, 0.905, 0.07, 72, 1, true), bandMat);
  band.position.y = LY + 0.035;
  band.castShadow = true;
  loupeGroup.add(band);

  const loupeCanvas = document.createElement('canvas');
  loupeCanvas.width = 384;
  loupeCanvas.height = 384;
  const loupeTex = new THREE.CanvasTexture(loupeCanvas);
  loupeTex.colorSpace = THREE.SRGBColorSpace;
  loupeTex.generateMipmaps = false;
  loupeTex.minFilter = THREE.LinearFilter;
  loupeTex.magFilter = THREE.LinearFilter;
  const lensMat = new THREE.MeshBasicMaterial({ map: loupeTex, toneMapped: false });
  const lensGeo = new THREE.CircleGeometry(L.loupe.lensR, 64);
  lensGeo.rotateX(-Math.PI / 2);
  const lens = new THREE.Mesh(lensGeo, lensMat);
  lens.position.y = LY + 0.126;
  loupeGroup.add(lens);
  const sheenMat = new THREE.MeshBasicMaterial({ map: T.loupeSheen, transparent: true, depthWrite: false, opacity: 0.85, toneMapped: false });
  const sheen = new THREE.Mesh(lensGeo.clone(), sheenMat);
  sheen.position.y = LY + 0.132;
  sheen.renderOrder = 2;
  loupeGroup.add(sheen);

  // handle pointing down-right
  const handle = new THREE.Group();
  handle.rotation.y = -L.loupe.handleAng;
  loupeGroup.add(handle);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.13, 0.14, 24), brassMat);
  collar.rotation.z = -Math.PI / 2;
  collar.position.set(0.94, LY + 0.035, 0);
  collar.castShadow = true;
  handle.add(collar);
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.1, 0.62, 24), brassMat);
  grip.rotation.z = -Math.PI / 2;
  grip.position.set(1.32, LY + 0.035, 0);
  grip.castShadow = true;
  handle.add(grip);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.125, 24, 16), brassMat);
  knob.position.set(1.67, LY + 0.035, 0);
  knob.castShadow = true;
  handle.add(knob);

  /* ------------------------------------------------------------- camera */

  const cameraGroup = new THREE.Group();
  root.add(cameraGroup);

  const silverMat = std({ color: 0xaab1ba, roughness: 0.32, metalness: 0.8, envMapIntensity: 0.85 });
  const silverDark = std({ color: 0x828992, roughness: 0.4, metalness: 0.78, envMapIntensity: 0.8 });
  const blackMetal = std({ color: 0x16181c, roughness: 0.36, metalness: 0.6, envMapIntensity: 0.7 });
  const leatherMat = std({ map: T.pebble, roughness: 0.74, metalness: 0.04, envMapIntensity: 0.4 });
  const topPlateCap = std({ map: T.camTop, color: 0xc6cbd2, roughness: 0.38, metalness: 0.6, envMapIntensity: 0.7 });

  const camAdd = (mesh, isHit = true) => {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    if (isHit) hit(mesh, { hit: 'camera' });
    cameraGroup.add(mesh);
    return mesh;
  };

  // bottom plate
  const camBottom = camAdd(new THREE.Mesh(plateGeo(3.02, 1.92, 0.09, 0.12, 0.022), [silverDark, silverDark]));
  camBottom.position.y = 0.0;
  // leatherette body
  const bodyMesh = camAdd(new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.65, 1.9), leatherMat));
  bodyMesh.position.y = 0.09 + 0.325;
  // top plate
  const camTopMesh = camAdd(new THREE.Mesh(plateGeo(3.02, 1.92, 0.155, 0.12, 0.026), [topPlateCap, silverMat]));
  camTopMesh.position.y = 0.735;
  const TOP = 0.735 + 0.155; // 0.89 — top surface of the camera

  // knurled cylinder helper
  const knurlMat = std({ map: T.knurlBand, color: 0xa9b0b8, roughness: 0.36, metalness: 0.8, envMapIntensity: 0.8 });
  const dialTopMat = std({ map: T.dialTop, color: 0xc4cad1, roughness: 0.36, metalness: 0.72, envMapIntensity: 0.75 });
  const mkKnurled = (r, h, seg = 36) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg, 1), [knurlMat, dialTopMat, silverDark]);

  const shutterDial = camAdd(mkKnurled(0.255, 0.115));
  shutterDial.position.set(-0.92, TOP + 0.0575, -0.5);
  // advance lever
  const advHub = camAdd(mkKnurled(0.15, 0.085));
  advHub.position.set(-0.55, TOP + 0.0425, 0.62);
  const advArm = camAdd(new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.05, 0.13), silverMat));
  advArm.position.set(-0.3, TOP + 0.055, 0.56);
  advArm.rotation.y = 0.2;
  const advTip = camAdd(new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.075, 20), [knurlMat, silverMat, silverMat]));
  advTip.position.set(0.0, TOP + 0.055, 0.49);
  // shutter button
  const sbCollar = camAdd(new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.175, 0.055, 28), silverMat));
  sbCollar.position.set(0.05, TOP + 0.0275, 0.66);
  const shutterButton = camAdd(new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.115, 0.1, 28), [knurlMat, silverMat, silverMat]));
  shutterButton.position.set(0.05, TOP + 0.085, 0.66);
  // rewind knob
  const rewindKnob = camAdd(mkKnurled(0.185, 0.15));
  rewindKnob.position.set(1.15, TOP + 0.075, -0.52);
  // accessory shoe
  const shoe = camAdd(new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.03, 0.24), silverDark));
  shoe.position.set(0.42, TOP + 0.015, -0.56);

  // lens: axis along +X from the body's front face (x = 1.50) at y 0.42
  const LENS_Y = 0.425;
  const mkLens = (rTop, rBot, len, mat, x) => {
    const g = new THREE.CylinderGeometry(rTop, rBot, len, 56, 1, false);
    g.rotateZ(-Math.PI / 2);
    const m = camAdd(new THREE.Mesh(g, mat));
    m.position.set(x + len / 2, LENS_Y, 0);
    return m;
  };
  mkLens(0.5, 0.52, 0.1, silverMat, 1.5); // mount flange
  mkLens(0.555, 0.555, 0.34, blackMetal, 1.6); // main barrel
  // aperture ring (textured band, rotates on shutter fire)
  const apGeo = new THREE.CylinderGeometry(0.592, 0.592, 0.21, 56, 1, true);
  apGeo.rotateZ(-Math.PI / 2);
  const apMat = std({ map: T.aperture, roughness: 0.4, metalness: 0.55, envMapIntensity: 0.7 });
  const apertureRing = camAdd(new THREE.Mesh(apGeo, apMat));
  apertureRing.position.set(1.94 + 0.105, LENS_Y, 0);
  apertureRing.rotation.x = Math.PI / 2;
  // focus ring (knurled rubber)
  const focusMat = std({ map: T.knurlFocus, color: 0x1d2025, roughness: 0.62, metalness: 0.35 });
  const focusGeo = new THREE.CylinderGeometry(0.575, 0.575, 0.26, 56, 1, true);
  focusGeo.rotateZ(-Math.PI / 2);
  const focusRing = camAdd(new THREE.Mesh(focusGeo, focusMat));
  focusRing.position.set(2.15 + 0.13, LENS_Y, 0);
  // front name ring
  const nameGeo = new THREE.CylinderGeometry(0.548, 0.548, 0.09, 56, 1, true);
  nameGeo.rotateZ(-Math.PI / 2);
  const nameMat = std({ map: T.lensText, roughness: 0.38, metalness: 0.55, envMapIntensity: 0.7 });
  const nameRing = camAdd(new THREE.Mesh(nameGeo, nameMat));
  nameRing.position.set(2.41 + 0.045, LENS_Y, 0);
  nameRing.rotation.x = Math.PI / 2;
  // front rim + glass
  const rimGeo = new THREE.TorusGeometry(0.46, 0.05, 14, 56);
  rimGeo.rotateY(Math.PI / 2);
  const lensRim = camAdd(new THREE.Mesh(rimGeo, silverMat));
  lensRim.position.set(2.5, LENS_Y, 0);
  const glassGeoCam = new THREE.CircleGeometry(0.455, 56);
  glassGeoCam.rotateY(Math.PI / 2);
  const lensGlassMat = std({ map: T.lensGlass, roughness: 0.08, metalness: 0.45, envMapIntensity: 1.4, emissive: new THREE.Color(0x0c1622), emissiveIntensity: 0.5 });
  const lensGlass = camAdd(new THREE.Mesh(glassGeoCam, lensGlassMat));
  lensGlass.position.set(2.492, LENS_Y, 0);
  // shutter blades disc (fades in during the shutter click)
  const shutterDiscMat = new THREE.MeshBasicMaterial({ color: 0x0a0b0d, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const shutterDisc = new THREE.Mesh(glassGeoCam.clone(), shutterDiscMat);
  shutterDisc.position.set(2.5, LENS_Y, 0);
  shutterDisc.visible = false;
  cameraGroup.add(shutterDisc);
  // blade spokes drawn over the disc
  const bladeMat = new THREE.MeshBasicMaterial({ color: 0x2a2d33, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const bladeGrp = new THREE.Group();
  bladeGrp.position.set(2.505, LENS_Y, 0);
  for (let k = 0; k < 6; k += 1) {
    const bl = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.02), bladeMat);
    bl.rotation.x = Math.PI / 2;
    bl.rotation.z = (k / 6) * Math.PI;
    bl.position.set(0, 0, 0);
    bladeGrp.add(bl);
  }
  cameraGroup.add(bladeGrp);

  /* ---------------------------------------------------------- contact book */

  const bookGroup = new THREE.Group();
  root.add(bookGroup);
  const leatherPlain = std({ color: 0x16181c, roughness: 0.7, metalness: 0.04, envMapIntensity: 0.35 });
  const edgeMat = std({ map: T.pageEdge, roughness: 0.85, metalness: 0 });
  const pagesTopMat = std({ map: T.pages, roughness: 0.88, metalness: 0 });
  const coverMat = std({ map: T.cover, roughness: 0.62, metalness: 0.08, envMapIntensity: 0.5 });
  const coverInsideMat = std({ map: T.coverInside, roughness: 0.86, metalness: 0 });

  const blockMesh = new THREE.Mesh(
    new THREE.BoxGeometry(L.book.blockW, L.book.blockH, L.book.blockD),
    [edgeMat, edgeMat, pagesTopMat, leatherPlain, edgeMat, edgeMat],
  );
  blockMesh.position.set(0, L.book.blockH / 2, 0);
  blockMesh.castShadow = true;
  blockMesh.receiveShadow = true;
  hit(blockMesh, { hit: 'book' });
  bookGroup.add(blockMesh);

  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.43, L.book.d), leatherPlain);
  spine.position.set(L.book.hingeX + 0.01, 0.215, 0);
  spine.castShadow = true;
  spine.receiveShadow = true;
  hit(spine, { hit: 'book' });
  bookGroup.add(spine);

  const coverPivot = new THREE.Group();
  coverPivot.position.set(L.book.hingeX, 0.352, 0);
  bookGroup.add(coverPivot);
  const coverMesh = new THREE.Mesh(
    new THREE.BoxGeometry(L.book.w, L.book.coverT, L.book.d),
    [leatherPlain, leatherPlain, coverMat, coverInsideMat, leatherPlain, leatherPlain],
  );
  coverMesh.position.set(L.book.w / 2, 0, 0);
  coverMesh.castShadow = true;
  coverMesh.receiveShadow = true;
  hit(coverMesh, { hit: 'book' });
  coverPivot.add(coverMesh);
  // rounded spine fold on the cover
  const coverRound = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, L.book.d, 16), leatherPlain);
  coverRound.rotation.x = Math.PI / 2;
  coverRound.position.set(L.book.w / 2 - 1.34, 0, 0);
  coverPivot.add(coverRound);

  // crimson ribbon bookmark
  const ribbon = new THREE.Mesh(new THREE.PlaneGeometry(0.085, 0.72), new THREE.MeshStandardMaterial({ color: 0xd9383a, roughness: 0.6, side: THREE.DoubleSide }));
  ribbon.geometry.rotateX(-Math.PI / 2);
  ribbon.position.set(0.52, 0.008, 1.75 + 0.33);
  ribbon.rotation.y = 0.06;
  bookGroup.add(ribbon);

  // anchor for the DOM spread overlay (local to the book group)
  const spreadAnchor = new THREE.Object3D();
  spreadAnchor.position.set(L.book.hingeX, 0.36, 0);
  bookGroup.add(spreadAnchor);

  /* --------------------------------------------- film canisters + grease pencil */

  const canGroup = new THREE.Group();
  root.add(canGroup);
  const canAdd = (mesh) => {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    hit(mesh, { hit: 'bookings' });
    canGroup.add(mesh);
    return mesh;
  };
  const trayTopMat = std({ map: T.tray, roughness: 0.66, metalness: 0.18, envMapIntensity: 0.4 });
  const trayMat = std({ color: 0x1c1f24, roughness: 0.7, metalness: 0.15 });
  const tray = canAdd(new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.05, 2.0), [trayMat, trayMat, trayTopMat, trayMat, trayMat, trayMat]));
  tray.position.set(0, 0.025, 0.28);

  const canTex = [T.canAmbre, T.canOnyx, T.canHalide];
  const canXs = [-0.86, 0, 0.86];
  const canR = 0.34;
  const canLen = 1.05;
  canXs.forEach((cx, i) => {
    const cg = new THREE.CylinderGeometry(canR, canR, canLen, 44, 1, false);
    cg.rotateX(-Math.PI / 2);
    const sideMat = std({ map: canTex[i], roughness: 0.44, metalness: 0.45, envMapIntensity: 0.6 });
    const lidMat = std({ map: T.lid, roughness: 0.32, metalness: 0.8, envMapIntensity: 0.9 });
    const m = canAdd(new THREE.Mesh(cg, [sideMat, lidMat, lidMat]));
    m.position.set(cx, 0.05 + canR, 0);
    m.rotation.z = Math.PI; // brings the label to the top and reads left → right
  });

  // red grease pencil
  const pencil = new THREE.Group();
  pencil.position.set(L.pencil.dx, 0.05 + 0.078, L.pencil.dz);
  pencil.rotation.y = L.pencil.rotY;
  canGroup.add(pencil);
  const pencilAdd = (mesh) => {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    hit(mesh, { hit: 'bookings' });
    pencil.add(mesh);
    return mesh;
  };
  const waxRed = std({ color: 0xd9383a, roughness: 0.42, metalness: 0.05, envMapIntensity: 0.5 });
  const hexGeo = new THREE.CylinderGeometry(0.076, 0.076, 2.12, 6, 1);
  hexGeo.rotateZ(Math.PI / 2);
  const pBody = pencilAdd(new THREE.Mesh(hexGeo, waxRed));
  pBody.position.x = -0.38;
  const coneGeo = new THREE.ConeGeometry(0.074, 0.44, 18);
  coneGeo.rotateZ(-Math.PI / 2);
  const pCone = pencilAdd(new THREE.Mesh(coneGeo, std({ color: 0xc79a63, roughness: 0.62 })));
  pCone.position.x = 0.68 + 0.22;
  const tipGeo = new THREE.ConeGeometry(0.026, 0.15, 12);
  tipGeo.rotateZ(-Math.PI / 2);
  const pTip = pencilAdd(new THREE.Mesh(tipGeo, std({ color: 0xd9383a, roughness: 0.4 })));
  pTip.position.x = 1.12 + 0.07;
  const capGeo = new THREE.CylinderGeometry(0.079, 0.079, 0.13, 6, 1);
  capGeo.rotateZ(Math.PI / 2);
  const pCap = pencilAdd(new THREE.Mesh(capGeo, std({ color: 0x17191d, roughness: 0.5 })));
  pCap.position.x = -1.5;
  [-0.92, -0.8].forEach((bx) => {
    const bandGeo = new THREE.CylinderGeometry(0.0785, 0.0785, 0.05, 6, 1);
    bandGeo.rotateZ(Math.PI / 2);
    const band = pencilAdd(new THREE.Mesh(bandGeo, std({ color: 0x17191d, roughness: 0.5 })));
    band.position.x = bx;
  });

  /* ------------------------------------------------------- contact prints */

  const printGroup = new THREE.Group();
  root.add(printGroup);
  const printPaper = std({ color: 0xe9edf1, roughness: 0.86 });
  const mkPrint = (texture, y, rot, ox, oz, lift = 0) => {
    const topMat = std({ map: texture, roughness: 0.84, metalness: 0 });
    const pg = new THREE.BoxGeometry(2.3, 0.022, 1.84);
    const m = new THREE.Mesh(pg, [printPaper, printPaper, topMat, printPaper, printPaper, printPaper]);
    m.position.set(ox, y + lift, oz);
    m.rotation.y = rot;
    m.castShadow = true;
    m.receiveShadow = true;
    printGroup.add(m);
  };
  mkPrint(T.print1, 0.012, -0.075, 0.12, 0.16);
  mkPrint(T.print0, 0.036, 0, 0, 0);

  /* --------------------------------------------------- loose slide mounts */

  const mountsGroup = new THREE.Group();
  root.add(mountsGroup);
  const mountOffsets = [
    [0, 0, 0.0],
    [0.05, -0.04, 0.07],
    [-0.04, 0.05, -0.06],
    [0.07, 0.03, 0.1],
    [-0.03, -0.02, -0.09],
  ];
  const mountTop = std({ map: T.mountBlank, roughness: 0.6, metalness: 0.02 });
  const mountSide = std({ color: 0xcfd4d9, roughness: 0.62 });
  mountOffsets.forEach((o, i) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.045, 1.08), [mountSide, mountSide, mountTop, mountSide, mountSide, mountSide]);
    m.position.set(o[0], 0.024 + i * 0.047, o[1]);
    m.rotation.y = o[2] + (i === 4 ? 0.02 : 0);
    m.castShadow = true;
    m.receiveShadow = true;
    mountsGroup.add(m);
  });

  /* -------------------------------------------------------- negative strip */

  const negGroup = new THREE.Group();
  root.add(negGroup);
  const negMat = std({
    map: T.negStrip,
    transparent: true,
    alphaTest: 0.3,
    side: THREE.DoubleSide,
    roughness: 0.26,
    metalness: 0.12,
    emissive: new THREE.Color(0x8a4a12),
    emissiveIntensity: 0.22,
  });
  const negMesh = new THREE.Mesh(new THREE.BufferGeometry(), negMat);
  negMesh.castShadow = false;
  negMesh.receiveShadow = true;
  negGroup.add(negMesh);

  /* ------------------------------------------------------------- lights */

  const hemi = new THREE.HemisphereLight(0xdde7f4, 0x121418, 0.5);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xf2f6ff, 1.45);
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

  const fill = new THREE.DirectionalLight(0xa9c0da, 0.26);
  fill.position.set(-9, 8, 9);
  scene.add(fill);

  const glowLight = new THREE.PointLight(0xeaf2ff, 16, 26, 2);
  glowLight.position.set(TBL.x, 2.3, TBL.z + 0.5);
  scene.add(glowLight);

  return {
    scene,
    root,
    hitMeshes,
    lights: { hemi, key, fill, glowLight },
    deskMat,
    g: {
      tableGroup,
      glassMat,
      glowMat,
      slideMeshes,
      slideTopMats,
      slideSideMats,
      slideRest,
      power: { group: powerGroup, rockerPivot, rockerMat, ledMat },
      loupeGroup,
      lensMat,
      loupeTex,
      loupeCanvas,
      sheenMat,
      cameraGroup,
      shutterButton,
      apertureRing,
      shutterDisc,
      shutterDiscMat,
      bladeMat,
      bladeGrp,
      bookGroup,
      coverPivot,
      spreadAnchor,
      canGroup,
      pencil,
      printGroup,
      mountsGroup,
      negMesh,
    },
  };
}

// Rebuild the negative-strip ribbon for the active orientation.
export function buildNegRibbon(mesh, pts) {
  const curve = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0.02, z)));
  const segs = 140;
  const halfW = 0.31;
  const positions = new Float32Array((segs + 1) * 2 * 3);
  const uvs = new Float32Array((segs + 1) * 2 * 2);
  const indices = [];
  const p = new THREE.Vector3();
  const tan = new THREE.Vector3();
  const side = new THREE.Vector3();
  for (let i = 0; i <= segs; i += 1) {
    const t = i / segs;
    curve.getPointAt(t, p);
    curve.getTangentAt(t, tan);
    side.set(-tan.z, 0, tan.x).normalize();
    // slight waviness so the strip does not look glued flat
    const wave = 0.014 + 0.016 * Math.pow(Math.abs(Math.sin(t * Math.PI * 3.2)), 1.8);
    for (let s = 0; s < 2; s += 1) {
      const sgn = s === 0 ? -1 : 1;
      const k = (i * 2 + s) * 3;
      positions[k] = p.x + side.x * halfW * sgn;
      positions[k + 1] = wave + (s === 0 ? 0.0 : 0.012);
      positions[k + 2] = p.z + side.z * halfW * sgn;
      const ku = (i * 2 + s) * 2;
      // u runs along the strip (canvas x = film length), v across its width
      uvs[ku] = t;
      uvs[ku + 1] = s;
    }
    if (i < segs) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  mesh.geometry.dispose();
  mesh.geometry = geo;
}
