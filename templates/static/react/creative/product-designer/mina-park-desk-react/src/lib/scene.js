// Assembles the whole 3D desk from procedural textures: desk mat, laptop (base + hinged lid),
// PORT / FOLIO folder (inner base, four tabs, flipping cover with sticky notes, personal file
// card, four fanned sheets, pick-up-my-phone note), acrylic lanyard badge, tools sheet, phone,
// iced matcha latte on a walnut coaster and a sticker sheet.
import * as THREE from 'three';
import { LAYOUT } from './layout.js';
import { toTexture, rng, makeCanvas, roundRect, downscale } from './canvas.js';
import * as Paper from './texPaper.js';
import * as Desk from './texDesk.js';
import * as Badge from './texBadge.js';
import * as Screen from './texScreen.js';
import { PORTRAIT_URI } from '../portraitData.js';
import { SHEETS, TOOLS } from '../data/portfolio.js';

function roundedRectShape(w, d, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -d / 2;
  const rr = Math.min(r, w / 2, d / 2);
  s.moveTo(x + rr, y);
  s.lineTo(x + w - rr, y);
  s.quadraticCurveTo(x + w, y, x + w, y + rr);
  s.lineTo(x + w, y + d - rr);
  s.quadraticCurveTo(x + w, y + d, x + w - rr, y + d);
  s.lineTo(x + rr, y + d);
  s.quadraticCurveTo(x, y + d, x, y + d - rr);
  s.lineTo(x, y + rr);
  s.quadraticCurveTo(x, y, x + rr, y);
  return s;
}

// Rounded-rect slab lying flat on the desk from y=0 up to y=t.
function slab(w, d, r, t) {
  const g = new THREE.ExtrudeGeometry(roundedRectShape(w, d, r), { depth: t, bevelEnabled: false, curveSegments: 10 });
  g.rotateX(-Math.PI / 2);
  return g;
}

function flatPlane(w, d, mat, up = true) {
  const g = new THREE.PlaneGeometry(w, d);
  g.rotateX(up ? -Math.PI / 2 : Math.PI / 2);
  const m = new THREE.Mesh(g, mat);
  return m;
}

function starShape(outer, inner, points = 5) {
  const s = new THREE.Shape();
  for (let i = 0; i < points * 2; i += 1) {
    const rr = i % 2 === 0 ? outer : inner;
    const a = (i * Math.PI) / points + Math.PI / 2;
    const x = Math.cos(a) * rr, y = Math.sin(a) * rr;
    if (i === 0) s.moveTo(x, y); else s.lineTo(x, y);
  }
  s.closePath();
  return s;
}

function heartShape(s) {
  const sh = new THREE.Shape();
  sh.moveTo(0, -s * 0.46);
  sh.bezierCurveTo(-s * 0.86, s * 0.06, -s * 0.42, s * 0.62, 0, s * 0.18);
  sh.bezierCurveTo(s * 0.42, s * 0.62, s * 0.86, s * 0.06, 0, -s * 0.46);
  return sh;
}

