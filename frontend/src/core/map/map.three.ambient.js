import * as THREE from 'three';
import { MercatorCoordinate } from 'maplibre-gl';
import { BARRANCO_CENTER } from '@jessica-barranco/shared';
import { BARRANCO_ROAD_CORRIDORS } from './map.barranco.roads.js';

const CAR_COLORS = [
  0xffbf08, // Taxi amarillo Barranco
  0xf8fafc, // Blanco perla
  0x126ea1, // Azul Barranco
  0xdc2626, // Rojo
  0xcbd5e1, // Plata metálico
  0xea580c, // Terracota
  0x0ea5e9  // Celeste
];

const SHIRT_COLORS = [0xffbf08, 0x126ea1, 0xdd0e22, 0x22c55e, 0xf8fafc, 0xcd621c];

const FLOCK_ZONES = [
  { lat: -12.1494, lng: -77.0242, rx: 145, rz: 190, alt: 46, count: 5, speed: 0.17 },
  { lat: -12.1482, lng: -77.0216, rx: 170, rz: 140, alt: 54, count: 4, speed: 0.14 },
  { lat: -12.1432, lng: -77.0212, rx: 190, rz: 135, alt: 60, count: 4, speed: 0.15 },
  { lat: -12.1398, lng: -77.0262, rx: 130, rz: 210, alt: 50, count: 4, speed: 0.16 }
];

const PARAGLIDERS = [
  { lat: -12.1462, lng: -77.0266, spanN: 340, swayE: 38, alt: 82, speed: 0.11, phase: 0.2, primary: 0xffbf08, accent: 0x126ea1 },
  { lat: -12.1416, lng: -77.0274, spanN: 290, swayE: 32, alt: 94, speed: 0.095, phase: 2.3, primary: 0xdd0e22, accent: 0xf8fafc },
  { lat: -12.1508, lng: -77.0262, spanN: 260, swayE: 30, alt: 76, speed: 0.105, phase: 4.1, primary: 0x38bdf8, accent: 0xffbf08 }
];

function createLocalProjector(originLatLng) {
  const [lat0, lng0] = originLatLng;
  const originM = MercatorCoordinate.fromLngLat([lng0, lat0], 0);
  const s = originM.meterInMercatorCoordinateUnits();
  return {
    originM,
    scale: s,
    toLocal(lat, lng) {
      const m = MercatorCoordinate.fromLngLat([lng, lat], 0);
      return [(m.x - originM.x) / s, (m.y - originM.y) / s];
    }
  };
}

function compileCorridor(corridor, project) {
  const pts = corridor.points.map(([lat, lng]) => project.toLocal(lat, lng));
  const cum = [0];
  let total = 0;
  for (let i = 1; i < pts.length; i += 1) {
    total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    cum.push(total);
  }
  return { ...corridor, pts, cum, total };
}

function sampleCorridor(compiled, dist, lateralOffset, out) {
  const { pts, cum, total } = compiled;
  const d = Math.max(0, Math.min(total, dist));
  let lo = 0;
  let hi = cum.length - 1;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (cum[mid] <= d) lo = mid;
    else hi = mid;
  }
  const segLen = cum[hi] - cum[lo] || 1;
  const u = (d - cum[lo]) / segLen;
  const x0 = pts[lo][0];
  const z0 = pts[lo][1];
  const dx = pts[hi][0] - x0;
  const dz = pts[hi][1] - z0;
  const len = Math.hypot(dx, dz) || 1;
  const fx = dx / len;
  const fz = dz / len;
  // Vector perpendicular a la derecha en Y-up (F x U = (-fz, 0, fx))
  out.x = x0 + dx * u - fz * lateralOffset;
  out.z = z0 + dz * u + fx * lateralOffset;
  out.fx = fx;
  out.fz = fz;
}

