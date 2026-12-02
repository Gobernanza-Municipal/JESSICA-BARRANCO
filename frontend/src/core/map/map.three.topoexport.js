import * as THREE from 'three';
import { MercatorCoordinate } from 'maplibre-gl';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import {
  BARRANCO_CENTER,
  BARRANCO_TOPOEXPORT_2D_URL,
  BARRANCO_TOPOEXPORT_ROADS_2D_URL,
  BARRANCO_TOPOEXPORT_STREETSCAPE_URL,
  BARRANCO_TOPOEXPORT_TILES
} from '@jessica-barranco/shared';

const glbBufferCache = new Map();
let geojson2DPromise = null;
let roads2DPromise = null;

function fetchGeoJSONCached(url, getter, setter) {
  if (!getter()) {
    setter(
      fetch(url)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .catch(() => {
          setter(null);
          return { type: 'FeatureCollection', features: [] };
        })
    );
  }
  return getter();
}

export function fetchTopoExport2DGeoJSON() {
  return fetchGeoJSONCached(
    BARRANCO_TOPOEXPORT_2D_URL,
    () => geojson2DPromise,
    (p) => { geojson2DPromise = p; }
  );
}

export function fetchTopoExportRoads2DGeoJSON() {
  return fetchGeoJSONCached(
    BARRANCO_TOPOEXPORT_ROADS_2D_URL,
    () => roads2DPromise,
    (p) => { roads2DPromise = p; }
  );
}

function fetchGlbBuffer(url) {
  if (!glbBufferCache.has(url)) {
    const req = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.arrayBuffer();
      })
      .catch((err) => {
        glbBufferCache.delete(url);
        throw err;
      });
    glbBufferCache.set(url, req);
  }
  return glbBufferCache.get(url);
}

function configureTopoMesh(obj) {
  if (!obj.isMesh) return;
  obj.frustumCulled = false;
  const mat = obj.material;
  if (!mat) return;

  const name = obj.name || '';
  const isGround =
    name.includes('GreenAreas') ||
    name.includes('Waterways') ||
    name.includes('Railways') ||
    name.includes('Veredas') ||
    name.includes('Pistas') ||
    name.includes('Lineas') ||
    name.includes('Pasos');

  if (isGround) {
    mat.side = THREE.DoubleSide;
    mat.polygonOffset = true;
    mat.polygonOffsetFactor = name.includes('Lineas') || name.includes('Pasos') ? -3 : name.includes('Pistas') ? -2 : -1;
    mat.polygonOffsetUnits = mat.polygonOffsetFactor;
    if (name.includes('GreenAreas')) {
      mat.depthWrite = false;
    }
  } else if (name.includes('Buildings')) {
    mat.envMapIntensity = 0.65;
  } else {
    mat.envMapIntensity = 0.55;
  }
}

function parseGlbScene(buffer) {
  const loader = new GLTFLoader();
  return new Promise((resolve, reject) => {
    loader.parse(buffer.slice(0), '', (gltf) => resolve(gltf.scene), reject);
  });
}

function buildTopoModelMatrix(tile, rotX) {
  const [lat, lng] = tile.origin;
  const [sx, sz] = tile.scaleXZ || [1, 1];
  const m = MercatorCoordinate.fromLngLat([lng, lat], 0);
  const s = m.meterInMercatorCoordinateUnits();
  return new THREE.Matrix4()
    .makeTranslation(m.x, m.y, m.z)
    .scale(new THREE.Vector3(s * sx, -s * sz, s))
    .multiply(rotX);
}

const STREETSCAPE_TILE = {
  id: 'barranco-streetscape',
  glbUrl: BARRANCO_TOPOEXPORT_STREETSCAPE_URL,
  origin: BARRANCO_CENTER,
  scaleXZ: [1, 1],
  bounds: { west: -77.03, south: -12.156, east: -77.012, north: -12.135 }
};

export async function loadTopoExport3DTiles(rotX, onTileLoaded) {
  const allTiles = [STREETSCAPE_TILE, ...BARRANCO_TOPOEXPORT_TILES];
  const results = [];
  await Promise.all(
    allTiles.map(async (tile) => {
      try {
        const buffer = await fetchGlbBuffer(tile.glbUrl);
        const group = await parseGlbScene(buffer);
        group.name = `topoexport-${tile.id}`;
        group.traverse(configureTopoMesh);
        group.visible = false;
        const entry = {
          id: tile.id,
          group,
          modelMatrix: buildTopoModelMatrix(tile, rotX),
          bounds: tile.bounds
        };
        results.push(entry);
        onTileLoaded?.(entry);
      } catch (err) {
        console.warn(`[TopoExport] No se pudo cargar ${tile.id}:`, err);
      }
    })
  );
  return results;
}
