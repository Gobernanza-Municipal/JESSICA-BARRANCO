export function getBarrancoMapStyle(initialLayer = 'hybrid', useFallback = false) {
  const hybridTiles = useFallback
    ? ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}']
    : [
        'https://mt0.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
        'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
        'https://mt2.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
        'https://mt3.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
      ];

  const roadsTiles = useFallback
    ? ['https://tile.openstreetmap.org/{z}/{x}/{y}.png']
    : [
        'https://mt0.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
        'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
        'https://mt2.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
        'https://mt3.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
      ];

  const attribution = useFallback
    ? '© OpenStreetMap / Esri · Barranco, Lima'
    : '© Google Maps · Barranco, Lima';

  return {
    version: 8,
    sources: {
      'basemap-roads': {
        type: 'raster',
        tiles: roadsTiles,
        tileSize: 256,
        attribution
      },
      'basemap-hybrid': {
        type: 'raster',
        tiles: hybridTiles,
        tileSize: 256,
        attribution
      }
    },
    layers: [
      {
        id: 'basemap-roads-layer',
        type: 'raster',
        source: 'basemap-roads',
        layout: {
          visibility: initialLayer === 'roads' ? 'visible' : 'none'
        }
      },
      {
        id: 'basemap-hybrid-layer',
        type: 'raster',
        source: 'basemap-hybrid',
        layout: {
          visibility: initialLayer === 'hybrid' ? 'visible' : 'none'
        }
      }
    ]
  };
}
