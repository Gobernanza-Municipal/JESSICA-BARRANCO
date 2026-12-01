import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Box, Check, Copy, Crosshair, Grid2x2, Layers, Map as MapIcon, PenTool, Trash2, Undo2 } from 'lucide-react';
import {
  BARRANCO_CENTER,
  BARRANCO_DISTRICT_BOUNDARY,
  BARRANCO_ZONA_MONUMENTAL_BOUNDARY
} from '@jessica-barranco/shared';
import {
  createBarrancoLeafletMap,
  destroyBarrancoLeafletMap,
  switchLeafletLayer
} from './leaflet.engine.js';

export function BarrancoLeafletMapView({
  markers,
  selectedId,
  onSelect,
  routeCoords = null,
  heightClass = 'h-full min-h-[420px]',
  onSwitchEngine
}) {
  const containerRef = useRef(null);
  const instanceRef = useRef(null);
  const isDrawingRef = useRef(false);
  const [layerMode, setLayerMode] = useState('roads');
  const [showBoundaries, setShowBoundaries] = useState(true);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawnPoints, setDrawnPoints] = useState([]);
  const [copied, setCopied] = useState(false);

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
      setDrawnPoints((prev) => [...prev, [Number(e.latlng.lat.toFixed(6)), Number(e.latlng.lng.toFixed(6))]]);
    });

    const refresh = () => instance.map.invalidateSize({ animate: false });
    const t1 = setTimeout(refresh, 200);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(refresh) : null;
    ro?.observe(el);

    return () => {
      clearTimeout(t1);
      ro?.disconnect();
      destroyBarrancoLeafletMap(instance);
      instanceRef.current = null;
    };
  }, []);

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
        fillOpacity: 0.1
      }).addTo(inst.overlayGroup);

      L.polygon(BARRANCO_ZONA_MONUMENTAL_BOUNDARY, {
        color: '#CD621C',
        weight: 2.5,
        dashArray: '5 5',
        fillColor: '#FFBF08',
        fillOpacity: 0.14
      }).addTo(inst.overlayGroup);
    }

    if (Array.isArray(routeCoords) && routeCoords.length >= 2) {
      L.polyline(routeCoords, { color: '#DD0E22', weight: 4.5, dashArray: '6 5', opacity: 0.9 }).addTo(inst.overlayGroup);
    }

    markers.forEach((item) => {
      const isSelected = String(item.id) === String(selectedId);
      const shortName = item.nombre.length > 22 ? `${item.nombre.slice(0, 20)}…` : item.nombre;
      const bg = isSelected ? '#DD0E22' : item.color || '#126EA1';
      const icon = L.divIcon({
        className: 'barranco-leaflet-pin-wrap',
        html: `<div class="barranco-pin${isSelected ? ' is-selected' : ''}" style="background:${bg}"><span class="barranco-pin-num">${item.id}</span><span>${shortName}</span></div>`,
        iconSize: [160, 32],
        iconAnchor: [80, 16]
      });
      const mk = L.marker(item.coords, { icon }).addTo(inst.overlayGroup);
      mk.on('click', () => onSelect?.(item.id));
    });

    const active = markers.find((m) => String(m.id) === String(selectedId));
    if (active?.coords) {
      inst.map.flyTo(active.coords, 16.2, { duration: 0.7 });
    }
  }, [markers, selectedId, routeCoords, showBoundaries, onSelect]);

  useEffect(() => {
    const inst = instanceRef.current;
    if (!inst) return;
    inst.drawGroup.clearLayers();
    if (drawnPoints.length >= 2) {
      L.polyline(drawnPoints, { color: '#FFBF08', weight: 3.5 }).addTo(inst.drawGroup);
    }
    drawnPoints.forEach((pt, idx) => {
      L.circleMarker(pt, { radius: 6, color: '#072C45', fillColor: '#FFBF08', fillOpacity: 1 })
        .bindTooltip(`P${idx + 1}`, { permanent: true, direction: 'top' })
        .addTo(inst.drawGroup);
    });
  }, [drawnPoints]);

  const handleCopyCoords = async () => {
    await navigator.clipboard?.writeText(JSON.stringify(drawnPoints));
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`relative w-full overflow-hidden rounded-2xl bg-[#072C45] ${heightClass}`}>
      <div ref={containerRef} className="h-full w-full" aria-label="Mapa georreferenciado 2D de Barranco" />
      <div className="pointer-events-auto absolute right-3 top-3 z-[400] flex flex-wrap justify-end gap-1.5">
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
          onClick={() => setIsDrawing((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold shadow-lg ring-1 ring-white/25 backdrop-blur-md ${
            isDrawing ? 'bg-[#DD0E22] text-white' : 'bg-[#072C45]/90 text-white hover:bg-[#126EA1]'
          }`}
        >
          <PenTool className="h-3.5 w-3.5" />
          <span>{isDrawing ? 'Trazando' : 'Trazar'}</span>
        </button>
        <button
          type="button"
          onClick={() => instanceRef.current?.map.fitBounds(BARRANCO_DISTRICT_BOUNDARY, { padding: [18, 18] })}
          className="inline-flex items-center gap-1 rounded-full bg-[#072C45]/90 px-3 py-1.5 text-xs font-extrabold text-white shadow-lg ring-1 ring-white/25 backdrop-blur-md hover:bg-[#126EA1]"
          title="Centrar Barranco"
        >
          <Crosshair className="h-3.5 w-3.5 text-[#FFBF08]" />
        </button>
        {onSwitchEngine && (
          <button
            type="button"
            onClick={() => onSwitchEngine('maplibre')}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#CD621C] px-3.5 py-1.5 text-xs font-extrabold text-white shadow-lg ring-1 ring-white/35 hover:bg-[#DD0E22]"
          >
            <Box className="h-3.5 w-3.5" />
            <span>Vista 3D</span>
          </button>
        )}
      </div>

      {drawnPoints.length > 0 && (
        <div className="pointer-events-auto absolute bottom-3 left-3 z-[400] flex items-center gap-2 rounded-xl bg-[#072C45]/95 px-3 py-2 text-xs text-white shadow-xl ring-1 ring-[#FFBF08]/50">
          <span className="font-bold text-[#FFBF08]">{drawnPoints.length} pts</span>
          <button type="button" onClick={() => setDrawnPoints((p) => p.slice(0, -1))} className="rounded p-1 hover:bg-white/15" title="Deshacer">
            <Undo2 className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => setDrawnPoints([])} className="rounded p-1 hover:bg-white/15" title="Limpiar">
            <Trash2 className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={handleCopyCoords} className="inline-flex items-center gap-1 rounded-lg bg-[#FFBF08] px-2 py-1 font-extrabold text-[#072C45]">
            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? 'Copiado' : 'Copiar'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
