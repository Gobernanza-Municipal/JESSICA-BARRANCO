import * as THREE from 'three';

function canvasTex(w, h, draw, repeat = null) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  if (repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat[0], repeat[1]);
  }
  return tex;
}

export function makeAsphaltTex() {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#1f2937';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1600; i += 1) {
      const v = 26 + ((i * 37) % 26);
      g.fillStyle = `rgb(${v},${v + 5},${v + 12})`;
      g.fillRect((i * 53) % w, (i * 97) % h, 2, 2);
    }
    g.fillStyle = 'rgba(0,0,0,0.18)';
    g.fillRect(0, 52, w, 28);
    g.fillRect(0, 176, w, 28);
  }, [6, 1]);
}

export function makeConcreteTex() {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#cbd5e1';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1100; i += 1) {
      const v = 188 + ((i * 29) % 34);
      g.fillStyle = `rgb(${v},${v + 4},${v + 8})`;
      g.fillRect((i * 61) % w, (i * 89) % h, 2, 2);
    }
    g.strokeStyle = 'rgba(71,85,105,0.22)';
    g.lineWidth = 2;
    for (let y = 0; y < h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    for (let x = 0; x < w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  }, [3, 2]);
}

export function makeBrickTex() {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#b45309';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(255,244,230,0.42)';
    g.lineWidth = 2;
    for (let row = 0; row < 16; row += 1) {
      const y = row * 16;
      const off = (row % 2) * 16;
      for (let x = -16; x < w; x += 32) {
        g.fillStyle = (row + x) % 3 === 0 ? '#cd621c' : '#d97706';
        g.fillRect(x + off + 1, y + 1, 30, 14);
        g.strokeRect(x + off, y, 32, 16);
      }
    }
  }, [2, 2]);
}

export function makeWoodTex() {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#7c3f16';
    g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      g.fillStyle = y % 32 === 0 ? '#8b4513' : '#6f3611';
      g.fillRect(0, y, w, 15);
      g.fillStyle = 'rgba(30,14,4,0.35)';
      g.fillRect(0, y + 15, w, 1);
    }
  }, [4, 2]);
}

export function makeWaterTex() {
  return canvasTex(256, 256, (g, w, h) => {
    const grd = g.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, '#0284c7');
    grd.addColorStop(0.5, '#06b6d4');
    grd.addColorStop(1, '#0284c7');
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(224,242,254,0.48)';
    g.lineWidth = 3;
    for (let i = 0; i < 28; i += 1) {
      const y = (i * 19) % h;
      const x = (i * 47) % w;
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + 28, y - 5, x + 56, y);
      g.stroke();
    }
  }, [3, 3]);
}

export function makeRadialTex(inner, outer) {
  return canvasTex(128, 128, (g, w, h) => {
    const grd = g.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2);
    grd.addColorStop(0, inner);
    grd.addColorStop(1, outer);
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
  });
}

export function makeBarrancoSignTex() {
  const tex = canvasTex(512, 128, (g) => {
    g.fillStyle = '#072C45';
    g.fillRect(0, 0, 512, 128);
    g.strokeStyle = '#FFBF08';
    g.lineWidth = 8;
    g.strokeRect(8, 8, 496, 112);
    g.fillStyle = '#FFBF08';
    g.font = '900 44px sans-serif';
    g.textAlign = 'center';
    g.fillText('BARRANCO', 256, 68);
    g.fillStyle = '#FFFFFF';
    g.font = '700 22px sans-serif';
    g.fillText('LAS PALMAS · PISTAS Y VEREDAS', 256, 102);
  });
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeVideowallTex() {
  const tex = canvasTex(512, 192, (g) => {
    g.fillStyle = '#072C45';
    g.fillRect(0, 0, 512, 192);
    g.fillStyle = '#126EA1';
    g.fillRect(0, 0, 512, 40);
    g.fillStyle = '#FFBF08';
    g.font = '800 22px sans-serif';
    g.textAlign = 'center';
    g.fillText('CENTRO DE CONTROL · BARRANCO 24/7', 256, 28);
    for (let r = 0; r < 2; r += 1) {
      for (let col = 0; col < 4; col += 1) {
        const x = 18 + col * 122;
        const y = 52 + r * 64;
        g.fillStyle = (r + col) % 2 === 0 ? '#0f172a' : '#1e293b';
        g.fillRect(x, y, 112, 54);
        g.strokeStyle = '#38bdf8';
        g.lineWidth = 2;
        g.strokeRect(x, y, 112, 54);
        g.fillStyle = '#22c55e';
        g.fillRect(x + 6, y + 6, 8, 8);
      }
    }
  });
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
