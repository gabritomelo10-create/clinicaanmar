import * as THREE from 'three';
import { logoMesh, makeRenderer, studio, bokeh, onVisible } from './three-common.js';

// Logo VÍDERA em 3D: face clara com os recortes em degradê, laterais iridescentes,
// luz laranja que segue o mouse e luz roxa de recorte.
export function initHero(canvas) {
  const renderer = makeRenderer(canvas);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 12);
  studio(renderer, scene, 0.55);

  const pivot = new THREE.Group();
  const logo = logoMesh({ width: 7.2 });
  pivot.add(logo);
  scene.add(pivot);
  const dust = bokeh(240);
  scene.add(dust);

  scene.add(new THREE.AmbientLight(0xffffff, 0.25));
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(3, 4, 6); scene.add(key);
  const rimP = new THREE.PointLight(0x8a00f5, 60, 20, 1.6); rimP.position.set(-5, 2, -2); scene.add(rimP);
  const cursor = new THREE.PointLight(0xfd8b20, 45, 14, 1.5); cursor.position.set(0, 0, 4); scene.add(cursor);

  const st = { mx: 0, my: 0, rotY: -0.25, vel: 0, drag: false, lastX: 0, scroll: 0, intro: 0 };

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const fit = Math.min(0.82, (w / h) * 0.78);
    pivot.userData.base = fit;
    pivot.userData.y = w / h < 0.9 ? 1.9 : 1.35;
  }
  resize();
  addEventListener('resize', resize);
  addEventListener('pointermove', (e) => {
    st.mx = (e.clientX / innerWidth) * 2 - 1;
    st.my = -(e.clientY / innerHeight) * 2 + 1;
    if (st.drag) { st.vel = (e.clientX - st.lastX) * 0.006; st.rotY += st.vel; st.lastX = e.clientX; }
  });
  canvas.addEventListener('pointerdown', (e) => { st.drag = true; st.lastX = e.clientX; });
  addEventListener('pointerup', () => (st.drag = false));

  let running = true;
  onVisible(canvas, (v) => (running = v));
  const clock = new THREE.Clock();
  (function frame() {
    requestAnimationFrame(frame);
    if (!running) return;
    const t = clock.getElapsedTime();
    if (!st.drag) { st.vel *= 0.95; st.rotY += st.vel; st.rotY += (-0.25 + Math.sin(t * 0.35) * 0.22 - st.rotY) * 0.01; }
    pivot.rotation.y += (st.rotY + st.mx * 0.3 + st.scroll * 1.2 - pivot.rotation.y) * 0.08;
    pivot.rotation.x += ((-st.my * 0.2) + st.scroll * 0.5 - pivot.rotation.x) * 0.08;
    const s = pivot.userData.base * THREE.MathUtils.lerp(0.7, 1, st.intro) * (1 + st.scroll * 0.5);
    pivot.scale.setScalar(s);
    pivot.position.y = pivot.userData.y + Math.sin(t * 0.8) * 0.08 + st.scroll * 1.5;
    pivot.position.z = st.scroll * 2;
    cursor.position.x += (st.mx * 5 - cursor.position.x) * 0.1;
    cursor.position.y += (st.my * 3 + 1 - cursor.position.y) * 0.1;
    dust.userData.tick(t);
    dust.position.set(-st.mx * 0.3, -st.my * 0.2 + st.scroll * 2, 0);
    camera.position.x += (st.mx * 0.4 - camera.position.x) * 0.05;
    camera.lookAt(0, 0.5, 0);
    renderer.render(scene, camera);
  })();

  return { setScroll: (p) => (st.scroll = p), setIntro: (p) => (st.intro = p) };
}
