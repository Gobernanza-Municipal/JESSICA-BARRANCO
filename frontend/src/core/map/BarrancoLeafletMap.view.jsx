import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  BARRANCO_CENTER,
  BARRANCO_DISTRICT_BOUNDARY
} from '@jessica-barranco/shared';
import {
  createBarrancoLeafletMap,
  destroyBarrancoLeafletMap,
  switchLeafletLayer
} from './leaflet.engine.js';
import {
  fetchTopoExport2DGeoJSON,
  fetchTopoExportRoads2DGeoJSON
} from './map.three.topoexport.js';
import { createLeafletAmbientOverlay } from './map.leaflet.ambient.js';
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

export function BarrancoLeafletMapView({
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
  const instanceRef = useRef(null);
  const topoLayerRef = useRef(null);
  const ambientRef = useRef(null);
  const prevSelectedIdRef = useRef(selectedId);
  const isDrawingRef = useRef(false);
  const [layerMode, setLayerMode] = useState('roads');
  const [showBoundaries, setShowBoundaries] = useState(true);
  const [isDrawing, setIsDrawing] = useState(false);
  const draw = useDrawPoints();

  useEffect(() => {
    isDrawingRef.current = isDrawing;
    if (containerRef.current) containerRef.current.style.cursor = isDrawing ? 'crosshair' : '';
  }, [isDrawing]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const instance = createBarrancoLeafletMap(el, { center: BARRANCO_CENTER, zoom: 15, initialLayer: 'roads' });
    instanceRef.current = instance;
    instance.map.fitBounds(BARRANCO_DISTRICT_BOUNDARY, { padding: [18, 18], maxZoom: 15.5 });

    instance.map.on('click', (e) => {
      if (!isDrawingRef.current) return;
      draw.addPoint(e.latlng.lat, e.latlng.lng);
    });

    const refresh = () => instance.map.invalidateSize({ animate: false });
    const t1 = setTimeout(refresh, 180);
    const t2 = setTimeout(refresh, 550);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(refresh) : null;
    ro?.observe(el);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      ro?.disconnect();
      ambientRef.current?.destroy();
      ambientRef.current = null;
      topoLayerRef.current = null;
      destroyBarrancoLeafletMap(instance);
      instanceRef.current = null;
    };
  }, [draw.addPoint]);

  useEffect(() => {
    const inst = instanceRef.current;
    if (!inst) return;
    if (!ambientRef.current) {
      ambientRef.current = createLeafletAmbientOverlay(inst.map);
    }
    ambientRef.current.setVisible(showAmbient);
  }, [showAmbient]);

  useEffect(() => {
    const inst = instanceRef.current;
    if (!inst) return undefined;
    let cancelled = false;

    if (!showTopo) {
      if (topoLayerRef.current) {
        inst.map.removeLayer(topoLayerRef.current);
      }
      return undefined;
    }

    if (topoLayerRef.current) {
      topoLayerRef.current.addTo(inst.map);
      return undefined;
    }

    Promise.all([fetchTopoExport2DGeoJSON(), fetchTopoExportRoads2DGeoJSON()]).then(([geojson, roadsGeo]) => {
      if (cancelled || !instanceRef.current) return;
      const canvasRenderer = L.canvas({ padding: 0.5 });
      const group = L.layerGroup();

      // Veredas (borde claro) + Pistas (asfalto oscuro) debajo de las casas
      L.geoJSON(roadsGeo, {
        renderer: canvasRenderer,
        interactive: false,
        style: () => ({ color: '#CBD5E1', weight: 8, opacity: 0.85, lineCap: 'round', lineJoin: 'round' })
      }).addTo(group);

      L.geoJSON(roadsGeo, {
        renderer: canvasRenderer,
        interactive: false,
        style: () => ({ color: '#334155', weight: 4.8, opacity: 0.92, lineCap: 'round', lineJoin: 'round' })
      }).addTo(group);

      L.geoJSON(geojson, {
        renderer: canvasRenderer,
        interactive: false,
        filter: (feat) => feat?.properties?.kind !== 'tile-bounds',
        style: (feat) => {
          const kind = feat?.properties?.kind;
          if (kind === 'green') {
            return { color: '#16A34A', weight: 0.6, fillColor: '#22C55E', fillOpacity: 0.28 };
          }
          if (kind === 'water') {
            return { color: '#0284C7', weight: 0.6, fillColor: '#38BDF8', fillOpacity: 0.55 };
          }
          return { color: '#334155', weight: 0.7, fillColor: '#E2E8F0', fillOpacity: 0.58 };
        }
      }).addTo(group);

      topoLayerRef.current = group;
      if (showTopo) group.addTo(instanceRef.current.map);
    });

    return () => {
      cancelled = true;
    };
  }, [showTopo]);

  useEffect(() => {
    const inst = instanceRef.current;
    if (!inst) return;
    inst.tileLayer = switchLeafletLayer(inst.map, inst.tileLayer, layerMode);
  }, [layerMode]);

  useEffect(() => {
    const inst = instanceRef.current;
    if (!inst) return;
    inst.overlayGroup.clearLayers();

    if (showBoundaries) {
      L.polygon(BARRANCO_DISTRICT_BOUNDARY, {
        color: '#FFBF08',
        weight: 3,
        dashArray: '8 6',
        fillColor: '#126EA1',
        fillOpacity: 0.12
      }).addTo(inst.overlayGroup);
    }

    markers.forEach((item) => {
      const isSelected = String(item.id) === String(selectedId);
      const shortName = item.nombre.length > 22 ? `${item.nombre.slice(0, 20)}…` : item.nombre;
      const bg = isSelected ? '#DD0E22' : item.color || '#126EA1';
      const html = showLabels
        ? `<div class="barranco-pin${isSelected ? ' is-selected' : ''}" style="background:${bg}" title="${item.nombre}"><span class="barranco-pin-num">${item.id}</span><span>${shortName}</span></div>`
        : `<div class="barranco-pin barranco-pin-compact${isSelected ? ' is-selected' : ''}" style="background:${bg}" title="${item.nombre}"><span class="barranco-pin-num">${item.id}</span></div>`;
      const icon = L.divIcon({
        className: 'barranco-leaflet-pin-wrap',
        html,
        iconSize: showLabels ? [160, 32] : [32, 32],
        iconAnchor: showLabels ? [80, 16] : [16, 16]
      });
      const mk = L.marker(item.coords, { icon }).addTo(inst.overlayGroup);
      mk.on('click', () => onSelect?.(item.id));
    });
  }, [markers, selectedId, showBoundaries, showLabels, onSelect]);

  useEffect(() => {
    const inst = instanceRef.current;
    if (!inst) return;
    if (prevSelectedIdRef.current !== selectedId) {
      prevSelectedIdRef.current = selectedId;
      const active = markers.find((m) => String(m.id) === String(selectedId));
      if (active?.coords) {
        inst.map.flyTo(active.coords, 16.4, { duration: 0.7 });
      }
    }
  }, [selectedId, markers]);

  useEffect(() => {
    const inst = instanceRef.current;
    if (!inst) return;
    inst.drawGroup.clearLayers();
    if (draw.drawnPoints.length >= 2) {
      L.polyline(draw.drawnPoints, { color: '#38BDF8', weight: 3.5 }).addTo(inst.drawGroup);
    }
    draw.drawnPoints.forEach((pt, idx) => {
      L.circleMarker(pt, { radius: 6, color: '#072C45', fillColor: '#FFBF08', fillOpacity: 1 })
        .bindTooltip(`P${idx + 1}`, { permanent: true, direction: 'top' })
        .addTo(inst.drawGroup);
    });
  }, [draw.drawnPoints]);

  const handleRecenter = () => {
    instanceRef.current?.map.fitBounds(BARRANCO_DISTRICT_BOUNDARY, { padding: [18, 18], maxZoom: 15.5 });
  };

  const handleToggleSectors = () => {
    const next = !showBoundaries;
    setShowBoundaries(next);
    if (next) handleRecenter();
  };

  return (
    <div className={`relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/25 bg-[#072C45] shadow-xl ${heightClass}`}>
      <div ref={containerRef} className="z-0 h-full min-h-[380px] w-full flex-1" aria-label="Mapa 2D Leaflet de Barranco" />

      <MapEngineToolbar
        engine="leaflet"
        onSwitchEngine={onSwitchEngine}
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
