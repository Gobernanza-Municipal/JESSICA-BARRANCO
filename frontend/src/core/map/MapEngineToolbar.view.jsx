import React from 'react';
import { Box, Building2, Car, Eye, EyeOff, Grid2x2, Layers, Map as MapIcon, PenTool, RotateCw } from 'lucide-react';

function EngineSwitchGroup({ engine, onSwitchEngine }) {
  const isLeaflet = engine === 'leaflet';
  return (
    <div
      role="group"
      aria-label="Selector de motor de mapa"
      className="flex items-center gap-1 rounded-full border border-white/25 bg-[#072C45]/90 p-1 text-[11px] font-bold text-white shadow-lg backdrop-blur-md"
    >
      <button
        type="button"
        onClick={() => !isLeaflet && onSwitchEngine?.('leaflet')}
        aria-pressed={isLeaflet}
        title="Cambiar a Leaflet 2D con perímetros trazados"
        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition ${
          isLeaflet ? 'bg-[#FFBF08] text-[#072C45]' : 'text-white/85 hover:text-white'
        }`}
      >
        <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
        <span>2D Leaflet</span>
      </button>
      <button
        type="button"
        onClick={() => isLeaflet && onSwitchEngine?.('maplibre')}
        aria-pressed={!isLeaflet}
        title="Cambiar a MapLibre 3D con estructuras 3D de las obras"
        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition ${
          !isLeaflet ? 'bg-[#FFBF08] text-[#072C45]' : 'text-white/85 hover:text-white'
        }`}
      >
        <Box className="h-3.5 w-3.5" aria-hidden="true" />
        <span>3D MapLibre</span>
      </button>
    </div>
  );
}

function Map3DControls({ is3D, onToggle3D, isOrbiting, onToggleOrbit }) {
  return (
    <>
      <button
        type="button"
        onClick={onToggle3D}
        aria-pressed={is3D}
        title={is3D ? 'Cambiar cámara a vista plana 2D' : 'Activar vista 3D con estructuras'}
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold shadow-lg backdrop-blur-md transition ${
          is3D
            ? 'border-[#FFBF08] bg-[#FFBF08] text-[#072C45]'
            : 'border-white/25 bg-[#072C45]/90 text-white hover:bg-[#126EA1]'
        }`}
      >
        <Box className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{is3D ? 'Vista 3D' : 'Vista 2D'}</span>
      </button>
      <button
        type="button"
        onClick={onToggleOrbit}
        aria-pressed={isOrbiting}
        title="Rotar la vista 360° alrededor de Barranco"
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold shadow-lg backdrop-blur-md transition ${
          isOrbiting
            ? 'border-[#38BDF8] bg-[#38BDF8] text-[#072C45]'
            : 'border-white/25 bg-[#072C45]/90 text-white hover:bg-[#126EA1]'
        }`}
      >
        <RotateCw className={`h-3.5 w-3.5 ${isOrbiting ? 'animate-spin' : ''}`} aria-hidden="true" />
        <span>Rotar 360°</span>
      </button>
    </>
  );
}

