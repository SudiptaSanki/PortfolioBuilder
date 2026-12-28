import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { STAGE } from '../data/site.js';
import { clamp, lerp, lerp3, smoothstep, segment, pad2 } from '../lib/math.js';

const debug = (patch) => {
  if (typeof window === 'undefined') return;
  window.__pilar = Object.assign(window.__pilar || {}, patch);
};

const WHEEL_RADIUS = 0.52;
const ROAD_DISTANCE = 360;
const WHEEL_BASE = 8.9;
const DOOR_OPEN_DEG = 110;

const ROAD_ITEMS = [
  {
    id: '01',
    title: 'Steel Structures',
    line: 'HEB 220 primary frames · S355 · ±1.5 mm erection. Every lift modelled before it leaves the yard.',
    tag: '3,200 t'
  },
  {
    id: '02',
    title: 'Concrete & Caissons',
    line: '38 caissons to 24 m, C40/50 raft and post-tensioned slabs poured to a 640-day programme.',
    tag: '6,400 m³'
  },
  {
    id: '03',
    title: 'Civil Infrastructure',
    line: 'River crossings, underpasses and retaining works staged around live roads and flood windows.',
    tag: '142 m span'
  },
  {
    id: '04',
    title: 'Facade & Envelope',
    line: '1,840 unitized panels hung off a surveyed anchor zone for a 2.4 kN/m² wind load.',
    tag: '1,840 panels'
  }
];

function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeSkyTexture() {
  return canvasTexture(32, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#04070c');
    g.addColorStop(0.28, '#0a1522');
    g.addColorStop(0.46, '#15283d');
    g.addColorStop(0.58, '#33465a');
    g.addColorStop(0.64, '#6e4a34');
    g.addColorStop(0.71, '#1b2735');
    g.addColorStop(0.86, '#0c121a');
    g.addColorStop(1, '#070a0f');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}

function makeContainerSideTexture() {
  return canvasTexture(1400, 360, (ctx, w, h) => {
    ctx.fillStyle = '#1b293b';
    ctx.fillRect(0, 0, w, h);
    // corrugated ribs
    for (let x = 0; x < w; x += 26) {
      const g = ctx.createLinearGradient(x, 0, x + 26, 0);
      g.addColorStop(0, 'rgba(255,255,255,0.07)');
      g.addColorStop(0.45, 'rgba(6,10,16,0.16)');
      g.addColorStop(0.55, 'rgba(6,10,16,0.28)');
      g.addColorStop(1, 'rgba(255,255,255,0.05)');
      ctx.fillStyle = g;
      ctx.fillRect(x, 0, 26, h);
    }
    // top rail + lower shadow
    ctx.fillStyle = '#0c141f';
    ctx.fillRect(0, 0, w, 20);
    ctx.fillRect(0, h - 42, w, 42);
    ctx.fillStyle = '#f97316';
    ctx.fillRect(0, h - 38, w, 10);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, h - 24, w * 0.42, 5);

    // brand block
    ctx.fillStyle = '#f3f5f8';
    ctx.font = '900 108px "Archivo Black", Impact, sans-serif';
    ctx.fillText('PILAR', 52, 152);
    ctx.fillStyle = '#f97316';
    ctx.fillRect(396, 68, 10, 92);

    ctx.fillStyle = '#9fc9e4';
    ctx.font = '600 22px "IBM Plex Mono", monospace';
    ctx.fillText('STRUCTURAL LOGISTICS', 434, 104);
    ctx.fillStyle = '#f3f5f8';
    ctx.font = '500 22px "IBM Plex Mono", monospace';
    ctx.fillText('HEB 220 · S355 · 24 t GVW', 434, 142);

    // schematic I-section on the right
    const bx = 1040;
    const by = 58;
    ctx.strokeStyle = '#f3f5f8';
    ctx.lineWidth = 6;
    ctx.strokeRect(bx, by, 150, 14);
    ctx.strokeRect(bx, by + 116, 150, 14);
    ctx.strokeRect(bx + 61, by + 14, 28, 102);
    ctx.strokeStyle = 'rgba(56,189,248,0.7)';
    ctx.lineWidth = 2;
    ctx.strokeRect(bx - 16, by - 16, 182, 162);
    ctx.fillStyle = '#9fc9e4';
    ctx.font = '500 18px "IBM Plex Mono", monospace';
    ctx.fillText('SECTION 220', bx - 14, by + 180);

    // unit id
    ctx.fillStyle = 'rgba(243,245,248,0.34)';
    ctx.font = '500 20px "IBM Plex Mono", monospace';
    ctx.fillText('PLR-220-09', 52, 232);
    ctx.fillText('MAX GROSS 24,000 KG', w - 300, 232);
  });
}

function makeDoorTexture(withBadge) {
  return canvasTexture(360, 760, (ctx, w, h) => {
    ctx.fillStyle = '#213145';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 56) {
      ctx.fillStyle = 'rgba(5,9,15,0.22)';
      ctx.fillRect(0, y, w, 10);
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      ctx.fillRect(0, y + 10, w, 4);
    }
    ctx.strokeStyle = '#0a111b';
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    if (withBadge) {
      ctx.fillStyle = '#f97316';
      ctx.fillRect(0, h - 86, w, 32);
      ctx.fillStyle = '#f3f5f8';
      ctx.font = '900 42px "Archivo Black", Impact, sans-serif';
      ctx.fillText('PILAR', 34, h - 38);
      ctx.fillStyle = '#9fc9e4';
      ctx.font = '600 18px "IBM Plex Mono", monospace';
      ctx.fillText('DOOR 02 / 110°', 196, h - 45);
    } else {
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(32, 38, 96, 8);
      ctx.fillStyle = '#f3f5f8';
      ctx.font = '600 20px "IBM Plex Mono", monospace';
      ctx.fillText('KEEP CLEAR', 32, 76);
      ctx.fillText('PORTAL', 32, 104);
    }
  });
}