function createSharedAssets(P) {
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9, metalness: 0.1 });
  const sirenBlue = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 2.2, roughness: 0.2 });
  const sirenRed = new THREE.MeshStandardMaterial({ color: 0xf87171, emissive: 0xdc2626, emissiveIntensity: 2.2, roughness: 0.2 });
  const birdWhite = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.55, metalness: 0.05 });
  const birdTip = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.65 });
  const birdBeak = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.45 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.55 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 });
  const lineMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 });

  const carMats = CAR_COLORS.map(
    (hex) => new THREE.MeshPhysicalMaterial({ color: hex, roughness: 0.26, metalness: 0.22, clearcoat: 0.75, clearcoatRoughness: 0.12 })
  );
  const shirtMats = SHIRT_COLORS.map((hex) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.65 }));

  return {
    P,
    wheelMat,
    sirenBlue,
    sirenRed,
    birdWhite,
    birdTip,
    birdBeak,
    skinMat,
    pantsMat,
    lineMat,
    carMats,
    shirtMats,
    geo: {
      // Escala urbana realista: auto 4.6m x 1.95m (cabe holgado dentro de su carril)
      carBody: new THREE.BoxGeometry(1.95, 0.82, 4.6),
      carCabin: new THREE.BoxGeometry(1.66, 0.72, 2.25),
      carGlass: new THREE.BoxGeometry(1.7, 0.5, 1.95),
      carStripe: new THREE.BoxGeometry(2.0, 0.26, 4.64),
      carWheel: new THREE.CylinderGeometry(0.4, 0.4, 0.3, 8),
      light: new THREE.BoxGeometry(0.42, 0.24, 0.14),
      // Bus urbano 9.4m x 2.35m (solo en avenidas anchas de doble sentido)
      busBody: new THREE.BoxGeometry(2.35, 2.1, 9.4),
      busStripe: new THREE.BoxGeometry(2.4, 0.34, 9.44),
      busGlass: new THREE.BoxGeometry(2.38, 0.78, 8.4),
      siren: new THREE.BoxGeometry(0.46, 0.28, 0.36),
      // Peatón caminando en vereda
      pedLegs: new THREE.CylinderGeometry(0.18, 0.22, 0.85, 6),
      pedTorso: new THREE.CylinderGeometry(0.28, 0.24, 0.9, 7),
      pedHead: new THREE.SphereGeometry(0.26, 8, 8),
      // Aves y parapentes
      birdBody: new THREE.ConeGeometry(0.5, 2.4, 6),
      birdWing: new THREE.BoxGeometry(2.15, 0.12, 0.84),
      birdTip: new THREE.BoxGeometry(0.68, 0.1, 0.62),
      birdBeak: new THREE.ConeGeometry(0.15, 0.62, 5),
      chuteCenter: new THREE.BoxGeometry(6.8, 0.45, 3.2),
      chuteSide: new THREE.BoxGeometry(3.4, 0.4, 2.9),
      pilot: new THREE.BoxGeometry(0.9, 1.4, 0.7),
      cord: new THREE.CylinderGeometry(0.05, 0.05, 5.4, 4)
    }
  };
}

function buildCarMesh(assets, colorIdx, isSerenazgo = false) {
  const { geo, P, wheelMat, carMats } = assets;
  const g = new THREE.Group();
  const bodyMat = isSerenazgo ? P.white : carMats[colorIdx % carMats.length];

  const body = new THREE.Mesh(geo.carBody, bodyMat);
  body.position.set(0, 0.72, 0);
  const cabin = new THREE.Mesh(geo.carCabin, bodyMat);
  cabin.position.set(0, 1.4, -0.2);
  const glass = new THREE.Mesh(geo.carGlass, P.glass);
  glass.position.set(0, 1.4, -0.2);
  g.add(body, cabin, glass);

  [
    [-0.96, 0.4, 1.32],
    [0.96, 0.4, 1.32],
    [-0.96, 0.4, -1.32],
    [0.96, 0.4, -1.32]
  ].forEach(([x, y, z]) => {
    const w = new THREE.Mesh(geo.carWheel, wheelMat);
    w.rotation.z = Math.PI / 2;
    w.position.set(x, y, z);
    g.add(w);
  });

  [-0.62, 0.62].forEach((x) => {
    const hl = new THREE.Mesh(geo.light, P.led);
    hl.position.set(x, 0.75, 2.32);
    const tl = new THREE.Mesh(geo.light, P.redLight);
    tl.position.set(x, 0.75, -2.32);
    g.add(hl, tl);
  });

  let sirenL = null;
  let sirenR = null;
  if (isSerenazgo) {
    const stripe = new THREE.Mesh(geo.carStripe, P.navy);
    stripe.position.set(0, 0.76, 0);
    sirenL = new THREE.Mesh(geo.siren, assets.sirenBlue);
    sirenL.position.set(-0.28, 1.88, -0.15);
    sirenR = new THREE.Mesh(geo.siren, assets.sirenRed);
    sirenR.position.set(0.28, 1.88, -0.15);
    g.add(stripe, sirenL, sirenR);
  }
  return { group: g, sirenL, sirenR };
}

