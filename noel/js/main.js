import { logoHTML, bauble, PIVOT } from './logo.js';
import { MK, ART, STORIES, FEED, CONTATO, PRODUCTS, GALLERY, TIMELINE, NUMBERS, PALETTE, driveImg, driveThumb, driveView } from './data.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const gsap = window.gsap, ST = window.ScrollTrigger;
const hasGsap = !!(gsap && ST);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
if (hasGsap) gsap.registerPlugin(ST);
document.documentElement.classList.toggle('js', hasGsap);

// ── Logos ───────────────────────────────────────────────
$$('[data-logo]').forEach((el) => (el.innerHTML = logoHTML({ sub: el.dataset.logo !== 'nav' })));

// ── Imagens: cópia local → Drive → miniatura → marcador ─
function makeImg(m, { w = 1600 } = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'img is-loading';
  const img = new Image();
  img.alt = m.name || ''; img.decoding = 'async'; img.loading = 'lazy'; img.referrerPolicy = 'no-referrer';
  const srcs = [m.local, m.id && driveImg(m.id, w), m.id && driveThumb(m.id, w)].filter(Boolean);
  let k = 0;
  img.onload = () => { wrap.classList.remove('is-loading'); img.classList.add('is-loaded'); };
  img.onerror = () => {
    if (++k < srcs.length) { img.src = srcs[k]; return; }
    wrap.classList.remove('is-loading'); img.remove();
    wrap.insertAdjacentHTML('beforeend', `<div class="img-fallback">${bauble()}<span>${m.name || ''}</span></div>`);
  };
  img.src = srcs[0];
  wrap.appendChild(img);
  return wrap;
}
$$('[data-mk]').forEach((el) => {
  const m = MK[el.dataset.mk]; if (!m) return;
  el.prepend(makeImg(m));

});

// ── Split de texto ──────────────────────────────────────
$$('[data-split]').forEach((el) => {
  el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
  const lines = el.innerHTML.split(/<br\s*\/?>/i);
  el.innerHTML = lines.map((l) => `<span class="split-line" aria-hidden="true">${[...l.trim()].map((c) => (c === ' ' ? ' ' : `<span class="split-char">${c}</span>`)).join('')}</span>`).join('');
});
$$('[data-words]').forEach((el) => {
  const walk = (node) => [...node.childNodes].forEach((n) => {
    if (n.nodeType === 3) { const f = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach((t) => { if (!t) return; if (/^\s+$/.test(t)) f.append(t); else { const s = document.createElement('span'); s.className = 'w'; s.textContent = t; f.append(s); } }); n.replaceWith(f); }
    else walk(n);
  });
  walk(el);
});

// ── Padrão: losangos em volta de cada centro (cubos com faces recolhidas) ──
function patternSVG(svg, { s = 34, shrink = 0.74 } = {}) {
  const W = 1200, H = Math.round((svg.clientHeight / Math.max(1, svg.clientWidth)) * W) || 700;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
  const dx = Math.sqrt(3) * s, dy = 1.5 * s, cells = [];
  const P = (cx, cy, deg) => [cx + s * Math.cos((deg * Math.PI) / 180), cy - s * Math.sin((deg * Math.PI) / 180)];
  let html = '';
  for (let r = -1, y = 0; y < H + s * 2; r++, y = r * dy) {
    for (let c = -1; c * dx < W + dx; c++) {
      const cx = c * dx + (r & 1 ? dx / 2 : 0), cy = r * dy;
      // três faces: vertical (90°), esquerda (210°) e direita (330°)
      [[30, 90, 150], [150, 210, 270], [270, 330, 30]].forEach(([a, b, d], f) => {
        const pts = [[cx, cy], P(cx, cy, a), P(cx, cy, b), P(cx, cy, d)];
        const mx = (pts[0][0] + pts[2][0]) / 2, my = (pts[0][1] + pts[2][1]) / 2;
        const q = pts.map(([x, y]) => [mx + (x - mx) * shrink, my + (y - my) * shrink]);
        html += `<path data-x="${mx.toFixed(1)}" data-y="${my.toFixed(1)}" data-f="${f}" pathLength="1" d="M${q.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}Z"/>`;
      });
    }
  }
  svg.innerHTML = html;
  $$('path', svg).forEach((p) => cells.push({ el: p, x: +p.dataset.x, y: +p.dataset.y }));
  return { cells, W, H };
}
const toSvg = (svg, e) => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; return pt.matrixTransform(svg.getScreenCTM().inverse()); };
function lightNear(grid, x, y, r, ms = 900) {
  grid.cells.forEach((c) => { if ((c.x - x) ** 2 + (c.y - y) ** 2 < r * r) { c.el.classList.add('is-lit'); clearTimeout(c.t); c.t = setTimeout(() => c.el.classList.remove('is-lit'), ms); } });
}