function makeAsphaltTexture() {
  const tex = canvasTexture(256, 512, (ctx, w, h) => {
    ctx.fillStyle = '#161b22';
    ctx.fillRect(0, 0, w, h);
    let s = 918273;
    const rnd = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    for (let i = 0; i < 1300; i += 1) {
      const v = 22 + Math.floor(rnd() * 26);
      ctx.fillStyle = `rgba(${v},${v + 4},${v + 9},${0.22 + rnd() * 0.3})`;
      ctx.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2.4, 1 + rnd() * 2.4);
    }
    ctx.strokeStyle = 'rgba(0,0,0,0.2)';
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(w * 0.28, 0);
    ctx.lineTo(w * 0.28, h);
    ctx.moveTo(w * 0.72, 0);
    ctx.lineTo(w * 0.72, h);
    ctx.stroke();
  });
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 26);
  return tex;
}

function makeGlowTexture(color = '255,145,70') {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
    g.addColorStop(0, `rgba(${color},0.95)`);
    g.addColorStop(0.35, `rgba(${color},0.34)`);
    g.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}

function makeShadowTexture() {
  const tex = canvasTexture(256, 512, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const g = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.62);
    g.addColorStop(0, 'rgba(0,0,0,0.72)');
    g.addColorStop(0.52, 'rgba(0,0,0,0.45)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.scale(1, 1.7);
    ctx.translate(-w / 2, -h / 2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  });
  return tex;
}

function makeGantryTexture() {
  return canvasTexture(800, 240, (ctx, w, h) => {
    ctx.fillStyle = '#0b1119';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#f97316';
    ctx.fillRect(0, h - 34, w, 12);
    ctx.fillStyle = '#f3f5f8';
    ctx.font = '900 86px "Archivo Black", Impact, sans-serif';
    ctx.fillText('PILAR', 34, 118);
    ctx.fillStyle = '#f97316';
    ctx.fillRect(320, 42, 8, 78);
    ctx.fillStyle = '#9fc9e4';
    ctx.font = '600 26px "IBM Plex Mono", monospace';
    ctx.fillText('HEB 220 HAULAGE', 356, 80);
    ctx.fillStyle = '#f3f5f8';
    ctx.font = '500 22px "IBM Plex Mono", monospace';
    ctx.fillText('SECTION 09 · 24 t GVW', 356, 118);
  });
}

