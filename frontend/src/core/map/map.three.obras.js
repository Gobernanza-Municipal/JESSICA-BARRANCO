import * as THREE from 'three';
import { addAO, addBox, addCyl, addLamp, addPerson, addTree } from './map.three.parts.js';

function buildPuenteSuspiros(o, P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (-18 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 118, 68);

  // Pasaje empedrado inferior (Bajada de Baños)
  addBox(g, 34, 1.2, 64, P.stone, 0, 0.6, 0);

  // Estribos históricos de piedra en ambos extremos
  addBox(g, 24, 13.5, 22, P.stone, -38, 6.75, 0);
  addBox(g, 24, 13.5, 22, P.stone, 38, 6.75, 0);
  addBox(g, 25, 1.4, 23, P.terracotta, -38, 14.1, 0);
  addBox(g, 25, 1.4, 23, P.terracotta, 38, 14.1, 0);

  // Pilares y vigas diagonales de madera restaurada
  [-18, 0, 18].forEach((px) => {
    addCyl(g, 0.85, 1.0, 13.5, P.woodDark, px, 6.75, -6.5, 10);
    addCyl(g, 0.85, 1.0, 13.5, P.woodDark, px, 6.75, 6.5, 10);
    addBox(g, 1.4, 1.4, 14.5, P.woodDark, px, 12.6, 0);
  });

  // Tablero elevado de madera
  addBox(g, 62, 2.2, 15.5, P.wood, 0, 14.2, 0);
  // Barandas laterales y balaustres
  addBox(g, 62, 1.1, 1.2, P.terracotta, 0, 18.4, -7.2);
  addBox(g, 62, 1.1, 1.2, P.terracotta, 0, 18.4, 7.2);
  for (let x = -28; x <= 28; x += 4.6) {
    addBox(g, 0.65, 3.2, 0.65, P.woodDark, x, 16.6, -7.2);
    addBox(g, 0.65, 3.2, 0.65, P.woodDark, x, 16.6, 7.2);
  }

  // Faroles ornamentales sobre el puente
  [-20, 0, 20].forEach((lx) => {
    addLamp(g, P, lx, 15.2, -7.2, -1, 6.5);
    addLamp(g, P, lx, 15.2, 7.2, 1, 6.5);
  });

  // Buganvilias y árboles típicos de Barranco
  addTree(g, P, -40, 14.5, -14, 1.15, 0xdd0e22, anims);
  addTree(g, P, 40, 14.5, 14, 1.15, 0xf59e0b, anims);
  addTree(g, P, -28, 1.2, 22, 1.05, 0xdd0e22, anims);

  // Visitantes cruzando el puente
  addPerson(g, P, -8, 15.3, 1.5, 0xffbf08);
  addPerson(g, P, 6, 15.3, -1.2, 0x126ea1);
  addPerson(g, P, 14, 15.3, 2.0, 0xdd0e22);
  return g;
}

function buildLasPalmas(o, P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (18 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 128, 72);

  // Calzada asfaltada renovada
  addBox(g, 114, 1.4, 30, P.asphalt, 0, 0.7, 0);
  // Veredas laterales con accesibilidad universal
  addBox(g, 114, 2.4, 11, P.concrete, 0, 1.2, -20.5);
  addBox(g, 114, 2.4, 11, P.concrete, 0, 1.2, 20.5);
  // Líneas viales centrales amarillas
  for (let x = -42; x <= 42; x += 16) {
    addBox(g, 9.5, 0.3, 1.2, P.gold, x, 1.55, 0);
  }
  // Paso peatonal cebra
  for (let z = -11; z <= 11; z += 4.4) {
    addBox(g, 6.5, 0.3, 2.1, P.white, -24, 1.55, z);
  }

  // Arco y letras monumentales de bienvenida a Barranco
  addBox(g, 4.5, 16, 4.5, P.blue, -38, 10.4, -19.5);
  addBox(g, 4.5, 16, 4.5, P.blue, -38, 10.4, 19.5);
  addBox(g, 4.8, 4.6, 44, P.navy, -38, 18.8, 0);
  addBox(g, 5.2, 5.4, 36, P.barrancoSign, -38, 19.2, 0);
  addBox(g, 5.4, 1.1, 45, P.gold, -38, 21.8, 0);

  // Árboles y alumbrado LED a lo largo de las veredas
  [-20, 4, 28, 46].forEach((x) => {
    addTree(g, P, x, 2.4, -22, 1.0, 0xffbf08, anims);
    addTree(g, P, x, 2.4, 22, 1.0, 0x22c55e, anims);
  });
  [-10, 18, 42].forEach((x) => {
    addLamp(g, P, x, 2.4, -16.5, -1, 8.6);
    addLamp(g, P, x, 2.4, 16.5, 1, 8.6);
  });

  // Vecinos caminando por las veredas nuevas
  addPerson(g, P, -14, 2.4, 19, 0x126ea1);
  addPerson(g, P, 12, 2.4, -19, 0xcd621c);
  return g;
}

