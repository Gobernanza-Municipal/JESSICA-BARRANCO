import * as THREE from 'three';
import { MercatorCoordinate } from 'maplibre-gl';
import { createPalette } from './map.three.parts.js';
import { buildThreeBarrancoObra } from './map.three.obras.js';
import { createSkyEnvironment } from './map.three.env.js';
import { loadTopoExport3DTiles } from './map.three.topoexport.js';
import { createThreeAmbientEntry } from './map.three.ambient.js';

function initThreeScene(map, gl) {
  const camera = new THREE.Camera();
  const scene = new THREE.Scene();
  const palette = createPalette();

  scene.add(new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 1.45));
  const sun = new THREE.DirectionalLight(0xfff5db, 3.2);
  sun.position.set(130, 210, 110);
  scene.add(sun, sun.target);

  const fill = new THREE.DirectionalLight(0x93c5fd, 1.05);
  fill.position.set(-120, 110, -100);
  const rim = new THREE.DirectionalLight(0xfde68a, 0.78);
  rim.position.set(0, 95, -150);
  scene.add(fill, rim);

  const renderer = new THREE.WebGLRenderer({ canvas: map.getCanvas(), context: gl, antialias: true });
  renderer.autoClear = false;
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = false;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  scene.environment = createSkyEnvironment(renderer);
  return { camera, scene, palette, renderer };
}

function buildObraEntry(o, palette, anims, namesVisible, rotX) {
  const coords = Array.isArray(o.coords) ? o.coords : [o.lat, o.lng];
  const [lat, lng] = coords;
  if (typeof lat !== 'number' || typeof lng !== 'number') return null;

  const m = MercatorCoordinate.fromLngLat([lng, lat], 0);
  const s = m.meterInMercatorCoordinateUnits();
  const group = buildThreeBarrancoObra(o, palette, anims);

  group.traverse((obj) => {
    if (obj.isMesh) obj.frustumCulled = false;
    if (obj.name === 'obra-nameplate') obj.visible = namesVisible;
  });
  group.visible = false;

  const modelMatrix = new THREE.Matrix4()
    .makeTranslation(m.x, m.y, m.z)
    .scale(new THREE.Vector3(s, -s, s))
    .multiply(rotX);

  return { group, modelMatrix, lng, lat };
}

function renderGroupEntry(st, mapMat, entry) {
  entry.group.visible = true;
  st.camera.projectionMatrix.copy(mapMat).multiply(entry.modelMatrix);
  st.camera.matrixWorldInverse.identity();
  st.renderer.resetState();
  st.renderer.render(st.scene, st.camera);
  entry.group.visible = false;
}

function boundsIntersect(tb, b) {
  if (!tb) return true;
  return (
    tb.east >= b.getWest() &&
    tb.west <= b.getEast() &&
    tb.north >= b.getSouth() &&
    tb.south <= b.getNorth()
  );
}