function buildTruck(scene) {
  const truck = new THREE.Group();
  scene.add(truck);
  const wheels = [];

  const darkSteel = new THREE.MeshStandardMaterial({
    color: 0x232e3c,
    metalness: 0.72,
    roughness: 0.4,
    envMapIntensity: 0.9
  });
  const steel = new THREE.MeshStandardMaterial({
    color: 0xaeb9c8,
    metalness: 0.86,
    roughness: 0.3,
    envMapIntensity: 1.2
  });
  const rubber = new THREE.MeshStandardMaterial({
    color: 0x0b0d10,
    metalness: 0.05,
    roughness: 0.9
  });
  const amber = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    metalness: 0.4,
    roughness: 0.42,
    emissive: 0x3a1302,
    emissiveIntensity: 0.55
  });
  const amberGlow = new THREE.MeshStandardMaterial({
    color: 0xffc27f,
    emissive: 0xf97316,
    emissiveIntensity: 2.4,
    metalness: 0.1,
    roughness: 0.4
  });
  const cyanGlow = new THREE.MeshStandardMaterial({
    color: 0xa8e8ff,
    emissive: 0x38bdf8,
    emissiveIntensity: 1.8,
    metalness: 0.1,
    roughness: 0.4
  });
  const cabPaint = new THREE.MeshStandardMaterial({
    color: 0xdde6ef,
    metalness: 0.55,
    roughness: 0.34,
    envMapIntensity: 1.1
  });
  const glass = new THREE.MeshStandardMaterial({
    color: 0x0a1725,
    metalness: 0.7,
    roughness: 0.12,
    envMapIntensity: 1.3,
    emissive: 0x07131f,
    emissiveIntensity: 0.5
  });
  const interiorDark = new THREE.MeshStandardMaterial({
    color: 0x070b11,
    roughness: 0.96,
    metalness: 0.05
  });

  // ---- Container shell -------------------------------------------------------
  const CL = 10.6;
  const CW = 2.5;
  const CH = 2.8;
  const CZ = 0.65; // container centre in Z: -4.65 .. 5.95
  const CARGO_FLOOR_Y = 1.42;
  const CARGO_CEIL_Y = 3.96;

  const containerMat = new THREE.MeshStandardMaterial({
    color: 0x1d2b3d,
    metalness: 0.38,
    roughness: 0.56,
    side: THREE.DoubleSide,
    envMapIntensity: 0.75
  });

  const addBox = (parent, w, h, d, x, y, z, mat = containerMat) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };

  addBox(truck, CW, 0.16, CL, 0, 1.33, CZ, darkSteel); // container floor
  addBox(truck, CW, 0.1, CL, 0, 4.05, CZ, containerMat); // roof
  addBox(truck, 0.1, CH, CL, -CW / 2, 2.65, CZ, containerMat); // left wall
  addBox(truck, 0.1, CH, CL, CW / 2, 2.65, CZ, containerMat); // right wall
  addBox(truck, CW, CH, 0.1, 0, 2.65, -4.65, containerMat); // front wall

  // Branded side skins
  const sideTex = makeContainerSideTexture();
  const sideMat = new THREE.MeshStandardMaterial({
    map: sideTex,
    metalness: 0.32,
    roughness: 0.55
  });
  const rightSkin = new THREE.Mesh(new THREE.PlaneGeometry(CL, CH), sideMat);
  rightSkin.rotation.y = Math.PI / 2;
  rightSkin.position.set(CW / 2 + 0.058, 2.65, CZ);
  truck.add(rightSkin);
  const leftSkin = new THREE.Mesh(new THREE.PlaneGeometry(CL, CH), sideMat);
  leftSkin.rotation.y = -Math.PI / 2;
  leftSkin.position.set(-CW / 2 - 0.058, 2.65, CZ);
  truck.add(leftSkin);

  // Container dark interior planes
  const innerFloor = new THREE.Mesh(new THREE.PlaneGeometry(CW - 0.16, CL - 0.18), interiorDark);
  innerFloor.rotation.x = -Math.PI / 2;
  innerFloor.position.set(0, CARGO_FLOOR_Y, CZ);
  truck.add(innerFloor);
  const innerRoof = new THREE.Mesh(new THREE.PlaneGeometry(CW - 0.16, CL - 0.18), interiorDark);
  innerRoof.rotation.x = Math.PI / 2;
  innerRoof.position.set(0, CARGO_CEIL_Y, CZ);
  truck.add(innerRoof);
  const innerLeft = new THREE.Mesh(new THREE.PlaneGeometry(CL - 0.18, CARGO_CEIL_Y - CARGO_FLOOR_Y), interiorDark);
  innerLeft.rotation.y = Math.PI / 2;
  innerLeft.position.set(-CW / 2 + 0.065, 2.69, CZ);
  truck.add(innerLeft);
  const innerRight = new THREE.Mesh(new THREE.PlaneGeometry(CL - 0.18, CARGO_CEIL_Y - CARGO_FLOOR_Y), interiorDark);
  innerRight.rotation.y = -Math.PI / 2;
  innerRight.position.set(CW / 2 - 0.065, 2.69, CZ);
  truck.add(innerRight);
  const innerFront = new THREE.Mesh(new THREE.PlaneGeometry(CW - 0.16, CARGO_CEIL_Y - CARGO_FLOOR_Y), interiorDark);
  innerFront.position.set(0, 2.69, -4.58);
  truck.add(innerFront);

  // Interior structural ribs + amber guide rails + steel cargo resting on both sides
  const ribMat = new THREE.MeshStandardMaterial({
    color: 0x172232,
    metalness: 0.5,
    roughness: 0.55
  });
  for (let z = -3.7; z <= 4.6; z += 1.65) {
    addBox(truck, 0.09, 2.48, 0.12, -1.11, 2.69, z, ribMat);
    addBox(truck, 0.09, 2.48, 0.12, 1.11, 2.69, z, ribMat);
    addBox(truck, 2.1, 0.09, 0.1, 0, 3.89, z, ribMat);
  }
  const guideMat = new THREE.MeshStandardMaterial({
    color: 0xffc27f,
    emissive: 0xf97316,
    emissiveIntensity: 1.7,
    metalness: 0.1,
    roughness: 0.5
  });
  addBox(truck, 0.035, 0.02, 9.6, -0.56, CARGO_FLOOR_Y + 0.02, CZ, guideMat);
  addBox(truck, 0.035, 0.02, 9.6, 0.56, CARGO_FLOOR_Y + 0.02, CZ, guideMat);
  // Cargo: HEB 220 bundles along both sides (centre stays clear for the portal fly-through)
  const cargoMat = new THREE.MeshStandardMaterial({
    color: 0x5c6a7c,
    metalness: 0.8,
    roughness: 0.34,
    envMapIntensity: 1.0
  });
  [-0.92, 0.92].forEach((x) => {
    addBox(truck, 0.2, 0.17, 8.5, x, CARGO_FLOOR_Y + 0.1, 0.45, cargoMat);
    addBox(truck, 0.085, 0.19, 8.5, x, CARGO_FLOOR_Y + 0.28, 0.45, cargoMat);
    addBox(truck, 0.2, 0.17, 8.5, x, CARGO_FLOOR_Y + 0.46, 0.45, cargoMat);
  });

  // Rear portal frame + lights
  addBox(truck, CW + 0.16, 0.16, 0.14, 0, 4.02, 5.99, darkSteel);
  addBox(truck, 0.13, CH + 0.1, 0.14, -CW / 2, 2.65, 5.99, darkSteel);
  addBox(truck, 0.13, CH + 0.1, 0.14, CW / 2, 2.65, 5.99, darkSteel);
  addBox(truck, CW + 0.12, 0.26, 0.16, 0, 1.2, 6.0, darkSteel);
  addBox(truck, 0.22, 0.07, 0.16, 0, 1.2, 6.09, amber);
  for (let x = -0.95; x <= 0.95; x += 0.38) {
    addBox(truck, 0.16, 0.055, 0.02, x, 1.2, 6.18, amberGlow);
  }
  // side amber marker lamps along the trailer rail
  for (let z = -4.2; z <= 5.4; z += 1.35) {
    addBox(truck, 0.025, 0.055, 0.16, CW / 2 + 0.075, 1.62, z, amberGlow);
    addBox(truck, 0.025, 0.055, 0.16, -CW / 2 - 0.075, 1.62, z, amberGlow);
  }

  // ---- 110° container doors --------------------------------------------------
  const doorTexL = makeDoorTexture(false);
  const doorTexR = makeDoorTexture(true);
  const makeDoor = (isLeft) => {
    const pivot = new THREE.Group();
    const DW = CW / 2 - 0.035;
    const DH = CH - 0.08;
    pivot.position.set(isLeft ? -CW / 2 : CW / 2, 2.65, 6.0);
    const sign = isLeft ? 1 : -1;
    // Main panel box
    addBox(
      pivot,
      DW,
      DH,
      0.07,
      (sign * DW) / 2,
      0,
      0,
      new THREE.MeshStandardMaterial({
        color: 0x213044,
        metalness: 0.42,
        roughness: 0.52,
        envMapIntensity: 0.8
      })
    );
    // textured skin on the rear face (+Z)
    const skin = new THREE.Mesh(
      new THREE.PlaneGeometry(DW - 0.04, DH - 0.04),
      new THREE.MeshStandardMaterial({
        map: isLeft ? doorTexL : doorTexR,
        metalness: 0.3,
        roughness: 0.52
      })
    );
    skin.position.set((sign * DW) / 2, 0, 0.041);
    pivot.add(skin);
    // horizontal ribs
    for (let y = -1.05; y <= 1.05; y += 0.7) {
      addBox(pivot, DW - 0.1, 0.07, 0.05, (sign * DW) / 2, y, 0.055, darkSteel);
    }
    // vertical locking bars
    for (let off = -0.32; off <= 0.32; off += 0.32) {
      const barGeo = new THREE.CylinderGeometry(0.027, 0.027, DH - 0.24, 10);
      const bar = new THREE.Mesh(barGeo, steel);
      bar.position.set((sign * DW) / 2 + off, 0, 0.075);
      pivot.add(bar);
      const cam = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, 0.06), amber);
      cam.position.set((sign * DW) / 2 + off, -0.18, 0.09);
      pivot.add(cam);
    }
    // hinges
    for (let y = -0.95; y <= 0.95; y += 0.63) {
      addBox(pivot, 0.1, 0.16, 0.11, 0, y, 0.02, steel);
    }
    pivot.userData.sign = sign;
    truck.add(pivot);
    return pivot;
  };
  const leftDoor = makeDoor(true);
  const rightDoor = makeDoor(false);

  // ---- Trailer chassis & tractor cab ---------------------------------------
  addBox(truck, 2.25, 0.3, 10.9, 0, 1.08, 0.55, darkSteel);
  addBox(truck, 0.16, 0.2, 9.8, CW / 2 - 0.06, 0.98, 0.5, amber);
  addBox(truck, 0.16, 0.2, 9.8, -CW / 2 + 0.06, 0.98, 0.5, amber);

  // Tractor chassis (front at -8.9, cab back ~ -6.4)
  addBox(truck, 2.05, 0.36, 4.7, 0, 0.94, -6.55, darkSteel);
  addBox(truck, 2.3, 0.36, 0.42, 0, 1.08, -8.83, darkSteel); // front bumper
  addBox(truck, 1.5, 0.12, 0.04, 0, 1.12, -9.05, amberGlow);

  // Cab body
  addBox(truck, 2.42, 2.5, 2.45, 0, 2.46, -7.58, cabPaint);
  // roof fairing / wind deflector
  addBox(truck, 2.3, 0.42, 1.55, 0, 3.88, -7.42, amber);
  addBox(truck, 1.9, 0.18, 0.55, 0, 4.17, -7.02, darkSteel);
  // windshield (front face -Z) and side glass
  addBox(truck, 2.02, 0.92, 0.04, 0, 3.02, -8.83, glass);
  addBox(truck, 0.04, 0.86, 1.15, 1.235, 3.02, -7.62, glass);
  addBox(truck, 0.04, 0.86, 1.15, -1.235, 3.02, -7.62, glass);
  // grille slats + lower intake
  for (let i = 0; i < 4; i += 1) {
    addBox(truck, 1.56, 0.075, 0.06, 0, 1.72 + i * 0.14, -8.83, darkSteel);
  }
  // headlights (forward facing) + amber cab markers
  addBox(truck, 0.32, 0.16, 0.05, 0.82, 1.45, -8.85, amberGlow);
  addBox(truck, 0.32, 0.16, 0.05, -0.82, 1.45, -8.85, amberGlow);
  addBox(truck, 0.16, 0.08, 0.04, 1.1, 2.8, -8.84, amberGlow);
  addBox(truck, 0.16, 0.08, 0.04, -1.1, 2.8, -8.84, amberGlow);
  // mirrors
  addBox(truck, 0.08, 0.42, 0.22, 1.46, 3.1, -8.35, darkSteel);
  addBox(truck, 0.08, 0.42, 0.22, -1.46, 3.1, -8.35, darkSteel);
  addBox(truck, 0.08, 0.32, 0.04, 1.33, 3.28, -8.28, glass);
  addBox(truck, 0.08, 0.32, 0.04, -1.33, 3.28, -8.28, glass);
  // exhaust stacks
  [-1.17, 1.17].forEach((x) => {
    const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 2.4, 12), steel);
    stack.position.set(x, 2.45, -6.28);
    truck.add(stack);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.22, 12), darkSteel);
    cap.position.set(x, 3.68, -6.28);
    truck.add(cap);
  });
  // fuel tanks and steps
  [-1.13, 1.13].forEach((x) => {
    const tankGeo = new THREE.CylinderGeometry(0.35, 0.35, 1.35, 16);
    tankGeo.rotateX(Math.PI / 2);
    const tank = new THREE.Mesh(tankGeo, steel);
    tank.position.set(x, 1.15, -5.4);
    truck.add(tank);
    addBox(truck, 0.08, 0.18, 0.72, x * 1.04, 1.42, -7.25, darkSteel);
    addBox(truck, 0.08, 0.18, 0.72, x * 1.04, 1.72, -7.25, darkSteel);
  });
  // fifth wheel / coupling plate
  addBox(truck, 1.35, 0.16, 1.4, 0, 1.28, -4.2, darkSteel);
  // cab roof beacon
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), amberGlow);
  beacon.position.set(0, 4.32, -7.55);
  truck.add(beacon);

  // ---- Wheels: real rotation = distance / wheelRadius ------------------------
  const tireGeo = new THREE.CylinderGeometry(WHEEL_RADIUS, WHEEL_RADIUS, 0.38, 28);
  tireGeo.rotateZ(Math.PI / 2);
  const rimGeo = new THREE.CylinderGeometry(WHEEL_RADIUS * 0.56, WHEEL_RADIUS * 0.56, 0.405, 20);
  rimGeo.rotateZ(Math.PI / 2);
  const hubGeo = new THREE.CylinderGeometry(WHEEL_RADIUS * 0.19, WHEEL_RADIUS * 0.19, 0.44, 12);
  hubGeo.rotateZ(Math.PI / 2);
  const spokeGeo = new THREE.BoxGeometry(0.42, WHEEL_RADIUS * 0.58, 0.07);
  spokeGeo.translate(0, WHEEL_RADIUS * 0.27, 0);
  const markerGeo = new THREE.BoxGeometry(0.445, 0.105, 0.115);
  markerGeo.translate(0, WHEEL_RADIUS * 0.44, 0);

  const axleZ = [-8.3, -6.7, -5.72, 3.35, 4.5, 5.65];
  axleZ.forEach((z, axleIndex) => {
    [-1.1, 1.1].forEach((x) => {
      const wheel = new THREE.Group();
      wheel.position.set(x, WHEEL_RADIUS, z);
      wheel.add(new THREE.Mesh(tireGeo, rubber));
      wheel.add(new THREE.Mesh(rimGeo, darkSteel));
      wheel.add(new THREE.Mesh(hubGeo, steel));
      for (let i = 0; i < 5; i += 1) {
        const spoke = new THREE.Mesh(spokeGeo, darkSteel);
        spoke.rotation.x = (i * Math.PI * 2) / 5;
        wheel.add(spoke);
      }
      const marker = new THREE.Mesh(markerGeo, amber);
      marker.rotation.x = axleIndex * 0.7;
      wheel.add(marker);
      truck.add(wheel);
      wheels.push(wheel);
    });
  });
  // mudguards over the trailer axles
  [3.35, 4.5, 5.65].forEach((z) => {
    addBox(truck, 0.45, 0.09, 1.02, 1.25, 1.16, z, darkSteel);
    addBox(truck, 0.45, 0.09, 1.02, -1.25, 1.16, z, darkSteel);
  });

  return { truck, wheels, leftDoor, rightDoor, sideTex, sideMat };
}

