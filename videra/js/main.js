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
function makeImg(m, { w = 1800, eager = false } = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'img is-loading';
  const img = new Image();
  img.alt = m.name || ''; img.decoding = 'async'; img.loading = eager ? 'eager' : 'lazy'; img.referrerPolicy = 'no-referrer';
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
// Preenche todos os [data-mk] (e [data-local]) da página.
$$('[data-mk], [data-local]').forEach((el) => {
  const key = el.dataset.mk;
  const m = key ? ('crop' in el.dataset ? CROPS[key] : MK[key]) : { local: el.dataset.local, name: el.dataset.name };
  el.appendChild(makeImg(m, { eager: 'eager' in el.dataset }));
  if (m.id) { el.dataset.cursor = 'Ver'; el.addEventListener('click', () => openLightbox([m], 0)); }
});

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
      if (n.nodeName === 'EM') {
        const w = document.createElement('span'); w.className = 'split-char grad-word'; w.textContent = n.textContent; line.appendChild(w);
        return;
      }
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

// ── Fundadoras ──────────────────────────────────────────
$('.founders__grid').innerHTML = FOUNDERS.map((f) => `
  <article class="founder" style="--c:${f.color}">
    <div class="founder__ph">${logoSVG({ fill: C.white, shards: false })}<small>Foto de ${f.name}</small></div>
    <span class="founder__syl" style="color:${f.color}">${f.syl}</span>
    <div class="founder__info"><h3>${f.name}</h3><p>${f.role} · VÍDERA</p></div>
  </article>`).join('');
$$('.founder').forEach((el, i) => {
  // a foto só entra se o arquivo existir; até lá fica o marcador com o nome
  const img = new Image();
  img.onload = () => { const w = makeImg({ local: FOUNDERS[i].photo, name: FOUNDERS[i].name }); $('.founder__ph', el).replaceWith(w); };
  img.src = FOUNDERS[i].photo;
});

// ── Pilares: painéis com imagem que se abrem ────────────
const PANEL_IMG = { energia: CROPS.agenda, profundidade: CROPS.camisa, memorias: MK.posters };
$('.panels').innerHTML = PILLARS.map((p, i) => `
  <article class="panel ${i === 0 ? 'is-open' : ''}" tabindex="0" data-k="${p.key}">
    <div class="panel__body">
      <svg class="panel__icon" viewBox="-4 -4 108 108" aria-hidden="true"><path d="${SHAPES[p.shape]}"/></svg>
      <h3>${p.name}</h3>
      <p class="panel__q">“${p.quote}”</p>
      <div class="panel__war"><p>Guerra contra</p><ul>${p.war.map((w) => `<li>${w}</li>`).join('')}</ul></div>
    </div>
  </article>`).join('');
$$('.panel').forEach((el) => {
  el.prepend(makeImg(PANEL_IMG[el.dataset.k]));
  const open = () => $$('.panel').forEach((p) => p.classList.toggle('is-open', p === el));
  el.addEventListener('pointerenter', () => fine && open());
  el.addEventListener('click', open);
  el.addEventListener('focus', open);
});

// ── Logotipo ────────────────────────────────────────────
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
$('.stripes').innerHTML = PALETTE.map((c) => `<button class="stripe ${LIGHT.includes(c.hex) ? 'stripe--dark' : ''}" style="background:${c.hex}" data-hex="${c.hex}" aria-label="${c.name} ${c.hex} — copiar"><b>${c.name}</b><span>${c.hex}</span></button>`).join('');
$('.stripes').addEventListener('click', (e) => { const b = e.target.closest('.stripe'); if (b) copy(b.dataset.hex); });
$$('.copy').forEach((b) => b.addEventListener('click', () => copy(b.dataset.copy)));

// ── Elementos gráficos ──────────────────────────────────
const ORDER = ['star', 'tri', 'frame'];
$$('.legend span').forEach((s) => s.insertAdjacentHTML('afterbegin', `<svg viewBox="-4 -4 108 108" aria-hidden="true"><path d="${SHAPES[s.dataset.k]}"/></svg>`));
$('.tiles').innerHTML = Array.from({ length: 24 }, (_, i) => {
  const k = (i + Math.floor(i / 6)) % 3;
  return `<div class="tile" data-k="${k}"><svg viewBox="-2 -2 104 104" aria-hidden="true"><path d="${SHAPES[ORDER[k]]}"/></svg></div>`;
}).join('');
$$('.tile').forEach((t) => t.addEventListener('pointerenter', () => {
  const k = (+t.dataset.k + 1) % 3, path = $('path', t);
  t.dataset.k = k; t.classList.add('is-lit');
  if (hasGsap) gsap.timeline().to(path, { scale: 0, rotate: 90, transformOrigin: '50% 50%', duration: 0.22, onComplete: () => path.setAttribute('d', SHAPES[ORDER[k]]) }).to(path, { scale: 1, rotate: 0, duration: 0.5, ease: 'back.out(2)' });
  else path.setAttribute('d', SHAPES[ORDER[k]]);
  clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('is-lit'), 900);
}));

