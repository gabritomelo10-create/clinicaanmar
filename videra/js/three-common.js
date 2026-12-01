import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { VB, LETTERS } from './paths.js';
import { drawLogo } from './logo.js';

// Logo VÍDERA extrudada. A face frontal recebe a arte da logo (com os recortes em degradê)
// como textura: as UVs das tampas da ExtrudeGeometry são as próprias coordenadas do SVG.
export function logoMesh({ width = 6, depth = 90, faceFill = '#F7F4EF', side } = {}) {
  const data = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg">${LETTERS.map((l) => `<path d="${l.d}"/>`).join('')}</svg>`);
  const shapes = data.paths.flatMap((p) => SVGLoader.createShapes(p));
  const geo = new THREE.ExtrudeGeometry(shapes, { depth, curveSegments: 16, bevelEnabled: true, bevelThickness: 6, bevelSize: 4, bevelSegments: 4 });

  const c = document.createElement('canvas');
  c.width = 2048; c.height = Math.round(2048 * VB[1] / VB[0]);
  const x = c.getContext('2d');
  x.fillStyle = faceFill; x.fillRect(0, 0, c.width, c.height);
  drawLogo(x, 0, 0, c.width, { fill: faceFill, shards: true });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.repeat.set(1 / VB[0], -1 / VB[1]);
  tex.offset.set(0, 1);

  const face = new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.32, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.12 });
  const sideMat = side || new THREE.MeshPhysicalMaterial({ color: 0x2a2433, roughness: 0.28, metalness: 0.7, clearcoat: 0.6, iridescence: 0.6, iridescenceIOR: 1.6 });
  geo.rotateX(Math.PI);
  geo.center();
  const s = width / VB[0];
  geo.scale(s, s, s);
  return new THREE.Mesh(geo, [face, sideMat]);
}

export function makeRenderer(canvas) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1;
  return r;
}

export function studio(renderer, scene, intensity = 0.6) {
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(renderer), 0.04).texture;
  scene.environmentIntensity = intensity;
  pm.dispose();
}

// Partículas fora de foco em laranja e roxo (profundidade de campo).
export function bokeh(count = 200, spread = [16, 9, 10]) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const rg = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(.4, 'rgba(255,255,255,.5)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = rg; g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  const group = new THREE.Group();
  const layers = [
    { n: count * 0.55, size: 0.05, op: 0.9, z: [-6, 0], color: 0xfdb36a },
    { n: count * 0.3, size: 0.2, op: 0.35, z: [0, 3], color: 0xa094f6 },
    { n: count * 0.15, size: 0.6, op: 0.18, z: [3, 6], color: 0xfd8b20 },
  ];
  for (const l of layers) {
    const n = Math.round(l.n), pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread[0];
      pos[i * 3 + 1] = (Math.random() - 0.5) * spread[1];
      pos[i * 3 + 2] = l.z[0] + Math.random() * (l.z[1] - l.z[0]);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: l.size, map: tex, color: l.color, transparent: true, opacity: l.op, depthWrite: false, blending: THREE.AdditiveBlending }));
    pts.userData.k = 0.02 + Math.random() * 0.03;
    group.add(pts);
  }
  group.userData.tick = (t) => group.children.forEach((p, i) => { p.position.y = Math.sin(t * p.userData.k * 6 + i) * 0.3; p.rotation.z = t * p.userData.k * 0.4; });
  return group;
}

export function onVisible(el, cb, rootMargin = '0px') {
  new IntersectionObserver(([e]) => cb(e.isIntersecting), { rootMargin }).observe(el);
}
