import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const TILE_LAYERS = {
  hybrid: {
    url: 'https://mt{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
    fallbackUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    options: { subdomains: ['0', '1', '2', '3'], maxNativeZoom: 19, maxZoom: 21, attribution: '© Google Maps · Barranco' },
    fallbackOptions: { maxNativeZoom: 19, maxZoom: 21, attribution: '© Esri World Imagery · Barranco' }
  },
  roads: {
    url: 'https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
    fallbackUrl: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    options: { subdomains: ['0', '1', '2', '3'], maxNativeZoom: 19, maxZoom: 21, attribution: '© Google Maps · Barranco' },
    fallbackOptions: { subdomains: ['a', 'b', 'c'], maxNativeZoom: 19, maxZoom: 21, attribution: '© OpenStreetMap · Barranco' }
  }
};

function attachTileWithFallback(map, layerKey) {
  const cfg = TILE_LAYERS[layerKey] || TILE_LAYERS.roads;
  let errors = 0;
  let switched = false;
  let layer = L.tileLayer(cfg.url, cfg.options).addTo(map);
  layer.on('tileerror', () => {
    errors += 1;
    if (!switched && errors >= 3) {
      switched = true;
      map.removeLayer(layer);
      layer = L.tileLayer(cfg.fallbackUrl, cfg.fallbackOptions).addTo(map);
    }
  });
  return layer;
}

export function createBarrancoLeafletMap(container, { center, zoom = 15, initialLayer = 'roads' }) {
  const map = L.map(container, {
    center,
    zoom,
    minZoom: 13,
    maxZoom: 20,
    zoomSnap: 0.25,
    zoomControl: true,
    scrollWheelZoom: true
  });
  const tileLayer = attachTileWithFallback(map, initialLayer);
  const overlayGroup = L.layerGroup().addTo(map);
  const drawGroup = L.layerGroup().addTo(map);
  return { map, tileLayer, overlayGroup, drawGroup };
}

export function switchLeafletLayer(map, currentTileLayer, layerKey) {
  if (currentTileLayer) map.removeLayer(currentTileLayer);
  return attachTileWithFallback(map, layerKey);
}

export function destroyBarrancoLeafletMap(instance) {
  if (!instance?.map) return;
  instance.overlayGroup?.clearLayers();
  instance.drawGroup?.clearLayers();
  instance.map.off();
  instance.map.remove();
}
