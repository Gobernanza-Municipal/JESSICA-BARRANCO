export function toClosedLngLatRing(latLngCoords = []) {
  if (!Array.isArray(latLngCoords) || latLngCoords.length < 3) return null;
  const ring = latLngCoords.map(([lat, lng]) => [lng, lat]);
  const first = ring[0];
  const last = ring[ring.length - 1];
  if (first[0] !== last[0] || first[1] !== last[1]) {
    ring.push([first[0], first[1]]);
  }
  return ring;
}

export function buildBoundariesGeoJSON(boundaries = []) {
  const features = [];
  boundaries.forEach((entry, idx) => {
    const ring = toClosedLngLatRing(entry?.coords);
    if (!ring) return;
    features.push({
      type: 'Feature',
      id: entry.id || `boundary-${idx}`,
      properties: {
        label: entry.label || 'Barranco',
        color: entry.color || '#FFBF08'
      },
      geometry: { type: 'Polygon', coordinates: [ring] }
    });
  });
  return { type: 'FeatureCollection', features };
}

export function buildRouteGeoJSON(routeCoords = null) {
  if (!Array.isArray(routeCoords) || routeCoords.length < 2) {
    return { type: 'FeatureCollection', features: [] };
  }
  return {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: {},
        geometry: {
          type: 'LineString',
          coordinates: routeCoords.map(([lat, lng]) => [lng, lat])
        }
      }
    ]
  };
}

function toLocalLngLat(lat, lng, dx, dy) {
  const mLat = 1 / 111320;
  const mLng = 1 / (111320 * Math.cos((lat * Math.PI) / 180));
  return [lng + dx * mLng, lat + dy * mLat];
}

function rectRing(lat, lng, cx, cy, w, d, angleDeg = 0) {
  const rad = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const hw = w / 2;
  const hd = d / 2;
  const corners = [
    [-hw, -hd],
    [hw, -hd],
    [hw, hd],
    [-hw, hd],
    [-hw, -hd]
  ];
  return corners.map(([lx, ly]) => {
    const rx = cx + lx * cos - ly * sin;
    const ry = cy + lx * sin + ly * cos;
    return toLocalLngLat(lat, lng, rx, ry);
  });
}

function circleRing(lat, lng, cx, cy, radius, segments = 14) {
  const pts = [];
  for (let i = 0; i <= segments; i += 1) {
    const theta = (i / segments) * Math.PI * 2;
    pts.push(toLocalLngLat(lat, lng, cx + Math.cos(theta) * radius, cy + Math.sin(theta) * radius));
  }
  return pts;
}

function pushBox(features, markerId, lat, lng, { cx = 0, cy = 0, w, d, base = 0, height, color, angle = 0, opacity = 0.94 }) {
  features.push({
    type: 'Feature',
    properties: { markerId, base, height, color, opacity },
    geometry: { type: 'Polygon', coordinates: [rectRing(lat, lng, cx, cy, w, d, angle)] }
  });
}

function pushCylinder(features, markerId, lat, lng, { cx = 0, cy = 0, r, base = 0, height, color, segments = 14, opacity = 0.94 }) {
  features.push({
    type: 'Feature',
    properties: { markerId, base, height, color, opacity },
    geometry: { type: 'Polygon', coordinates: [circleRing(lat, lng, cx, cy, r, segments)] }
  });
}

