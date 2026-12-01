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

export function build3DLandmarksGeoJSON(markers = []) {
  const features = [];
  markers.forEach((m) => {
    if (!Array.isArray(m.coords) || m.coords.length < 2) return;
    const [lat, lng] = m.coords;
    const hw = 28;
    const hd = 22;
    const ring = [
      [-hw, -hd],
      [hw, -hd],
      [hw, hd],
      [-hw, hd],
      [-hw, -hd]
    ].map(([x, y]) => toLocalLngLat(lat, lng, x, y));

    features.push({
      type: 'Feature',
      properties: {
        markerId: String(m.id),
        height: m.structureType === 'church' ? 36 : m.structureType === 'control' ? 32 : 24,
        color: m.color || '#126EA1'
      },
      geometry: { type: 'Polygon', coordinates: [ring] }
    });
  });
  return { type: 'FeatureCollection', features };
}

export function createBarrancoPinElement(item, isSelected) {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = `barranco-pin${isSelected ? ' is-selected' : ''}`;
  el.style.backgroundColor = isSelected ? '#DD0E22' : item.color || '#126EA1';
  el.setAttribute('aria-label', `Ver obra ${item.nombre}`);

  const num = document.createElement('span');
  num.className = 'barranco-pin-num';
  num.textContent = String(item.id);

  const label = document.createElement('span');
  label.textContent = item.nombre.length > 24 ? `${item.nombre.slice(0, 22)}…` : item.nombre;

  el.appendChild(num);
  el.appendChild(label);
  return el;
}