// ── Abertura: luz, padrão, neve dourada e enfeite que balança ──
const hero = $('.hero');
const heroSvg = $('.hero__pattern');
const heroGrid = patternSVG(heroSvg, { s: 40 });
heroGrid.cells.forEach((c) => { c.el.style.strokeDasharray = 1; });
hero.addEventListener('pointermove', (e) => {
  const r = hero.getBoundingClientRect();
  hero.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
  hero.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
  const p = toSvg(heroSvg, e); lightNear(heroGrid, p.x, p.y, 110, 1200);
});

(function snow() {
  const cv = $('.hero__fx'), ctx = cv.getContext('2d');
  let w, h, dpr, parts = [], mx = 0, my = 0, run = true;
  const size = () => { dpr = Math.min(2, devicePixelRatio || 1); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); addEventListener('resize', size);
  const N = Math.round(Math.min(140, (w * h) / 9000));
  for (let i = 0; i < N; i++) {
    const bokeh = i < N * 0.18;
    parts.push({ x: Math.random() * w, y: Math.random() * h, r: bokeh ? 18 + Math.random() * 46 : 0.8 + Math.random() * 2.4, z: bokeh ? 0.2 + Math.random() * 0.5 : 0.5 + Math.random(), vy: bokeh ? -0.06 - Math.random() * 0.12 : 0.25 + Math.random() * 0.7, ph: Math.random() * 6.28, bokeh, a: bokeh ? 0.05 + Math.random() * 0.12 : 0.35 + Math.random() * 0.6 });
  }
  hero.addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });
  new IntersectionObserver(([e]) => (run = e.isIntersecting)).observe(hero);
  (function frame(t) {
    requestAnimationFrame(frame);
    if (!run) return;
    ctx.clearRect(0, 0, w, h);
    for (const p of parts) {
      if (!reduced) { p.y += p.vy; p.x += Math.sin(t / 1600 + p.ph) * 0.25 * p.z; }
      if (p.y > h + 60) { p.y = -60; p.x = Math.random() * w; } if (p.y < -80) { p.y = h + 60; p.x = Math.random() * w; }
      const x = p.x - mx * 60 * p.z, y = p.y - my * 40 * p.z;
      if (p.bokeh) {
        const g = ctx.createRadialGradient(x, y, 0, x, y, p.r);
        g.addColorStop(0, `rgba(246,222,156,${p.a})`); g.addColorStop(0.7, `rgba(226,189,106,${p.a * 0.6})`); g.addColorStop(1, 'rgba(226,189,106,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, p.r, 0, 6.283); ctx.fill();
      } else {
        const tw = 0.6 + 0.4 * Math.sin(t / 300 + p.ph);
        ctx.fillStyle = `rgba(250,232,180,${p.a * tw})`; ctx.beginPath(); ctx.arc(x, y, p.r, 0, 6.283); ctx.fill();
      }
    }
  })(0);
})();

// pêndulo: o “o” de Noël balança com o mouse e com a rolagem
function pendulum(root) {
  const g = $('.bauble__swing', root); if (!g) return null;
  const st = { a: 0, v: 0 };
  (function step() {
    st.v += -0.018 * st.a; st.v *= 0.975; st.a = Math.max(-16, Math.min(16, st.a + st.v));
    g.setAttribute('transform', `rotate(${st.a.toFixed(2)} ${PIVOT[0]} ${PIVOT[1]})`);
    requestAnimationFrame(step);
  })();
  return { push: (f) => { st.v = Math.max(-2.2, Math.min(2.2, st.v + f)); } };
}
const heroPend = pendulum($('.hero__logo'));
let lastX = null;
hero.addEventListener('pointermove', (e) => { if (lastX !== null) heroPend?.push((e.clientX - lastX) * 0.012); lastX = e.clientX; });
$('.hero__logo').addEventListener('click', () => heroPend?.push(5));
// fotos do ensaio flutuando em profundidade
const hps = $$('.hp');
hero.addEventListener('pointermove', (e) => {
  const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
  hps.forEach((f) => { const d = +f.dataset.depth; f.style.translate = `${(-x * 34 * d).toFixed(1)}px ${(-y * 26 * d).toFixed(1)}px`; });
});
hps.forEach((f) => f.addEventListener('click', () => openLightbox([MK[f.dataset.mk]], 0)));
const fimPend = pendulum($('.fim__logo'));
const navPend = pendulum($('.nav__logo'));

// ── Números do case ─────────────────────────────────────
$('.numbers').innerHTML = NUMBERS.map((x) => `<li><b data-count="${x.n}">${x.n}</b><span>${x.l}</span></li>`).join('');

// ── Pilares: fotos ──────────────────────────────────────
$$('.pilar__img').forEach((el) => el.addEventListener('click', () => openLightbox([MK[el.dataset.mk]], 0)));