function buildRoadside(scene) {
  const roadside = new THREE.Group();
  scene.add(roadside);

  const barrierMat = new THREE.MeshStandardMaterial({ color: 0x35404e, metalness: 0.2, roughness: 0.8 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xbcc6d4, metalness: 0.15, roughness: 0.7 });
  const amberMat = new THREE.MeshStandardMaterial({
    color: 0xffbd80,
    emissive: 0xf97316,
    emissiveIntensity: 2.0,
    metalness: 0.1,
    roughness: 0.5
  });
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x1d2733, metalness: 0.65, roughness: 0.45 });
  const cityMat = new THREE.MeshStandardMaterial({
    color: 0x1a2839,
    metalness: 0.15,
    roughness: 0.86,
    emissive: 0x08121d,
    emissiveIntensity: 0.55
  });
  const windowMat = new THREE.MeshStandardMaterial({
    color: 0xffc990,
    emissive: 0xf59e4c,
    emissiveIntensity: 1.5,
    metalness: 0.1,
    roughness: 0.5
  });

  const SEG = 56;
  const SEGMENTS = 11;
  for (let k = 0; k < SEGMENTS; k += 1) {
    const zBase = -k * SEG;
    // concrete barriers in 2 pieces per segment
    [-1, 1].forEach((side) => {
      [zBase - 14, zBase - 42].forEach((z) => {
        const barrier = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.62, 24), barrierMat);
        barrier.position.set(side * 7.15, 0.31, z);
        roadside.add(barrier);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.37, 0.12, 24), whiteMat);
        cap.position.set(side * 7.15, 0.66, z);
        roadside.add(cap);
      });
    });
    // Street lamps sit on the far (left) verge only, so they sweep past behind the truck
    // instead of cutting across the chase camera on the right.
    [zBase - 10, zBase - 38].forEach((lampZ) => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.12, 7.8, 10), poleMat);
      pole.position.set(-8.1, 3.9, lampZ);
      roadside.add(pole);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 0.1), poleMat);
      arm.position.set(-7.05, 7.72, lampZ);
      roadside.add(arm);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.14, 0.36), poleMat);
      head.position.set(-6.0, 7.65, lampZ);
      roadside.add(head);
      const glow = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.05, 0.26), amberMat);
      glow.position.set(-6.0, 7.57, lampZ);
      roadside.add(glow);
    });

    // low roadside silhouettes further out
    const hL = 4.5 + ((k * 37) % 7);
    const hR = 4 + ((k * 53) % 8);
    const xL = -19 - ((k * 17) % 7);
    const xR = 20 + ((k * 13) % 8);
    const bL = new THREE.Mesh(new THREE.BoxGeometry(6, hL, 9), cityMat);
    bL.position.set(xL, hL / 2, zBase - 18);
    roadside.add(bL);
    const bR = new THREE.Mesh(new THREE.BoxGeometry(7, hR, 10), cityMat);
    bR.position.set(xR, hR / 2, zBase - 38);
    roadside.add(bR);
    // a couple of warm lit windows on each block, facing camera (+Z)
    for (let row = 0; row < 2; row += 1) {
      const winL = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.28, 0.04), windowMat);
      winL.position.set(xL - 1.1 + row * 2.2, 1.7 + row * 1.35, zBase - 18 + 4.53);
      if (winL.position.y < hL - 0.5) roadside.add(winL);
      const winR = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.28, 0.04), windowMat);
      winR.position.set(xR - 1.3 + row * 2.5, 1.8 + row * 1.3, zBase - 38 + 5.03);
      if (winR.position.y < hR - 0.5) roadside.add(winR);
    }
  }

  // Overhead gantries every 168 metres
  const gantryTex = makeGantryTexture();
  const signMat = new THREE.MeshStandardMaterial({
    map: gantryTex,
    metalness: 0.2,
    roughness: 0.6,
    emissive: 0x1a1f26,
    emissiveIntensity: 0.6
  });
  for (let z = -44; z >= -492; z -= 168) {
    // Cantilever gantry from the far verge only — no right-hand leg between camera and truck.
    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 8.1, 0.24), poleMat);
    legL.position.set(-8.2, 4.05, z);
    roadside.add(legL);
    const brace = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.45, 0.14), poleMat);
    brace.position.set(-7.2, 6.95, z);
    brace.rotation.z = -Math.PI / 4;
    roadside.add(brace);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(13.2, 0.24, 0.24), poleMat);
    beam.position.set(-1.8, 8.05, z);
    roadside.add(beam);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 1.72), signMat);
    sign.position.set(-2.2, 7.05, z + 0.14);
    roadside.add(sign);
    const back = new THREE.Mesh(new THREE.BoxGeometry(5.95, 1.85, 0.14), poleMat);
    back.position.set(-2.2, 7.05, z + 0.05);
    roadside.add(back);
  }

  return { roadside, SEG };
}

