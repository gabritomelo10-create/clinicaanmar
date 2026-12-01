import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { logoMesh, makeRenderer, studio, bokeh, onVisible } from './three-common.js';
import * as T from './textures.js';

const gsap = window.gsap;
const tw = (o, v) => (gsap ? gsap.to(o, v) : Object.assign(o, v));
const tex = (c, rep) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } return t; };
const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.75, ...o });
const shadows = (g) => { g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
const gradMetal = () => new THREE.MeshPhysicalMaterial({ color: 0x8a00f5, roughness: 0.3, metalness: 0.6, iridescence: 1, iridescenceIOR: 1.8, clearcoat: 1 });

function cards() {
  const g = new THREE.Group();
  const geo = new THREE.BoxGeometry(3.5, 2, 0.03);
  const edge = gradMetal();
  const a = new THREE.Mesh(geo, [edge, edge, edge, edge, std({ map: tex(T.cardDark()) }), std({ map: tex(T.cardLight()) })]);
  a.position.set(-0.2, 0.75, 0.3); a.rotation.set(-0.15, -0.35, 0.08);
  const b = new THREE.Mesh(geo, [edge, edge, edge, edge, std({ map: tex(T.cardLight()) }), std({ map: tex(T.cardDark('ANA VITÓRIA')) })]);
  b.position.set(0.5, -0.1, -0.5); b.rotation.set(-0.3, 0.3, -0.12);
  const c = new THREE.Mesh(geo, [edge, edge, edge, edge, std({ map: tex(T.cardDark('ANA VITÓRIA')) }), std({ map: tex(T.cardLight()) })]);
  c.position.set(-0.1, -0.68, 0.05); c.rotation.set(-Math.PI / 2 + 0.03, 0, 0.25);
  g.add(a, b, c);
  let f = false;
  return { group: shadows(g), float: a, target: [0, 0.2, 0], dist: 7, name: 'Cartões de visita', desc: 'Versões escura e clara, borda em degradê.',
    action() { f = !f; tw(a.rotation, { y: f ? Math.PI - 0.35 : -0.35, duration: 1.2, ease: 'expo.inOut' }); tw(b.rotation, { y: f ? -Math.PI + 0.3 : 0.3, duration: 1.4, ease: 'expo.inOut' }); } };
}

function agenda() {
  const g = new THREE.Group();
  const W = 3.2, H = 2.25, TH = 0.16;
  const dark = std({ color: 0x232220 });
  const cover = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.025), [dark, dark, dark, dark, std({ map: tex(T.agendaCover()), roughness: 0.6 }), std({ color: 0xf2efe9 })]);
  const pivot = new THREE.Group(); pivot.position.set(0, H / 2, TH / 2);
  cover.position.y = -H / 2; pivot.add(cover);
  const pages = new THREE.Mesh(new THREE.BoxGeometry(W - 0.05, H - 0.06, TH - 0.04), std({ color: 0xf6f3ee, roughness: 0.95 }));
  const back = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.025), dark); back.position.z = -TH / 2;
  const ringMat = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.9, roughness: 0.3 });
  const rings = new THREE.Group();
  for (let i = 0; i < 24; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.012, 8, 24), ringMat); r.rotation.y = Math.PI / 2; r.position.set(-W / 2 + 0.15 + i * ((W - 0.3) / 23), H / 2, 0); rings.add(r); }
  const book = new THREE.Group(); book.add(back, pages, pivot, rings);
  book.rotation.set(-1.05, 0, 0.35); book.position.y = -0.2;
  g.add(book);
  let open = false;
  return { group: shadows(g), float: book, target: [0, 0, 0], dist: 7, name: 'Agenda', desc: 'Capa com a grade de formas: “Se não for com energia, não é VÍDERA!”',
    action() { open = !open; tw(pivot.rotation, { x: open ? -2.9 : 0, duration: 1.4, ease: 'expo.inOut' }); } };
}