// ── Desdobramentos: artes planas com filtro ─────────────
const arts = $('.arts');
arts.innerHTML = ART.map((a, i) => `<figure class="art" data-cat="${a.cat}" data-i="${i}" data-cursor="Ver"><div class="art__img"><img src="${a.local}" alt="${a.name}"></div><figcaption><b>${a.name}</b><span>${a.size}</span></figcaption></figure>`).join('');
$$('.art', arts).forEach((f, i) => f.addEventListener('click', () => {
  const vis = ART.filter((a) => !$$('.art', arts)[ART.indexOf(a)].classList.contains('is-out'));
  openLightbox(vis, vis.indexOf(ART[i]));
}));
$$('.desd__filters button').forEach((b) => b.addEventListener('click', () => {
  $$('.desd__filters button').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
  const f = b.dataset.f, items = $$('.art', arts);
  const first = items.map((el) => el.getBoundingClientRect());
  items.forEach((el) => el.classList.toggle('is-out', f !== 'all' && el.dataset.cat !== f));
  if (hasGsap) items.forEach((el, k) => { if (el.classList.contains('is-out')) return; const r = el.getBoundingClientRect(); gsap.fromTo(el, { x: first[k].left - r.left, y: first[k].top - r.top, opacity: first[k].width ? 1 : 0 }, { x: 0, y: 0, opacity: 1, duration: 0.7, ease: 'expo.out' }); });
  ST.refresh();
}));

// ── Comparador cores × preto no branco ──────────────────
const cmp = $('.compare__stage'), cmpB = $('.compare__b'), cmpH = $('.compare__handle');
let cmpV = 50;
const setCmp = (v) => { cmpV = Math.max(0, Math.min(100, v)); cmpB.style.clipPath = `inset(0 0 0 ${cmpV}%)`; cmpH.style.left = `${cmpV}%`; cmpH.setAttribute('aria-valuenow', Math.round(cmpV)); };
const loadCmp = (k) => { $('.compare__a').src = `assets/case/cmp-${k}-cores.jpg`; $('img', cmpB).src = `assets/case/cmp-${k}-pb.jpg`; };
loadCmp('advento'); setCmp(50);
let cmpDrag = false;
const cmpAt = (e) => { const r = cmp.getBoundingClientRect(); setCmp(((e.clientX - r.left) / r.width) * 100); };
cmp.addEventListener('pointerdown', (e) => { cmpDrag = true; cmp.setPointerCapture(e.pointerId); cmpAt(e); });
cmp.addEventListener('pointermove', (e) => cmpDrag && cmpAt(e));
cmp.addEventListener('pointerup', () => (cmpDrag = false));
cmpH.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') setCmp(cmpV - 5); if (e.key === 'ArrowRight') setCmp(cmpV + 5); });
$$('.compare__pick button').forEach((b) => b.addEventListener('click', () => { $$('.compare__pick button').forEach((x) => x.setAttribute('aria-checked', String(x === b))); loadCmp(b.dataset.c); }));

// ── Folha de contato ────────────────────────────────────
const ctrack = $('.contact__track');
ctrack.innerHTML = CONTATO.map((c, i) => `<figure class="contact__page" data-i="${i}"><img src="${c.local}" alt="${c.name}"><figcaption>${String(i * 28 + 1).padStart(3, '0')}–${String(Math.min(193, (i + 1) * 28)).padStart(3, '0')}</figcaption></figure>`).join('');
$$('.contact__page').forEach((f, i) => f.addEventListener('click', () => openLightbox(CONTATO, i)));

// ── Coleção fotografada: trilho ─────────────────────────
const RAIL = PRODUCTS.map((p) => ({ ...MK[p.mk], name: p.name }));
$('.rail__track').innerHTML = PRODUCTS.map((p, i) => `<figure class="rail__item" data-i="${i}" data-cursor="Ver"><figcaption><span>${String(i + 1).padStart(2, '0')}</span>${p.name}</figcaption></figure>`).join('');
$$('.rail__item').forEach((f, i) => { f.prepend(makeImg(RAIL[i], { w: 900 })); f.addEventListener('click', () => openLightbox(RAIL, i)); });

// ── Linha do tempo ──────────────────────────────────────
$('.tl__track').innerHTML = TIMELINE.map((t) => `<li class="tl__item"><span class="tl__dot"></span><time>${t.d}</time><h3>${t.t}</h3><p>${t.p}</p></li>`).join('');

