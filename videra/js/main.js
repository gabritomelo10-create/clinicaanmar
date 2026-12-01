import { logoSVG } from './logo.js';
import { C, PALETTE, PILLARS, SHAPES, MOCKUPS, driveImg, driveThumb, driveView } from './data.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const gsap = window.gsap, ST = window.ScrollTrigger;
const hasGsap = !!(gsap && ST);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
if (hasGsap) gsap.registerPlugin(ST);
document.documentElement.classList.toggle('js', hasGsap);

// ── Logos ───────────────────────────────────────────────
$$('[data-logo]').forEach((el) => (el.innerHTML = logoSVG({ fill: C.white })));

// ── Imagens (cópia local → Drive → miniatura do Drive → marcador) ──
function makeImg(m, w = 1600) {
  const wrap = document.createElement('div');
  wrap.className = 'img is-loading';
  const img = new Image();
  img.alt = m.name; img.decoding = 'async'; img.loading = 'lazy'; img.referrerPolicy = 'no-referrer';
  const srcs = [m.local, driveImg(m.id, w), driveThumb(m.id, w)].filter(Boolean);
  let k = 0;
  img.onload = () => { wrap.classList.remove('is-loading'); img.classList.add('is-loaded'); };
  img.onerror = () => {
    k++;
    if (k < srcs.length) { img.src = srcs[k]; return; }
    wrap.classList.remove('is-loading'); img.remove();
    wrap.insertAdjacentHTML('beforeend', `<div class="img-fallback">${logoSVG({ fill: C.white })}<span>${m.name}</span></div>`);
  };
  img.src = srcs[0];
  wrap.appendChild(img);
  return wrap;
}

// ── Split de texto ──────────────────────────────────────
function splitChars(el) {
  const label = el.textContent.replace(/\s+/g, ' ').trim();
  const parts = el.innerHTML.split(/<br\s*\/?>/i);
  el.innerHTML = '';
  el.setAttribute('aria-label', label);
  parts.forEach((html) => {
    const line = document.createElement('span');
    line.className = 'split-line'; line.setAttribute('aria-hidden', 'true');
    const tmp = document.createElement('div'); tmp.innerHTML = html.trim();
    const walk = (node, parent) => node.childNodes.forEach((n) => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach((word) => {
          if (!word) return;
          if (/^\s+$/.test(word)) return parent.appendChild(document.createTextNode(' '));
          const w = document.createElement('span'); w.style.display = 'inline-block'; w.style.whiteSpace = 'nowrap';
          [...word].forEach((ch) => { const c = document.createElement('span'); c.className = 'split-char'; c.textContent = ch; w.appendChild(c); });
          parent.appendChild(w);
        });
      } else if (n.nodeName === 'EM') {
        // palavra em itálico com degradê: anima como um bloco para o degradê não se repetir por letra
        const w = document.createElement('em'); w.className = 'split-char grad-word'; w.textContent = n.textContent; parent.appendChild(w);
      } else if (n.nodeType === 1) { const cl = n.cloneNode(false); parent.appendChild(cl); walk(n, cl); }
    });
    walk(tmp, line);
    el.appendChild(line);
  });
}
$$('[data-split]').forEach(splitChars);
$$('[data-words]').forEach((el) => {
  const t = el.textContent.trim();
  el.setAttribute('aria-label', t);
  el.innerHTML = t.split(/\s+/).map((w) => `<span class="w" aria-hidden="true">${w}</span>`).join(' ');
});

// ── Pilares (card que vira: frente = citação, verso = guerra) ──
const shapeSVG = (key, id) => `<svg viewBox="-2 -2 104 104" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="${C.motion}"/><stop offset=".6" stop-color="${C.horizon}"/><stop offset="1" stop-color="${C.pulse}"/></linearGradient></defs><path d="${SHAPES[key]}" stroke="url(#${id})"/></svg>`;
$('.pillars').innerHTML = PILLARS.map((p, i) => `
  <article class="pillar" tabindex="0" aria-label="${p.name}">
    <div class="pillar__face pillar__front">
      <span class="pillar__n">0${i + 1} · Pilar</span>
      ${shapeSVG(p.shape, `pg${i}`)}
      <div><h3>${p.name}</h3><p class="pillar__q">“${p.quote}”</p></div>
    </div>
    <div class="pillar__face pillar__back">
      <h4>${p.name}</h4>
      <div><p class="war">Guerra contra:</p><ul>${p.war.map((w) => `<li>${w}</li>`).join('')}</ul></div>
    </div>
  </article>`).join('');
