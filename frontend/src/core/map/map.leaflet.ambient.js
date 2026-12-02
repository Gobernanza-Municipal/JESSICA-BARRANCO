import L from 'leaflet';
import { BARRANCO_ROAD_CORRIDORS } from './map.barranco.roads.js';

const FLEET_COLORS = ['#FFBF08', '#F8FAFC', '#126EA1', '#DC2626', '#CBD5E1', '#EA580C', '#0EA5E9'];

const BIRD_CIRCUITS = [
  { lat: -12.1492, lng: -77.024, rLat: 0.0017, rLng: 0.0014, speed: 0.22, count: 4 },
  { lat: -12.144, lng: -77.0215, rLat: 0.0015, rLng: 0.0018, speed: 0.19, count: 4 },
  { lat: -12.14, lng: -77.0258, rLat: 0.0018, rLng: 0.0012, speed: 0.2, count: 3 }
];

function compileGeoCorridor(corridor) {
  const pts = corridor.points;
  const cum = [0];
  let total = 0;
  for (let i = 1; i < pts.length; i += 1) {
    const dLat = (pts[i][0] - pts[i - 1][0]) * 111320;
    const dLng = (pts[i][1] - pts[i - 1][1]) * 111320 * 0.9776;
    total += Math.hypot(dLat, dLng);
    cum.push(total);
  }
  return { ...corridor, cum, total };
}

function sampleGeoCorridor(compiled, dist, lateralOffsetM = 0) {
  const { points, cum, total } = compiled;
  const d = Math.max(0, Math.min(total, dist));
  let lo = 0;
  let hi = cum.length - 1;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (cum[mid] <= d) lo = mid;
    else hi = mid;
  }
  const segLen = cum[hi] - cum[lo] || 1;
  const u = (d - cum[lo]) / segLen;
  let lat = points[lo][0] + (points[hi][0] - points[lo][0]) * u;
  let lng = points[lo][1] + (points[hi][1] - points[lo][1]) * u;
  const dLat = points[hi][0] - points[lo][0];
  const dLng = (points[hi][1] - points[lo][1]) * 0.9776;
  if (lateralOffsetM !== 0) {
    const len = Math.hypot(dLat, dLng) || 1;
    // Right-hand perpendicular vector in lat/lng (East = +dLng, North = +dLat)
    const rE = dLat / len;
    const rN = -dLng / len;
    lat += (rN * lateralOffsetM) / 111320;
    lng += (rE * lateralOffsetM) / (111320 * 0.9776);
  }
  return { lat, lng, dLat, dLng };
}