// ── Cores: caixa de macarons ────────────────────────────
const DECO = {
  floco: '<path d="M50 12V88M17 31L83 69M17 69L83 31M50 12l-8 8M50 12l8 8M50 88l-8-8M50 88l8-8"/>',
  estrela: '<path d="M50 12L58 42 88 50 58 58 50 88 42 58 12 50 42 42Z"/>',
  guirlanda: '<circle cx="50" cy="50" r="28"/><path d="M40 24l-6-6M60 24l6-6"/>',
  bala: '<path d="M50 20a30 30 0 1 1-.1 0M50 20c-12 14-12 46 0 60M50 20c12 14 12 46 0 60"/>',
};
const grid = $('.mbox__grid');
grid.innerHTML = PALETTE.map((c, i) => `<div class="cell"><button class="macaron" style="--c:${c.hex};--deco:${c.deco}" data-i="${i}" aria-label="${c.name}"><svg viewBox="0 0 100 100">${DECO[c.icon]}</svg></button></div>`).join('');
const info = $('.swatch-info');
function pick(i) {
  const c = PALETTE[i];
  $$('.macaron', grid).forEach((m, k) => m.classList.toggle('is-on', k === i));
  info.style.setProperty('--sw', c.hex);
  $('h3', info).textContent = c.name; $('p', info).textContent = c.text; $('.swatch-info__hex', info).textContent = c.hex;
}
$$('.macaron', grid).forEach((m) => { m.addEventListener('click', () => pick(+m.dataset.i)); m.addEventListener('mouseenter', () => fine && pick(+m.dataset.i)); });
pick(0);
const toastEl = $('.toast');
function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('is-on'); clearTimeout(toastEl.t); toastEl.t = setTimeout(() => toastEl.classList.remove('is-on'), 2200); }
$('.swatch-info__hex').addEventListener('click', (e) => { const v = e.currentTarget.textContent; navigator.clipboard?.writeText(v).then(() => toast(`${v} copiado`), () => toast(v)); });

// ── Padrão interativo ───────────────────────────────────
const patSvg = $('.pat__svg');
const patGrid = patternSVG(patSvg, { s: 46 });
const pat = $('.pat');
patSvg.addEventListener('pointermove', (e) => { const p = toSvg(patSvg, e); lightNear(patGrid, p.x, p.y, 120, 1000); });
patSvg.addEventListener('click', (e) => {
  if (!hasGsap) return;
  const p = toSvg(patSvg, e);
  patGrid.cells.forEach((c) => {
    const d = Math.hypot(c.x - p.x, c.y - p.y); if (d > 520) return;
    gsap.fromTo(c.el, { rotate: 0, scale: 1 }, { keyframes: [{ rotate: c.el.dataset.f === '0' ? 90 : -90, scale: 0.35, duration: 0.5 }, { rotate: c.el.dataset.f === '0' ? 180 : -180, scale: 1, duration: 0.5 }], transformOrigin: '50% 50%', delay: d / 900, ease: 'power2.inOut', clearProps: 'transform' });
    setTimeout(() => lightNear({ cells: [c] }, c.x, c.y, 1, 900), d / 0.9);
  });
});
$$('.pat .seg button').forEach((b) => b.addEventListener('click', () => {
  $$('.pat .seg button').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
  pat.dataset.bg = b.dataset.bg;
}));

// ── Digital: celular com stories e feed ─────────────────
const phoneImg = $('.phone__img'), bars = $('.phone__bars');
const feed = $('.feed');
let LIST = STORIES, phoneI = 0, phoneAuto = true;
function showPhone(i) {
  phoneI = i;
  $$('.feed__item', feed).forEach((b, k) => b.classList.toggle('is-active', k === i));
  $$('i', bars).forEach((b, k) => b.classList.toggle('is-on', k <= i));
  const old = $('.img', phoneImg); const nu = makeImg(LIST[i], { w: 900 });
  nu.style.opacity = 0; phoneImg.appendChild(nu);
  requestAnimationFrame(() => { nu.style.opacity = 1; if (old) { old.style.opacity = 0; setTimeout(() => old.remove(), 700); } });
}
function setList(kind) {
  LIST = kind === 'feed' ? FEED : STORIES;
  $('.phone').classList.toggle('is-feed', kind === 'feed');
  feed.classList.toggle('is-stories', kind !== 'feed');
  feed.innerHTML = LIST.map((d, i) => `<button class="feed__item" data-i="${i}" aria-label="${d.name}"></button>`).join('');
  bars.innerHTML = LIST.map(() => '<i></i>').join('');
  $$('.feed__item', feed).forEach((b, i) => { b.prepend(makeImg(LIST[i], { w: 500 })); b.addEventListener('click', () => { showPhone(i); phoneAuto = false; }); });
  showPhone(0);
}
$$('.digital__tabs button').forEach((b) => b.addEventListener('click', () => { $$('.digital__tabs button').forEach((x) => x.setAttribute('aria-checked', String(x === b))); setList(b.dataset.t); phoneAuto = true; }));
setList('stories');
setInterval(() => { if (phoneAuto && !document.hidden) showPhone((phoneI + 1) % LIST.length); }, 3000);