$$('.pillar').forEach((p) => {
  p.addEventListener('click', () => p.classList.toggle('is-flipped'));
  p.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); p.classList.toggle('is-flipped'); } });
});
$$('.legend path').forEach((p, i) => p.setAttribute('d', SHAPES[['star', 'tri', 'frame'][i]]));

// ── Logo interativa ─────────────────────────────────────
const stage = $('.logo-stage'), stageLogo = $('.logo-stage__logo');
const VERS = {
  principal: { fill: C.white, shards: true },
  'preto-principal': { fill: C.carvao, shards: true },
  branca: { fill: C.white, shards: false },
  preto: { fill: C.carvao, shards: false },
  cinza: { fill: '#FFFFFF', shards: true, gray: true },
};
function setVersion(v) {
  const o = VERS[v];
  stage.dataset.v = v;
  stageLogo.innerHTML = logoSVG({ fill: o.fill, shards: o.shards });
  if (o.gray) $$('stop', stageLogo).forEach((s, i) => s.setAttribute('stop-color', i % 3 === 0 ? '#CFCFCF' : i % 3 === 1 ? '#E6E6E6' : '#FFFFFF'));
  $$('.versions button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.v === v)));
  if (hasGsap) gsap.fromTo($$('.l', stageLogo), { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.05, ease: 'expo.out' });
}
setVersion('principal');
$('.versions').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setVersion(b.dataset.v); });
const SHARD_OUT = [[-120, -30], [-90, -60], [140, 40], [40, 120]];
stage.addEventListener('pointermove', (e) => {
  const r = stage.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  stageLogo.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 12}deg)`;
  $('.logo-stage__light').style.transform = `translate(${x * 70}%, ${y * 70}%)`;
  $$('.shard', stageLogo).forEach((s, i) => (s.style.transform = `translate(${SHARD_OUT[i][0]}px, ${SHARD_OUT[i][1]}px)`));
});
stage.addEventListener('pointerleave', () => {
  stageLogo.style.transform = '';
  $$('.shard', stageLogo).forEach((s) => (s.style.transform = ''));
});

// ── Cores: misturador e amostras ────────────────────────
const STOPS = [[0, C.motion], [0.18, C.everyday], [0.7, C.horizon], [1, C.pulse]];
const hex2rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
function mixAt(t) {
  let a = STOPS[0], b = STOPS[STOPS.length - 1];
  for (let i = 0; i < STOPS.length - 1; i++) if (t >= STOPS[i][0] && t <= STOPS[i + 1][0]) { a = STOPS[i]; b = STOPS[i + 1]; break; }
  const k = (t - a[0]) / (b[0] - a[0] || 1), A = hex2rgb(a[1]), B = hex2rgb(b[1]);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('').toUpperCase();
}
const bar = $('.mixer__bar'), knob = $('.mixer__knob');
function setMix(t) {
  t = Math.max(0, Math.min(1, t));
  const h = mixAt(t);
  knob.style.left = `${t * 100}%`;
  knob.style.setProperty('--mix', h);
  knob.setAttribute('aria-valuenow', Math.round(t * 100));
  $('.mixer__hex').textContent = h;
  return t;
}
let mixT = setMix(0.5), dragging = false;
const fromEvent = (e) => { const r = bar.getBoundingClientRect(); return (e.clientX - r.left) / r.width; };
bar.addEventListener('pointerdown', (e) => { dragging = true; bar.setPointerCapture(e.pointerId); mixT = setMix(fromEvent(e)); });
bar.addEventListener('pointermove', (e) => { if (dragging) mixT = setMix(fromEvent(e)); });
bar.addEventListener('pointerup', () => (dragging = false));
knob.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') mixT = setMix(mixT - 0.05); if (e.key === 'ArrowRight') mixT = setMix(mixT + 0.05); });

const toast = $('.toast');
let toastT;
function copy(text) {
  navigator.clipboard?.writeText(text).catch(() => {});
  toast.textContent = `${text} copiado`;
  toast.classList.add('is-on');
  clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('is-on'), 1800);
}
$('.swatches').innerHTML = PALETTE.map((c) => `
  <button class="swatch ${['#FDE5BF', '#F7F4EF', '#FD8B20', '#F89C25', '#A094F6'].includes(c.hex) ? 'swatch--dark' : ''}" style="background:${c.hex}" data-hex="${c.hex}" aria-label="${c.name} ${c.hex} — copiar">
    <h4>${c.name}</h4><p>${c.hex}<br>${c.rgb}</p>
  </button>`).join('');
$('.swatches').addEventListener('click', (e) => { const b = e.target.closest('.swatch'); if (b) copy(b.dataset.hex); });
$$('.copy').forEach((b) => b.addEventListener('click', () => copy(b.dataset.copy)));

// ── Elementos gráficos: grade interativa ────────────────
const ORDER = ['star', 'tri', 'frame'];
const tilesEl = $('.tiles');
const N = matchMedia('(max-width: 760px)').matches ? 16 : 32;
tilesEl.innerHTML = Array.from({ length: N }, (_, i) => {
  const k = ORDER[(i + Math.floor(i / 8)) % 3];
  return `<div class="tile" data-k="${ORDER.indexOf(k)}"><svg viewBox="-2 -2 104 104" aria-hidden="true"><path d="${SHAPES[k]}"/></svg></div>`;
}).join('');
$$('.tile').forEach((t) => t.addEventListener('pointerenter', () => {
  const k = (+t.dataset.k + 1) % 3;
  t.dataset.k = k;
  const path = $('path', t);
  t.classList.add('is-lit');
  if (hasGsap) {
    gsap.timeline().to(path, { scale: 0, rotate: 90, transformOrigin: '50% 50%', duration: 0.25, ease: 'power2.in', onComplete: () => path.setAttribute('d', SHAPES[ORDER[k]]) })
      .to(path, { scale: 1, rotate: 0, duration: 0.5, ease: 'back.out(2)' });
  } else path.setAttribute('d', SHAPES[ORDER[k]]);
  clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('is-lit'), 900);
}));

// ── Voz: frases digitadas ───────────────────────────────
const PHRASES = ['Não criamos personagens. Revelamos pessoas.', 'Conteúdo real vem de dentro pra fora.', 'O que é vivido merece ser visto.', 'Toda jornada tem uma história que merece ser contada.'];
const typerEl = $('.typer__text');
let pi = 0;
async function typeLoop() {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  for (;;) {
    const s = PHRASES[pi++ % PHRASES.length];
    for (let i = 1; i <= s.length; i++) { typerEl.textContent = s.slice(0, i); await wait(reduced ? 0 : 38); }
    await wait(2200);
    for (let i = s.length; i >= 0; i--) { typerEl.textContent = s.slice(0, i); await wait(reduced ? 0 : 16); }
    await wait(300);
  }
}
new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); typeLoop(); } }).observe($('.typer'));

// ── Aplicações ──────────────────────────────────────────
const track = $('.apps__track');
const toItem = (m) => ({ m });
MOCKUPS.forEach((m, i) => {
  const f = document.createElement('figure');
  f.className = 'app';
  f.dataset.cursor = 'Ver';
  f.appendChild(makeImg(m, 1600));
  f.insertAdjacentHTML('beforeend', `<figcaption><h3>${m.name}</h3><p>${m.spec}</p></figcaption>`);
  f.addEventListener('click', () => openLightbox(MOCKUPS.map(toItem), i));
  track.appendChild(f);
});

// ── Lightbox ────────────────────────────────────────────
const lb = $('.lightbox');
let lbItems = [], lbI = 0, lenis = null;
function renderLb() {
  const { m } = lbItems[lbI];
  const media = $('.lightbox__media', lb);
  media.innerHTML = '';
  const img = new Image(); img.alt = m.name; img.referrerPolicy = 'no-referrer';
  const srcs = [driveImg(m.id, 2400), m.local, driveThumb(m.id, 2000)].filter(Boolean);
  let k = 0; img.onerror = () => { if (++k < srcs.length) img.src = srcs[k]; };
  img.src = srcs[0];
  media.appendChild(img);
  $('figcaption', lb).innerHTML = `${m.name}<small>${m.spec}</small><a href="${driveView(m.id)}" target="_blank" rel="noopener">Abrir no Drive ↗</a>`;
}
function openLightbox(items, i) { lbItems = items; lbI = i; lb.hidden = false; requestAnimationFrame(() => lb.classList.add('is-open')); renderLb(); lenis?.stop(); $('.lightbox__close', lb).focus(); }
function closeLb() { lb.classList.remove('is-open'); setTimeout(() => { lb.hidden = true; $('.lightbox__media', lb).innerHTML = ''; }, 400); lenis?.start(); }
const stepLb = (d) => { lbI = (lbI + d + lbItems.length) % lbItems.length; renderLb(); };
$('.lightbox__close', lb).addEventListener('click', closeLb);
$('.lightbox__prev', lb).addEventListener('click', () => stepLb(-1));
$('.lightbox__next', lb).addEventListener('click', () => stepLb(1));
lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('lightbox__fig')) closeLb(); });
addEventListener('keydown', (e) => { if (lb.hidden) return; if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowRight') stepLb(1); if (e.key === 'ArrowLeft') stepLb(-1); });

// ── Navegação, cursor, holofote, timecode ───────────────
const nav = $('.nav');
$('.nav__menu').addEventListener('click', () => { const o = nav.classList.toggle('is-open'); $('.nav__menu').setAttribute('aria-expanded', String(o)); });
$$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
  const t = $(a.getAttribute('href')); if (!t) return;
  e.preventDefault(); nav.classList.remove('is-open');
  if (lenis) lenis.scrollTo(t, { duration: 1.6 }); else t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
}));
const spot = $('.spot');
addEventListener('pointermove', (e) => { spot.style.setProperty('--sx', `${e.clientX}px`); spot.style.setProperty('--sy', `${e.clientY}px`); });
if (fine) {
  const cur = $('.cursor'), dot = $('.cursor__dot'), ring = $('.cursor__ring'), label = $('em', ring);
  const p = { x: innerWidth / 2, y: innerHeight / 2 }, r = { ...p };
  addEventListener('pointermove', (e) => {
    p.x = e.clientX; p.y = e.clientY;
    const t = e.target.closest?.('[data-cursor], a, button, [role="slider"], .pillar, .tile');
    const lab = t?.dataset?.cursor || e.target.closest?.('canvas')?.dataset.cursor;
    cur.classList.toggle('has-label', !!lab);
    cur.classList.toggle('is-hover', !!t && !lab);
    if (lab) label.textContent = lab;
  });
  $('.hero__canvas').dataset.cursor = 'Arraste';
  $('.sr__canvas').dataset.cursor = 'Arraste';
  (function loop() { r.x += (p.x - r.x) * 0.2; r.y += (p.y - r.y) * 0.2; dot.style.transform = `translate(${p.x}px,${p.y}px)`; ring.style.transform = `translate(${r.x}px,${r.y}px)`; requestAnimationFrame(loop); })();
}
const t0 = performance.now();
const tcEls = $$('.tc, .hud-tc');
(function tc() {
  const s = (performance.now() - t0) / 1000, f = Math.floor((s % 1) * 24);
  const pad = (n) => String(n).padStart(2, '0');
  const txt = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(Math.floor(s) % 60)}:${pad(f)}`;
  tcEls.forEach((el) => (el.textContent = txt));
  requestAnimationFrame(tc);
})();