function cup() {
  const g = new THREE.Group();
  const wrap = std({ map: tex(T.cupWrap()), roughness: 0.45 });
  const inner = std({ color: 0x1a1918, roughness: 0.5 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.66, 2.3, 96, 1, true, -Math.PI, Math.PI * 2), wrap);
  const inside = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.63, 2.28, 64, 1, true), new THREE.MeshStandardMaterial({ color: 0x1a1918, side: THREE.BackSide }));
  const bottom = new THREE.Mesh(new THREE.CircleGeometry(0.66, 48), inner); bottom.rotation.x = Math.PI / 2; bottom.position.y = -1.15;
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.88, 0.16, 96), gradMetal()); lid.position.y = 1.2;
  const sip = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.86, 0.14, 96), std({ color: 0x232220, roughness: 0.4 })); sip.position.y = 1.34;
  const c = new THREE.Group(); c.add(body, inside, bottom, lid, sip); c.position.y = 0.37;
  g.add(c);
  return { group: shadows(g), float: c, target: [0, 0.4, 0], dist: 7.2, name: 'Copo', desc: 'Corpo escuro, grade de formas e faixa em degradê.',
    action() { tw(c.rotation, { y: c.rotation.y + Math.PI * 2, duration: 1.8, ease: 'expo.inOut' }); } };
}

function badge() {
  const g = new THREE.Group();
  const W = 1.6, H = 2.5;
  const e = std({ color: 0x232220 });
  const card = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.03), [e, e, e, e, std({ map: tex(T.badgeFront()), roughness: 0.5 }), std({ map: tex(T.badgeBack()), roughness: 0.5 })]);
  const clip = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.18, 0.06), gradMetal());
  const hang = new THREE.Group();
  card.position.y = -H / 2 - 0.25; clip.position.y = -0.2;
  hang.add(card, clip); hang.position.y = 1.5;
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(-1.1, 4.6, -0.8), new THREE.Vector3(-0.5, 3, -0.1), new THREE.Vector3(0, 1.58, 0), new THREE.Vector3(0.5, 3, -0.1), new THREE.Vector3(1.1, 4.6, -0.8)]);
  const st = new THREE.Mesh(new THREE.TubeGeometry(curve, 160, 0.05, 12), std({ map: tex(T.strap(), [3, 1]), roughness: 0.6 }));
  st.scale.z = 0.35;
  const all = new THREE.Group(); all.add(st, hang); all.position.y = -0.55; all.scale.setScalar(0.78);
  g.add(all);
  let side = 0;
  return { group: shadows(g), float: null, target: [0, 0.75, 0], dist: 8.6, name: 'Crachá', desc: 'Frente escura com a grade de formas; verso em degradê.',
    action() {
      side = side ? 0 : Math.PI;
      if (!gsap) { hang.rotation.y = side; return; }
      gsap.timeline().to(hang.rotation, { y: side, duration: 1.2, ease: 'expo.inOut' }, 0)
        .to(hang.rotation, { z: 0.2, duration: 0.35 }, 0).to(hang.rotation, { z: -0.12, duration: 0.6 }).to(hang.rotation, { z: 0, duration: 0.6 });
    } };
}