function buildSenderoTuristico(o, P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (-24 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 122, 76);

  // Sendero adoquinado escalonado hacia el litoral
  addBox(g, 36, 5.2, 22, P.brick, 30, 2.6, 0);
  addBox(g, 36, 3.8, 22, P.brick, 0, 1.9, 0);
  addBox(g, 36, 2.4, 22, P.brick, -30, 1.2, 0);

  // Puente Bajada de Baños renovado por EMAPE
  addBox(g, 14, 2.6, 40, P.blue, 6, 12.2, 0);
  addBox(g, 14.8, 1.5, 41, P.gold, 6, 14.2, 0);
  addCyl(g, 1.1, 1.3, 12, P.navy, 6, 6, -16, 10);
  addCyl(g, 1.1, 1.3, 12, P.navy, 6, 6, 16, 10);

  // Casonas coloniales y murales artísticos que flanquean el sendero
  addBox(g, 24, 16, 15, P.terracotta, -24, 8, -21);
  addBox(g, 25, 1.4, 16, P.roofTile, -24, 16.6, -21);
  addBox(g, 24, 18, 15, P.gold, 26, 9, -21);
  addBox(g, 25, 1.4, 16, P.navy, 26, 18.6, -21);

  addBox(g, 26, 15, 15, P.blue, -22, 7.5, 21);
  addBox(g, 27, 1.4, 16, P.white, -22, 15.6, 21);
  addBox(g, 22, 17, 15, P.crimson, 26, 8.5, 21);
  addBox(g, 23, 1.4, 16, P.gold, 26, 17.6, 21);

  // Bolardos y faroles peatonales
  [-32, -8, 22, 38].forEach((lx) => {
    addLamp(g, P, lx, 3.6, -9.5, -1, 7.2);
    addLamp(g, P, lx, 3.6, 9.5, 1, 7.2);
  });
  addTree(g, P, -42, 2.4, -18, 1.05, 0xdd0e22, anims);
  addTree(g, P, 42, 5.2, 18, 1.05, 0xffbf08, anims);
  addPerson(g, P, -12, 3.8, 2, 0xffbf08);
  addPerson(g, P, 18, 5.2, -3, 0x38bdf8);
  return g;
}