// ── 3D ──────────────────────────────────────────────────
let hero = null;
const heroReady = import('./hero3d.js').then((m) => { hero = m.initHero($('.hero__canvas')); }).catch((e) => { console.warn('3D indisponível', e); $('.hero__canvas').remove(); });
const srC = $('.sr__canvas');
const io = new IntersectionObserver(([e]) => {
  if (!e.isIntersecting) return;
  io.disconnect();
  import('./showroom.js').then((m) => m.initShowroom({ canvas: srC, tabs: $('.sr__tabs'), nameEl: $('.sr__name'), descEl: $('.sr__desc'), loadingEl: $('.sr__loading') }))
    .catch((err) => { console.warn(err); $('.sr__loading').textContent = 'Seu navegador não suporta WebGL.'; });
}, { rootMargin: '600px' });
io.observe(srC);

// ── Loader e animações ──────────────────────────────────
const loader = $('.loader');
function finishLoad() {
  document.body.classList.remove('is-loading');
  if (!hasGsap) { loader.remove(); return; }
  gsap.timeline()
    .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'expo.inOut', onComplete: () => loader.remove() })
    .fromTo('.hero__canvas', { filter: 'blur(24px)' }, { filter: 'blur(0px)', duration: 2, ease: 'power2.out' }, '-=.6')
    .from('.hero__title .split-char', { yPercent: 115, duration: 1.2, stagger: 0.025, ease: 'expo.out' }, '-=1.8')
    .to('.hero .reveal', { opacity: 1, y: 0, duration: 1, stagger: 0.12, ease: 'expo.out' }, '-=1')
    .from('.nav, .hero__hud, .hero__hint', { opacity: 0, duration: 1 }, '-=1')
    .fromTo('.vf--hero i', { scale: 1.6, opacity: 0 }, { scale: 1, opacity: 0.8, duration: 0.8, stagger: 0.06, ease: 'expo.out' }, '-=1.4')
    .to({ v: 0 }, { v: 1, duration: 2, ease: 'expo.out', onUpdate() { hero?.setIntro(this.targets()[0].v); } }, '-=2.2');
}
function runLoader() {
  if (!hasGsap || reduced) { hero?.setIntro(1); finishLoad(); return; }
  const letters = $$('.loader .l'), shards = $$('.loader .shard');
  gsap.timeline()
    .fromTo('.loader .vf i', { scale: 2, opacity: 0 }, { scale: 1, opacity: 0.8, duration: 0.8, stagger: 0.08, ease: 'expo.out' })
    .fromTo(letters, { yPercent: 60, opacity: 0, filter: 'blur(10px)' }, { yPercent: 0, opacity: 1, filter: 'blur(0px)', duration: 0.9, stagger: 0.08, ease: 'expo.out' }, 0.2)
    .fromTo(shards, { x: -260, opacity: 0 }, { x: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: 'expo.out' }, 0.9)
    .add(() => Promise.race([heroReady, new Promise((r) => setTimeout(r, 2500))]).then(finishLoad), 2);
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

  // herói
  ST.create({ trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true, onUpdate: (s) => hero?.setScroll(s.progress) });
  gsap.to('.hero__copy', { yPercent: -30, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  if (fine) addEventListener('pointermove', (e) => {
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    gsap.to('.blob--o', { x: x * 120, y: y * 80, duration: 2, ease: 'power3.out' });
    gsap.to('.blob--p', { x: -x * 90, y: -y * 60, duration: 2, ease: 'power3.out' });
  });

  // títulos
  $$('[data-split]').forEach((el) => {
    if (el.classList.contains('hero__title')) return;
    gsap.fromTo($$('.split-char', el), { yPercent: 115 }, { yPercent: 0, duration: 1.1, stagger: 0.012, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  $$('.eyebrow, .lead').forEach((el) => {
    if (el.closest('.hero, .videre, .fundadoras')) return;
    gsap.fromTo(el, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });

  // VIDERE: foco
  const fw = $$('.focus-words li');
  const fnum = $('.lens__f b');
  const vt = gsap.timeline({ scrollTrigger: { trigger: '.videre', start: 'top top', end: 'bottom bottom', scrub: 1,
    onUpdate: (s) => { fnum.textContent = (16 - s.progress * 14.2).toFixed(1); gsap.set('.lens__ring', { rotate: s.progress * 300 }); } } });
  vt.fromTo('.videre__word', { scale: 1.25, filter: 'blur(18px)', opacity: 0.2 }, { scale: 1, filter: 'blur(0px)', opacity: 1, duration: 1 }, 0);
  fw.forEach((li, i) => vt.fromTo(li, { filter: 'blur(14px)', opacity: 0.25 }, { filter: 'blur(0px)', opacity: 1, color: [C.motion, C.lavender, C.beige][i], duration: 1 }, 1 + i));
  vt.to('.videre__text', { opacity: 1, duration: 0.8 }, 4).to({}, { duration: 0.6 });

  // manifesto
  gsap.to('.manifesto .w', { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.manifesto__text', start: 'top 80%', end: 'bottom 45%', scrub: true } });
  gsap.fromTo('.perceive li', { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.perceive ul', start: 'top 85%' } });

  // VIDERE → VÍDERA → VIDA
  const WORDS = ['VIDERE', 'VÍDERA', 'VIDA'];
  const mw = $('.mw'), steps = $$('.morph__steps li');
  let curW = -1;
  const scramble = (target) => {
    const chars = 'VÍDERAVIDA*';
    let n = 0;
    clearInterval(mw._i);
    mw._i = setInterval(() => {
      n++;
      mw.textContent = [...target].map((ch, i) => (i < n / 2 ? ch : chars[Math.floor(Math.random() * chars.length)])).join('');
      if (n / 2 >= target.length) { clearInterval(mw._i); mw.textContent = target; }
    }, 40);
  };
  ST.create({ trigger: '.morph', start: 'top top', end: 'bottom bottom', onUpdate: (s) => {
    const i = Math.min(2, Math.floor(s.progress * 3));
    if (i !== curW) { curW = i; scramble(WORDS[i]); steps.forEach((li, k) => li.classList.toggle('is-on', k === i)); }
  } });
  steps[0].classList.add('is-on');
  gsap.fromTo('.morph__word', { scale: 0.8 }, { scale: 1.08, ease: 'none', scrollTrigger: { trigger: '.morph', start: 'top top', end: 'bottom bottom', scrub: true } });

  gsap.fromTo('.ama__three span', { y: 80, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.15, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.ama__three', start: 'top 85%' } });

  fundadorasTimeline();

  // pilares
  gsap.fromTo('.pillar', { y: 120, rotateX: 20, opacity: 0 }, { y: 0, rotateX: 0, opacity: 1, duration: 1.4, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.pillars', start: 'top 80%' } });
  $$('.pillar__front path').forEach((p) => {
    const len = p.getTotalLength();
    gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut', scrollTrigger: { trigger: p, start: 'top 85%' } });
  });

  gsap.fromTo('.logo-stage', { clipPath: 'inset(10% 10% 10% 10% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.logo-stage', start: 'top 85%' } });
  gsap.fromTo('.fam', { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.families', start: 'top 85%' } });
  gsap.fromTo('.swatch', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.06, ease: 'expo.out', scrollTrigger: { trigger: '.swatches', start: 'top 90%' } });
  gsap.fromTo('.mixer__knob', { left: '0%' }, { left: '50%', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.mixer', start: 'top 90%' } });
  $$('.tile path').forEach((p) => { p.style.strokeDasharray = 400; });
  gsap.fromTo('.tile path', { strokeDashoffset: 400 }, { strokeDashoffset: 0, duration: 1.6, stagger: { each: 0.03, from: 'random' }, ease: 'power2.out', scrollTrigger: { trigger: '.tiles', start: 'top 85%' } });
  gsap.fromTo('.p__n', { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.2, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: '.ps', start: 'top 80%' } });
  $$('.p').forEach((p) => gsap.fromTo($$('.p__big, .territory span, .cols li, blockquote, .p__sign, .p__not', p), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.04, ease: 'expo.out', scrollTrigger: { trigger: p, start: 'top 75%' } }));
  const traits = $$('.traits span');
  ST.create({ trigger: '.traits', start: 'top 80%', end: 'bottom 30%', scrub: true, onUpdate: (s) => traits.forEach((t, i) => t.classList.toggle('is-on', i < Math.round(s.progress * traits.length))) });

  // aplicações: rolagem horizontal
  const dist = () => Math.max(0, track.scrollWidth - innerWidth);
  const ht = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.apps', pin: '.apps__pin', start: 'top top', end: () => `+=${dist()}`, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 } });
  $$('.app').forEach((a) => gsap.fromTo($('.img', a), { xPercent: -8 }, { xPercent: 8, ease: 'none', scrollTrigger: { trigger: a, containerAnimation: ht, start: 'left right', end: 'right left', scrub: true } }));

  // fim + créditos
  gsap.fromTo('.fim__logo .l', { yPercent: 80, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.2, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '.fim__logo', start: 'top 85%' } });
  gsap.fromTo('.fim__logo .shard', { x: -300, opacity: 0 }, { x: 0, opacity: 1, duration: 1.2, stagger: 0.1, delay: 0.5, ease: 'expo.out', scrollTrigger: { trigger: '.fim__logo', start: 'top 85%' } });
  gsap.fromTo('.cm-word', { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.4, stagger: 0.15, ease: 'expo.out', scrollTrigger: { trigger: '.credito__mark', start: 'top 85%' } });
  gsap.fromTo('.cm-ast', { rotate: -180, scale: 0 }, { rotate: 0, scale: 1, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.credito__mark', start: 'top 85%' } });
  gsap.fromTo('.credito__list li', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.credito__list', start: 'top 90%' } });
  addEventListener('load', () => ST.refresh());
}

// VÍtoria + RAquel → VÍ de RA → VÍDERA
function fundadorasTimeline() {
  const v = $('.fname--v'), r = $('.fname--r'), de = $('.fund__de'), logo = $('.fund__logo');
  const caps = $$('.fcap');
  const wide = innerWidth > 760;
  const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: { trigger: '.fundadoras', start: 'top top', end: 'bottom bottom', scrub: 1 } });
  tl.fromTo(v, { x: '-60vw', opacity: 0 }, { x: wide ? '-20vw' : '-10vw', y: wide ? 0 : '-12vh', opacity: 1, duration: 1 }, 0)
    .fromTo(r, { x: '60vw', opacity: 0 }, { x: wide ? '20vw' : '10vw', y: wide ? 0 : '12vh', opacity: 1, duration: 1 }, 0)
    .to(caps[0], { opacity: 1, duration: 0.4 }, 0.5)
    .to(caps[0], { opacity: 0, duration: 0.3 }, 1.6)
    .to($$('i', v).concat($$('i', r)), { opacity: 0, y: 40, stagger: 0.03, duration: 0.5 }, 1.6)
    .to(caps[1], { opacity: 1, duration: 0.4 }, 2)
    .to(v, { x: wide ? '-12vw' : '-16vw', y: 0, duration: 0.8 }, 2.3)
    .to(r, { x: wide ? '12vw' : '16vw', y: 0, duration: 0.8 }, 2.3)
    .to(caps[1], { opacity: 0, duration: 0.3 }, 3)
    .fromTo(de, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.5 }, 3)
    .to(caps[2], { opacity: 1, duration: 0.4 }, 3.2)
    // movimento: as duas pontas trocam de lugar e voltam
    .to(v, { x: wide ? '12vw' : '16vw', duration: 0.7 }, 3.7)
    .to(r, { x: wide ? '-12vw' : '-16vw', duration: 0.7 }, 3.7)
    .to(v, { x: wide ? '-12vw' : '-16vw', duration: 0.7 }, 4.4)
    .to(r, { x: wide ? '12vw' : '16vw', duration: 0.7 }, 4.4)
    .to(caps[2], { opacity: 0, duration: 0.3 }, 5.1)
    .to([v, r, de], { opacity: 0, scale: 0.85, duration: 0.5 }, 5.2)
    .fromTo(logo, { opacity: 0 }, { opacity: 1, duration: 0.2 }, 5.4)
    .fromTo($$('.l', logo), { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.08, duration: 0.6 }, 5.4)
    .fromTo($$('.shard', logo), { x: -260, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.08, duration: 0.6 }, 5.9)
    .to(caps[3], { opacity: 1, duration: 0.4 }, 6)
    .fromTo('.fusion li', { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.1, duration: 0.4 }, 6.3)
    .to({}, { duration: 0.8 });
}

setupScroll();
runLoader();
setTimeout(() => { if (document.body.classList.contains('is-loading')) finishLoad(); }, 9000);