export function MapEngineToolbar({
  engine,
  onSwitchEngine,
  is3D,
  onToggle3D,
  isOrbiting,
  onToggleOrbit,
  showNames,
  onToggleNames,
  showTopo = true,
  onToggleTopo,
  showAmbient = true,
  onToggleAmbient,
  showBoundaries,
  onToggleSectors,
  isDrawing,
  onToggleDrawing,
  layerMode,
  setLayerMode
}) {
  const is3DView = engine === 'maplibre' && is3D;
  return (
    <div className="absolute right-3 top-3 z-[400] flex max-w-[calc(100%-3.5rem)] flex-wrap items-center justify-end gap-1.5">
      <EngineSwitchGroup engine={engine} onSwitchEngine={onSwitchEngine} />
      {engine === 'maplibre' && (
        <Map3DControls
          is3D={is3D}
          onToggle3D={onToggle3D}
          isOrbiting={isOrbiting}
          onToggleOrbit={onToggleOrbit}
        />
      )}
      {onToggleTopo && (
        <button
          type="button"
          onClick={onToggleTopo}
          aria-pressed={showTopo}
          title={showTopo ? 'Ocultar maqueta urbana TopoExport de Barranco' : 'Mostrar maqueta urbana TopoExport de Barranco'}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold shadow-lg backdrop-blur-md transition ${
            showTopo
              ? 'border-[#38BDF8] bg-[#126EA1] text-white hover:bg-[#0A4366]'
              : 'border-white/25 bg-[#072C45]/90 text-white/75 hover:bg-[#126EA1] hover:text-white'
          }`}
        >
          <Building2 className="h-3.5 w-3.5 text-[#FFBF08]" aria-hidden="true" />
          <span>{is3DView ? 'Ciudad 3D' : 'Planos 2D'}</span>
        </button>
      )}
      {onToggleAmbient && (
        <button
          type="button"
          onClick={onToggleAmbient}
          aria-pressed={showAmbient}
          title={showAmbient ? 'Pausar tráfico, aves y parapentes en movimiento' : 'Activar tráfico, aves y parapentes en movimiento'}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold shadow-lg backdrop-blur-md transition ${
            showAmbient
              ? 'border-[#22C55E] bg-[#15803D] text-white hover:bg-[#166534]'
              : 'border-white/25 bg-[#072C45]/90 text-white/75 hover:bg-[#126EA1] hover:text-white'
          }`}
        >
          <Car className="h-3.5 w-3.5 text-[#FFBF08]" aria-hidden="true" />
          <span>En vivo</span>
        </button>
      )}
      <button
        type="button"
        onClick={onToggleNames}
        aria-pressed={showNames}
        title={showNames ? 'Ocultar nombres de obras' : 'Mostrar nombres de obras'}
        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-[11px] font-bold shadow-lg backdrop-blur-md transition ${
          showNames
            ? 'border-white/30 bg-[#072C45]/90 text-white hover:bg-[#126EA1]'
            : 'border-white/20 bg-[#072C45]/75 text-white/70 hover:text-white'
        }`}
      >
        {showNames ? (
          <Eye className="h-3.5 w-3.5 text-[#FFBF08]" aria-hidden="true" />
        ) : (
          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span>{showNames ? 'Nombres' : 'Sin nombres'}</span>
      </button>
      <button
        type="button"
        onClick={onToggleSectors}
        aria-pressed={showBoundaries}
        title={showBoundaries ? 'Ocultar perímetro trazado' : 'Mostrar perímetro trazado'}
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold shadow-lg backdrop-blur-md transition ${
          showBoundaries
            ? 'border-[#FFBF08] bg-[#FFBF08] text-[#072C45]'
            : 'border-white/25 bg-[#072C45]/90 text-white hover:bg-[#126EA1]'
        }`}
      >
        <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Sectores</span>
      </button>
      <button
        type="button"
        onClick={onToggleDrawing}
        aria-pressed={isDrawing}
        title="Activar herramienta para trazar puntos y copiar coordenadas"
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold shadow-lg backdrop-blur-md transition ${
          isDrawing
            ? 'border-[#38BDF8] bg-[#38BDF8] text-[#072C45]'
            : 'border-white/25 bg-[#072C45]/90 text-white hover:bg-[#126EA1]'
        }`}
      >
        <PenTool className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{isDrawing ? 'Trazando...' : 'Trazar'}</span>
      </button>
      <div className="flex items-center gap-1 rounded-full border border-white/25 bg-[#072C45]/90 p-1 text-[11px] font-bold text-white shadow-lg backdrop-blur-md">
        <Layers className="ml-1.5 h-3.5 w-3.5 text-[#FFBF08]" aria-hidden="true" />
        <button
          type="button"
          onClick={() => setLayerMode('hybrid')}
          className={`rounded-full px-2.5 py-1 transition ${
            layerMode === 'hybrid' ? 'bg-[#FFBF08] text-[#072C45]' : 'text-white/85 hover:text-white'
          }`}
        >
          Satélite
        </button>
        <button
          type="button"
          onClick={() => setLayerMode('roads')}
          className={`rounded-full px-2.5 py-1 transition ${
            layerMode === 'roads' ? 'bg-[#FFBF08] text-[#072C45]' : 'text-white/85 hover:text-white'
          }`}
        >
          Mapa
        </button>
      </div>
    </div>
  );
}