function buildDashes(scene) {
  const group = new THREE.Group();
  scene.add(group);
  const mat = new THREE.MeshStandardMaterial({
    color: 0xe9eff7,
    emissive: 0xc4d4e5,
    emissiveIntensity: 0.35,
    roughness: 0.7,
    metalness: 0.1
  });
  const geo = new THREE.BoxGeometry(0.14, 0.02, 2.7);
  for (let z = -380; z <= 56; z += 9) {
    [-2.1, 2.1].forEach((x) => {
      const dash = new THREE.Mesh(geo, mat);
      dash.position.set(x, 0.032, z);
      group.add(dash);
    });
  }
  // solid edge lines stay put; dashes moving toward +Z sell forward travel
  const edgeMat = new THREE.MeshStandardMaterial({
    color: 0x9ca7b6,
    emissive: 0x3f4b5b,
    emissiveIntensity: 0.25,
    roughness: 0.8
  });
  [-6.35, 6.35].forEach((x) => {
    const line = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.018, 460), edgeMat);
    line.position.set(x, 0.03, -180);
    scene.add(line);
  });
  return { group, spacing: 9 };
}

function buildSkyline(scene) {
  const grp = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: 0x152334,
    roughness: 0.9,
    metalness: 0.12,
    emissive: 0x07101a,
    emissiveIntensity: 0.5
  });
  const winMat = new THREE.MeshStandardMaterial({
    color: 0xffcb99,
    emissive: 0xf2994a,
    emissiveIntensity: 1.3,
    roughness: 0.6
  });
  const bldgs = [
    [-46, 20, 18, -235],
    [-28, 11, 14, -245],
    [-13, 17, 12, -258],
    [4, 9, 16, -250],
    [20, 22, 14, -238],
    [41, 14, 20, -246],
    [58, 9, 18, -240]
  ];
  bldgs.forEach(([x, h, w, z], i) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), mat);
    b.position.set(x, h / 2, z);
    grp.add(b);
    for (let j = 0; j < 3; j += 1) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(w * 0.3, 0.38, 0.05), winMat);
      win.position.set(x - w * 0.22 + (j % 3) * w * 0.25, h * 0.35 + (i % 4) * 1.7, z + w / 2 + 0.03);
      if (win.position.y < h - 0.8) grp.add(win);
    }
  });
  // two distant tower cranes, amber-lit
  const craneMat = new THREE.MeshStandardMaterial({ color: 0x121c29, roughness: 0.8 });
  const craneLight = new THREE.MeshStandardMaterial({
    color: 0xffc27e,
    emissive: 0xf97316,
    emissiveIntensity: 2.2
  });
  [
    [-31, 23, -262],
    [36, 26, -276]
  ].forEach(([x, h, z]) => {
    const mast = new THREE.Mesh(new THREE.BoxGeometry(0.55, h, 0.55), craneMat);
    mast.position.set(x, h / 2, z);
    grp.add(mast);
    const jib = new THREE.Mesh(new THREE.BoxGeometry(17, 0.45, 0.45), craneMat);
    jib.position.set(x + 5.5, h, z);
    grp.add(jib);
    const light = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 8), craneLight);
    light.position.set(x + 13.8, h, z);
    grp.add(light);
  });
  scene.add(grp);
  return grp;
}

