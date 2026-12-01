import { logoSVG } from './logo.js';
import { C, PALETTE, PILLARS, SHAPES, MK, CROPS, MOCKUPS, FOUNDERS, driveImg, driveThumb, driveView } from './data.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const gsap = window.gsap, ST = window.ScrollTrigger;
const hasGsap = !!(gsap && ST);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
if (hasGsap) gsap.registerPlugin(ST);
document.documentElement.classList.toggle('js', hasGsap);

$$('[data-logo]').forEach((el) => (el.innerHTML = logoSVG({ fill: C.white })));

// ── Imagens: cópia local → Drive → miniatura do Drive → marcador com a marca ──
function makeImg(m, { w = 1800 } = {}) {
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
    wrap.insertAdjacentHTML('beforeend', `<div class="img-fallback">${logoSVG({ fill: C.white })}<span>${m.name || ''}</span></div>`);
  };
  img.src = srcs[0];
  wrap.appendChild(img);
  return wrap;
}
$$('[data-mk]').forEach((el) => el.appendChild(makeImg(MK[el.dataset.mk])));

// ── Split de texto ──────────────────────────────────────
function splitChars(el) {
  el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
  const parts = el.innerHTML.split(/<br\s*\/?>/i);
  el.innerHTML = '';
  parts.forEach((html) => {
    const line = document.createElement('span');
    line.className = 'split-line'; line.setAttribute('aria-hidden', 'true');
    const tmp = document.createElement('div'); tmp.innerHTML = html.trim();
    tmp.childNodes.forEach((n) => {
      if (n.nodeName === 'EM') { const w = document.createElement('span'); w.className = 'split-char grad-word'; w.textContent = n.textContent; line.appendChild(w); return; }
      n.textContent.split(/(\s+)/).forEach((word) => {
        if (!word) return;
        if (/^\s+$/.test(word)) return line.appendChild(document.createTextNode(' '));
        const w = document.createElement('span'); w.style.display = 'inline-block'; w.style.whiteSpace = 'nowrap';
        [...word].forEach((ch) => { const c = document.createElement('span'); c.className = 'split-char'; c.textContent = ch; w.appendChild(c); });
        line.appendChild(w);
      });
    });
    el.appendChild(line);
  });
}
$$('[data-split]').forEach(splitChars);

// ── Grade de pattern (abertura e laboratório) ───────────
const ORDER = ['star', 'tri', 'frame']; // energia (centelha) · profundidade (triângulo para baixo) · memórias (polaroid)
function patternGrid(svg, { cols, rows, cell, order = (r, c) => ORDER[(r + c) % 3] }) {
  svg.setAttribute('viewBox', `0 0 ${cols * cell} ${rows * cell}`);
  let html = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const k = order(r, c);
    html += `<g class="c" data-k="${k}" transform="translate(${c * cell} ${r * cell})"><rect width="${cell}" height="${cell}" pathLength="1" stroke-dasharray="1"/>` +
      `<g class="s" style="transform-origin:${cell / 2}px ${cell / 2}px"><g transform="scale(${cell / 100})"><path d="${SHAPES[k]}" pathLength="1" stroke-dasharray="1"/></g></g></g>`;
  }
  svg.innerHTML = html;
  return { cells: $$('.c', svg), cols, rows, cell };
}
function cellAt(svg, grid, e) {
  // o SVG usa "slice": converte a posição do mouse para o viewBox
  const r = svg.getBoundingClientRect(), vw = grid.cols * grid.cell, vh = grid.rows * grid.cell;
  const k = svg.getAttribute('preserveAspectRatio')?.includes('slice') ? Math.max(r.width / vw, r.height / vh) : Math.min(r.width / vw, r.height / vh);
  const x = (e.clientX - r.left - (r.width - vw * k) / 2) / k, y = (e.clientY - r.top - (r.height - vh * k) / 2) / k;
  const c = Math.floor(x / grid.cell), row = Math.floor(y / grid.cell);
  return c >= 0 && c < grid.cols && row >= 0 && row < grid.rows ? grid.cells[row * grid.cols + c] : null;
}
const light = (g, ms = 700) => { if (!g) return; g.classList.add('on'); clearTimeout(g._t); g._t = setTimeout(() => g.classList.remove('on'), ms); };