// ── Lightbox ────────────────────────────────────────────
const lb = $('.lightbox');
let lbItems = [], lbI = 0, lenis = null;
function renderLb() {
  const m = lbItems[lbI], media = $('.lightbox__media', lb);
  media.innerHTML = '';
  const img = new Image(); img.alt = m.name; img.referrerPolicy = 'no-referrer';
  const srcs = [m.local, m.id && driveImg(m.id, 2400), m.id && driveThumb(m.id, 2000)].filter(Boolean);
  let k = 0; img.onerror = () => { if (++k < srcs.length) img.src = srcs[k]; };
  img.src = srcs[0]; media.appendChild(img);
  $('figcaption', lb).innerHTML = `${m.name}<small>${m.spec || ''}${m.id ? ` · <a href="${driveView(m.id)}" target="_blank" rel="noopener">abrir no Drive ↗</a>` : ''}</small>`;
  $('.lightbox__prev', lb).hidden = $('.lightbox__next', lb).hidden = lbItems.length < 2;
}
function openLightbox(items, i) { lbItems = items; lbI = i; lb.hidden = false; requestAnimationFrame(() => lb.classList.add('is-open')); renderLb(); lenis?.stop(); $('.lightbox__close', lb).focus(); }
function closeLb() { lb.classList.remove('is-open'); setTimeout(() => { lb.hidden = true; $('.lightbox__media', lb).innerHTML = ''; }, 400); lenis?.start(); }
const stepLb = (d) => { lbI = (lbI + d + lbItems.length) % lbItems.length; renderLb(); };
$('.lightbox__close', lb).addEventListener('click', closeLb);
$('.lightbox__prev', lb).addEventListener('click', () => stepLb(-1));
$('.lightbox__next', lb).addEventListener('click', () => stepLb(1));
lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('lightbox__media')) closeLb(); });
addEventListener('keydown', (e) => { if (lb.hidden) return; if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowRight') stepLb(1); if (e.key === 'ArrowLeft') stepLb(-1); });

// ── Galeria giratória de embalagens ─────────────────────
const PK = GALLERY.map((k) => MK[k]);
const carousel = (() => {
  const stage = $('.carousel__stage'), ring = $('.carousel__ring');
  const capH = $('.carousel__caption h3'), capP = $('.carousel__caption p');
  const N = PK.length, STEP = 360 / N;
  const items = PK.map((m) => {
    const f = document.createElement('figure');
    f.className = 'carousel__item'; f.dataset.cursor = 'Ver'; f.tabIndex = 0; f.setAttribute('role', 'button'); f.setAttribute('aria-label', `${m.name}: ampliar`);
    f.appendChild(makeImg(m, { w: 1200 }));
    f.insertAdjacentHTML('beforeend', `<figcaption>${m.name}</figcaption>`);
    ring.appendChild(f); return f;
  });
  let R = 0, angle = 0, target = null, vel = 0, scrollAdd = 0, dragging = false, moved = 0, front = -1, idleAt = 0, visible = true;
  const layout = () => {
    const w = items[0].offsetWidth || 300;
    R = Math.round((w * 1.12) / (2 * Math.tan(Math.PI / N)));
    items.forEach((f, i) => (f.style.transform = `rotateY(${i * STEP}deg) translateZ(${R}px)`));
  };
  const render = () => {
    const a = angle + scrollAdd;
    ring.style.transform = `translateZ(${-R}px) rotateY(${-a}deg)`;
    items.forEach((f, i) => {
      const d = (((i * STEP - a) % 360) + 540) % 360 - 180;
      const t = Math.cos((d * Math.PI) / 180);
      f.style.setProperty('--lit', ((t + 1) / 2).toFixed(3)); f.style.zIndex = Math.round((t + 1) * 50);
    });
    const k = ((Math.round(a / STEP) % N) + N) % N;
    if (k !== front) { front = k; items.forEach((f, i) => f.classList.toggle('is-front', i === k)); capH.textContent = PK[k].name; capP.textContent = PK[k].spec; }
  };
  const snap = (dir) => { target = (Math.round((angle + scrollAdd) / STEP) + dir) * STEP - scrollAdd; vel = 0; idleAt = performance.now(); };
  (function tick(now) {
    if (visible) {
      if (!dragging) {
        if (target !== null) { angle += (target - angle) * 0.08; if (Math.abs(target - angle) < 0.02) { angle = target; target = null; } }
        else if (Math.abs(vel) > 0.01) { angle += vel; vel *= 0.94; if (Math.abs(vel) < 0.05) snap(0); }
        else if (!reduced && now - idleAt > 2600) angle += 0.06;
      }
      render();
    }
    requestAnimationFrame(tick);
  })(0);
  let lx = 0, lt = 0;
  stage.addEventListener('pointerdown', (e) => { dragging = true; moved = 0; lx = e.clientX; lt = performance.now(); vel = 0; target = null; stage.setPointerCapture(e.pointerId); stage.classList.add('is-drag'); });
  stage.addEventListener('pointermove', (e) => { if (!dragging) return; const dx = e.clientX - lx, now = performance.now(); moved += Math.abs(dx); angle -= dx * 0.22; vel = (-dx * 0.22) / Math.max(1, (now - lt) / 16); lx = e.clientX; lt = now; });
  const open = (i) => { if (i === front) openLightbox(PK, i); else { target = i * STEP - scrollAdd + Math.round((angle + scrollAdd - i * STEP) / 360) * 360; idleAt = performance.now(); } };
  const up = (e) => {
    if (!dragging) return; dragging = false; idleAt = performance.now(); stage.classList.remove('is-drag');
    if (moved < 6) { const f = document.elementFromPoint(e.clientX, e.clientY)?.closest('.carousel__item'); if (f) open(items.indexOf(f)); }
    else if (Math.abs(vel) < 0.3) snap(0);
  };
  stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
  items.forEach((f, i) => f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(PK, i); } }));
  $$('.carousel__nav').forEach((b) => b.addEventListener('click', () => snap(+b.dataset.dir)));
  stage.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') snap(1); if (e.key === 'ArrowLeft') snap(-1); });
  new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: '200px' }).observe(stage);
  addEventListener('resize', layout);
  layout(); render();
  return { setScroll: (v) => (scrollAdd = v) };
})();