export default function TruckScene({ p, reduced }) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const pRef = useRef(p);
  const reducedRef = useRef(reduced);
  const [webglOk, setWebglOk] = useState(true);

  pRef.current = p;
  reducedRef.current = reduced;

  const roadP = segment(p, STAGE.roadStart, STAGE.roadEnd);
  const portalP = segment(p, STAGE.portalStart, STAGE.portalEnd);
  const roadIn = smoothstep(STAGE.heroFadeStart, STAGE.heroEnd, p);
  const roadPanelOpacity = roadIn * (1 - smoothstep(0.0, 0.36, portalP));
  const roadPanelShift = smoothstep(0.0, 0.36, portalP) * 18;
  const truckActive = p >= STAGE.heroFadeStart - 0.005 && p <= STAGE.portalEnd + 0.045;
  const layerOpacity = roadIn * (1 - smoothstep(STAGE.portalEnd, STAGE.portalEnd + 0.045, p));
  const truckHudOpacity = roadPanelOpacity * 0.96;
  const portalHudOpacity = portalP > 0.02 && portalP < 0.985 ? smoothstep(0.02, 0.16, portalP) * (1 - smoothstep(0.84, 0.99, portalP)) : 0;
  const portalDeg = Math.round(DOOR_OPEN_DEG * smoothstep(0, 0.5, portalP));

  useEffect(() => {
    const container = rootRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: false,
        antialias: true,
        powerPreference: 'high-performance'
      });
    } catch (err) {
      setWebglOk(false);
      debug({ truckWebgl: false });
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;

    const scene = new THREE.Scene();
    const skyTex = makeSkyTexture();
    scene.background = skyTex;
    scene.fog = new THREE.Fog(0x1b2a3a, 42, 330);

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 900);
    camera.position.set(10.4, 5.2, 13.6);

    const hemi = new THREE.HemisphereLight(0xc8e2ff, 0x17120f, 1.35);
    scene.add(hemi);
    const warmKey = new THREE.DirectionalLight(0xffc99e, 2.2);
    warmKey.position.set(26, 20, 18);
    scene.add(warmKey);
    const cyanRim = new THREE.DirectionalLight(0x67d6ff, 1.8);
    cyanRim.position.set(-24, 12, -10);
    scene.add(cyanRim);
    const fill = new THREE.DirectionalLight(0xeaf2ff, 1.5);
    fill.position.set(0, 16, 26);
    scene.add(fill);

    // Ground outside the carriageway
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x0d131b,
      roughness: 0.98,
      metalness: 0.02
    });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(240, 620), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -0.03, -190);
    scene.add(ground);

    // Asphalt road
    const roadMat = new THREE.MeshStandardMaterial({
      map: makeAsphaltTexture(),
      color: 0xffffff,
      roughness: 0.93,
      metalness: 0.04
    });
    const road = new THREE.Mesh(new THREE.PlaneGeometry(18, 470), roadMat);
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0, -175);
    scene.add(road);

    const dashes = buildDashes(scene);
    const { roadside, SEG } = buildRoadside(scene);
    buildSkyline(scene);

    // Warm low-sun glow + cool fill sprites way out on the horizon
    const glowTex = makeGlowTexture('255,139,62');
    const glowMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xffffff,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false
    });
    const glow = new THREE.Sprite(glowMat);
    glow.position.set(58, 21, -255);
    glow.scale.set(128, 68, 1);
    scene.add(glow);

    const coolTex = makeGlowTexture('70,180,245');
    const coolMat = new THREE.SpriteMaterial({
      map: coolTex,
      color: 0xffffff,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false
    });
    const cool = new THREE.Sprite(coolMat);
    cool.position.set(-64, 28, -268);
    cool.scale.set(110, 62, 1);
    scene.add(cool);

    // Truck
    const built = buildTruck(scene);
    const { truck, wheels, leftDoor, rightDoor } = built;

    // Fake contact shadow under trailer & cab
    const shadowTex = makeShadowTexture();
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 20),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: 0.68,
        depthWrite: false
      })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0.15, 0.015, -1.3);
    scene.add(shadow);

    // Dim fill light inside the container so the portal reads before the blackout
    const interiorLight = new THREE.PointLight(0xff9a52, 6, 9, 2);
    interiorLight.position.set(0, 3.5, 1.6);
    scene.add(interiorLight);
    const interiorLightFront = new THREE.PointLight(0x7ed7ff, 4, 8, 2);
    interiorLightFront.position.set(0, 3.4, -3.2);
    scene.add(interiorLightFront);

    const dims = { w: 1, h: 1, fit: { k: 1, offsetY: 0, roadPos: [14.5, 4.4, 19.5], look: [0, 2.15, -1.2] } };
    const recalcFit = () => {
      const headerEl = document.querySelector('.site-header');
      const headerH = headerEl ? headerEl.getBoundingClientRect().height : dims.w < 768 ? 58 : 70;
      const panelEl = document.querySelector('.road-panel');
      const panelTop = panelEl && panelEl.offsetTop > 10 ? panelEl.offsetTop : dims.h * 0.47;
      const safeH = Math.max(76, panelTop - headerH - 18);
      const aspect = dims.w / dims.h;
      const maxW = dims.w < 768 ? dims.w * 0.9 : aspect > 2 ? dims.w * 0.62 : dims.w * 0.56;
      // Projected truck box at base framing (1440x900): 564 x 292 px, centre 52 px left / 36 px low.
      const baseW = 564 * (dims.h / 900);
      const baseH = 292 * (dims.h / 900);
      const k = Math.max(1, baseW / Math.max(120, maxW), baseH / safeH);
      const preCenterY = 0.5 * dims.h + (36 * (dims.h / 900)) / k;
      const targetCenterY = headerH + 10 + safeH / 2;
      const offsetY = preCenterY - targetCenterY;
      const look = [0, 2.15, -1.2];
      const offsetDir = [14.5, 2.25, 20.7];
      dims.fit = {
        k,
        offsetY,
        look,
        roadPos: [look[0] + offsetDir[0] * k, look[1] + offsetDir[1] * k, look[2] + offsetDir[2] * k]
      };
    };
    const resize = () => {
      const r = container.getBoundingClientRect();
      dims.w = Math.max(1, r.width);
      dims.h = Math.max(1, r.height);
      renderer.setSize(dims.w, dims.h, false);
      camera.aspect = dims.w / dims.h;
      recalcFit();
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);
    window.addEventListener('resize', resize);

    const posA = new THREE.Vector3();
    const posB = new THREE.Vector3();
    const lookA = new THREE.Vector3();
    const lookB = new THREE.Vector3();
    const clock = new THREE.Clock();
    let raf = 0;
    let disposed = false;

    const render = () => {
      if (disposed) return;
      raf = requestAnimationFrame(render);

      const pp = pRef.current;
      const active = pp >= STAGE.roadStart - 0.03 && pp <= STAGE.portalEnd + 0.045;
      if (!active) return;

      const t = clock.getElapsedTime();
      const red = reducedRef.current;
      const rp = segment(pp, STAGE.roadStart, STAGE.roadEnd);
      const ptp = segment(pp, STAGE.portalStart, STAGE.portalEnd);

      // Travel distance & true wheel rotation physics: rotation = distance / wheelRadius
      const distance = rp * ROAD_DISTANCE;
      const wheelRotation = -distance / WHEEL_RADIUS;
      wheels.forEach((w) => {
        w.rotation.x = wheelRotation;
      });

      // Moving road surface cues (asphalt texture drift, dashes & roadside loop toward camera)
      dashes.group.position.z = distance % dashes.spacing;
      roadside.position.z = distance % SEG;
      roadMat.map.offset.y = -(distance * 0.055) % 1;

      if (!red) {
        truck.position.y = Math.sin(t * 8.5) * 0.014;
        truck.rotation.z = Math.sin(t * 3.1) * 0.0025;
      } else {
        truck.position.y = 0;
        truck.rotation.z = 0;
      }

      // 110° container doors
      const openAngle = (DOOR_OPEN_DEG * Math.PI) / 180 * smoothstep(0.0, 0.5, ptp);
      leftDoor.rotation.y = -openAngle;
      rightDoor.rotation.y = openAngle;

      // Camera: road chase -> swing behind -> fly through the dark portal
      const swing = smoothstep(0.0, 0.52, ptp);
      const fly = smoothstep(0.48, 0.98, ptp);

      const fit = dims.fit;
      const roadPos = fit.roadPos;
      const roadLook = fit.look;
      const behindPos = [0, 2.95, 15.4];
      const behindLook = [0, 2.65, 0.9];
      const insidePos = [0, 2.68, 2.05];
      const insideLook = [0, 2.68, -5.9];

      const p1 = lerp3(roadPos, behindPos, swing);
      const l1 = lerp3(roadLook, behindLook, swing);
      const camPos = lerp3(p1, insidePos, fly);
      const camLook = lerp3(l1, insideLook, fly);

      camera.position.set(camPos[0], camPos[1], camPos[2]);
      camera.lookAt(camLook[0], camLook[1], camLook[2]);
      camera.fov = lerp(38, 57, fly);
      // During the road phase, lift the frame so the full truck (wheels included) sits above the road panel.
      const offsetY = fit.offsetY * (1 - smoothstep(0.0, 0.4, ptp));
      camera.setViewOffset(dims.w, dims.h, 0, offsetY, dims.w, dims.h);
      camera.updateProjectionMatrix();

      renderer.render(scene, camera);

      debug({
        truckWebgl: true,
        roadP: Number(rp.toFixed(4)),
        portalP: Number(ptp.toFixed(4)),
        travel: Number(distance.toFixed(2)),
        wheelRadius: WHEEL_RADIUS,
        wheelRotation: Number(wheelRotation.toFixed(4)),
        doorAngleDeg: Number(((openAngle * 180) / Math.PI).toFixed(2)),
        doorOpenTargetDeg: DOOR_OPEN_DEG,
        cameraPos: camPos.map((v) => Number(v.toFixed(2))),
        cameraFov: Number(camera.fov.toFixed(1)),
        truckOffsetY: Number(offsetY.toFixed(1)),
        truckFitK: Number(fit.k.toFixed(3))
      });
    };

    render();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('resize', resize);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (!m) return;
            if (m.map && m.map.dispose) m.map.dispose();
            m.dispose();
          });
        }
      });
      renderer.dispose();
    };
  }, []);

  // Keep focusable road cards readable when hidden, and expose the exact translateX formula in DOM.
  return (
    <>
      <section
        ref={rootRef}
        class="truck-scene"
        data-scene="truck"
        aria-label="PILAR — haulage and container portal"
        style={{
          opacity: layerOpacity,
          visibility: truckActive ? 'visible' : 'hidden',
          pointerEvents: 'none'
        }}
      >
        <canvas ref={canvasRef} class="truck-canvas" aria-hidden="true" />

        {!webglOk && (
          <div class="truck-fallback" aria-hidden="true">
            <div class="truck-fallback-road" />
            <div class="truck-fallback-box">
              <span>PILAR</span>
              <b>HEB 220 · STRUCTURAL LOGISTICS</b>
            </div>
          </div>
        )}

        <div class="truck-hud" style={{ opacity: truckHudOpacity }}>
          <span class="hud-kicker">02 / HAULAGE</span>
          <b>
            KM {pad2(Math.round(roadP * 36))} / 36
          </b>
          <span class="hud-chip">
            <i class="hud-dot hud-dot--amber" />
            HEB 220 CONTAINER
          </span>
        </div>

        <div class="portal-hud" style={{ opacity: portalHudOpacity }}>
          <span class="hud-kicker">PORTAL · DOOR 02</span>
          <b>{String(portalDeg).padStart(3, '0')}° / {DOOR_OPEN_DEG}°</b>
          <span class="hud-chip">
            <i class="hud-dot hud-dot--cyan" />
            FLY-THROUGH
          </span>
        </div>
      </section>

      <RoadPanel p={p} roadP={roadP} opacity={roadPanelOpacity} shift={roadPanelShift} />
    </>
  );
}