// abertura
const hero = $('.hero'), heroSvg = $('.hero__pattern');
let heroGrid;
function buildHero() {
  const w = hero.clientWidth, h = hero.clientHeight, cell = Math.max(90, Math.min(170, w / 9));
  heroGrid = patternGrid(heroSvg, { cols: Math.ceil(w / cell), rows: Math.ceil(h / cell), cell });
}
buildHero();
let rT; addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(buildHero, 200); });
hero.addEventListener('pointermove', (e) => light(cellAt(heroSvg, heroGrid, e)));
setInterval(() => { if (!reduced) light(heroGrid.cells[Math.floor(Math.random() * heroGrid.cells.length)], 1400); }, 420);

// ── Fundadoras ──────────────────────────────────────────
$('.founders__grid').innerHTML = FOUNDERS.map((f) => `
  <article class="founder" style="--c:${f.color}">
    <div class="founder__ph">${logoSVG({ fill: C.white, shards: false })}<small>Foto de ${f.name}</small></div>
    <span class="founder__syl" style="color:${f.color}">${f.syl}</span>
    <div class="founder__info"><h3>${f.name}</h3><p>${f.role} · VÍDERA</p></div>
  </article>`).join('');
$$('.founder').forEach((el, i) => {
  const probe = new Image();
  probe.onload = () => $('.founder__ph', el).replaceWith(makeImg({ local: FOUNDERS[i].photo, name: FOUNDERS[i].name }));
  probe.src = FOUNDERS[i].photo;
});

