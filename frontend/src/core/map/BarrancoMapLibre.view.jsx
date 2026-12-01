import React, { useEffect, useRef, useState } from 'react';
import { Map as MapLibreMap, NavigationControl, Marker } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { Layers, Map as MapIcon, RotateCw, Grid2x2 } from 'lucide-react';
import {
  BARRANCO_CENTER,
  BARRANCO_DISTRICT_BOUNDARY,
  BARRANCO_ZONA_MONUMENTAL_BOUNDARY
} from '@jessica-barranco/shared';
import { getBarrancoMapStyle } from './map.tiles.js';
import {
  buildBoundariesGeoJSON,
  buildRouteGeoJSON,
  build3DLandmarksGeoJSON,
  createBarrancoPinElement
} from './map.layers.js';

const BOUNDARIES = [
  { id: 'distrito', label: 'Distrito de Barranco', color: '#FFBF08', coords: BARRANCO_DISTRICT_BOUNDARY },
  { id: 'monumental', label: 'Zona Monumental', color: '#CD621C', coords: BARRANCO_ZONA_MONUMENTAL_BOUNDARY }
];

export function BarrancoMapLibreView({
  markers,
  selectedId,
  onSelect,
  routeCoords = null,
  heightClass = 'h-full min-h-[420px]',
  onSwitchEngine
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const pinMarkersRef = useRef([]);
  const orbitRafRef = useRef(null);
  const [layerMode, setLayerMode] = useState('hybrid');
  const [isOrbiting, setIsOrbiting] = useState(false);
  const [showBoundaries, setShowBoundaries] = useState(true);

  const syncData = (map) => {
    if (!map?.isStyleLoaded()) return;
    if (!map.getSource('barranco-bounds')) {
      map.addSource('barranco-bounds', { type: 'geojson', data: buildBoundariesGeoJSON([]) });
      map.addLayer({ id: 'barranco-bounds-fill', type: 'fill', source: 'barranco-bounds', paint: { 'fill-color': ['get', 'color'], 'fill-opacity': 0.14 } });
      map.addLayer({ id: 'barranco-bounds-line', type: 'line', source: 'barranco-bounds', paint: { 'line-color': ['get', 'color'], 'line-width': 3, 'line-dasharray': [4, 2] } });
    }
    if (!map.getSource('barranco-route')) {
      map.addSource('barranco-route', { type: 'geojson', data: buildRouteGeoJSON(null) });
      map.addLayer({ id: 'barranco-route-line', type: 'line', source: 'barranco-route', paint: { 'line-color': '#DD0E22', 'line-width': 4, 'line-dasharray': [3, 2] } });
    }
    if (!map.getSource('barranco-3d')) {
      map.addSource('barranco-3d', { type: 'geojson', data: build3DLandmarksGeoJSON([]) });
      map.addLayer({
        id: 'barranco-3d-blocks',
        type: 'fill-extrusion',
        source: 'barranco-3d',
        paint: {
          'fill-extrusion-color': ['get', 'color'],
          'fill-extrusion-height': ['get', 'height'],
          'fill-extrusion-base': 0,
          'fill-extrusion-opacity': 0.82
        }
      });
    }

    map.getSource('barranco-bounds')?.setData(buildBoundariesGeoJSON(showBoundaries ? BOUNDARIES : []));
    map.getSource('barranco-route')?.setData(buildRouteGeoJSON(routeCoords));
    map.getSource('barranco-3d')?.setData(build3DLandmarksGeoJSON(markers));

    while (pinMarkersRef.current.length) pinMarkersRef.current.pop().remove();
    markers.forEach((item) => {
      const el = createBarrancoPinElement(item, String(item.id) === String(selectedId));
      el.addEventListener('click', (ev) => {
        ev.stopPropagation();
        onSelect?.(item.id);
      });
      const mk = new Marker({ element: el, anchor: 'bottom' }).setLngLat([item.coords[1], item.coords[0]]).addTo(map);
      pinMarkersRef.current.push(mk);
    });
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const map = new MapLibreMap({
      container: el,
      center: [BARRANCO_CENTER[1], BARRANCO_CENTER[0]],
      zoom: 15.3,
      pitch: 58,
      bearing: -18,
      maxPitch: 75,
      antialias: true,
      style: getBarrancoMapStyle(layerMode, false)
    });
    map.addControl(new NavigationControl({ visualizePitch: true }), 'top-left');
    mapRef.current = map;

    map.on('load', () => syncData(map));
    map.on('style.load', () => syncData(map));

    return () => {
      if (orbitRafRef.current) cancelAnimationFrame(orbitRafRef.current);
      while (pinMarkersRef.current.length) pinMarkersRef.current.pop().remove();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.setStyle(getBarrancoMapStyle(layerMode, false));
  }, [layerMode]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    syncData(map);
    const active = markers.find((m) => String(m.id) === String(selectedId));
    if (active?.coords) {
      map.flyTo({ center: [active.coords[1], active.coords[0]], zoom: 16.4, pitch: 60, duration: 900 });
    }
  }, [markers, selectedId, routeCoords, showBoundaries]);

  useEffect(() => {
    const map = mapRef.current;
    if (!isOrbiting || !map) {
      if (orbitRafRef.current) cancelAnimationFrame(orbitRafRef.current);
      return undefined;
    }
    const rotate = () => {
      map.rotateTo((map.getBearing() + 0.18) % 360, { duration: 0 });
      orbitRafRef.current = requestAnimationFrame(rotate);
    };
    orbitRafRef.current = requestAnimationFrame(rotate);
    return () => {
      if (orbitRafRef.current) cancelAnimationFrame(orbitRafRef.current);
    };
  }, [isOrbiting]);

  return (
    <div className={`relative w-full overflow-hidden rounded-2xl bg-[#072C45] ${heightClass}`}>
      <div ref={containerRef} className="h-full w-full" aria-label="Geovisor 3D de Barranco" />
      <div className="pointer-events-auto absolute right-3 top-3 z-20 flex flex-wrap justify-end gap-1.5">
        <button
          type="button"
          onClick={() => setLayerMode((m) => (m === 'roads' ? 'hybrid' : 'roads'))}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#072C45]/90 px-3 py-1.5 text-xs font-extrabold text-white shadow-lg ring-1 ring-white/25 backdrop-blur-md hover:bg-[#126EA1]"
        >
          {layerMode === 'roads' ? <Layers className="h-3.5 w-3.5 text-[#FFBF08]" /> : <MapIcon className="h-3.5 w-3.5 text-[#FFBF08]" />}
          <span>{layerMode === 'roads' ? 'Satélite' : 'Calles'}</span>
        </button>
        <button
          type="button"
          onClick={() => setShowBoundaries((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold shadow-lg ring-1 ring-white/25 backdrop-blur-md ${
            showBoundaries ? 'bg-[#FFBF08] text-[#072C45]' : 'bg-[#072C45]/90 text-white'
          }`}
        >
          <Grid2x2 className="h-3.5 w-3.5" />
          <span>Límites</span>
        </button>
        <button
          type="button"
          onClick={() => setIsOrbiting((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold shadow-lg ring-1 ring-white/25 backdrop-blur-md ${
            isOrbiting ? 'bg-[#DD0E22] text-white' : 'bg-[#072C45]/90 text-white hover:bg-[#126EA1]'
          }`}
        >
          <RotateCw className={`h-3.5 w-3.5 ${isOrbiting ? 'animate-spin' : ''}`} />
          <span>Órbita 360°</span>
        </button>
        {onSwitchEngine && (
          <button
            type="button"
            onClick={() => onSwitchEngine('leaflet')}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#126EA1] px-3.5 py-1.5 text-xs font-extrabold text-white shadow-lg ring-1 ring-white/35 hover:bg-[#0A4366]"
          >
            <MapIcon className="h-3.5 w-3.5 text-[#FFBF08]" />
            <span>Vista 2D</span>
          </button>
        )}
      </div>
    </div>
  );
}