function buildPiscinaMunicipal(o, P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (-8 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 126, 94);

  // Plataforma del Complejo Deportivo Municipal
  addBox(g, 108, 3.0, 74, P.concrete, 0, 1.5, 0);
  // Vaso de agua temperada con olas animadas
  addBox(g, 66, 1.6, 40, P.navy, -10, 3.2, 0);
  addBox(g, 62, 1.0, 36, P.water, -10, 3.8, 0);

  // Carriles de natación blancos con boyas doradas
  [-12, -4, 4, 12].forEach((lz) => {
    addBox(g, 60, 0.35, 0.55, P.white, -10, 4.45, lz);
    addBox(g, 8, 0.45, 0.75, P.gold, -34, 4.5, lz);
    addBox(g, 8, 0.45, 0.75, P.gold, 14, 4.5, lz);
  });

  // Tribunas escalonadas renovadas
  addBox(g, 10, 6.5, 56, P.blue, 31, 6.25, 0);
  addBox(g, 8, 11.0, 56, P.navy, 37, 8.5, 0);
  addBox(g, 6, 15.5, 56, P.navy, 42, 10.75, 0);
  addBox(g, 2.2, 1.2, 56, P.gold, 44.5, 19.0, 0);

  // Columnas metálicas y cobertura moderna arqueada traslúcida
  [-38, -20, -2, 16].forEach((cx) => {
    addCyl(g, 0.85, 1.0, 18.5, P.navy, cx, 12.2, -31, 10);
    addCyl(g, 0.85, 1.0, 18.5, P.navy, cx, 12.2, 31, 10);
    addBox(g, 2.6, 2.4, 65, P.white, cx, 21.8, 0);
  });
  // Techo traslúcido temperado y luminarias LED
  addBox(g, 68, 1.2, 58, P.canopyGlass, -11, 23.2, 0);
  [-26, -10, 6].forEach((lx) => {
    addBox(g, 4.5, 0.6, 48, P.led, lx, 20.6, 0);
  });

  // Árboles exteriores y bañistas/profesores
  addTree(g, P, -48, 3.0, -30, 1.0, 0x38bdf8, anims);
  addTree(g, P, -48, 3.0, 30, 1.0, 0xffbf08, anims);
  addPerson(g, P, 23, 3.0, -14, 0xffbf08);
  addPerson(g, P, 23, 3.0, 12, 0x126ea1);
  return g;
}

function buildCentroControl(o, P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (10 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 106, 86);

  // Plataforma de seguridad ciudadana
  addBox(g, 88, 2.0, 66, P.concrete, 0, 1.0, 0);
  // Edificio base institucional
  addBox(g, 56, 13.5, 38, P.navy, 0, 8.75, 4);
  addBox(g, 58, 1.6, 40, P.gold, 0, 16.2, 4);
  // Nivel panorámico acristalado de videovigilancia
  addBox(g, 50, 10.0, 34, P.glass, 0, 22.0, 4);
  // Pantalla Videowall HD visible en la fachada
  addBox(g, 34, 8.5, 0.8, P.videowall, 0, 22.0, -13.3);
  // Cornisa superior y techo técnico
  addBox(g, 54, 2.2, 38, P.blue, 0, 28.0, 4);
  addBox(g, 55, 1.1, 39, P.gold, 0, 29.6, 4);

  // Torre de comunicaciones y antena de monitoreo
  addBox(g, 11, 5.0, 11, P.navy, 0, 32.5, 4);
  addCyl(g, 0.8, 1.5, 14.0, P.steel, 0, 42.0, 4, 12);
  // Baliza roja giratoria/pulsante 24/7
  const beacon = addCyl(g, 2.6, 2.6, 3.6, P.redLight, 0, 50.2, 4, 16);
  const dish = addBox(g, 8.5, 1.6, 2.2, P.white, 0, 46.2, 4);
  if (anims) {
    anims.push((t) => {
      dish.rotation.y = t * 1.4;
      const sc = 1 + Math.sin(t * 4.2) * 0.14;
      beacon.scale.set(sc, 1, sc);
    });
  }

  // Pórtico de ingreso y patrullaje
  addBox(g, 20, 6.5, 9, P.blue, 0, 5.25, -18);
  addBox(g, 22, 1.2, 10, P.gold, 0, 9.0, -18);
  addLamp(g, P, -32, 2.0, -22, 1, 8.2);
  addLamp(g, P, 32, 2.0, -22, 1, 8.2);
  addTree(g, P, -34, 2.0, 22, 1.0, 0x38bdf8, anims);
  addTree(g, P, 34, 2.0, 22, 1.0, 0xffbf08, anims);
  addPerson(g, P, -10, 2.0, -24, 0x126ea1);
  addPerson(g, P, 10, 2.0, -24, 0xdd0e22);
  return g;
}

