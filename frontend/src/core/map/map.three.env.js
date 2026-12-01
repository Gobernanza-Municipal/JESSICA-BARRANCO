import * as THREE from 'three';

export function createSkyEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const g = c.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, 256);
  sky.addColorStop(0.0, '#072C45');
  sky.addColorStop(0.35, '#38bdf8');
  sky.addColorStop(0.50, '#e0f2fe');
  sky.addColorStop(0.55, '#fef3c7');
  sky.addColorStop(0.65, '#334155');
  sky.addColorStop(1.0, '#0f172a');
  g.fillStyle = sky;
  g.fillRect(0, 0, 512, 256);

  const sun = g.createRadialGradient(350, 74, 4, 350, 74, 58);
  sun.addColorStop(0, 'rgba(255,255,245,1)');
  sun.addColorStop(0.28, 'rgba(254,243,199,0.85)');
  sun.addColorStop(1, 'rgba(254,243,199,0)');
  g.fillStyle = sun;
  g.fillRect(280, 10, 140, 130);

  g.fillStyle = 'rgba(255,255,255,0.45)';
  [[90, 62, 46, 12], [210, 82, 58, 14], [430, 96, 42, 11]].forEach(([x, y, rx, ry]) => {
    g.beginPath();
    g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    g.fill();
  });

  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  envScene.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(40, 24, 16),
      new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide })
    )
  );

  const rt = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();
  tex.dispose();
  return rt.texture;
}