function buildBridge3D(features, id, lat, lng) {
  const angle = -18;
  // Estribos de piedra en ambos extremos
  pushBox(features, id, lat, lng, { cx: -22, cy: 0, w: 12, d: 14, base: 0, height: 14, color: '#C9B79C', angle });
  pushBox(features, id, lat, lng, { cx: 22, cy: 0, w: 12, d: 14, base: 0, height: 14, color: '#C9B79C', angle });
  // Pilares de madera inferiores
  [-11, 0, 11].forEach((px) => {
    pushBox(features, id, lat, lng, { cx: px, cy: -4, w: 2.4, d: 2.4, base: 0, height: 11.5, color: '#5C2E0E', angle });
    pushBox(features, id, lat, lng, { cx: px, cy: 4, w: 2.4, d: 2.4, base: 0, height: 11.5, color: '#5C2E0E', angle });
  });
  // Tablero elevado de madera restaurada
  pushBox(features, id, lat, lng, { cx: 0, cy: 0, w: 46, d: 10.5, base: 11, height: 14.2, color: '#8B4513', angle });
  // Barandas laterales de madera
  pushBox(features, id, lat, lng, { cx: 0, cy: -4.6, w: 46, d: 1.4, base: 14.2, height: 17.5, color: '#CD621C', angle });
  pushBox(features, id, lat, lng, { cx: 0, cy: 4.6, w: 46, d: 1.4, base: 14.2, height: 17.5, color: '#CD621C', angle });
  // Faroles ornamentales iluminados
  [-14, 0, 14].forEach((lx) => {
    [-4.6, 4.6].forEach((ly) => {
      pushBox(features, id, lat, lng, { cx: lx, cy: ly, w: 1.2, d: 1.2, base: 17.5, height: 22.5, color: '#072C45', angle });
      pushCylinder(features, id, lat, lng, { cx: lx, cy: ly, r: 1.5, base: 22.5, height: 25, color: '#FFBF08', segments: 10 });
    });
  });
}

function buildAvenue3D(features, id, lat, lng) {
  const angle = 22;
  // Calzada asfaltada renovada
  pushBox(features, id, lat, lng, { cx: 0, cy: 0, w: 58, d: 18, base: 0, height: 2, color: '#334155', angle });
  // Veredas laterales con accesibilidad
  pushBox(features, id, lat, lng, { cx: 0, cy: -12, w: 58, d: 6, base: 0, height: 4, color: '#E2E8F0', angle });
  pushBox(features, id, lat, lng, { cx: 0, cy: 12, w: 58, d: 6, base: 0, height: 4, color: '#E2E8F0', angle });
  // Línea vial central dorada
  [-18, 0, 18].forEach((dx) => {
    pushBox(features, id, lat, lng, { cx: dx, cy: 0, w: 10, d: 1.4, base: 2, height: 2.8, color: '#FFBF08', angle });
  });
  // Árboles y jardineras urbanas
  [-20, -6, 8, 20].forEach((tx) => {
    pushCylinder(features, id, lat, lng, { cx: tx, cy: -12, r: 2.6, base: 4, height: 10.5, color: '#15803D', segments: 10 });
    pushCylinder(features, id, lat, lng, { cx: tx, cy: 12, r: 2.6, base: 4, height: 10.5, color: '#16A34A', segments: 10 });
  });
  // Arco y letras monumentales de bienvenida a Barranco
  pushBox(features, id, lat, lng, { cx: -24, cy: -11, w: 4, d: 4, base: 4, height: 19, color: '#126EA1', angle });
  pushBox(features, id, lat, lng, { cx: -24, cy: 11, w: 4, d: 4, base: 4, height: 19, color: '#126EA1', angle });
  pushBox(features, id, lat, lng, { cx: -24, cy: 0, w: 4.2, d: 26, base: 16, height: 21.5, color: '#FFBF08', angle });
}

function buildPromenade3D(features, id, lat, lng) {
  const angle = -24;
  // Sendero adoquinado escalonado hacia el litoral
  pushBox(features, id, lat, lng, { cx: 16, cy: 0, w: 18, d: 14, base: 0, height: 6, color: '#D6A66E', angle });
  pushBox(features, id, lat, lng, { cx: 0, cy: 0, w: 18, d: 14, base: 0, height: 4.5, color: '#C69259', angle });
  pushBox(features, id, lat, lng, { cx: -16, cy: 0, w: 18, d: 14, base: 0, height: 3, color: '#B47D44', angle });
  // Vigas del puente Bajada de Baños renovadas
  pushBox(features, id, lat, lng, { cx: 4, cy: 0, w: 10, d: 22, base: 10.5, height: 13.5, color: '#126EA1', angle });
  pushBox(features, id, lat, lng, { cx: 4, cy: 0, w: 10.6, d: 22.6, base: 13.5, height: 15.2, color: '#FFBF08', angle });
  // Fachadas coloniales y murales artísticos que flanquean el sendero
  pushBox(features, id, lat, lng, { cx: -12, cy: -13, w: 14, d: 8, base: 0, height: 15, color: '#CD621C', angle });
  pushBox(features, id, lat, lng, { cx: 12, cy: -13, w: 14, d: 8, base: 0, height: 17, color: '#FFBF08', angle });
  pushBox(features, id, lat, lng, { cx: -10, cy: 13, w: 16, d: 8, base: 0, height: 14, color: '#126EA1', angle });
  pushBox(features, id, lat, lng, { cx: 12, cy: 13, w: 12, d: 8, base: 0, height: 16, color: '#DD0E22', angle });
  // Faroles del corredor peatonal
  [-18, 18].forEach((lx) => {
    pushCylinder(features, id, lat, lng, { cx: lx, cy: -6, r: 1.4, base: 5, height: 13, color: '#FFBF08', segments: 10 });
    pushCylinder(features, id, lat, lng, { cx: lx, cy: 6, r: 1.4, base: 5, height: 13, color: '#FFBF08', segments: 10 });
  });
}