function buildLaErmita(o, P, anims) {
  const g = new THREE.Group();
  g.rotation.y = (-12 * Math.PI) / 180;
  addAO(g, P, 0, 0, 0, 114, 84);

  // Plazuela La Ermita
  addBox(g, 92, 2.4, 62, P.stone, 0, 1.2, 0);
  // Nave principal de adobe restaurado
  addBox(g, 52, 16.5, 30, P.terracotta, 6, 10.6, 0);
  // Techo escalonado a dos aguas
  addBox(g, 50, 4.2, 22, P.roofTile, 6, 20.8, 0);
  addBox(g, 48, 3.6, 12, P.roofTile, 6, 24.4, 0);

  // Fachada frontal histórica en adobe claro
  addBox(g, 9, 23.0, 32, P.adobe, -21, 13.9, 0);
  // Portada arqueada de ingreso
  addBox(g, 3.5, 11.0, 10.5, P.woodDark, -25.2, 7.9, 0);
  addBox(g, 4.2, 1.8, 12.5, P.terracotta, -25.2, 14.0, 0);

  // Campanario central emblemático
  addBox(g, 11, 13.0, 11, P.terracotta, -21, 31.8, 0);
  addBox(g, 7.5, 6.2, 11.4, P.gold, -21, 31.8, 0);
  addBox(g, 11.4, 6.2, 7.5, P.gold, -21, 31.8, 0);
  // Chapitel y cruz blanca
  addCyl(g, 1.4, 5.2, 7.5, P.roofTile, -21, 42.0, 0, 8);
  addBox(g, 1.4, 7.2, 1.4, P.white, -21, 48.2, 0);
  addBox(g, 1.4, 1.4, 5.2, P.white, -21, 49.4, 0);

  // Faroles de la plazuela y árboles
  [-36, 36].forEach((lx) => {
    addLamp(g, P, lx, 2.4, -22, -1, 7.8);
    addLamp(g, P, lx, 2.4, 22, 1, 7.8);
  });
  addTree(g, P, -38, 2.4, -12, 1.1, 0xdd0e22, anims);
  addTree(g, P, 38, 2.4, 12, 1.1, 0xffbf08, anims);
  addPerson(g, P, -32, 2.4, 4, 0x126ea1);
  addPerson(g, P, -30, 2.4, -6, 0xffbf08);
  return g;
}

function addStructureNameplate(g, o) {
  if (typeof document === 'undefined') return;
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 220;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(7, 44, 69, 0.94)';
  ctx.strokeStyle = '#FFBF08';
  ctx.lineWidth = 8;
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(14, 14, 996, 192, 36);
  else ctx.rect(14, 14, 996, 192);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FFBF08';
  ctx.font = '800 30px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`BARRANCO · OBRA #${o.id} · ${String(o.categoria || 'OBRA').toUpperCase()}`, 512, 72);

  ctx.fillStyle = '#FFFFFF';
  const title = String(o.nombre || o.label || '');
  ctx.font = title.length > 36 ? '800 34px sans-serif' : '800 40px sans-serif';
  ctx.fillText(title.length > 48 ? `${title.slice(0, 46)}…` : title, 512, 148);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;

  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  sp.name = 'obra-nameplate';
  sp.position.set(0, 56, 0);
  sp.scale.set(70, 15, 1);
  sp.renderOrder = 999;
  g.add(sp);
}

const BUILDERS_BY_TYPE = {
  bridge: buildPuenteSuspiros,
  avenue: buildLasPalmas,
  promenade: buildSenderoTuristico,
  pool: buildPiscinaMunicipal,
  control: buildCentroControl,
  church: buildLaErmita
};

export function buildThreeBarrancoObra(o, P, anims) {
  const builder = BUILDERS_BY_TYPE[o.structureType] || buildCentroControl;
  const g = builder(o, P, anims);
  addStructureNameplate(g, o);
  return g;
}
