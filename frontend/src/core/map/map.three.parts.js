import * as THREE from 'three';
import {
  makeAsphaltTex,
  makeConcreteTex,
  makeBrickTex,
  makeWoodTex,
  makeWaterTex,
  makeRadialTex,
  makeBarrancoSignTex,
  makeVideowallTex
} from './map.three.tex.js';

export function createPalette() {
  const std = (color, roughness = 0.72, metalness = 0.1, extra = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
  const phys = (color, roughness, metalness, clearcoat, extra = {}) =>
    new THREE.MeshPhysicalMaterial({ color, roughness, metalness, clearcoat, clearcoatRoughness: 0.08, envMapIntensity: 1.45, ...extra });

  const waterTex = makeWaterTex();
  const concreteTex = makeConcreteTex();
  const asphaltTex = makeAsphaltTex();
  const brickTex = makeBrickTex();
  const woodTex = makeWoodTex();
  const videowallTex = makeVideowallTex();

  return {
    waterTex,
    asphalt: new THREE.MeshStandardMaterial({ map: asphaltTex, bumpMap: asphaltTex, bumpScale: 0.22, roughness: 0.86, metalness: 0.08 }),
    concrete: new THREE.MeshStandardMaterial({ map: concreteTex, bumpMap: concreteTex, bumpScale: 0.16, roughness: 0.78, metalness: 0.06 }),
    concreteDark: std(0x475569, 0.82, 0.16, { map: concreteTex, bumpMap: concreteTex, bumpScale: 0.14 }),
    stone: std(0xd6c7b2, 0.86, 0.04, { map: concreteTex, bumpMap: concreteTex, bumpScale: 0.18 }),
    brick: new THREE.MeshStandardMaterial({ map: brickTex, bumpMap: brickTex, bumpScale: 0.22, roughness: 0.84, metalness: 0.04 }),
    wood: new THREE.MeshStandardMaterial({ map: woodTex, bumpMap: woodTex, bumpScale: 0.18, roughness: 0.82, metalness: 0.04 }),
    woodDark: std(0x5c2e0e, 0.85, 0.04),
    terracotta: std(0xcd621c, 0.76, 0.06),
    adobe: std(0xf3d5a5, 0.82, 0.04),
    roofTile: std(0x9a3412, 0.78, 0.06),
    navy: phys(0x072c45, 0.26, 0.35, 0.6),
    blue: phys(0x126ea1, 0.24, 0.30, 0.7),
    cyan: phys(0x38bdf8, 0.20, 0.32, 0.75),
    steel: phys(0x64748b, 0.22, 0.88, 0.45),
    steelGreen: phys(0x15803d, 0.28, 0.35, 0.55),
    gold: phys(0xffbf08, 0.18, 0.82, 0.65),
    crimson: std(0xdd0e22, 0.24, 0.22),
    redLight: std(0xef4444, 0.18, 0.2, { emissive: 0xdc2626, emissiveIntensity: 1.5 }),
    white: std(0xf8fafc, 0.50, 0.06),
    glass: phys(0x0b1629, 0.04, 0.25, 1.0, { reflectivity: 1.0, envMapIntensity: 2.1 }),
    canopyGlass: phys(0xbae6fd, 0.08, 0.22, 0.9, { transparent: true, opacity: 0.74, envMapIntensity: 1.8 }),
    water: phys(0x06b6d4, 0.05, 0.26, 1.0, { map: waterTex, bumpMap: waterTex, bumpScale: 0.24, transparent: true, opacity: 0.92, envMapIntensity: 1.9 }),
    grass: std(0x22c55e, 0.86, 0.02),
    led: std(0xfef08a, 0.14, 0.1, { emissive: 0xfde047, emissiveIntensity: 1.8 }),
    barrancoSign: new THREE.MeshStandardMaterial({ map: makeBarrancoSignTex(), roughness: 0.32, metalness: 0.22 }),
    videowall: new THREE.MeshStandardMaterial({ map: videowallTex, emissive: 0xffffff, emissiveMap: videowallTex, emissiveIntensity: 0.65, roughness: 0.22 }),
    aoMat: new THREE.MeshBasicMaterial({ map: makeRadialTex('rgba(5,12,8,0.52)', 'rgba(5,12,8,0)'), transparent: true, depthWrite: false }),
    glowMat: new THREE.MeshBasicMaterial({ map: makeRadialTex('rgba(254,240,138,0.78)', 'rgba(254,240,138,0)'), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
  };
}

export function addAO(parent, P, x, y, z, rx, rz) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(rx, rz), P.aoMat);
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, y + 0.09, z);
  parent.add(m);
}

export function addBox(parent, w, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

export function addCyl(parent, rt, rb, h, mat, x, y, z, segs = 12, rx = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, segs), mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, 0, rz);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

export function addTree(parent, P, x, y, z, scale = 1, blossom = null, anims = null) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  addAO(g, P, 0, 0, 0, 7.2 * scale, 7.2 * scale);
  addCyl(g, 0.34 * scale, 0.56 * scale, 4.4 * scale, P.woodDark, 0, 2.2 * scale, 0, 8);
  const canopy = new THREE.Group();
  const f1 = new THREE.Mesh(new THREE.DodecahedronGeometry(2.8 * scale, 1), P.steelGreen);
  f1.position.set(0, 5.2 * scale, 0);
  const f2 = new THREE.Mesh(new THREE.DodecahedronGeometry(2.1 * scale, 1), P.grass);
  f2.position.set(1.1 * scale, 6.4 * scale, -0.7 * scale);
  canopy.add(f1, f2);
  if (blossom) {
    const bm = new THREE.MeshStandardMaterial({ color: blossom, roughness: 0.52 });
    const f3 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4 * scale, 0), bm);
    f3.position.set(-0.8 * scale, 6.8 * scale, 0.6 * scale);
    canopy.add(f3);
  }
  g.add(canopy);
  parent.add(g);
  if (anims) {
    const ph = (x + z) * 0.2;
    anims.push((t) => { canopy.rotation.z = Math.sin(t * 1.7 + ph) * 0.045; });
  }
}

export function addLamp(parent, P, x, y, z, dirZ = 1, height = 8.4) {
  addCyl(parent, 0.38, 0.5, 0.85, P.navy, x, y + 0.42, z, 8);
  addCyl(parent, 0.15, 0.25, height, P.navy, x, y + height / 2 + 0.4, z, 8);
  addBox(parent, 0.24, 0.24, 2.3, P.navy, x, y + height + 0.3, z - dirZ * 0.95);
  addCyl(parent, 0.65, 0.42, 0.95, P.led, x, y + height - 0.1, z - dirZ * 1.9, 10);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 5.4), P.glowMat);
  halo.rotation.x = -Math.PI / 2;
  halo.position.set(x, y + height - 0.5, z - dirZ * 1.9);
  parent.add(halo);
}

export function addPerson(parent, P, x, y, z, shirtHex) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const shirt = new THREE.MeshStandardMaterial({ color: shirtHex, roughness: 0.65 });
  addCyl(g, 0.12, 0.11, 0.72, P.asphalt, -0.13, 0.36, 0, 6);
  addCyl(g, 0.12, 0.11, 0.72, P.asphalt, 0.13, 0.36, 0, 6);
  addCyl(g, 0.26, 0.30, 0.82, shirt, 0, 1.10, 0, 8);
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.26, 10, 10),
    new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.55 })
  );
  head.position.set(0, 1.74, 0);
  g.add(head);
  parent.add(g);
  return g;
}
