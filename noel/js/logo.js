// Logotipo oficial Noël Sucré: o “o” é um enfeite pendurado por um fio, com a estrela de quatro pontas.
import { NOEL, TT } from './paths.js';

let uid = 0;
const grad = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2=".35">
  <stop offset="0" stop-color="#9A6D22"/><stop offset=".35" stop-color="#E9C77A"/><stop offset=".5" stop-color="#F8E3A6"/><stop offset=".68" stop-color="#CE9C3F"/><stop offset="1" stop-color="#8A6420"/></linearGradient>`;

// pivô do enfeite: topo do fio
export const PIVOT = [70.2, 11.1];

export function logoHTML({ sub = true } = {}) {
  const id = `lgg${++uid}`;
  const vb = sub ? '22 8 92 52' : '22 8 92 44';
  return `<svg class="logo" viewBox="${vb}" role="img" aria-label="Noël Sucré">
    <defs>${grad(id)}</defs>
    <g fill="url(#${id})" fill-rule="evenodd">
      <path class="lg lg--n" d="${NOEL.n}"/>
      <g class="lg lg--o"><g class="bauble__swing"><path d="${NOEL.o}"/></g></g>
      <path class="lg lg--e" d="${NOEL.e}"/>
      <path class="lg lg--l" d="${NOEL.l}"/>
      ${sub ? `<path class="logo__sub" d="${NOEL.sub}"/>` : ''}
    </g>
  </svg>`;
}

// só o enfeite (para marcadores de imagem)
export function bauble() {
  const id = `bbg${++uid}`;
  return `<svg class="bauble" viewBox="58 9 25 42" aria-hidden="true"><defs>${grad(id)}</defs><path fill="url(#${id})" fill-rule="evenodd" d="${NOEL.o}"/></svg>`;
}

export function ttHTML() {
  const id = `ttg${++uid}`;
  return `<svg class="tt" viewBox="${TT.vb}" role="img" aria-label="Tete Ateliê Sucré"><defs>${grad(id)}</defs><path fill="url(#${id})" fill-rule="evenodd" d="${TT.d}"/></svg>`;
}