function buildBusMesh(assets, variant) {
  const { geo, P, wheelMat } = assets;
  const g = new THREE.Group();
  const body = new THREE.Mesh(geo.busBody, variant % 2 === 0 ? P.blue : P.white);
  body.position.set(0, 1.52, 0);
  const stripe = new THREE.Mesh(geo.busStripe, P.gold);
  stripe.position.set(0, 1.02, 0);
  const glass = new THREE.Mesh(geo.busGlass, P.glass);
  glass.position.set(0, 1.92, 0.12);
  g.add(body, stripe, glass);

  [
    [-1.16, 0.45, 2.9],
    [1.16, 0.45, 2.9],
    [-1.16, 0.45, -2.8],
    [1.16, 0.45, -2.8]
  ].forEach(([x, y, z]) => {
    const w = new THREE.Mesh(geo.carWheel, wheelMat);
    w.rotation.z = Math.PI / 2;
    w.scale.set(1.12, 1.12, 1.12);
    w.position.set(x, y, z);
    g.add(w);
  });

  [-0.78, 0.78].forEach((x) => {
    const hl = new THREE.Mesh(geo.light, P.led);
    hl.position.set(x, 0.85, 4.72);
    const tl = new THREE.Mesh(geo.light, P.redLight);
    tl.position.set(x, 0.85, -4.72);
    g.add(hl, tl);
  });

  return { group: g, sirenL: null, sirenR: null };
}

function buildPedestrianMesh(assets, idx) {
  const { geo, pantsMat, skinMat, shirtMats } = assets;
  const g = new THREE.Group();
  const legs = new THREE.Mesh(geo.pedLegs, pantsMat);
  legs.position.set(0, 0.42, 0);
  const torso = new THREE.Mesh(geo.pedTorso, shirtMats[idx % shirtMats.length]);
  torso.position.set(0, 1.25, 0);
  const head = new THREE.Mesh(geo.pedHead, skinMat);
  head.position.set(0, 1.92, 0);
  g.add(legs, torso, head);
  return g;
}

function buildBirdMesh(assets, scale = 1) {
  const { geo, birdWhite, birdTip, birdBeak } = assets;
  const g = new THREE.Group();
  g.scale.setScalar(scale);

  const body = new THREE.Mesh(geo.birdBody, birdWhite);
  body.rotation.x = Math.PI / 2;
  const beak = new THREE.Mesh(geo.birdBeak, birdBeak);
  beak.rotation.x = Math.PI / 2;
  beak.position.set(0, 0, 1.4);
  g.add(body, beak);

  const leftPivot = new THREE.Group();
  leftPivot.position.set(-0.34, 0.08, 0.14);
  const lw = new THREE.Mesh(geo.birdWing, birdWhite);
  lw.position.set(-1.08, 0, 0);
  const ltip = new THREE.Mesh(geo.birdTip, birdTip);
  ltip.position.set(-2.3, 0, -0.1);
  leftPivot.add(lw, ltip);

  const rightPivot = new THREE.Group();
  rightPivot.position.set(0.34, 0.08, 0.14);
  const rw = new THREE.Mesh(geo.birdWing, birdWhite);
  rw.position.set(1.08, 0, 0);
  const rtip = new THREE.Mesh(geo.birdTip, birdTip);
  rtip.position.set(2.3, 0, -0.1);
  rightPivot.add(rw, rtip);

  g.add(leftPivot, rightPivot);
  return { group: g, leftPivot, rightPivot };
}

function buildParagliderMesh(assets, primaryHex, accentHex) {
  const { geo, lineMat, P } = assets;
  const g = new THREE.Group();
  const mainMat = new THREE.MeshStandardMaterial({ color: primaryHex, roughness: 0.42, metalness: 0.05 });
  const sideMat = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.42, metalness: 0.05 });

  const center = new THREE.Mesh(geo.chuteCenter, mainMat);
  center.position.set(0, 4.8, 0);
  const left = new THREE.Mesh(geo.chuteSide, sideMat);
  left.position.set(-4.85, 4.15, -0.15);
  left.rotation.z = 0.38;
  const right = new THREE.Mesh(geo.chuteSide, sideMat);
  right.position.set(4.85, 4.15, -0.15);
  right.rotation.z = -0.38;

  const cordL = new THREE.Mesh(geo.cord, lineMat);
  cordL.position.set(-1.9, 2.2, 0);
  cordL.rotation.z = -0.34;
  const cordR = new THREE.Mesh(geo.cord, lineMat);
  cordR.position.set(1.9, 2.2, 0);
  cordR.rotation.z = 0.34;

  const pilot = new THREE.Mesh(geo.pilot, P.navy);
  g.add(center, left, right, cordL, cordR, pilot);
  return g;
}