function buildPool3D(features, id, lat, lng) {
  const angle = -8;
  // Plataforma del Complejo Deportivo
  pushBox(features, id, lat, lng, { cx: 0, cy: 0, w: 54, d: 38, base: 0, height: 3.5, color: '#E2E8F0', angle });
  // Vaso de agua temperada turquesa
  pushBox(features, id, lat, lng, { cx: -4, cy: 0, w: 34, d: 22, base: 3.5, height: 5.8, color: '#06B6D4', angle });
  // Carriles de natación
  [-6, 0, 6].forEach((ly) => {
    pushBox(features, id, lat, lng, { cx: -4, cy: ly, w: 32, d: 0.9, base: 5.8, height: 6.4, color: '#FFFFFF', angle });
  });
  // Tribunas escalonadas renovadas
  pushBox(features, id, lat, lng, { cx: 18, cy: 0, w: 8, d: 28, base: 3.5, height: 9, color: '#126EA1', angle });
  pushBox(features, id, lat, lng, { cx: 21, cy: 0, w: 6, d: 28, base: 9, height: 14.5, color: '#0A4366', angle });
  pushBox(features, id, lat, lng, { cx: 23.5, cy: 0, w: 4, d: 28, base: 14.5, height: 18.5, color: '#072C45', angle });
  // Columnas metálicas y cobertura moderna arqueada
  [-18, -4, 10].forEach((cx) => {
    pushBox(features, id, lat, lng, { cx, cy: -16, w: 2.2, d: 2.2, base: 3.5, height: 19, color: '#0A4366', angle });
    pushBox(features, id, lat, lng, { cx, cy: 16, w: 2.2, d: 2.2, base: 3.5, height: 19, color: '#0A4366', angle });
    pushBox(features, id, lat, lng, { cx, cy: 0, w: 3.8, d: 35, base: 18.5, height: 22, color: '#F8FAFC', angle, opacity: 0.88 });
  });
  // Coronación azul luminosa de la cobertura
  pushBox(features, id, lat, lng, { cx: -4, cy: 0, w: 36, d: 28, base: 21.5, height: 23.5, color: '#38BDF8', angle, opacity: 0.72 });
}

function buildControlCenter3D(features, id, lat, lng) {
  const angle = 10;
  // Base institucional fortificada
  pushBox(features, id, lat, lng, { cx: 0, cy: 0, w: 38, d: 30, base: 0, height: 14, color: '#0A4366', angle });
  // Nivel panorámico de videowall y monitoreo 24/7
  pushBox(features, id, lat, lng, { cx: 0, cy: 0, w: 34, d: 26, base: 14, height: 22, color: '#38BDF8', angle, opacity: 0.92 });
  // Cornisa superior dorada
  pushBox(features, id, lat, lng, { cx: 0, cy: 0, w: 36, d: 28, base: 22, height: 24.5, color: '#FFBF08', angle });
  // Torre de comunicaciones y antena central
  pushBox(features, id, lat, lng, { cx: 0, cy: 0, w: 9, d: 9, base: 24.5, height: 29, color: '#126EA1', angle });
  pushCylinder(features, id, lat, lng, { cx: 0, cy: 0, r: 2.2, base: 29, height: 39, color: '#CBD5E1', segments: 12 });
  // Baliza roja de alerta ciudadana 24/7
  pushCylinder(features, id, lat, lng, { cx: 0, cy: 0, r: 4, base: 39, height: 43, color: '#DD0E22', segments: 14 });
}