// ── Navegação e cursor ──────────────────────────────────
const nav = $('.nav');
$('.nav__menu').addEventListener('click', () => { const o = nav.classList.toggle('is-open'); $('.nav__menu').setAttribute('aria-expanded', String(o)); });
$$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
  const t = $(a.getAttribute('href')); if (!t) return;
  e.preventDefault(); nav.classList.remove('is-open');
  if (lenis) lenis.scrollTo(t, { duration: 1.6 }); else t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
}));
if (fine) {
  const cur = $('.cursor'), dot = $('.cursor__dot'), ring = $('.cursor__ring'), label = $('em', ring);
  const p = { x: innerWidth / 2, y: innerHeight / 2 }, r = { ...p };
  addEventListener('pointermove', (e) => {
    p.x = e.clientX; p.y = e.clientY;
    const t = e.target.closest?.('[data-cursor], a, button, input, .pilar__img, .contact__page');
    const lab = t?.dataset?.cursor;
    cur.classList.toggle('has-label', !!lab); cur.classList.toggle('is-hover', !!t && !lab);
    if (lab) label.textContent = lab;
  });
  (function loop() { r.x += (p.x - r.x) * 0.2; r.y += (p.y - r.y) * 0.2; dot.style.transform = `translate(${p.x}px,${p.y}px)`; ring.style.transform = `translate(${r.x}px,${r.y}px)`; requestAnimationFrame(loop); })();
}

// ── Abertura ────────────────────────────────────────────
const loader = $('.loader');
function intro() {
  document.body.classList.remove('is-loading');
  if (!hasGsap || reduced) { loader.remove(); $$('.reveal').forEach((e) => (e.style.opacity = 1)); return; }
  gsap.timeline()
    .fromTo($('.lg--o', loader), { y: -40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'bounce.out' }, 0.1)
    .fromTo($$('.lg--n, .lg--e, .lg--l', loader), { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'expo.out' }, 0.8)
    .fromTo($('.logo__sub', loader), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out' }, 1.1)
    .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut', onComplete: () => loader.remove() }, 2.1)
    .fromTo('.hero__light', { opacity: 0 }, { opacity: 1, duration: 1.6 }, 2.2)
    .fromTo('.hero__pattern path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.2, stagger: { each: 0.0015, from: 'center' }, ease: 'power2.out' }, 2.3)
    .fromTo($$('.hero__logo .lg'), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.08, ease: 'expo.out', onComplete: () => heroPend?.push(4) }, 2.5)
    .fromTo('.hero__logo .logo__sub', { y: 5, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'expo.out' }, 2.8)
    .fromTo('.hero__tag .split-char', { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.018, ease: 'expo.out' }, 3)
    .fromTo('.hp', { opacity: 0, y: 80, rotate: (i) => [-14, 12, 18, -16][i] }, { opacity: 1, y: 0, rotate: (i) => [-6, 5, 8, -7][i], duration: 1.6, stagger: 0.12, ease: 'expo.out' }, 2.6)
    .to('.reveal', { opacity: 1, duration: 1 }, 3.3)
    .fromTo('.nav', { yPercent: -100 }, { yPercent: 0, duration: 1, ease: 'expo.out' }, 3.3);
}

// O conceito: fio → enfeite → estrela → o “o” de Noël → Sucré
function conceitoTimeline() {
  const root = $('.clogo'), svg = $('svg', root);
  const NS = 'http://www.w3.org/2000/svg';
  // fio guia (de cima até o enfeite) e brilho da estrela no centro da bola
  const thread = document.createElementNS(NS, 'line');
  Object.entries({ x1: PIVOT[0], y1: -14, x2: PIVOT[0], y2: PIVOT[1] + 1, class: 'cthread', pathLength: 1 }).forEach(([k, v]) => thread.setAttribute(k, v));
  const spark = document.createElementNS(NS, 'path');
  spark.setAttribute('d', 'M70.3 28.6L72.2 35.6 77.8 37.4 72.2 39.2 70.3 46.2 68.4 39.2 62.8 37.4 68.4 35.6Z');
  spark.setAttribute('class', 'cspark');
  svg.prepend(thread); svg.append(spark);
  const orn = $('.lg--o', root), letters = $$('.lg--n, .lg--e, .lg--l', root), sub = $('.logo__sub', root);
  const caps = $$('.ccap'), steps = $$('.csteps li');
  const pend = pendulum(root);
  gsap.set(thread, { strokeDasharray: 1, strokeDashoffset: 1 });
  gsap.set(orn, { opacity: 0, y: -50 });
  gsap.set(spark, { scale: 0, rotate: -90, opacity: 0, svgOrigin: '70.3 37.4' });
  gsap.set(letters, { opacity: 0, x: (i) => [-30, 22, 40][i] });
  gsap.set(sub, { opacity: 0, y: 6 });
  const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: {
    trigger: '.conceito', start: 'top top', end: 'bottom bottom', scrub: 1,
    onUpdate: (s) => { const i = Math.min(4, Math.floor(s.progress * 5)); steps.forEach((li, k) => li.classList.toggle('is-on', k <= i)); pend?.push(s.getVelocity() * 0.0004); },
  } });
  const capAt = (i, at) => tl.to(caps, { opacity: (k) => (k === i ? 1 : 0), duration: 0.3 }, at);
  capAt(0, 0); tl.to(thread, { strokeDashoffset: 0, duration: 1 }, 0.1);
  capAt(1, 1.3); tl.to(orn, { opacity: 1, y: 0, duration: 1, ease: 'bounce.out' }, 1.3);
  capAt(2, 2.6); tl.to(spark, { scale: 1.5, rotate: 0, opacity: 1, duration: 0.6 }, 2.6).to(spark, { scale: 1, opacity: 0, duration: 0.6 }, 3.2);
  capAt(3, 3.9); tl.to(letters, { opacity: 1, x: 0, stagger: 0.15, duration: 1, ease: 'expo.out' }, 3.9).to(thread, { opacity: 0, duration: 0.6 }, 3.9);
  capAt(4, 5.2); tl.to(sub, { opacity: 1, y: 0, duration: 1 }, 5.2);
  tl.to({}, { duration: 0.6 });
}