function populateVehicles(root, corridors, assets) {
  const vehicles = [];
  let seq = 0;

  corridors.forEach((corridor, cIdx) => {
    const countPerDir = corridor.total >= 650 ? 2 : 1;
    const dirs = corridor.twoWay ? [1, -1] : [1];
    const baseLane = corridor.laneOffsetM || 0;

    dirs.forEach((dir) => {
      for (let k = 0; k < countPerDir; k += 1) {
        seq += 1;
        const canFitBus = corridor.twoWay && (corridor.minClearanceM || 0) >= 6.5;
        const isBus = canFitBus && k === 0 && dir === 1;
        const isSerenazgo = !isBus && seq % 6 === 0;
        const built = isBus
          ? buildBusMesh(assets, cIdx)
          : buildCarMesh(assets, seq + cIdx * 3, isSerenazgo);

        root.add(built.group);
        vehicles.push({
          ...built,
          corridor,
          dir,
          laneOffset: dir * baseLane,
          speed: isBus ? 14 + (cIdx % 3) * 1.5 : isSerenazgo ? 22 : 17 + ((seq * 7) % 9),
          offset: (k / countPerDir + cIdx * 0.17 + (dir < 0 ? 0.33 : 0)) % 1,
          phase: seq * 1.37
        });
      }
    });
  });
  return vehicles;
}

function populatePedestrians(root, corridors, assets) {
  const pedestrians = [];
  let seq = 0;

  corridors.forEach((corridor, cIdx) => {
    if (!corridor.hasWalkway) return;
    const veredaOffset = (corridor.pistaHalfWidthM || 3.4) + 0.85;
    [-1, 1].forEach((side) => {
      seq += 1;
      const group = buildPedestrianMesh(assets, seq + cIdx);
      root.add(group);
      pedestrians.push({
        group,
        corridor,
        dir: side,
        lateralOffset: side * veredaOffset,
        speed: 2.2 + (seq % 3) * 0.45,
        offset: (cIdx * 0.23 + (side > 0 ? 0.45 : 0.12)) % 1,
        phase: seq * 2.1
      });
    });
  });
  return pedestrians;
}

function populateBirds(root, project, assets) {
  const birds = [];
  FLOCK_ZONES.forEach((zone, zIdx) => {
    const [cx, cz] = project.toLocal(zone.lat, zone.lng);
    for (let i = 0; i < zone.count; i += 1) {
      const built = buildBirdMesh(assets, 0.92 + (i % 3) * 0.15);
      root.add(built.group);
      birds.push({
        ...built,
        cx: cx + (i - 1.5) * 14,
        cz: cz + ((i % 2) * 2 - 1) * 12,
        rx: zone.rx * (0.85 + (i % 3) * 0.1),
        rz: zone.rz * (0.85 + ((i + 1) % 3) * 0.1),
        alt: zone.alt + i * 3.2,
        speed: zone.speed * (0.94 + (i % 3) * 0.05),
        phase: zIdx * 1.6 + i * 0.42,
        flapSpeed: 5.4 + (i % 3) * 0.85,
        figure8: zIdx % 2 === 1
      });
    }
  });
  return birds;
}

function populateParagliders(root, project, assets) {
  return PARAGLIDERS.map((cfg) => {
    const [cx, cz] = project.toLocal(cfg.lat, cfg.lng);
    const group = buildParagliderMesh(assets, cfg.primary, cfg.accent);
    root.add(group);
    return { ...cfg, cx, cz, group };
  });
}