function buildChurch3D(features, id, lat, lng) {
  const angle = -12;
  // Plazuela La Ermita
  pushBox(features, id, lat, lng, { cx: 0, cy: 0, w: 46, d: 34, base: 0, height: 2.5, color: '#E5D3B3', angle });
  // Nave principal de adobe restaurado
  pushBox(features, id, lat, lng, { cx: 3, cy: 0, w: 30, d: 18, base: 2.5, height: 15.5, color: '#CD621C', angle });
  // Techo escalonado a dos aguas
  pushBox(features, id, lat, lng, { cx: 3, cy: 0, w: 28, d: 13, base: 15.5, height: 19, color: '#9A3412', angle });
  pushBox(features, id, lat, lng, { cx: 3, cy: 0, w: 26, d: 7, base: 19, height: 21.5, color: '#7C2D12', angle });
  // Fachada frontal histórica
  pushBox(features, id, lat, lng, { cx: -13, cy: 0, w: 6, d: 20, base: 2.5, height: 22, color: '#F3D5A5', angle });
  // Campanario central emblemático
  pushBox(features, id, lat, lng, { cx: -13, cy: 0, w: 8, d: 8, base: 22, height: 32, color: '#CD621C', angle });
  pushBox(features, id, lat, lng, { cx: -13, cy: 0, w: 5.5, d: 5.5, base: 26, height: 30.5, color: '#FFBF08', angle });
  // Chapitel y cruz
  pushBox(features, id, lat, lng, { cx: -13, cy: 0, w: 3.5, d: 3.5, base: 32, height: 38, color: '#9A3412', angle });
  pushBox(features, id, lat, lng, { cx: -13, cy: 0, w: 1.6, d: 1.6, base: 38, height: 43, color: '#FFFBF2', angle });
  pushBox(features, id, lat, lng, { cx: -13, cy: 0, w: 1.6, d: 5.5, base: 40, height: 41.4, color: '#FFFBF2', angle });
}

export function build3DLandmarksGeoJSON(markers = [], selectedId = null) {
  const features = [];
  markers.forEach((m) => {
    if (!Array.isArray(m.coords) || m.coords.length < 2) return;
    const [lat, lng] = m.coords;
    const id = String(m.id);
    const isSelected = selectedId !== null && String(selectedId) === id;

    if (isSelected) {
      pushCylinder(features, id, lat, lng, {
        cx: 0,
        cy: 0,
        r: 34,
        base: 0,
        height: 1.2,
        color: '#FFBF08',
        segments: 24,
        opacity: 0.45
      });
    }

    switch (m.structureType) {
      case 'bridge':
        buildBridge3D(features, id, lat, lng);
        break;
      case 'avenue':
        buildAvenue3D(features, id, lat, lng);
        break;
      case 'promenade':
        buildPromenade3D(features, id, lat, lng);
        break;
      case 'pool':
        buildPool3D(features, id, lat, lng);
        break;
      case 'control':
        buildControlCenter3D(features, id, lat, lng);
        break;
      case 'church':
        buildChurch3D(features, id, lat, lng);
        break;
      default:
        pushBox(features, id, lat, lng, {
          w: 32,
          d: 24,
          base: 0,
          height: 24,
          color: m.color || '#126EA1'
        });
    }
  });
  return { type: 'FeatureCollection', features };
}

export function createBarrancoPinElement(item, isSelected, showLabels = true) {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = `barranco-pin${showLabels ? '' : ' barranco-pin-compact'}${isSelected ? ' is-selected' : ''}`;
  el.style.backgroundColor = isSelected ? '#DD0E22' : item.color || '#126EA1';
  el.setAttribute('aria-label', `Ver obra ${item.nombre}`);
  el.title = item.nombre;

  const num = document.createElement('span');
  num.className = 'barranco-pin-num';
  num.textContent = String(item.id);
  el.appendChild(num);

  if (showLabels) {
    const label = document.createElement('span');
    label.textContent = item.nombre.length > 24 ? `${item.nombre.slice(0, 22)}…` : item.nombre;
    el.appendChild(label);
  }

  return el;
}