function RoadPanel({ p, roadP, opacity, shift }) {
  const panelRef = useRef(null);
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    const apply = () => {
      const track = trackRef.current;
      if (!track) return;
      const trackWidth = track.scrollWidth;
      const viewport = window.innerWidth;
      // Exact horizontal road mechanic: translateX = -p * (trackWidth - 100vw)
      const translateX = -roadP * Math.max(0, trackWidth - viewport);
      track.style.transform = `translate3d(${translateX.toFixed(2)}px, 0, 0)`;
      track.dataset.translateX = translateX.toFixed(2);
      const panel = panelRef.current;
      if (panel) {
        panel.style.setProperty('--road-shift', `${(roadP * 560).toFixed(1)}px`);
      }
      debug({
        roadTranslateX: Number(translateX.toFixed(2)),
        roadTrackWidth: trackWidth,
        roadMaxShift: Math.max(0, trackWidth - viewport)
      });
    };
    apply();
    const ro = new ResizeObserver(apply);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', apply);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', apply);
    };
  }, [roadP]);

  const visible = p > STAGE.heroFadeStart - 0.005 && p < STAGE.portalStart + 0.04;

  return (
    <div
      ref={panelRef}
      class="road-panel"
      data-scene="road-panel"
      aria-label="Steel structures, concrete and civil disciplines"
      style={{
        opacity,
        transform: `translate3d(0, ${shift.toFixed(1)}px, 0)`,
        visibility: visible ? 'visible' : 'hidden'
      }}
    >
      <div class="road-dashline" aria-hidden="true" />
      <div class="road-track" ref={trackRef}>
        <div class="road-lead">
          <span class="road-step">02 / THE ROAD</span>
          <h2>
            STEEL STRUCTURES
            <br />
            <em>·</em> CONCRETE <em>·</em> CIVIL
          </h2>
          <p>
            The page becomes the road. Keep scrolling — the haul continues sideways.
          </p>
          <span class="road-lead-arrow" aria-hidden="true">
            KEEP SCROLLING <i>→</i>
          </span>
        </div>

        {ROAD_ITEMS.map((item) => (
          <article class="road-card" key={item.id}>
            <span class="road-card-ghost" aria-hidden="true">{item.id}</span>
            <div class="road-card-top">
              <span class="road-card-id">{item.id}</span>
              <span class="road-chip">{item.tag}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.line}</p>
            <div class="road-card-foot">
              <span>PILAR / DISCIPLINE {item.id}</span>
              <i aria-hidden="true">↗</i>
            </div>
          </article>
        ))}

        <div class="road-end">
          <span class="road-step">END OF CARRIAGEWAY</span>
          <h3>
            PORTAL
            <br />
            AHEAD
          </h3>
          <p>Container doors open 110°. The camera goes inside.</p>
          <span class="road-end-line" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