// ── Aplicações (mosaico) ────────────────────────────────
const ALL = [...MOCKUPS, CROPS.agenda, CROPS.cartao, CROPS.camisa];
const mas = $('.masonry');
ALL.forEach((m, i) => {
  const f = document.createElement('figure');
  f.className = 'tile-m'; f.dataset.cursor = 'Ver';
  const im = makeImg(m, { w: 1400 });
  f.appendChild(im);
  f.insertAdjacentHTML('beforeend', `<figcaption><h3>${m.name}</h3><p>${m.spec}</p></figcaption>`);
  f.addEventListener('click', () => openLightbox(ALL, i));
  mas.appendChild(f);
});

// ── Lightbox ────────────────────────────────────────────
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
  $$('.lightbox__nav', lb).forEach((b) => (b.style.visibility = lbItems.length > 1 ? 'visible' : 'hidden'));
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
    const t = e.target.closest?.('[data-cursor], a, button, .panel, .tile');
    const lab = t?.dataset?.cursor || e.target.closest?.('canvas')?.dataset.cursor;
    cur.classList.toggle('has-label', !!lab);
    cur.classList.toggle('is-hover', !!t && !lab);
    if (lab) label.textContent = lab;
  });
  $('.sr__canvas').dataset.cursor = 'Arraste';
  (function loop() { r.x += (p.x - r.x) * 0.2; r.y += (p.y - r.y) * 0.2; dot.style.transform = `translate(${p.x}px,${p.y}px)`; ring.style.transform = `translate(${r.x}px,${r.y}px)`; requestAnimationFrame(loop); })();
}

// ── Showroom 3D (sob demanda) ───────────────────────────
const srC = $('.sr__canvas');
const io = new IntersectionObserver(([e]) => {
  if (!e.isIntersecting) return;
  io.disconnect();
  import('./showroom.js').then((m) => m.initShowroom({ canvas: srC, tabs: $('.sr__tabs'), nameEl: $('.sr__name'), descEl: $('.sr__desc'), loadingEl: $('.sr__loading') }))
    .catch((err) => { console.warn(err); $('.sr__loading').textContent = 'Seu navegador não suporta WebGL.'; });
}, { rootMargin: '600px' });
io.observe(srC);