export function createLeafletAmbientOverlay(map) {
  const canvas = document.createElement('canvas');
  canvas.className = 'leaflet-zoom-animated pointer-events-none';
  canvas.style.position = 'absolute';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.zIndex = '350';
  canvas.style.pointerEvents = 'none';

  const pane = map.getPanes().overlayPane;
  pane.appendChild(canvas);

  const corridors = BARRANCO_ROAD_CORRIDORS.map(compileGeoCorridor);
  const vehicles = [];
  let seq = 0;
  corridors.forEach((c, idx) => {
    const perDir = c.total >= 650 ? 2 : 1;
    const dirs = c.twoWay ? [1, -1] : [1];
    const baseLane = c.laneOffsetM || 0;
    dirs.forEach((dir) => {
      for (let k = 0; k < perDir; k += 1) {
        seq += 1;
        const canBus = c.twoWay && (c.minClearanceM || 0) >= 6.5;
        vehicles.push({
          corridor: c,
          dir,
          laneOffsetM: dir * baseLane,
          speed: 16 + ((seq * 5) % 9),
          offset: (k / perDir + idx * 0.19 + (dir < 0 ? 0.35 : 0)) % 1,
          color: seq % 6 === 0 ? '#FFFFFF' : FLEET_COLORS[seq % FLEET_COLORS.length],
          isSerenazgo: seq % 6 === 0,
          isBus: canBus && k === 0 && dir === 1
        });
      }
    });
  });

  const birds = [];
  BIRD_CIRCUITS.forEach((circ, cIdx) => {
    for (let i = 0; i < circ.count; i += 1) {
      birds.push({ ...circ, phase: cIdx * 1.9 + i * 0.55 });
    }
  });

  let rafId = null;
  let visible = true;
  const startMs = performance.now();

  const syncSize = () => {
    const size = map.getSize();
    const topLeft = map.containerPointToLayerPoint([0, 0]);
    L.DomUtil.setPosition(canvas, topLeft);
    if (canvas.width !== size.x || canvas.height !== size.y) {
      canvas.width = size.x;
      canvas.height = size.y;
    }
  };

  const drawFrame = () => {
    if (!visible) return;
    syncSize();
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const t = (performance.now() - startMs) / 1000;
    const zoom = map.getZoom();
    const scale = Math.max(0.65, Math.min(1.5, (zoom - 13) * 0.32));

    // Draw moving vehicles along real avenues
    for (let i = 0; i < vehicles.length; i += 1) {
      const v = vehicles[i];
      const frac = ((t * v.speed) / v.corridor.total + v.offset) % 1;
      const dist = v.dir > 0 ? frac * v.corridor.total : (1 - frac) * v.corridor.total;
      const s = sampleGeoCorridor(v.corridor, dist, v.laneOffsetM);
      const pt = map.latLngToContainerPoint([s.lat, s.lng]);
      if (pt.x < -20 || pt.y < -20 || pt.x > canvas.width + 20 || pt.y > canvas.height + 20) continue;

      const vx = v.dir > 0 ? s.dLng : -s.dLng;
      const vy = v.dir > 0 ? -s.dLat : s.dLat;
      const angle = Math.atan2(vy, vx);
      const w = (v.isBus ? 11 : 7) * scale;
      const h = (v.isBus ? 4.4 : 3.4) * scale;

      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(angle);
      ctx.fillStyle = v.color;
      ctx.strokeStyle = '#072C45';
      ctx.lineWidth = 1;
      ctx.fillRect(-w / 2, -h / 2, w, h);
      ctx.strokeRect(-w / 2, -h / 2, w, h);

      if (v.isSerenazgo) {
        ctx.fillStyle = Math.sin(t * 14 + i) > 0 ? '#38BDF8' : '#EF4444';
        ctx.beginPath();
        ctx.arc(0, 0, 1.8 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Draw gliding birds
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = Math.max(1.4, 1.8 * scale);
    ctx.lineCap = 'round';
    for (let i = 0; i < birds.length; i += 1) {
      const b = birds[i];
      const a = t * b.speed + b.phase;
      const lat = b.lat + Math.sin(a) * b.rLat;
      const lng = b.lng + Math.cos(a) * b.rLng;
      const pt = map.latLngToContainerPoint([lat, lng]);
      if (pt.x < -20 || pt.y < -20 || pt.x > canvas.width + 20 || pt.y > canvas.height + 20) continue;

      const angle = Math.atan2(-Math.cos(a) * b.rLat, -Math.sin(a) * b.rLng);
      const wing = (3.4 + Math.sin(t * 7 + b.phase) * 1.6) * scale;
      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(-wing * 0.6, -wing);
      ctx.lineTo(wing * 0.5, 0);
      ctx.lineTo(-wing * 0.6, wing);
      ctx.stroke();
      ctx.restore();
    }

    rafId = requestAnimationFrame(drawFrame);
  };

  map.on('move zoom viewreset', syncSize);
  rafId = requestAnimationFrame(drawFrame);

  return {
    setVisible(next) {
      visible = Boolean(next);
      canvas.style.display = visible ? 'block' : 'none';
      if (visible && !rafId) rafId = requestAnimationFrame(drawFrame);
      if (!visible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    },
    destroy() {
      visible = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
      map.off('move zoom viewreset', syncSize);
      canvas.remove();
    }
  };
}