function setupScroll() {
  if (!hasGsap) return;
  if (!reduced && window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.085 });
    lenis.on('scroll', ST.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  gsap.to('.progress span', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });
  let lastY = 0;
  ST.create({ start: 0, end: 'max', onUpdate: (s) => {
    const y = s.scroll();
    nav.classList.toggle('is-scrolled', y > 40);
    nav.classList.toggle('is-hidden', y > lastY && y > 400 && !nav.classList.contains('is-open'));
    if (Math.abs(y - lastY) > 2) { navPend?.push((y - lastY) * 0.01); fimPend?.push((y - lastY) * 0.006); }
    lastY = y;
  } });
  $$('.nav__links a').forEach((a) => { const sec = $(a.getAttribute('href')); if (sec) ST.create({ trigger: sec, start: 'top 50%', end: 'bottom 50%', onToggle: (s) => a.classList.toggle('is-active', s.isActive) }); });

  gsap.to('.hero__bg', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__content', { yPercent: -25, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  $$('.quote__media, .fim__media').forEach((m) => gsap.fromTo(m, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: m.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));

  $$('[data-split]').forEach((el) => { if (el.classList.contains('hero__tag')) return; gsap.fromTo($$('.split-char', el), { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.015, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } }); });
  $$('.h2').forEach((el) => gsap.fromTo(el, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));

  // manifesto: as palavras acendem com a rolagem
  gsap.fromTo('.ficha__big .w', { opacity: 0.15 }, { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: '.ficha__big', start: 'top 80%', end: 'bottom 45%', scrub: true } });
  $$('[data-count]').forEach((b) => { const o = { v: 0 }; gsap.to(o, { v: +b.dataset.count, duration: 1.6, ease: 'power2.out', onUpdate: () => (b.textContent = Math.round(o.v)), scrollTrigger: { trigger: b, start: 'top 90%' } }); });

  conceitoTimeline();

  gsap.fromTo('.pat__svg path', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, stagger: { each: 0.002, from: 'random' }, ease: 'power2.out', scrollTrigger: { trigger: '.pat', start: 'top 80%' } });

  // a tampa da caixa se abre e os macarons pulam
  gsap.fromTo('.mbox__lid', { rotateX: 0, opacity: 1 }, { rotateX: -110, opacity: 0, ease: 'power2.inOut', scrollTrigger: { trigger: '.palette', start: 'top 80%', end: 'top 50%', scrub: true } });
  gsap.fromTo('.macaron', { y: -40, scale: 0.6, opacity: 0 }, { y: 0, scale: 1, opacity: 1, stagger: 0.06, duration: 0.9, ease: 'back.out(2)', clearProps: 'transform', scrollTrigger: { trigger: '.palette', start: 'top 70%' } });

  // pilares: entram em leque
  gsap.fromTo('.pilar', { y: 120, opacity: 0, rotate: (i) => [-4, 0, 4][i] }, { y: 0, opacity: 1, rotate: 0, stagger: 0.14, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.pilares', start: 'top 80%' } });
  $$('.pilar__img .img').forEach((m) => gsap.fromTo(m, { yPercent: -8, scale: 1.15 }, { yPercent: 8, scale: 1.15, ease: 'none', scrollTrigger: { trigger: m.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
  gsap.fromTo('.ideia__quote p', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.ideia__quote', start: 'top 85%' } });
  gsap.fromTo('.mark', { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.marks', start: 'top 90%' } });

  // artes planas: caem na mesa
  ST.batch('.art', { start: 'top 92%', once: true, onEnter: (els) => gsap.fromTo(els, { y: 90, opacity: 0, rotate: () => gsap.utils.random(-6, 6) }, { y: 0, opacity: 1, rotate: 0, duration: 1.2, stagger: 0.07, ease: 'expo.out' }) });
  // comparador: a linha passa sozinha uma vez
  ST.create({ trigger: '.compare', start: 'top 70%', once: true, onEnter: () => { const o = { v: 85 }; gsap.to(o, { v: 50, duration: 1.6, ease: 'power3.inOut', keyframes: { v: [85, 15, 50] }, onUpdate: () => setCmp(o.v) }); } });
  // carinho: passos e arte
  gsap.fromTo('.carinho__steps li', { x: 60, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.15, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.carinho__steps', start: 'top 85%' } });
  gsap.fromTo('.carinho__media .img', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.carinho', start: 'top bottom', end: 'center center', scrub: true } });

  // folha de contato: rolagem vertical vira percurso horizontal
  const track = $('.contact__track');
  gsap.to(track, { x: () => -(track.scrollWidth - innerWidth + 40), ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top 20%', end: () => `+=${track.scrollWidth - innerWidth}`, scrub: 1, pin: '.ensaio', invalidateOnRefresh: true, anticipatePin: 1 } });

  // coleção: trilho com leve inclinação
  gsap.fromTo('.rail__item', { y: 80, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.rail', start: 'top 85%' } });

  // linha do tempo: fixa e percorre as datas
  const tl = $('.tl__track');
  gsap.to(tl, { x: () => -(tl.scrollWidth - $('.tl').clientWidth), ease: 'none', scrollTrigger: { trigger: '.processo', start: 'top top', end: () => `+=${tl.scrollWidth}`, scrub: 1, pin: '.processo__pin', invalidateOnRefresh: true, onUpdate: (s) => { $('.tl__line span').style.transform = `scaleX(${s.progress})`; $$('.tl__item').forEach((li, k, a) => li.classList.toggle('is-on', s.progress >= k / (a.length - 1) - 0.02)); } } });

  gsap.fromTo('.entrega__list li', { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.entrega__list', start: 'top 88%' } });


  gsap.fromTo('.carousel__ring-wrap', { rotateX: 28, scale: 0.7, opacity: 0 }, { rotateX: 0, scale: 1, opacity: 1, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.carousel__stage', start: 'top 85%' } });
  ST.create({ trigger: '.carousel', start: 'top bottom', end: 'bottom top', scrub: true, onUpdate: (s) => carousel.setScroll(s.progress * 120) });

  gsap.fromTo('.phone', { y: 120, rotate: -6, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.digital__wrap', start: 'top 80%' } });
  gsap.fromTo('.feed__item', { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.feed', start: 'top 85%' } });

  gsap.fromTo('.fim__logo .lg', { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.fim', start: 'top 60%' } });
  gsap.fromTo('.cm-word', { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.4, stagger: 0.15, ease: 'expo.out', scrollTrigger: { trigger: '.credito__mark', start: 'top 85%' } });
  gsap.fromTo('.cm-ast', { rotate: -180, scale: 0 }, { rotate: 0, scale: 1, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.credito__mark', start: 'top 85%' } });
  gsap.fromTo('.credito__list li', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.credito__list', start: 'top 92%' } });
  addEventListener('load', () => ST.refresh());
}

setupScroll();
const go = () => (document.fonts?.ready || Promise.resolve()).then(intro);
if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });

// imagens que mudam a altura do layout: recalcula as posições da rolagem quando carregam
if (hasGsap) {
  let t; const re = () => { clearTimeout(t); t = setTimeout(() => ST.refresh(), 250); };
  $$('.arts img, .contact img, .marks img, .carinho__art img').forEach((im) => { if (!im.complete) im.addEventListener('load', re, { once: true }); });
  document.fonts?.ready.then(re);
}
