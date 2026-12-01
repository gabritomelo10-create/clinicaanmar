import { drawLogo } from './logo.js';
import { C, SHAPES } from './data.js';

function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function grain(x, w, h, a = 0.05) {
  const img = x.getImageData(0, 0, w, h), d = img.data;
  for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - 0.5) * 255 * a; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  x.putImageData(img, 0, 0);
}
const grad = (x, x0, y0, x1, y1) => { const g = x.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, C.motion); g.addColorStop(0.55, C.horizon); g.addColorStop(1, C.pulse); return g; };

// Grade com as três formas (estrela, triângulo, quadro), como na capa da agenda.
export function shapeGrid(x, ox, oy, w, h, cell, stroke, lw = 2) {
  const order = ['star', 'tri', 'frame'];
  x.save(); x.beginPath(); x.rect(ox, oy, w, h); x.clip();
  x.strokeStyle = stroke; x.lineWidth = lw;
  for (let r = 0; r * cell < h; r++) for (let c = 0; c * cell < w; c++) {
    const px = ox + c * cell, py = oy + r * cell;
    x.strokeRect(px, py, cell, cell);
    const p = new Path2D(SHAPES[order[(r + c) % 3]]);
    x.save(); x.translate(px + cell * 0.08, py + cell * 0.08); x.scale(cell * 0.0084, cell * 0.0084); x.lineWidth = lw / (cell * 0.0084); x.stroke(p); x.restore();
  }
  x.restore();
}

export function cardDark(name = 'RAQUEL CABRAL') {
  const [c, x] = canvas(1750, 1000);
  x.fillStyle = '#2B2A28'; x.fillRect(0, 0, 1750, 1000); grain(x, 1750, 1000, .06);
  shapeGrid(x, 980, 120, 520, 140, 140, 'rgba(247,244,239,.25)', 2);
  drawLogo(x, 150, 170, 640, { fill: C.white });
  x.fillStyle = C.motion; x.font = '800 86px "Bricolage Grotesque", Arial, sans-serif'; x.fillText(name, 150, 520);
  x.fillStyle = 'rgba(247,244,239,.75)'; x.font = '400 46px "Bricolage Grotesque", Arial, sans-serif'; x.fillText('VÍDERA FOUNDER', 150, 590);
  x.fillText('@viderapublicidade', 150, 700);
  x.fillStyle = grad(x, 0, 0, 1750, 0); x.fillRect(0, 960, 1750, 40);
  return c;
}
export function cardLight() {
  const [c, x] = canvas(1750, 1000);
  x.fillStyle = '#F3F1EC'; x.fillRect(0, 0, 1750, 1000); grain(x, 1750, 1000, .04);
  drawLogo(x, 875 - 500, 500 - 142, 1000, { fill: C.carvao });
  x.fillStyle = grad(x, 1750, 0, 0, 0); x.fillRect(0, 960, 1750, 40);
  return c;
}

export function agendaCover() {
  const W = 2100, H = 1480;
  const [c, x] = canvas(W, H);
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#5B33A0'); g.addColorStop(.6, '#7A4AB0'); g.addColorStop(1, '#C66A8A');
  x.fillStyle = g; x.fillRect(0, 0, W, H); grain(x, W, H, .05);
  shapeGrid(x, 0, 0, W, H, 300, 'rgba(255,255,255,.35)', 2.5);
  x.fillStyle = '#F4F2EE'; x.fillRect(0, 880, 1000, 600);
  x.fillStyle = '#262523'; x.fillRect(1000, 520, 1100, 960); grain(x, W, H, .02);
  drawLogo(x, 1150, 820, 800, { fill: C.white });
  x.fillStyle = '#262523'; x.font = '300 88px "Bricolage Grotesque", Arial, sans-serif';
  x.fillText('Se não for', 110, 1080); x.fillText('com', 110, 1180);
  x.font = '800 88px "Bricolage Grotesque", Arial, sans-serif'; x.fillText('ENERGIA,', 300, 1180);
  x.font = '300 88px "Bricolage Grotesque", Arial, sans-serif'; x.fillText('não é', 110, 1280);
  x.font = '800 88px "Bricolage Grotesque", Arial, sans-serif'; x.fillText('VÍDERA!', 350, 1280);
  x.fillStyle = grad(x, 0, 0, W, 0); x.fillRect(0, 1440, W, 40);
  return c;
}

export function cupWrap() {
  const W = 2048, H = 900;
  const [c, x] = canvas(W, H);
  x.fillStyle = '#232220'; x.fillRect(0, 0, W, H); grain(x, W, H, .04);
  shapeGrid(x, 0, 0, W, 180, 180, 'rgba(247,244,239,.18)', 2);
  drawLogo(x, W * 0.5 - 330, H * 0.42, 660, { fill: C.white });
  x.fillStyle = grad(x, 0, 0, W, 0); x.fillRect(0, H - 70, W, 70);
  return c;
}

export function badgeFront() {
  const [c, x] = canvas(1000, 1560);
  const g = x.createLinearGradient(0, 0, 0, 1560); g.addColorStop(0, '#2B2A28'); g.addColorStop(1, '#1C1B1A');
  x.fillStyle = g; x.fillRect(0, 0, 1000, 1560); grain(x, 1000, 1560, .05);
  x.fillStyle = 'rgba(247,244,239,.2)'; x.beginPath(); x.roundRect(400, 70, 200, 34, 17); x.fill();
  shapeGrid(x, 0, 1060, 1000, 330, 165, 'rgba(247,244,239,.22)', 2);
  drawLogo(x, 120, 300, 760, { fill: C.white });
  x.fillStyle = C.motion; x.font = '800 70px "Bricolage Grotesque", Arial, sans-serif'; x.textAlign = 'center'; x.fillText('EQUIPE VÍDERA', 500, 760);
  x.fillStyle = 'rgba(247,244,239,.7)'; x.font = '400 46px "Bricolage Grotesque", Arial, sans-serif'; x.fillText('Extrair o melhor de cada marca.', 500, 850);
  x.fillStyle = grad(x, 0, 0, 1000, 0); x.fillRect(0, 1500, 1000, 60);
  return c;
}
export function badgeBack() {
  const [c, x] = canvas(1000, 1560);
  x.fillStyle = grad(x, 0, 1560, 1000, 0); x.fillRect(0, 0, 1000, 1560); grain(x, 1000, 1560, .05);
  shapeGrid(x, 0, 0, 1000, 1560, 250, 'rgba(255,255,255,.3)', 2);
  drawLogo(x, 150, 640, 700, { fill: C.white, shards: false });
  return c;
}
export function strap() {
  const [c, x] = canvas(2048, 128);
  x.fillStyle = grad(x, 0, 0, 2048, 0); x.fillRect(0, 0, 2048, 128);
  for (let i = 0; i < 4; i++) drawLogo(x, 100 + i * 512, 34, 220, { fill: C.white, shards: false });
  return c;
}
export function glow(rgb) {
  const [c, x] = canvas(512, 512);
  const g = x.createRadialGradient(256, 256, 0, 256, 256, 256);
  g.addColorStop(0, `rgba(${rgb},.6)`); g.addColorStop(1, `rgba(${rgb},0)`);
  x.fillStyle = g; x.fillRect(0, 0, 512, 512);
  return c;
}
