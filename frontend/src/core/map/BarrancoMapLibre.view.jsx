import React, { useEffect, useRef, useState } from 'react';
import { LngLatBounds, Map as MapLibreMap, Marker, NavigationControl } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import {
  BARRANCO_CENTER,
  BARRANCO_DISTRICT_BOUNDARY,
  BARRANCO_TOPOEXPORT_2D_URL,
  BARRANCO_TOPOEXPORT_ROADS_2D_URL
} from '@jessica-barranco/shared';
import { getBarrancoMapStyle } from './map.tiles.js';
import {
  buildBoundariesGeoJSON,
  createBarrancoPinElement
} from './map.layers.js';
import { createThreeBarrancoObrasLayer } from './map.three.layer.js';
import { MapEngineToolbar } from './MapEngineToolbar.view.jsx';
import {
  MapBoundaryLegend,
  MapDrawOverlay,
  MapRecenterBar,
  useDrawPoints
} from './MapOverlays.view.jsx';

const DISTRICT_BOUNDARIES = [
  { id: 'distrito', label: 'Distrito de Barranco', color: '#FFBF08', coords: BARRANCO_DISTRICT_BOUNDARY }
];

function buildDrawnGeoJSON(points = []) {
  const features = [];
  if (points.length >= 2) {
    features.push({
      type: 'Feature',
      properties: { kind: 'line' },
      geometry: {
        type: 'LineString',
        coordinates: points.map(([lat, lng]) => [lng, lat])
      }
    });
  }
  points.forEach(([lat, lng], idx) => {
    features.push({
      type: 'Feature',
      properties: { kind: 'point', label: `P${idx + 1}` },
      geometry: {
        type: 'Point',
        coordinates: [lng, lat]
      }
    });
  });
  return { type: 'FeatureCollection', features };
}

function fitBarrancoBounds(map, pitch = 58) {
  if (!map || !BARRANCO_DISTRICT_BOUNDARY.length) return;
  const bounds = new LngLatBounds();
  BARRANCO_DISTRICT_BOUNDARY.forEach(([lat, lng]) => bounds.extend([lng, lat]));
  map.fitBounds(bounds, { padding: 36, pitch, bearing: pitch > 0 ? -18 : 0, duration: 850, maxZoom: 15.6 });
}