// ── Versões da logo ─────────────────────────────────────
const stage = $('.logo-stage'), stageLogo = $('.logo-stage__logo');
const VERS = { principal: [C.white, true], 'preto-principal': [C.carvao, true], branca: [C.white, false], preto: [C.carvao, false] };
function setVersion(v) {
  stage.dataset.v = v;
  stageLogo.innerHTML = logoSVG({ fill: VERS[v][0], shards: VERS[v][1] });
  $$('.versions button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.v === v)));
  if (hasGsap) gsap.fromTo($$('.l', stageLogo), { yPercent: 50, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.05, ease: 'expo.out' });
}
setVersion('principal');
$('.versions').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setVersion(b.dataset.v); });
const OUT = [[-120, -30], [-90, -60], [140, 40], [40, 120]];
stage.addEventListener('pointermove', (e) => {
  const r = stage.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  stageLogo.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`;
  $$('.shard', stageLogo).forEach((s, i) => (s.style.transform = `translate(${OUT[i][0]}px, ${OUT[i][1]}px)`));
});
stage.addEventListener('pointerleave', () => { stageLogo.style.transform = ''; $$('.shard', stageLogo).forEach((s) => (s.style.transform = '')); });

// ── Elementos visuais: uma forma para cada valor ────────
$('.values').innerHTML = PILLARS.map((p, i) => `
  <article class="value" tabindex="0" data-k="${p.shape}">
    <div class="value__inner">
      <div class="value__face value__front">
        <svg class="value__shape" viewBox="-4 -4 108 108" aria-hidden="true">
          <defs><linearGradient id="vg${i}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="${C.motion}"/><stop offset="1" stop-color="${C.pulse}"/></linearGradient></defs>
          ${p.shape === 'frame' ? `<rect class="polaroid" x="0" y="0" width="100" height="100" rx="2" stroke="url(#vg${i})"/>` : ''}
          <path d="${SHAPES[p.shape]}" stroke="url(#vg${i})"/>
        </svg>
        <span class="value__n">Valor 0${i + 1}</span>
        <h3>${p.name}</h3>
        <p class="value__form">${p.form} · <b>${p.meaning}</b></p>
        <p>“${p.quote}”</p>
      </div>
      <div class="value__face value__back">
        <span class="value__n">${p.name} · guerra contra</span>
        <ul>${p.war.map((w) => `<li>${w}</li>`).join('')}</ul>
      </div>
    </div>
  </article>`).join('');
$$('.value').forEach((v) => {
  const flip = () => v.classList.toggle('is-flipped');
  v.addEventListener('click', flip);
  v.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
  v.addEventListener('pointerenter', () => labFilter(v.dataset.k, false));
  v.addEventListener('pointerleave', () => labFilter(labState.filter, false));
});

// laboratório do pattern
const labSvg = $('.lab__grid');
const labState = { filter: 'all' };
let labGrid = patternGrid(labSvg, { cols: 12, rows: 5, cell: 100 });
function labFilter(k, save = true) {
  if (save) { labState.filter = k; $$('.lab [data-f]').forEach((b) => b.classList.toggle('is-on', b.dataset.f === k)); }
  labGrid.cells.forEach((c) => { c.classList.toggle('hl', k !== 'all' && c.dataset.k === k); c.classList.toggle('dim', k !== 'all' && c.dataset.k !== k); });
}
$$('.lab [data-f]').forEach((b) => b.addEventListener('click', () => labFilter(b.dataset.f)));
$$('.lab [data-c]').forEach((b) => b.addEventListener('click', () => {
  labSvg.dataset.color = b.dataset.c;
  $$('.lab [data-c]').forEach((x) => x.classList.toggle('is-on', x === b));
}));
function morphCell(c, k) {
  const path = $('path', c), s = $('.s', c);
  c.dataset.k = k;
  if (!hasGsap) { path.setAttribute('d', SHAPES[k]); return; }
  gsap.timeline().to(s, { scale: 0, rotate: 90, transformOrigin: '50% 50%', duration: 0.22, ease: 'power2.in', onComplete: () => path.setAttribute('d', SHAPES[k]) })
    .to(s, { scale: 1, rotate: 0, duration: 0.5, ease: 'back.out(2)' });
}
labSvg.addEventListener('pointermove', (e) => {
  const c = cellAt(labSvg, labGrid, e);
  if (!c || c === labSvg._last) return;
  labSvg._last = c;
  light(c, 900);
  morphCell(c, ORDER[(ORDER.indexOf(c.dataset.k) + 1) % 3]);
  labFilter(labState.filter, false);
});
$('.lab__shuffle').addEventListener('click', () => {
  labGrid.cells.forEach((c, i) => setTimeout(() => morphCell(c, ORDER[Math.floor(Math.random() * 3)]), i * 12));
  setTimeout(() => labFilter(labState.filter, false), labGrid.cells.length * 12 + 300);
});

// ── Tipografia: testador da fonte variável ──────────────
const tt = $('.tester__text');
const bindRange = (id, apply, fmt) => {
  const r = $(id), out = r.nextElementSibling;
  const set = () => { apply(r.value); out.textContent = fmt(r.value); };
  r.addEventListener('input', set); set();
};
bindRange('#t-weight', (v) => (tt.style.fontWeight = v), (v) => v);
bindRange('#t-width', (v) => (tt.style.fontStretch = `${v}%`), (v) => `${v}%`);
bindRange('#t-size', (v) => (tt.style.fontSize = `clamp(24px, ${v / 14.4}vw, ${v}px)`), (v) => v);
$('.glyphs').innerHTML = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((c) => `<span>${c}</span>`).join('');

// ── Cores ───────────────────────────────────────────────
const toast = $('.toast');
let toastT;
function copy(text) {
  navigator.clipboard?.writeText(text).catch(() => {});
  toast.textContent = `${text} copiado`;
  toast.classList.add('is-on');
  clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('is-on'), 1800);
}
const LIGHT = ['#FDE5BF', '#F7F4EF', '#FD8B20', '#F89C25', '#A094F6'];
$('.stripes').innerHTML = PALETTE.map((c) => `<button class="stripe ${LIGHT.includes(c.hex) ? 'stripe--dark' : ''}" style="background:${c.hex}" data-hex="${c.hex}" aria-label="${c.name} ${c.hex} — copiar"><b>${c.name}</b><span>${c.hex}<br>${c.rgb}</span></button>`).join('');
$('.stripes').addEventListener('click', (e) => { const b = e.target.closest('.stripe'); if (b) copy(b.dataset.hex); });
$$('.copy').forEach((b) => b.addEventListener('click', () => copy(b.dataset.copy)));
const STOPS = [[0, C.motion], [0.18, C.everyday], [0.7, C.horizon], [1, C.pulse]];
const hex2rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
function mixAt(t) {
  let a = STOPS[0], b = STOPS[3];
  for (let i = 0; i < 3; i++) if (t >= STOPS[i][0] && t <= STOPS[i + 1][0]) { a = STOPS[i]; b = STOPS[i + 1]; break; }
  const k = (t - a[0]) / (b[0] - a[0] || 1), A = hex2rgb(a[1]), B = hex2rgb(b[1]);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('').toUpperCase();
}
const bar = $('.mixer__bar'), knob = $('.mixer__knob'), hexBtn = $('.mixer__hex');
function setMix(t) {
  t = Math.max(0, Math.min(1, t));
  const h = mixAt(t);
  knob.style.left = `${t * 100}%`; knob.style.setProperty('--mix', h);
  knob.setAttribute('aria-valuenow', Math.round(t * 100));
  hexBtn.textContent = h; hexBtn.style.color = h;
  return t;
}
let mixT = setMix(0.5), dragging = false;
const fromEvent = (e) => { const r = bar.getBoundingClientRect(); return (e.clientX - r.left) / r.width; };
bar.addEventListener('pointerdown', (e) => { dragging = true; bar.setPointerCapture(e.pointerId); mixT = setMix(fromEvent(e)); });
bar.addEventListener('pointermove', (e) => { if (dragging) mixT = setMix(fromEvent(e)); });
bar.addEventListener('pointerup', () => (dragging = false));
knob.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') mixT = setMix(mixT - 0.05); if (e.key === 'ArrowRight') mixT = setMix(mixT + 0.05); });
hexBtn.addEventListener('click', () => copy(hexBtn.textContent));

// ── Mockups: galeria giratória + lightbox ───────────────
const ALL = [...MOCKUPS, CROPS.agenda, CROPS.cartao, CROPS.camisa];
const carousel = (() => {
  const stage = $('.carousel__stage'), ring = $('.carousel__ring');
  const capH = $('.carousel__caption h3'), capP = $('.carousel__caption p');
  const N = ALL.length, STEP = 360 / N;
  const items = ALL.map((m, i) => {
    const f = document.createElement('figure');
    f.className = 'carousel__item'; f.dataset.cursor = 'Ver';
    f.tabIndex = 0; f.setAttribute('role', 'button'); f.setAttribute('aria-label', `${m.name}: ampliar`);
    f.appendChild(makeImg(m, { w: 1400 }));
    f.insertAdjacentHTML('beforeend', `<figcaption>${m.name}</figcaption>`);
    ring.appendChild(f);
    return f;
  });
  let R = 0, angle = 0, target = 0, vel = 0, scrollAdd = 0, dragging = false, moved = 0, front = -1, idleAt = 0, visible = true;
  const layout = () => {
    const w = items[0].offsetWidth || 300;
    R = Math.round((w * 1.12) / (2 * Math.tan(Math.PI / N)));
    items.forEach((f, i) => (f.style.transform = `rotateY(${i * STEP}deg) translateZ(${R}px)`));
    ring.style.setProperty('--r', `${R}px`);
  };
  const render = () => {
    const a = angle + scrollAdd;
    ring.style.transform = `translateZ(${-R}px) rotateY(${-a}deg)`;
    items.forEach((f, i) => {
      let d = ((i * STEP - a) % 360 + 540) % 360 - 180; // −180…180, 0 = de frente
      const t = Math.cos((d * Math.PI) / 180);           // 1 frente, −1 fundo
      f.style.setProperty('--lit', ((t + 1) / 2).toFixed(3));
      f.style.zIndex = Math.round((t + 1) * 50);
    });
    const k = ((Math.round(a / STEP) % N) + N) % N;
    if (k !== front) {
      front = k;
      items.forEach((f, i) => f.classList.toggle('is-front', i === k));
      capH.textContent = ALL[k].name; capP.textContent = ALL[k].spec;
    }
  };
  const snap = (dir) => { target = (Math.round((angle + scrollAdd) / STEP) + dir) * STEP - scrollAdd; vel = 0; idleAt = performance.now(); };
  const tick = (now) => {
    if (visible) {
      if (!dragging) {
        if (target !== null) { angle += (target - angle) * 0.08; if (Math.abs(target - angle) < 0.02) { angle = target; target = null; } }
        else if (Math.abs(vel) > 0.01) { angle += vel; vel *= 0.94; if (Math.abs(vel) < 0.05) snap(0); }
        else if (!reduced && now - idleAt > 2600) angle += 0.06;
      }
      render();
    }
    requestAnimationFrame(tick);
  };
  target = null;
  // arrastar com inércia
  let lastX = 0, lastT = 0;
  stage.addEventListener('pointerdown', (e) => { dragging = true; moved = 0; lastX = e.clientX; lastT = performance.now(); vel = 0; target = null; stage.setPointerCapture(e.pointerId); stage.classList.add('is-drag'); });
  stage.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX, now = performance.now();
    moved += Math.abs(dx); angle -= dx * 0.22; vel = (-dx * 0.22) / Math.max(1, (now - lastT) / 16);
    lastX = e.clientX; lastT = now;
  });
  const up = (e) => {
    if (!dragging) return;
    dragging = false; idleAt = performance.now(); stage.classList.remove('is-drag');
    if (moved < 6) { const f = document.elementFromPoint(e.clientX, e.clientY)?.closest('.carousel__item'); if (f) open(items.indexOf(f)); }
    else if (Math.abs(vel) < 0.3) snap(0);
  };
  stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
  const open = (i) => { if (i === front) openLightbox(ALL, i); else { target = i * STEP - scrollAdd + Math.round((angle + scrollAdd - i * STEP) / 360) * 360; idleAt = performance.now(); } };
  items.forEach((f, i) => f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(ALL, i); } }));
  $$('.carousel__nav').forEach((b) => b.addEventListener('click', () => snap(+b.dataset.dir)));
  stage.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') snap(1); if (e.key === 'ArrowLeft') snap(-1); });
  new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: '200px' }).observe(stage);
  addEventListener('resize', layout);
  layout(); render(); requestAnimationFrame(tick);
  return { setScroll: (v) => (scrollAdd = v) };
})();
const lb = $('.lightbox');
let lbItems = [], lbI = 0, lenis = null;
function renderLb() {
  const m = lbItems[lbI], media = $('.lightbox__media', lb);
  media.innerHTML = '';
  const img = new Image(); img.alt = m.name; img.referrerPolicy = 'no-referrer';
  const srcs = [m.local, driveImg(m.id, 2400), driveThumb(m.id, 2000)].filter(Boolean);
  let k = 0; img.onerror = () => { if (++k < srcs.length) img.src = srcs[k]; };
  img.src = srcs[0];
  media.appendChild(img);
  $('figcaption', lb).innerHTML = `${m.name}<small>${m.spec}</small><a href="${driveView(m.id)}" target="_blank" rel="noopener">Abrir original no Drive ↗</a>`;
}
function openLightbox(items, i) { lbItems = items; lbI = i; lb.hidden = false; requestAnimationFrame(() => lb.classList.add('is-open')); renderLb(); lenis?.stop(); $('.lightbox__close', lb).focus(); }
function closeLb() { lb.classList.remove('is-open'); setTimeout(() => { lb.hidden = true; $('.lightbox__media', lb).innerHTML = ''; }, 400); lenis?.start(); }
const stepLb = (d) => { lbI = (lbI + d + lbItems.length) % lbItems.length; renderLb(); };
$('.lightbox__close', lb).addEventListener('click', closeLb);
$('.lightbox__prev', lb).addEventListener('click', () => stepLb(-1));
$('.lightbox__next', lb).addEventListener('click', () => stepLb(1));
lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('lightbox__fig')) closeLb(); });
addEventListener('keydown', (e) => { if (lb.hidden) return; if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowRight') stepLb(1); if (e.key === 'ArrowLeft') stepLb(-1); });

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
    const t = e.target.closest?.('[data-cursor], a, button, .value, [role="slider"], input');
    const lab = t?.dataset?.cursor || e.target.closest?.('canvas')?.dataset.cursor;
    cur.classList.toggle('has-label', !!lab);
    cur.classList.toggle('is-hover', !!t && !lab);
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
    .fromTo($$('.loader .l'), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.07, ease: 'expo.out' })
    .fromTo($$('.loader .shard'), { x: -260 }, { x: 0, duration: 0.8, stagger: 0.08, ease: 'expo.out' }, 0.5)
    .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut', onComplete: () => loader.remove() }, 1.6)
    .fromTo('.hero__grad', { opacity: 0, scale: 1.3 }, { opacity: 1, scale: 1, duration: 2.2, ease: 'expo.out' }, 1.7)
    .fromTo('.hero__pattern rect, .hero__pattern path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.4, stagger: { each: 0.004, from: 'center' }, ease: 'power2.out' }, 1.9)
    .fromTo($$('.hero__logo .l'), { yPercent: 80, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.07, ease: 'expo.out' }, 2.1)
    .fromTo($$('.hero__logo .shard'), { x: -300 }, { x: 0, duration: 1, stagger: 0.08, ease: 'expo.out' }, 2.5)
    .fromTo('.hero__tag .split-char', { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.02, ease: 'expo.out' }, 2.6)
    .to('.reveal', { opacity: 1, duration: 1 }, 3)
    .fromTo('.nav', { yPercent: -100 }, { yPercent: 0, duration: 1, ease: 'expo.out' }, 3);
}

// A história monta a logo: letras → VÍ e RA → de uma pra outra e de volta → recortes → Movimento. Ação.
function conceitoTimeline() {
  const root = $('.clogo');
  const L = (id) => $(`.l[data-l="${id}"] path`, root);
  const letters = $$('.l', root), shards = $$('.shard', root);
  const caps = $$('.ccap'), steps = $$('.csteps li');
  const arc1 = $('.arc--1'), arc2 = $('.arc--2'), orb = $('.orb');
  const len1 = arc1.getTotalLength(), len2 = arc2.getTotalLength();
  gsap.set(arc1, { strokeDasharray: len1, strokeDashoffset: len1 });
  gsap.set(arc2, { strokeDasharray: len2, strokeDashoffset: len2 });
  gsap.set(orb, { opacity: 0 });
  const SH_FROM = [[-500, 0], [-500, 0], [500, 0], [0, 400]];
  gsap.set(shards, { x: (i) => SH_FROM[i][0], y: (i) => SH_FROM[i][1], opacity: 0 });
  const along = (path, len) => function () { const p = path.getPointAtLength(this.targets()[0].p * len); orb.setAttribute('cx', p.x); orb.setAttribute('cy', p.y); };
  const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: {
    trigger: '.conceito', start: 'top top', end: 'bottom bottom', scrub: 1,
    onUpdate: (s) => { const i = Math.min(5, Math.floor(s.progress * 6)); steps.forEach((li, k) => li.classList.toggle('is-on', k <= i)); },
  } });
  const cap = (i, at) => tl.to(caps, { opacity: (k) => (k === i ? 1 : 0), duration: 0.35 }, at);
  tl.fromTo('.cguides .gl', { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0)
    .fromTo(letters, { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.12, duration: 0.7 }, 0);
  cap(0, 0.2);
  tl.to([L('v'), L('i')], { fill: C.motion, duration: 0.6 }, 1.4)
    .to([L('r'), L('a')], { fill: C.lavender, duration: 0.6 }, 1.4)
    .to([L('d'), L('e')], { opacity: 0.2, duration: 0.6 }, 1.4)
    .fromTo('.ctag', { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.15, duration: 0.5 }, 1.6);
  cap(1, 1.5);
  tl.to(orb, { opacity: 1, duration: 0.2 }, 2.8)
    .to(arc1, { strokeDashoffset: 0, duration: 1.2, ease: 'none' }, 2.8)
    .fromTo({ p: 0 }, { p: 0 }, { p: 1, duration: 1.2, ease: 'none', onUpdate: along(arc1, len1) }, 2.8);
  cap(2, 2.8);
  tl.to(arc2, { strokeDashoffset: 0, duration: 1.2, ease: 'none' }, 4.3)
    .fromTo({ p: 0 }, { p: 0 }, { p: 1, duration: 1.2, ease: 'none', onUpdate: along(arc2, len2) }, 4.3);
  cap(3, 4.3);
  tl.to([orb, arc1, arc2, '.ctag'], { opacity: 0, duration: 0.5 }, 5.8)
    .to($$('.l path', root), { fill: C.white, opacity: 1, duration: 0.6 }, 5.8)
    .to(shards, { x: 0, y: 0, opacity: 1, stagger: 0.18, duration: 0.8, ease: 'expo.out' }, 6.1);
  cap(4, 5.9);
  tl.to('.cguides .gl', { opacity: 0, duration: 0.5 }, 7.3)
    .fromTo(root, { scale: 1 }, { scale: 1.08, duration: 0.8 }, 7.3);
  cap(5, 7.4);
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
    lastY = y;
  } });
  $$('.nav__links a').forEach((a) => { const sec = $(a.getAttribute('href')); if (sec) ST.create({ trigger: sec, start: 'top 50%', end: 'bottom 50%', onToggle: (s) => a.classList.toggle('is-active', s.isActive) }); });

  gsap.to('.hero__bg', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__content', { yPercent: -30, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  $$('.quote__media, .fim__media').forEach((m) => gsap.fromTo(m, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: m.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));

  $$('[data-split]').forEach((el) => {
    if (el.classList.contains('hero__tag')) return;
    gsap.fromTo($$('.split-char', el), { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.012, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  $$('.h2').forEach((el) => gsap.fromTo(el, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));

  // origem: "Videre" entra em foco (ser visto)
  gsap.fromTo('.focus-word', { filter: 'blur(22px)', opacity: 0.2, scale: 1.15 }, { filter: 'blur(0px)', opacity: 1, scale: 1, ease: 'none', scrollTrigger: { trigger: '.origem', start: 'top 85%', end: 'center 55%', scrub: true } });
  gsap.fromTo('.meanings li, .morph > *', { x: -40, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.12, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: '.meanings', start: 'top 85%' } });
  gsap.fromTo('.founder', { y: 120, opacity: 0, rotate: (i) => (i ? 4 : -4) }, { y: 0, opacity: 1, rotate: 0, duration: 1.4, stagger: 0.15, ease: 'expo.out', scrollTrigger: { trigger: '.founders__grid', start: 'top 80%' } });

  conceitoTimeline();

  gsap.fromTo('.logo-stage', { clipPath: 'inset(10% 10% 10% 10% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.logo-stage', start: 'top 85%' } });
  $$('.value__shape path, .value__shape .polaroid').forEach((p) => {
    p.setAttribute('pathLength', '1');
    gsap.fromTo(p, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut', scrollTrigger: { trigger: p, start: 'top 88%' } });
  });
  gsap.fromTo('.value', { y: 80, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.values', start: 'top 85%' } });
  gsap.fromTo('.lab__grid rect, .lab__grid path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, stagger: { each: 0.008, from: 'random' }, ease: 'power2.out', scrollTrigger: { trigger: '.lab__grid', start: 'top 85%' } });
  gsap.fromTo('.glyphs span', { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: { each: 0.02, from: 'random' }, duration: 0.8, ease: 'expo.out', scrollTrigger: { trigger: '.glyphs', start: 'top 90%' } });
  gsap.fromTo('.mixer__knob', { left: '0%' }, { left: '50%', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.mixer', start: 'top 90%' } });
  gsap.fromTo('.stripe', { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: '.stripes', start: 'top 90%' } });
  gsap.fromTo('.chips span', { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.8, ease: 'expo.out', scrollTrigger: { trigger: '.chips', start: 'top 95%' } });
  // galeria: entra inclinada e o scroll dá um giro extra
  gsap.fromTo('.carousel__ring-wrap', { rotateX: 28, scale: 0.7, opacity: 0 }, { rotateX: 0, scale: 1, opacity: 1, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.carousel__stage', start: 'top 85%' } });
  ST.create({ trigger: '.carousel', start: 'top bottom', end: 'bottom top', scrub: true, onUpdate: (s) => carousel.setScroll(s.progress * 120) });
  gsap.fromTo('.cm-word', { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.4, stagger: 0.15, ease: 'expo.out', scrollTrigger: { trigger: '.credito__mark', start: 'top 85%' } });
  gsap.fromTo('.cm-ast', { rotate: -180, scale: 0 }, { rotate: 0, scale: 1, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.credito__mark', start: 'top 85%' } });
  gsap.fromTo('.credito__list li', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.credito__list', start: 'top 92%' } });
  addEventListener('load', () => ST.refresh());
}

setupScroll();
intro();