function renderThreeFrame(st, gl, options) {
  if (!st.visible && !st.ambientVisible) return;
  const rawMatrix = options?.defaultProjectionData?.mainMatrix ?? options?.modelViewProjectionMatrix ?? options;
  if (!st.renderer || !st.scene || !st.camera || !rawMatrix) return;

  const t = (performance.now() - st.startMs) / 1000;
  if (st.visible) {
    if (st.palette?.waterTex) st.palette.waterTex.offset.y = -(t * 0.24) % 1;
    for (let i = 0; i < st.anims.length; i += 1) st.anims[i](t);
  }
  if (st.ambientVisible && st.ambient) {
    st.ambient.update(t);
  }

  const bw = gl.drawingBufferWidth;
  const bh = gl.drawingBufferHeight;
  if (bw !== st.w || bh !== st.h) {
    st.w = bw;
    st.h = bh;
    st.renderer.setSize(bw, bh, false);
  }
  st.renderer.setViewport(0, 0, bw, bh);

  const mapMat = new THREE.Matrix4().fromArray(rawMatrix);
  const b = st.map.getBounds();

  if (st.visible && st.topoVisible) {
    for (let i = 0; i < st.topoItems.length; i += 1) {
      const tile = st.topoItems[i];
      if (boundsIntersect(tile.bounds, b)) {
        renderGroupEntry(st, mapMat, tile);
      }
    }
  }

  if (st.visible) {
    for (let i = 0; i < st.items.length; i += 1) {
      const it = st.items[i];
      if (
        it.lng < b.getWest() - 0.02 ||
        it.lng > b.getEast() + 0.02 ||
        it.lat < b.getSouth() - 0.02 ||
        it.lat > b.getNorth() + 0.02
      ) {
        continue;
      }
      renderGroupEntry(st, mapMat, it);
    }
  }

  if (st.ambientVisible && st.ambient) {
    renderGroupEntry(st, mapMat, st.ambient);
  }

  const z = st.map.getZoom();
  if ((st.visible && st.anims.length && z >= 13.5) || (st.ambientVisible && st.ambient && z >= 12.2)) {
    st.map.triggerRepaint();
  }
}

export function createThreeBarrancoObrasLayer(initialObras = []) {
  const st = {
    map: null,
    renderer: null,
    scene: null,
    camera: null,
    palette: null,
    items: [],
    topoItems: [],
    ambient: null,
    anims: [],
    pending: initialObras,
    lastObrasRef: null,
    w: 0,
    h: 0,
    visible: true,
    topoVisible: true,
    ambientVisible: true,
    namesVisible: true,
    disposed: false,
    startMs: performance.now()
  };
  const rotX = new THREE.Matrix4().makeRotationAxis(new THREE.Vector3(1, 0, 0), Math.PI / 2);

  const populate = (obras) => {
    if (!st.scene || !st.palette) {
      st.pending = obras;
      return;
    }
    if (st.lastObrasRef === obras && st.items.length > 0) return;
    st.lastObrasRef = obras;
    st.items.forEach((it) => st.scene.remove(it.group));
    st.items = [];
    st.anims = [];
    obras.forEach((o) => {
      const entry = buildObraEntry(o, st.palette, st.anims, st.namesVisible, rotX);
      if (entry) {
        st.scene.add(entry.group);
        st.items.push(entry);
      }
    });
    st.map?.triggerRepaint();
  };

  return {
    id: 'barranco-obras-three-pbr',
    type: 'custom',
    renderingMode: '3d',
    onAdd(map, gl) {
      st.map = map;
      st.disposed = false;
      Object.assign(st, initThreeScene(map, gl));
      st.ambient = createThreeAmbientEntry(st.palette, rotX);
      st.scene.add(st.ambient.group);
      populate(st.pending);
      loadTopoExport3DTiles(rotX, (entry) => {
        if (st.disposed || !st.scene) return;
        st.scene.add(entry.group);
        st.topoItems.push(entry);
        st.map?.triggerRepaint();
      });
    },
    onRemove() {
      st.disposed = true;
      st.topoItems = [];
      st.items = [];
      st.ambient = null;
    },
    render(gl, matrix) {
      renderThreeFrame(st, gl, matrix);
    },
    setObras: populate,
    setVisible(vis) {
      st.visible = Boolean(vis);
      st.map?.triggerRepaint();
    },
    setTopoVisible(vis) {
      st.topoVisible = Boolean(vis);
      st.map?.triggerRepaint();
    },
    setAmbientVisible(vis) {
      st.ambientVisible = Boolean(vis);
      st.map?.triggerRepaint();
    },
    setNamesVisible(vis) {
      st.namesVisible = Boolean(vis);
      st.items.forEach((it) => {
        it.group.traverse((obj) => {
          if (obj.name === 'obra-nameplate') obj.visible = st.namesVisible;
        });
      });
      st.map?.triggerRepaint();
    }
  };
}