export function BarrancoMapLibreView({
  markers,
  selectedId,
  onSelect,
  heightClass = 'h-full min-h-[420px]',
  showLabels = true,
  onToggleLabels,
  showTopo = true,
  onToggleTopo,
  showAmbient = true,
  onToggleAmbient,
  onSwitchEngine
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const threeLayerRef = useRef(null);
  const pinMarkersRef = useRef([]);
  const orbitRafRef = useRef(null);
  const prevSelectedIdRef = useRef(selectedId);
  const isDrawingRef = useRef(false);
  const onSelectRef = useRef(onSelect);
  const syncDataRef = useRef(null);
  const styleReadyRef = useRef(false);

  const [layerMode, setLayerMode] = useState('hybrid');
  const [is3D, setIs3D] = useState(true);
  const [isOrbiting, setIsOrbiting] = useState(false);
  const [showBoundaries, setShowBoundaries] = useState(true);
  const [isDrawing, setIsDrawing] = useState(false);
  const draw = useDrawPoints();

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    isDrawingRef.current = isDrawing;
    if (containerRef.current) {
      containerRef.current.style.cursor = isDrawing ? 'crosshair' : '';
    }
  }, [isDrawing]);

  const syncData = (map) => {
    if (!map || !styleReadyRef.current) return;

    if (map.getLayer('basemap-hybrid-layer')) {
      map.setLayoutProperty('basemap-hybrid-layer', 'visibility', layerMode === 'hybrid' ? 'visible' : 'none');
    }
    if (map.getLayer('basemap-roads-layer')) {
      map.setLayoutProperty('basemap-roads-layer', 'visibility', layerMode === 'roads' ? 'visible' : 'none');
    }

    if (!map.getSource('barranco-bounds')) {
      map.addSource('barranco-bounds', { type: 'geojson', data: buildBoundariesGeoJSON([]) });
      map.addLayer({
        id: 'barranco-bounds-fill',
        type: 'fill',
        source: 'barranco-bounds',
        paint: { 'fill-color': ['get', 'color'], 'fill-opacity': 0.12 }
      });
      map.addLayer({
        id: 'barranco-bounds-line',
        type: 'line',
        source: 'barranco-bounds',
        paint: { 'line-color': ['get', 'color'], 'line-width': 3, 'line-dasharray': [4, 2] }
      });
    }

    if (!map.getSource('barranco-drawn')) {
      map.addSource('barranco-drawn', { type: 'geojson', data: buildDrawnGeoJSON([]) });
      map.addLayer({
        id: 'barranco-drawn-line',
        type: 'line',
        source: 'barranco-drawn',
        filter: ['==', ['get', 'kind'], 'line'],
        paint: { 'line-color': '#38BDF8', 'line-width': 3.5 }
      });
      map.addLayer({
        id: 'barranco-drawn-points',
        type: 'circle',
        source: 'barranco-drawn',
        filter: ['==', ['get', 'kind'], 'point'],
        paint: {
          'circle-radius': 6,
          'circle-color': '#FFBF08',
          'circle-stroke-width': 2,
          'circle-stroke-color': '#072C45'
        }
      });
    }

    if (!map.getSource('barranco-topo-2d')) {
      map.addSource('barranco-topo-2d', { type: 'geojson', data: BARRANCO_TOPOEXPORT_2D_URL });
      map.addSource('barranco-roads-2d', { type: 'geojson', data: BARRANCO_TOPOEXPORT_ROADS_2D_URL });
      map.addLayer({
        id: 'barranco-topo-2d-green',
        type: 'fill',
        source: 'barranco-topo-2d',
        filter: ['==', ['get', 'kind'], 'green'],
        paint: { 'fill-color': '#22C55E', 'fill-opacity': 0.28 }
      });
      map.addLayer({
        id: 'barranco-topo-2d-water',
        type: 'fill',
        source: 'barranco-topo-2d',
        filter: ['==', ['get', 'kind'], 'water'],
        paint: { 'fill-color': '#38BDF8', 'fill-opacity': 0.55 }
      });
      map.addLayer({
        id: 'barranco-topo-2d-veredas',
        type: 'line',
        source: 'barranco-roads-2d',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': '#CBD5E1', 'line-width': ['interpolate', ['linear'], ['zoom'], 14, 5, 17, 13], 'line-opacity': 0.85 }
      });
      map.addLayer({
        id: 'barranco-topo-2d-pistas',
        type: 'line',
        source: 'barranco-roads-2d',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': '#334155', 'line-width': ['interpolate', ['linear'], ['zoom'], 14, 3, 17, 8.5], 'line-opacity': 0.9 }
      });
      map.addLayer({
        id: 'barranco-topo-2d-buildings',
        type: 'fill',
        source: 'barranco-topo-2d',
        filter: ['==', ['get', 'kind'], 'building'],
        paint: { 'fill-color': '#E2E8F0', 'fill-opacity': 0.58, 'fill-outline-color': '#475569' }
      });
    }

    const show2DTopo = !is3D && showTopo ? 'visible' : 'none';
    [
      'barranco-topo-2d-green',
      'barranco-topo-2d-water',
      'barranco-topo-2d-veredas',
      'barranco-topo-2d-pistas',
      'barranco-topo-2d-buildings'
    ].forEach((layerId) => {
      if (map.getLayer(layerId)) {
        map.setLayoutProperty(layerId, 'visibility', show2DTopo);
      }
    });

    if (!map.getLayer('barranco-obras-three-pbr')) {
      const threeLayer = createThreeBarrancoObrasLayer(markers);
      threeLayerRef.current = threeLayer;
      map.addLayer(threeLayer);
    }

    threeLayerRef.current?.setObras(markers);
    threeLayerRef.current?.setVisible(is3D);
    threeLayerRef.current?.setTopoVisible(showTopo);
    threeLayerRef.current?.setAmbientVisible(showAmbient);
    threeLayerRef.current?.setNamesVisible(showLabels);

    map.getSource('barranco-bounds')?.setData(buildBoundariesGeoJSON(showBoundaries ? DISTRICT_BOUNDARIES : []));
    map.getSource('barranco-drawn')?.setData(buildDrawnGeoJSON(draw.drawnPoints));

    while (pinMarkersRef.current.length) pinMarkersRef.current.pop().remove();
    markers.forEach((item) => {
      const el = createBarrancoPinElement(item, String(item.id) === String(selectedId), showLabels);
      el.addEventListener('click', (ev) => {
        ev.stopPropagation();
        onSelectRef.current?.(item.id);
      });
      const mk = new Marker({ element: el, anchor: 'bottom' }).setLngLat([item.coords[1], item.coords[0]]).addTo(map);
      pinMarkersRef.current.push(mk);
    });
  };

  syncDataRef.current = syncData;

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

    map.on('load', () => {
      styleReadyRef.current = true;
      syncDataRef.current?.(map);
      fitBarrancoBounds(map, 58);
    });
    map.on('style.load', () => {
      styleReadyRef.current = true;
      syncDataRef.current?.(map);
    });
    map.on('click', (e) => {
      if (!isDrawingRef.current) return;
      draw.addPoint(e.lngLat.lat, e.lngLat.lng);
    });

    const handleResize = () => map.resize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    ro?.observe(el);

    return () => {
      ro?.disconnect();
      if (orbitRafRef.current) cancelAnimationFrame(orbitRafRef.current);
      while (pinMarkersRef.current.length) pinMarkersRef.current.pop().remove();
      styleReadyRef.current = false;
      map.remove();
      mapRef.current = null;
      threeLayerRef.current = null;
    };
  }, [draw.addPoint]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !styleReadyRef.current) return;
    if (map.getLayer('basemap-hybrid-layer')) {
      map.setLayoutProperty('basemap-hybrid-layer', 'visibility', layerMode === 'hybrid' ? 'visible' : 'none');
    }
    if (map.getLayer('basemap-roads-layer')) {
      map.setLayoutProperty('basemap-roads-layer', 'visibility', layerMode === 'roads' ? 'visible' : 'none');
    }
    map.triggerRepaint();
  }, [layerMode]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    syncData(map);
  }, [markers, selectedId, showBoundaries, showLabels, showTopo, showAmbient, is3D, draw.drawnPoints]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (prevSelectedIdRef.current !== selectedId) {
      prevSelectedIdRef.current = selectedId;
      setIsOrbiting(false);
      const active = markers.find((m) => String(m.id) === String(selectedId));
      if (active?.coords) {
        map.flyTo({
          center: [active.coords[1], active.coords[0]],
          zoom: 16.9,
          pitch: is3D ? 62 : 0,
          duration: 900
        });
      }
    }
  }, [selectedId, markers, is3D]);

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

  const handleToggle3D = () => {
    const map = mapRef.current;
    const next = !is3D;
    setIs3D(next);
    setIsOrbiting(false);
    threeLayerRef.current?.setVisible(next);
    map?.easeTo({ pitch: next ? 58 : 0, bearing: next ? -18 : 0, duration: 650 });
  };

  const handleToggleOrbit = () => {
    const map = mapRef.current;
    if (!is3D) {
      setIs3D(true);
      threeLayerRef.current?.setVisible(true);
      map?.easeTo({ pitch: 60, duration: 500 });
    }
    setIsOrbiting((v) => !v);
  };

  const handleRecenter = () => {
    setIsOrbiting(false);
    fitBarrancoBounds(mapRef.current, is3D ? 58 : 0);
  };

  const handleToggleSectors = () => {
    const next = !showBoundaries;
    setShowBoundaries(next);
    if (next) handleRecenter();
  };

  return (
    <div className={`relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/25 bg-[#072C45] shadow-xl ${heightClass}`}>
      <div ref={containerRef} className="absolute inset-0 z-0 h-full w-full" aria-label="Geovisor 3D MapLibre de Barranco" />

      <MapEngineToolbar
        engine="maplibre"
        onSwitchEngine={onSwitchEngine}
        is3D={is3D}
        onToggle3D={handleToggle3D}
        isOrbiting={isOrbiting}
        onToggleOrbit={handleToggleOrbit}
        showNames={showLabels}
        onToggleNames={onToggleLabels}
        showTopo={showTopo}
        onToggleTopo={onToggleTopo}
        showAmbient={showAmbient}
        onToggleAmbient={onToggleAmbient}
        showBoundaries={showBoundaries}
        onToggleSectors={handleToggleSectors}
        isDrawing={isDrawing}
        onToggleDrawing={() => setIsDrawing((v) => !v)}
        layerMode={layerMode}
        setLayerMode={setLayerMode}
      />

      <MapBoundaryLegend boundaries={DISTRICT_BOUNDARIES} visible={showBoundaries} />
      <MapDrawOverlay isDrawing={isDrawing} draw={draw} />
      <MapRecenterBar onRecenter={handleRecenter} />
    </div>
  );
}