// ── Abertura ────────────────────────────────────────────
const loader = $('.loader');
function intro() {
  document.body.classList.remove('is-loading');
  if (!hasGsap || reduced) { loader.remove(); $$('.reveal').forEach((e) => (e.style.opacity = 1)); return; }
  gsap.timeline()
    .fromTo($$('.loader .l'), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.07, ease: 'expo.out' })
    .fromTo($$('.loader .shard'), { x: -260 }, { x: 0, duration: 0.8, stagger: 0.08, ease: 'expo.out' }, 0.5)
    .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut', onComplete: () => loader.remove() }, 1.6)
    .fromTo('.hero__media', { scale: 1.25, filter: 'blur(14px)' }, { scale: 1, filter: 'blur(0px)', duration: 2.2, ease: 'expo.out' }, 1.8)
    .fromTo($$('.hero__logo .l'), { yPercent: 80, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.07, ease: 'expo.out' }, 2.1)
    .fromTo($$('.hero__logo .shard'), { x: -300 }, { x: 0, duration: 1, stagger: 0.08, ease: 'expo.out' }, 2.5)
    .fromTo('.hero__tag .split-char', { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.02, ease: 'expo.out' }, 2.6)
    .to('.reveal', { opacity: 1, duration: 1 }, 3)
    .fromTo('.nav', { yPercent: -100 }, { yPercent: 0, duration: 1, ease: 'expo.out' }, 3);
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

  // paralaxe em todas as imagens de fundo
  gsap.to('.hero__media', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__content', { yPercent: -30, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  $$('.quote__media, .fim__media').forEach((m) => gsap.fromTo(m, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: m.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
  $$('.origem__img .img, .founders__card .img, .logo-split__img .img, .elementos__img .img, .cores__img .img, .tipo__img .img').forEach((m) =>
    gsap.fromTo(m, { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: m.parentElement, start: 'top bottom', end: 'bottom 40%', scrub: true } }));

  // títulos e frases
  $$('[data-split]').forEach((el) => {
    if (el.classList.contains('hero__tag')) return;
    gsap.fromTo($$('.split-char', el), { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.012, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  $$('.h2, .mega').forEach((el) => gsap.fromTo(el, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));

  // origem: imagem entra em foco (ser visto)
  gsap.fromTo('.origem__img', { filter: 'blur(18px)', clipPath: 'inset(8% 8% 8% 8% round 22px)' }, { filter: 'blur(0px)', clipPath: 'inset(0% 0% 0% 0% round 22px)', ease: 'none', scrollTrigger: { trigger: '.origem', start: 'top 80%', end: 'center 55%', scrub: true } });
  gsap.fromTo('.meanings li, .morph > *', { x: -40, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.12, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: '.meanings', start: 'top 85%' } });

  // fundadoras
  gsap.fromTo('.founder', { y: 120, opacity: 0, rotate: (i) => (i ? 4 : -4) }, { y: 0, opacity: 1, rotate: 0, duration: 1.4, stagger: 0.15, ease: 'expo.out', scrollTrigger: { trigger: '.founders__grid', start: 'top 80%' } });
  gsap.fromTo('.founders__logo .l', { yPercent: 80, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.07, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.founders__equals', start: 'top 85%' } });
  gsap.fromTo('.founders__logo .shard', { x: -300 }, { x: 0, stagger: 0.08, duration: 1, delay: 0.4, ease: 'expo.out', scrollTrigger: { trigger: '.founders__equals', start: 'top 85%' } });

  gsap.fromTo('.panel', { y: 100, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.panels', start: 'top 85%' } });
  gsap.fromTo('.stripe', { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: '.stripes', start: 'top 90%' } });
  gsap.fromTo('.gradbar', { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.gradbar', start: 'top 95%' } });
  $$('.tile path').forEach((p) => (p.style.strokeDasharray = 400));
  gsap.fromTo('.tile path', { strokeDashoffset: 400 }, { strokeDashoffset: 0, duration: 1.6, stagger: { each: 0.03, from: 'random' }, ease: 'power2.out', scrollTrigger: { trigger: '.tiles', start: 'top 85%' } });
  gsap.fromTo('.chips span', { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.8, ease: 'expo.out', scrollTrigger: { trigger: '.chips', start: 'top 95%' } });
  ST.batch('.tile-m', { start: 'top 92%', once: true, onEnter: (els) => gsap.fromTo(els, { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.08, ease: 'expo.out' }) });

  gsap.fromTo('.cm-word', { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.4, stagger: 0.15, ease: 'expo.out', scrollTrigger: { trigger: '.credito__mark', start: 'top 85%' } });
  gsap.fromTo('.cm-ast', { rotate: -180, scale: 0 }, { rotate: 0, scale: 1, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.credito__mark', start: 'top 85%' } });
  gsap.fromTo('.credito__list li', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.credito__list', start: 'top 92%' } });
  addEventListener('load', () => ST.refresh());
}

setupScroll();
intro();