function ribbonGeometry(curve, width, segments = 64, lift = null) {
  const pos = [];
  const uv = [];
  const idx = [];
  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments;
    const p = curve.getPoint(t);
    const tan = curve.getTangent(t);
    // perpendicular in the XZ plane
    const nx = -tan.z, nz = tan.x;
    const nl = Math.hypot(nx, nz) || 1;
    const ox = (nx / nl) * width * 0.5;
    const oz = (nz / nl) * width * 0.5;
    const y = p.y + (lift ? lift(t) : 0);
    pos.push(p.x + ox, y, p.z + oz, p.x - ox, y, p.z - oz);
    uv.push(t, 1, t, 0);
    if (i < segments) {
      const a = i * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export async function buildScene() {
  // ---- portrait image first (needed by the card texture)
  const portraitImg = new Image();
  portraitImg.src = PORTRAIT_URI;
  await portraitImg.decode().catch(() => {});

  // ---- textures -----------------------------------------------------------
  const txDesk = toTexture(Desk.buildDeskMat(), { repeat: true, anisotropy: 8 });
  txDesk.repeat.set(5, 3.6);
  const txDeskBump = toTexture(Desk.buildDeskMatBump(), { repeat: true, data: true });
  txDeskBump.repeat.set(5, 3.6);
  const txLid = toTexture(downscale(Desk.buildLidExterior(), 0.66));
  const txDeck = toTexture(downscale(Desk.buildKeyboardDeck(), 0.66));
  const txCoaster = toTexture(downscale(Desk.buildCoaster(), 0.72));
  const txMatcha = toTexture(downscale(Desk.buildMatchaLiquid(), 0.68));
  const toolsBuilt = Desk.buildToolsSheet();
  const txTools = toTexture(downscale(toolsBuilt.canvas, 0.7));
  const txStickers = toTexture(downscale(Desk.buildStickerSheet(), 0.72));
  const txLanyard = toTexture(Desk.buildLanyard(), { repeat: true });
  txLanyard.wrapS = THREE.RepeatWrapping;
  txLanyard.repeat.set(7, 1);

  const txFolderFront = toTexture(downscale(Paper.buildFolderFront(), 0.66));
  const txFolderInner = toTexture(downscale(Paper.buildFolderInner(), 0.66));
  const txHeart = toTexture(downscale(Paper.buildStickyHeart(), 0.78));
  const txLemon = toTexture(downscale(Paper.buildStickyLemon(), 0.78));
  const txPickPhone = toTexture(downscale(Paper.buildPickPhoneNote(), 0.78));
  const cardBuilt = Paper.buildCard(portraitImg);
  const txCard = toTexture(downscale(cardBuilt.canvas, 0.66));
  const sheetCanvases = Paper.buildAllSheets();
  const txSheets = sheetCanvases.map((cv) => toTexture(downscale(cv, 0.68)));
  const txTabs = LAYOUT.tabs.map((t) => toTexture(downscale(Paper.buildTab(t.label, t.color), 0.8)));

  const idFront = Badge.buildIdFront();
  const idBack = Badge.buildIdBack();
  const txIdFront = toTexture(downscale(idFront.canvas, 0.75));
  const txIdBack = toTexture(downscale(idBack.canvas, 0.75));
  const txAcrylic = toTexture(downscale(Badge.buildAcrylic(), 0.68));

  const txScreenGlow = toTexture(downscale(Screen.buildScreenGlow(), 0.66));
  const txPhoneWall = toTexture(downscale(Screen.buildPhoneWallpaper(), 0.68));

  // tool-row highlight (soft rounded band)
  const hlCanvas = makeCanvas(256, 128);
  {
    const c = hlCanvas.getContext('2d');
    const g = c.createLinearGradient(0, 0, 256, 0);
    g.addColorStop(0, 'rgba(231,212,122,0.15)');
    g.addColorStop(0.12, 'rgba(231,212,122,0.85)');
    g.addColorStop(0.88, 'rgba(231,212,122,0.85)');
    g.addColorStop(1, 'rgba(231,212,122,0.15)');
    roundRect(c, 4, 10, 248, 108, 22);
    c.fillStyle = g;
    c.fill();
  }
  const txHighlight = toTexture(downscale(hlCanvas, 0.5));

  // ---- materials ----------------------------------------------------------
  const matPaper = (map) => new THREE.MeshStandardMaterial({ map, alphaTest: 0.5, roughness: 0.95, metalness: 0 });
  const matMetalDark = new THREE.MeshStandardMaterial({ color: 0x4c5158, roughness: 0.42, metalness: 0.72 });

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0d0f12);

  const hitMeshes = [];

  // ---- desk mat -------------------------------------------------------------
  const desk = flatPlane(44, 32, new THREE.MeshStandardMaterial({ map: txDesk, bumpMap: txDeskBump, bumpScale: 0.6, roughness: 0.97, metalness: 0.02 }));
  desk.position.set(0, 0, 0.4);
  desk.receiveShadow = true;
  scene.add(desk);

  // ---- laptop ---------------------------------------------------------------
  const L = LAYOUT.laptop;
  const laptopGroup = new THREE.Group();
  scene.add(laptopGroup);

  const base = new THREE.Mesh(slab(L.w, L.d, 0.3, L.baseH), matMetalDark);
  base.position.set(L.cx, 0, L.cz);
  base.castShadow = true;
  base.receiveShadow = true;
  laptopGroup.add(base);

  const deck = flatPlane(L.w, L.d, new THREE.MeshStandardMaterial({ map: txDeck, alphaTest: 0.5, roughness: 0.48, metalness: 0.4 }));
  deck.position.set(L.cx, L.baseH + 0.004, L.cz);
  deck.receiveShadow = true;
  deck.userData.hit = 'laptop';
  laptopGroup.add(deck);
  hitMeshes.push(deck);

  const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, L.w - 1.2, 16), matMetalDark);
  hinge.rotation.z = Math.PI / 2;
  hinge.position.set(L.cx, L.pivotY, L.hingeZ);
  hinge.castShadow = true;
  laptopGroup.add(hinge);

  const lidPivot = new THREE.Group();
  lidPivot.position.set(L.cx, L.pivotY, L.hingeZ);
  laptopGroup.add(lidPivot);

  const lidBody = new THREE.Mesh(slab(L.w, L.d, 0.3, L.lidT), matMetalDark);
  lidBody.position.set(0, 0, L.d / 2);
  lidBody.castShadow = true;
  lidPivot.add(lidBody);

  const lidTop = flatPlane(L.w, L.d, new THREE.MeshStandardMaterial({ map: txLid, alphaTest: 0.5, roughness: 0.46, metalness: 0.42 }));
  lidTop.position.set(0, L.lidT + 0.004, L.d / 2);
  lidTop.userData.hit = 'laptop';
  lidPivot.add(lidTop);
  hitMeshes.push(lidTop);

  const bezel = flatPlane(L.w - 0.62, L.d - 0.72, new THREE.MeshStandardMaterial({ color: 0x090b0f, roughness: 0.35, metalness: 0.2 }), false);
  bezel.position.set(0, -0.006, L.screenZ);
  lidPivot.add(bezel);

  const screenMesh = flatPlane(L.screenW, L.screenD, new THREE.MeshBasicMaterial({ map: txScreenGlow, toneMapped: false }), false);
  screenMesh.position.set(0, -0.014, L.screenZ);
  lidPivot.add(screenMesh);

  // ---- folder -----------------------------------------------------------------
  const F = LAYOUT.folder;
  const folderGroup = new THREE.Group();
  folderGroup.position.set(F.x, F.y, F.z);
  scene.add(folderGroup);

  const innerBase = flatPlane(F.w, F.d, matPaper(txFolderInner));
  innerBase.position.set(0, 0.014, 0);
  innerBase.receiveShadow = true;
  folderGroup.add(innerBase);

  // tabs (attached to the inner back, poke above the folder edge)
  const tabGroup = new THREE.Group();
  folderGroup.add(tabGroup);
  const TW = LAYOUT.tab.w, TD = LAYOUT.tab.d;
  LAYOUT.tabs.forEach((t, i) => {
    const tab = flatPlane(TW, TD, matPaper(txTabs[i]));
    tab.position.set(t.wx - F.x, t.y, t.z - F.z);
    tab.rotation.y = t.rotZ;
    tab.castShadow = true;
    tab.userData.hit = 'folder';
    tabGroup.add(tab);
    hitMeshes.push(tab);
  });

  // sheets (tucked inside, then fanned out)
  const S = LAYOUT.sheet;
  const sheetMeshes = SHEETS.map((s, i) => {
    const m = flatPlane(S.w, S.d, matPaper(txSheets[i]));
    m.castShadow = true;
    m.receiveShadow = true;
    m.userData.hit = 'sheet';
    m.userData.index = i;
    folderGroup.add(m);
    hitMeshes.push(m);
    return m;
  });

  // personal file card
  const C = LAYOUT.card;
  const cardMesh = flatPlane(C.w, C.d, matPaper(txCard));
  cardMesh.castShadow = true;
  cardMesh.receiveShadow = true;
  cardMesh.userData.hit = 'card';
  cardMesh.userData.hits = cardBuilt.hits;
  folderGroup.add(cardMesh);
  hitMeshes.push(cardMesh);

  // cover (hinged at the left spine)
  const coverPivot = new THREE.Group();
  coverPivot.position.set(F.hingeLocalX, F.coverYClosed, 0);
  folderGroup.add(coverPivot);

  const coverFront = flatPlane(F.w, F.d, matPaper(txFolderFront));
  coverFront.position.set(F.w / 2, 0.006, 0);
  coverFront.castShadow = true;
  coverFront.userData.hit = 'folder';
  coverPivot.add(coverFront);
  hitMeshes.push(coverFront);

  // inner side of the cover: mirrored in u so it reads correctly once flipped open
  const backTex = txFolderInner.clone();
  backTex.needsUpdate = true;
  backTex.wrapS = THREE.RepeatWrapping;
  backTex.repeat.x = -1;
  backTex.offset.x = 1;
  const coverBack = flatPlane(F.w, F.d, matPaper(backTex), false);
  coverBack.position.set(F.w / 2, -0.004, 0);
  coverPivot.add(coverBack);

  // sticky notes + clip on the cover
  const noteHeart = flatPlane(2.1, 2.1, matPaper(txHeart));
  noteHeart.position.set(F.w / 2 + 2.28, 0.02, -1.42);
  noteHeart.rotation.y = -0.05;
  noteHeart.castShadow = true;
  noteHeart.userData.hit = 'folder';
  coverPivot.add(noteHeart);
  hitMeshes.push(noteHeart);

  const noteLemon = flatPlane(1.56, 1.56, matPaper(txLemon));
  noteLemon.position.set(F.w / 2 + 1.42, 0.014, -2.08);
  noteLemon.rotation.y = 0.09;
  noteLemon.castShadow = true;
  noteLemon.userData.hit = 'folder';
  coverPivot.add(noteLemon);
  hitMeshes.push(noteLemon);

  const clipMat = new THREE.MeshStandardMaterial({ color: 0xd9dde4, roughness: 0.25, metalness: 1 });
  const clip = new THREE.Group();
  const clipCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.16, 0.03, -0.34), new THREE.Vector3(-0.16, 0.05, -0.06), new THREE.Vector3(0.02, 0.06, 0.22),
    new THREE.Vector3(0.2, 0.05, 0.04), new THREE.Vector3(0.16, 0.055, -0.2), new THREE.Vector3(0.0, 0.06, -0.3),
  ]);
  const clipMesh = new THREE.Mesh(new THREE.TubeGeometry(clipCurve, 48, 0.022, 8, false), clipMat);
  clipMesh.castShadow = true;
  clip.add(clipMesh);
  clip.position.set(F.w / 2 + 1.45, 0.03, -2.36);
  clip.rotation.y = 0.25;
  coverPivot.add(clip);

  // "pick up my phone" note (stays on the folder)
  const notePhone = flatPlane(2.38, 0.74, matPaper(txPickPhone));
  notePhone.castShadow = true;
  notePhone.receiveShadow = true;
  notePhone.userData.hit = 'notePhone';
  folderGroup.add(notePhone);
  hitMeshes.push(notePhone);

  // ---- ID badge + lanyard --------------------------------------------------------
  const B = LAYOUT.badge;
  const badgeGroup = new THREE.Group();
  badgeGroup.position.set(B.x, B.baseY, B.z);
  badgeGroup.rotation.y = B.yaw;
  scene.add(badgeGroup);

  const cardPivot = new THREE.Group();
  cardPivot.rotation.x = -Math.PI / 2;
  cardPivot.position.set(0, 0.085, 0);
  badgeGroup.add(cardPivot);

  const flipGroup = new THREE.Group();
  cardPivot.add(flipGroup);

  const matPrint = new THREE.MeshStandardMaterial({ map: txIdFront, alphaTest: 0.5, roughness: 0.55, metalness: 0.05 });
  const matPrintBack = new THREE.MeshStandardMaterial({ map: txIdBack, alphaTest: 0.5, roughness: 0.55, metalness: 0.05 });
  const matAcrylic = new THREE.MeshStandardMaterial({
    map: txAcrylic, transparent: true, roughness: 0.07, metalness: 0.15,
    depthWrite: false, side: THREE.DoubleSide,
  });

  const printFront = new THREE.Mesh(new THREE.PlaneGeometry(B.cardW, B.cardD), matPrint);
  printFront.position.set(0, B.cardDy, 0.034);
  printFront.castShadow = true;
  printFront.userData.hit = 'idCard';
  flipGroup.add(printFront);
  hitMeshes.push(printFront);

  const printBack = new THREE.Mesh(new THREE.PlaneGeometry(B.cardW, B.cardD), matPrintBack);
  printBack.position.set(0, B.cardDy, -0.034);
  printBack.rotation.y = Math.PI;
  printBack.userData.hit = 'idCard';
  printBack.userData.hits = idBack.hits;
  flipGroup.add(printBack);
  hitMeshes.push(printBack);

  const acrylicFront = new THREE.Mesh(new THREE.PlaneGeometry(B.sleeveW, B.sleeveD), matAcrylic);
  acrylicFront.position.set(0, 0, 0.068);
  acrylicFront.renderOrder = 4;
  acrylicFront.userData.hit = 'idCard';
  flipGroup.add(acrylicFront);
  hitMeshes.push(acrylicFront);

  const acrylicBack = new THREE.Mesh(new THREE.PlaneGeometry(B.sleeveW, B.sleeveD), matAcrylic);
  acrylicBack.position.set(0, 0, -0.068);
  acrylicBack.rotation.y = Math.PI;
  acrylicBack.renderOrder = 3;
  flipGroup.add(acrylicBack);

  // clip ring + charms (stay put while the card flips)
  const clipGroup = new THREE.Group();
  badgeGroup.add(clipGroup);
  const silver = new THREE.MeshStandardMaterial({ color: 0xdfe3ea, roughness: 0.22, metalness: 1 });
  const gunmetal = new THREE.MeshStandardMaterial({ color: 0x2a3050, roughness: 0.25, metalness: 0.7 });

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.048, 12, 40), silver);
  ring.rotation.x = Math.PI / 2;
  ring.position.set(0.33, 0.14, -1.33);
  ring.castShadow = true;
  clipGroup.add(ring);

  const swivel = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.03, 10, 28), silver);
  swivel.rotation.x = Math.PI / 2;
  swivel.position.set(0.33, 0.115, -1.12);
  swivel.castShadow = true;
  clipGroup.add(swivel);

  const strap = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.3), silver);
  strap.position.set(0.33, 0.095, -1.03);
  clipGroup.add(strap);

  const starCharm = new THREE.Mesh(new THREE.ExtrudeGeometry(starShape(0.24, 0.1, 5), { depth: 0.05, bevelEnabled: false }), silver);
  starCharm.rotation.x = -Math.PI / 2;
  starCharm.position.set(0.98, 0.06, -1.5);
  starCharm.castShadow = true;
  clipGroup.add(starCharm);

  const heartCharm = new THREE.Mesh(new THREE.ExtrudeGeometry(heartShape(0.42), { depth: 0.055, bevelEnabled: false }), gunmetal);
  heartCharm.rotation.x = -Math.PI / 2;
  heartCharm.position.set(1.08, 0.055, -1.14);
  heartCharm.rotation.z = 0.3;
  heartCharm.castShadow = true;
  clipGroup.add(heartCharm);

  // lanyard ribbon, world-space curve from the ring up and off the top-left edge
  const ringWorld = new THREE.Vector3(0.33, 0.14, -1.33).applyEuler(new THREE.Euler(0, B.yaw, 0)).add(new THREE.Vector3(B.x, B.baseY, B.z));
  const rw = (dx, dy, dz) => new THREE.Vector3(ringWorld.x + dx, ringWorld.y + dy, ringWorld.z + dz);
  const ribbonCurve = new THREE.CatmullRomCurve3([
    rw(0.0, -0.05, 0.0),
    rw(-0.35, -0.175, -0.5),
    rw(-1.05, -0.425, -1.1),
    rw(-1.9, -0.435, -1.6),
    rw(-2.7, -0.425, -2.3),
    rw(-3.25, -0.415, -3.2),
    rw(-3.65, -0.405, -4.15),
  ]);
  const ribbon = new THREE.Mesh(
    ribbonGeometry(ribbonCurve, 0.46, 96, (t) => Math.sin(t * Math.PI) * 0.03),
    new THREE.MeshStandardMaterial({ map: txLanyard, roughness: 0.9, metalness: 0, side: THREE.DoubleSide })
  );
  ribbon.receiveShadow = true;
  ribbon.castShadow = true;
  // ribbon geometry is built around the landscape ring anchor; the group moves the pivot to the ring
  ribbon.position.set(-ringWorld.x, -ringWorld.y, -ringWorld.z);
  const ribbonGroup = new THREE.Group();
  ribbonGroup.add(ribbon);
  ribbonGroup.position.copy(ringWorld);
  scene.add(ribbonGroup);
  const ringAnchor = { dx: ringWorld.x - B.x, dz: ringWorld.z - B.z, y: ringWorld.y };

  // ---- tools sheet ----------------------------------------------------------------
  const T = LAYOUT.tools;
  const toolsGroup = new THREE.Group();
  scene.add(toolsGroup);
  const toolsMesh = flatPlane(T.w, T.d, matPaper(txTools));
  toolsMesh.rotation.y = T.rotY;
  toolsMesh.position.set(T.x, 0.014, T.z);
  toolsMesh.receiveShadow = true;
  toolsMesh.castShadow = true;
  toolsMesh.userData.hit = 'toolsSheet';
  toolsMesh.userData.hits = toolsBuilt.hits;
  toolsGroup.add(toolsMesh);
  hitMeshes.push(toolsMesh);

  // hover highlight band (mesh-local plane; parent faces +Y)
  const hlW = T.w * 0.47, hlH = T.d * 0.128;
  const highlight = new THREE.Mesh(new THREE.PlaneGeometry(hlW, hlH), new THREE.MeshBasicMaterial({ map: txHighlight, transparent: true, depthWrite: false, toneMapped: false }));
  highlight.position.set(0, 0, 0.004);
  highlight.renderOrder = 2;
  highlight.visible = false;
  toolsMesh.add(highlight);

  // ---- phone ---------------------------------------------------------------------
  const P = LAYOUT.phone;
  const phoneGroup = new THREE.Group();
  phoneGroup.position.set(P.x, 0.14, P.z);
  phoneGroup.rotation.y = P.rotY;
  scene.add(phoneGroup);

  const phoneBody = new THREE.Mesh(slab(P.w, P.d, 0.25, P.bodyT), new THREE.MeshStandardMaterial({ color: 0x15171c, roughness: 0.3, metalness: 0.72 }));
  phoneBody.castShadow = true;
  phoneBody.userData.hit = 'phone';
  phoneGroup.add(phoneBody);
  hitMeshes.push(phoneBody);

  const phoneScreen = flatPlane(P.screenW, P.screenD, new THREE.MeshStandardMaterial({ map: txPhoneWall, alphaTest: 0.5, roughness: 0.22, metalness: 0.15, emissive: 0x0e1530, emissiveIntensity: 0.35 }));
  phoneScreen.position.set(0, P.bodyT + 0.004, 0);
  phoneScreen.userData.hit = 'phone';
  phoneGroup.add(phoneScreen);
  hitMeshes.push(phoneScreen);

  // ---- iced matcha latte + coaster ---------------------------------------------------
  const M = LAYOUT.matcha;
  const matchaGroup = new THREE.Group();
  matchaGroup.position.set(M.x, 0, M.z);
  scene.add(matchaGroup);

  const coaster = new THREE.Mesh(
    new THREE.CylinderGeometry(1.72, 1.72, 0.1, 64),
    [new THREE.MeshStandardMaterial({ color: 0x4c3121, roughness: 0.8 }), new THREE.MeshStandardMaterial({ map: txCoaster, roughness: 0.72 }), new THREE.MeshStandardMaterial({ color: 0x3a2418, roughness: 0.85 })]
  );
  coaster.position.y = 0.05;
  coaster.castShadow = true;
  coaster.receiveShadow = true;
  matchaGroup.add(coaster);

  // fluted glass (open cylinder displaced by a sine wave)
  const glassGeo = new THREE.CylinderGeometry(1.06, 0.94, 1.62, 120, 1, true);
  {
    const pos = glassGeo.attributes.position;
    for (let i = 0; i < pos.count; i += 1) {
      const x = pos.getX(i), z = pos.getZ(i);
      const th = Math.atan2(z, x);
      const f = 1 + 0.045 * Math.sin(th * 16);
      pos.setX(i, x * f);
      pos.setZ(i, z * f);
    }
    glassGeo.computeVertexNormals();
  }
  const glass = new THREE.Mesh(glassGeo, new THREE.MeshStandardMaterial({
    color: 0xdcebf2, roughness: 0.06, metalness: 0.18, transparent: true, opacity: 0.26,
    side: THREE.DoubleSide, depthWrite: false,
  }));
  glass.position.y = 0.1 + 0.81;
  glass.renderOrder = 6;
  matchaGroup.add(glass);

  const glassRim = new THREE.Mesh(new THREE.TorusGeometry(1.062, 0.03, 10, 72), new THREE.MeshStandardMaterial({ color: 0xeaf4f8, roughness: 0.06, metalness: 0.15, transparent: true, opacity: 0.55 }));
  glassRim.rotation.x = Math.PI / 2;
  glassRim.position.y = 0.1 + 1.62;
  matchaGroup.add(glassRim);

  const glassBase = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.04, 64), new THREE.MeshStandardMaterial({ color: 0xcfe0e8, roughness: 0.1, transparent: true, opacity: 0.4 }));
  glassBase.position.y = 0.12;
  matchaGroup.add(glassBase);

  const matcha = new THREE.Mesh(new THREE.CircleGeometry(0.965, 72), new THREE.MeshStandardMaterial({ map: txMatcha, roughness: 0.32, metalness: 0 }));
  matcha.rotation.x = -Math.PI / 2;
  matcha.position.y = 0.1 + 1.42;
  matchaGroup.add(matcha);

  const iceMat = new THREE.MeshStandardMaterial({ color: 0xf3f8f5, roughness: 0.16, metalness: 0.05, transparent: true, opacity: 0.62 });
  const ir = rng(909);
  const iceGeo = new THREE.BoxGeometry(0.36, 0.26, 0.36);
  for (let i = 0; i < 7; i += 1) {
    const ice = new THREE.Mesh(iceGeo, iceMat);
    const a = ir() * Math.PI * 2;
    const rr = 0.18 + ir() * 0.52;
    const baseY = 0.1 + 1.42 + 0.06 + (i % 2) * 0.04;
    ice.position.set(Math.cos(a) * rr, baseY, Math.sin(a) * rr);
    const baseRy = ir() * 1.6;
    ice.rotation.set(ir() * 0.5 - 0.25, baseRy, ir() * 0.5 - 0.25);
    ice.userData = { ice: true, baseY, baseRy, phase: i * 1.37 };
    ice.renderOrder = 5;
    matchaGroup.add(ice);
  }

  // ---- sticker backing sheet (left edge prop) --------------------------------------
  const ST = LAYOUT.stickers;
  const stickerSheet = flatPlane(ST.w, ST.d, matPaper(txStickers));
  stickerSheet.position.set(ST.x, 0.012, ST.z);
  stickerSheet.rotation.y = ST.rotY;
  stickerSheet.receiveShadow = true;
  stickerSheet.castShadow = true;
  scene.add(stickerSheet);

  // ---- lights ------------------------------------------------------------------
  const hemi = new THREE.HemisphereLight(0xc4d0f2, 0x15161a, 0.85);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xfff1e0, 2.35);
  key.position.set(-7, 16, -5.5);
  key.target.position.set(0.4, 0, 0.6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -11.5;
  key.shadow.camera.right = 11.5;
  key.shadow.camera.top = 9.5;
  key.shadow.camera.bottom = -9.5;
  key.shadow.camera.near = 2;
  key.shadow.camera.far = 38;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.025;
  scene.add(key);
  scene.add(key.target);

  const fill = new THREE.DirectionalLight(0x9db4ff, 0.55);
  fill.position.set(9, 9, 7);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xffd9c4, 0.35);
  rim.position.set(2, 5, -12);
  scene.add(rim);

  return {
    scene,
    hitMeshes,
    group: { laptopGroup, lidPivot, folderGroup, coverPivot, badgeGroup, flipGroup, clipGroup, toolsGroup, phoneGroup, matchaGroup, stickerGroup: stickerSheet, ribbonGroup },
    mesh: { desk, base, deck, lidTop, screenMesh, cardMesh, sheetMeshes, notePhone, coverFront, coverBack, toolsMesh, highlight, phoneBody, phoneScreen, matchaGroup, ribbon, noteHeart, noteLemon, stickerSheet, innerBase, tabGroup },
    data: {
      cardHits: cardBuilt.hits,
      cardW: 1920, cardH: 1270,
      idBackHits: idBack.hits, idW: idBack.W, idH: idBack.H,
      toolsHits: toolsBuilt.hits, toolsW: toolsBuilt.W, toolsH: toolsBuilt.H,
      toolCount: TOOLS.length,
    },
    textures: { txHighlight },
    ringAnchor,
  };
}