function letreiro(lights) {
  const g = new THREE.Group();
  const wall = new THREE.Mesh(new THREE.BoxGeometry(11, 5, 0.2), std({ color: 0x1d1c1b, roughness: 0.9 }));
  wall.position.set(0, 1.7, -0.7); wall.receiveShadow = true;
  const logo = logoMesh({ width: 5.2, depth: 120 });
  logo.position.set(0, 1.6, -0.35);
  logo.castShadow = true;
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.5), new THREE.MeshBasicMaterial({ map: tex(T.glow('253,139,32')), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  halo.position.set(-1.2, 1.6, -0.59);
  const halo2 = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.5), new THREE.MeshBasicMaterial({ map: tex(T.glow('138,0,245')), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  halo2.position.set(1.4, 1.6, -0.59);
  g.add(wall, halo, halo2, logo);
  let on = false;
  return { group: g, float: null, target: [0, 1.4, 0], dist: 10, name: 'Letreiro', desc: 'Logo em letra-caixa. Clique para acender o neon.',
    action() { on = !on; tw(halo.material, { opacity: on ? 1 : 0, duration: 1 }); tw(halo2.material, { opacity: on ? 1 : 0, duration: 1 }); lights.night(on); } };
}

export async function initShowroom({ canvas, tabs, nameEl, descEl, loadingEl }) {
  try { await Promise.all([document.fonts.load('900 80px Archivo'), document.fonts.load('italic 50px "Instrument Serif"')]); } catch (e) { /* usa fonte reserva */ }
  const renderer = makeRenderer(canvas);
  renderer.toneMappingExposure = 0.9;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  studio(renderer, scene, 0.45);
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(2.4, 1.6, 7);
  const controls = new OrbitControls(camera, canvas);
  Object.assign(controls, { enableDamping: true, enablePan: false, enableZoom: false, minPolarAngle: Math.PI * 0.2, maxPolarAngle: Math.PI * 0.53, autoRotate: true, autoRotateSpeed: 0.7 });
  let idle;
  controls.addEventListener('start', () => { controls.autoRotate = false; clearTimeout(idle); });
  controls.addEventListener('end', () => { idle = setTimeout(() => (controls.autoRotate = true), 5000); });

  const amb = new THREE.AmbientLight(0xffffff, 0.35);
  const key = new THREE.DirectionalLight(0xfff3e6, 2);
  key.position.set(4, 7, 5); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 }); key.shadow.bias = -0.0004; key.shadow.radius = 6;
  const rimO = new THREE.PointLight(0xfd8b20, 40, 16, 1.5); rimO.position.set(-4, 3, -2);
  const rimP = new THREE.PointLight(0x8a00f5, 50, 16, 1.5); rimP.position.set(4, 2, -3);
  scene.add(amb, key, rimO, rimP);
  const lights = { night(on) { tw(amb, { intensity: on ? 0.05 : 0.35, duration: 1 }); tw(key, { intensity: on ? 0.15 : 2, duration: 1 }); tw(scene, { environmentIntensity: on ? 0.1 : 0.45, duration: 1 }); } };

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.45 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -0.8; floor.receiveShadow = true;
  scene.add(floor);
  const dust = bokeh(120, [16, 8, 12]); dust.position.y = 1.2; scene.add(dust);

  const items = [cards(), agenda(), cup(), badge(), letreiro(lights)];
  items.forEach((it) => { it.group.visible = false; it.group.scale.setScalar(0.001); scene.add(it.group); });
  let cur = -1;
  function show(i) {
    if (i === cur) return;
    const prev = items[cur];
    if (prev) {
      if (gsap) gsap.to(prev.group.scale, { x: 0.001, y: 0.001, z: 0.001, duration: 0.5, ease: 'expo.in', onComplete: () => (prev.group.visible = false) });
      else prev.group.visible = false;
      if (prev.name === 'Letreiro') lights.night(false);
    }
    cur = i;
    const it = items[i];
    it.group.visible = true;
    if (gsap) {
      gsap.fromTo(it.group.scale, { x: 0.001, y: 0.001, z: 0.001 }, { x: 1, y: 1, z: 1, duration: 1.1, delay: prev ? 0.35 : 0, ease: 'expo.out' });
      gsap.fromTo(it.group.rotation, { y: -0.8 }, { y: 0, duration: 1.4, delay: prev ? 0.35 : 0, ease: 'expo.out' });
      gsap.to(controls.target, { x: it.target[0], y: it.target[1], z: it.target[2], duration: 1.2, ease: 'expo.inOut' });
      const dir = camera.position.clone().sub(controls.target).normalize();
      const p = new THREE.Vector3(...it.target).add(dir.multiplyScalar(it.dist));
      gsap.to(camera.position, { x: p.x, y: Math.max(p.y, it.target[1] + 0.6), z: p.z, duration: 1.2, ease: 'expo.inOut' });
    } else it.group.scale.setScalar(1);
    nameEl.textContent = it.name;
    descEl.textContent = it.desc;
    [...tabs.children].forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
  }
  items.forEach((it, i) => {
    const b = document.createElement('button');
    b.setAttribute('role', 'tab'); b.textContent = it.name.replace(' de visita', '');
    b.addEventListener('click', () => show(i));
    tabs.appendChild(b);
  });

  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const hit = (e) => { const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera); return ray.intersectObject(items[cur].group, true).length > 0; };
  let down = null;
  canvas.addEventListener('pointerdown', (e) => (down = [e.clientX, e.clientY]));
  canvas.addEventListener('pointerup', (e) => { if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 6 && hit(e)) items[cur].action(); down = null; });
  canvas.addEventListener('pointermove', (e) => (canvas.dataset.cursor = hit(e) ? 'Clique' : 'Arraste'));

  function resize() { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w / h < 0.8 ? 50 : 34; camera.updateProjectionMatrix(); }
  resize(); addEventListener('resize', resize);
  let running = false;
  onVisible(canvas, (v) => (running = v), '100px');
  const clock = new THREE.Clock();
  (function frame() {
    requestAnimationFrame(frame);
    if (!running) return;
    const t = clock.getElapsedTime();
    const it = items[cur];
    if (it?.float) it.float.position.y += Math.sin(t * 1.1) * 0.0016;
    dust.userData.tick(t);
    controls.update();
    renderer.render(scene, camera);
  })();
  show(0);
  loadingEl?.classList.add('is-done');
}
