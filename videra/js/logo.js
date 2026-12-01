import { VB, LETTERS, SHARDS } from './paths.js';
import { C } from './data.js';

let uid = 0;
const gradAttrs = (s) => (s.dir === 'bt'
  ? `x1="0" y1="${s.y1}" x2="0" y2="${s.y2}"`
  : `x1="${s.x1}" y1="0" x2="${s.x2}" y2="0"`);

// Logo completa. `shards`: mostra os recortes em degradê. Cada letra fica em <g class="l" data-l>.
export function logoSVG({ fill = C.white, shards = true, label = 'VÍDERA', cls = '' } = {}) {
  const id = `v${uid++}`;
  const all = LETTERS.map((l) => l.d).join('');
  const defs = shards ? SHARDS.map((s, i) => `<linearGradient id="${id}g${i}" gradientUnits="userSpaceOnUse" ${gradAttrs(s)}>
      <stop offset="0" stop-color="${C.motion}"/><stop offset=".55" stop-color="${C.horizon}"/><stop offset="1" stop-color="${fill}" stop-opacity="0"/></linearGradient>`).join('') : '';
  const shardEls = shards ? `<g class="shards" clip-path="url(#${id}c)">${SHARDS.map((s, i) =>
    `<polygon class="shard" data-i="${i}" points="${s.pts.map((p) => p.join(',')).join(' ')}" fill="url(#${id}g${i})"/>`).join('')}</g>` : '';
  return `<svg class="${cls}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VB[0]} ${VB[1]}" role="img" aria-label="${label}">
    <defs><clipPath id="${id}c"><path clip-rule="evenodd" d="${all}"/></clipPath>${defs}</defs>
    <g class="letters">${LETTERS.map((l) => `<g class="l" data-l="${l.id}"><path fill-rule="evenodd" fill="${fill}" d="${l.d}"/></g>`).join('')}</g>
    ${shardEls}
  </svg>`;
}

export function drawLogo(ctx, x, y, width, { fill = C.white, shards = true } = {}) {
  const s = width / VB[0];
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const all = new Path2D(LETTERS.map((l) => l.d).join(''));
  ctx.fillStyle = fill;
  ctx.fill(all, 'evenodd');
  if (shards) {
    ctx.save();
    ctx.clip(all, 'evenodd');
    for (const sh of SHARDS) {
      const g = sh.dir === 'bt' ? ctx.createLinearGradient(0, sh.y1, 0, sh.y2) : ctx.createLinearGradient(sh.x1, 0, sh.x2, 0);
      g.addColorStop(0, C.motion); g.addColorStop(0.55, C.horizon); g.addColorStop(1, fill);
      ctx.fillStyle = g;
      ctx.beginPath();
      sh.pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();
}

export const logoHeight = (width) => (width * VB[1]) / VB[0];