export function createThreeAmbientEntry(palette, rotX) {
  const project = createLocalProjector(BARRANCO_CENTER);
  const corridors = BARRANCO_ROAD_CORRIDORS.map((c) => compileCorridor(c, project));
  const assets = createSharedAssets(palette);

  const root = new THREE.Group();
  root.name = 'barranco-ambient-life';

  const vehicles = populateVehicles(root, corridors, assets);
  const pedestrians = populatePedestrians(root, corridors, assets);
  const birds = populateBirds(root, project, assets);
  const gliders = populateParagliders(root, project, assets);

  root.traverse((obj) => {
    if (obj.isMesh) obj.frustumCulled = false;
  });
  root.visible = false;

  const { originM, scale } = project;
  const modelMatrix = new THREE.Matrix4()
    .makeTranslation(originM.x, originM.y, originM.z)
    .scale(new THREE.Vector3(scale, -scale, scale))
    .multiply(rotX);

  const sample = { x: 0, z: 0, fx: 0, fz: 1 };

  const update = (t) => {
    // 1. Autos, buses y Serenazgo sobre las pistas asfaltadas (y = 0.27m)
    for (let i = 0; i < vehicles.length; i += 1) {
      const v = vehicles[i];
      const frac = ((t * v.speed) / v.corridor.total + v.offset) % 1;
      const dist = v.dir > 0 ? frac * v.corridor.total : (1 - frac) * v.corridor.total;
      sampleCorridor(v.corridor, dist, v.laneOffset, sample);

      const fx = v.dir > 0 ? sample.fx : -sample.fx;
      const fz = v.dir > 0 ? sample.fz : -sample.fz;
      const edgeFade = Math.min(1, frac / 0.04, (1 - frac) / 0.04);
      const bob = Math.abs(Math.sin(t * 7.5 + v.phase)) * 0.04;

      v.group.position.set(sample.x, 0.27 + bob, sample.z);
      v.group.rotation.y = Math.atan2(fx, fz);
      v.group.scale.setScalar(edgeFade);

      if (v.sirenL && v.sirenR) {
        const blink = Math.sin(t * 14 + v.phase) > 0;
        v.sirenL.visible = blink;
        v.sirenR.visible = !blink;
      }
    }

    // 2. Peatones caminando por las veredas (y = 0.20m)
    for (let i = 0; i < pedestrians.length; i += 1) {
      const p = pedestrians[i];
      const frac = ((t * p.speed) / p.corridor.total + p.offset) % 1;
      const dist = p.dir > 0 ? frac * p.corridor.total : (1 - frac) * p.corridor.total;
      sampleCorridor(p.corridor, dist, p.lateralOffset, sample);

      const fx = p.dir > 0 ? sample.fx : -sample.fx;
      const fz = p.dir > 0 ? sample.fz : -sample.fz;
      const edgeFade = Math.min(1, frac / 0.03, (1 - frac) / 0.03);
      const stepBob = Math.abs(Math.sin(t * 6.2 + p.phase)) * 0.14;

      p.group.position.set(sample.x, 0.2 + stepBob, sample.z);
      p.group.rotation.y = Math.atan2(fx, fz);
      p.group.scale.setScalar(edgeFade);
    }

    // 3. Aves costeras con aleteo
    for (let i = 0; i < birds.length; i += 1) {
      const b = birds[i];
      const a = t * b.speed + b.phase;
      const x = b.cx + Math.cos(a) * b.rx;
      const z = b.figure8
        ? b.cz + Math.sin(a * 2) * (b.rz * 0.65)
        : b.cz + Math.sin(a) * b.rz;
      const dx = -Math.sin(a) * b.rx * b.speed;
      const dz = b.figure8
        ? Math.cos(a * 2) * (b.rz * 0.65) * 2 * b.speed
        : Math.cos(a) * b.rz * b.speed;
      const y = b.alt + Math.sin(a * 2.2) * 3.8;

      b.group.position.set(x, y, z);
      b.group.rotation.y = Math.atan2(dx, dz);
      b.group.rotation.z = Math.sin(a) * 0.22;

      const glideFactor = Math.sin(t * 0.9 + b.phase) > -0.35 ? 1 : 0.18;
      const flap = Math.sin(t * b.flapSpeed + b.phase) * 0.58 * glideFactor + 0.14;
      b.leftPivot.rotation.z = -flap;
      b.rightPivot.rotation.z = flap;
    }

    // 4. Parapentes costeros sobre la Costa Verde
    for (let i = 0; i < gliders.length; i += 1) {
      const pg = gliders[i];
      const a = t * pg.speed + pg.phase;
      const x = pg.cx + Math.sin(a * 2) * pg.swayE;
      const z = pg.cz + Math.sin(a) * pg.spanN;
      const dx = Math.cos(a * 2) * pg.swayE * 2 * pg.speed;
      const dz = Math.cos(a) * pg.spanN * pg.speed;
      const y = pg.alt + Math.cos(a * 1.5) * 5.2;

      pg.group.position.set(x, y, z);
      pg.group.rotation.y = Math.atan2(dx, dz);
      pg.group.rotation.z = -Math.cos(a * 2) * 0.16;
    }
  };

  return { group: root, modelMatrix, update };
}
