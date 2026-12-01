// Case Noël Sucré — como a BRITTO* GROUP desenvolveu a campanha de Natal da Tete Ateliê Sucré.
// Fonte: pastas da campanha no Drive (controles, legendas, artes planas, ensaio). Só fotos reais do ensaio.

export const driveImg = (id, w = 1600) => `https://lh3.googleusercontent.com/d/${id}=w${w}`;
export const driveThumb = (id, w = 1600) => `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;
export const driveView = (id) => `https://drive.google.com/file/d/${id}/view`;

const e = (n, name, spec = '') => ({ local: `assets/ensaio/ensaio-${String(n).padStart(2, '0')}.jpg`, name, spec });
const c = (f, name, spec = '') => ({ local: `assets/case/${f}`, name, spec });

export const MK = {
  e01: e(1, 'Cesta de Natal'), e02: e(2, 'Cesta de Natal'), e03: e(3, 'Cesta de Natal, a dois'),
  e04: e(4, 'Torres de macarons'), e05: e(5, 'Caixas com 6 macarons'), e06: e(6, 'Fita Noël Sucré'),
  e07: e(7, 'Guirlanda de macarons'), e08: e(8, 'Mini árvore de macarons'), e09: e(9, 'Macaron cake'),
  e10: e(10, 'Caixa com 4 macarons'), e11: e(11, 'Macarons avulsos'), e12: e(12, 'Caixa com 6 macarons'),
  e13: e(13, 'Detalhe: laço de açúcar e fita Noël'), e14: e(14, 'Café com macaron'), e15: e(15, 'Luz de Natal'),
  e16: e(16, 'A mini árvore'), e17: e(17, 'A guirlanda'), e18: e(18, 'Dividir o doce'),
  e19: e(19, 'Olhos de Natal'), e20: e(20, 'Brindes natalinos'), e21: e(21, 'Macaron cake, a fatia'),
};

// Desdobramentos gráficos: artes planas em vetor (versão CORES, revisão de 27/10).
export const ART = [
  { f: 'art-caixa-visor.jpg', name: 'Caixa retangular com visor', size: '360 × 80 × 60 mm', cat: 'emb' },
  { f: 'art-caixa-quadrada.jpg', name: 'Caixa quadrada com tampa', size: '200 × 200 × 50 mm', cat: 'emb' },
  { f: 'art-caixa-redonda-guirlanda.jpg', name: 'Caixa redonda da guirlanda', size: 'Ø 280 × 60 mm', cat: 'emb' },
  { f: 'art-embalagem-arvore.jpg', name: 'Embalagem da árvore', size: '240 × 240 × 420 mm', cat: 'emb' },
  { f: 'art-embalagem-macaron-cake.jpg', name: 'Embalagem do macaron cake', size: '260 × 260 × 140 mm', cat: 'emb' },
  { f: 'art-caixa-livro-corporativa.jpg', name: 'Caixa-livro corporativa', size: '280 × 220 × 50 mm', cat: 'emb' },
  { f: 'art-advento.jpg', name: 'Advento Sucré', size: '24 portas de 80 × 80 mm', cat: 'emb' },
  { f: 'art-sacola-creme.jpg', name: 'Sacola creme', size: 'Frente 300 × 300 mm', cat: 'emb' },
  { f: 'art-tag-individual.jpg', name: 'Tag da embalagem individual', size: '40 × 60 mm · 16 por A4', cat: 'pap' },
  { f: 'art-vale-presente.jpg', name: 'Vale-presente', size: '100 × 70 mm · 4 por A4', cat: 'pap' },
  { f: 'art-envelope-vale-presente.jpg', name: 'Envelope do vale-presente', size: '110 × 80 mm', cat: 'pap' },
  { f: 'art-adesivo-lacre.png', name: 'Adesivo de lacre', size: 'Ø 40 mm · 24 por A4', cat: 'pap' },
  { f: 'art-fita-personalizada.jpg', name: 'Fita personalizada', size: '25 mm · repetição de 64 mm', cat: 'pap' },
].map((a) => ({ ...a, local: `assets/case/${a.f}`, spec: a.size }));

// Stories: fotos originais do ensaio, só com ajuste de luz.
export const STORIES = [17, 18, 19, 20, 21, 22, 23, 24, 25, 26].map((n) => c(`story-${n}.jpg`, `Story ${n - 16}`, 'Stories oficiais · fotos do ensaio'));
export const FEED = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => c(`feed-0${n}.jpg`, `Carrossel · card ${n}`, 'Feed oficial · fotos do ensaio'));
export const CONTATO = [1, 2, 3, 4, 5, 6, 7].map((n) => c(`contato-0${n}.jpg`, `Folha de contato ${n}/7`, '193 fotos · ensaio de 18/11'));

// Galeria giratória: as fotos selecionadas.
export const GALLERY = ['e01', 'e16', 'e17', 'e18', 'e19', 'e21', 'e13', 'e14', 'e15', 'e06', 'e12', 'e03'];

// A coleção fotografada.
export const PRODUCTS = [
  { name: 'Caixa com 4', mk: 'e10' }, { name: 'Caixas com 6', mk: 'e05' }, { name: 'Avulsos', mk: 'e11' },
  { name: 'Mini árvore', mk: 'e08' }, { name: 'Guirlanda', mk: 'e07' }, { name: 'Torres', mk: 'e04' },
  { name: 'Macaron cake', mk: 'e09' }, { name: 'Brindes natalinos', mk: 'e20' }, { name: 'Cestas de Natal', mk: 'e02' },
];

// Linha do tempo (datas de criação das pastas e arquivos da campanha, 2026).
export const TIMELINE = [
  { d: '13 out', t: 'Início', p: 'Abertura do projeto e apresentação da campanha de Natal para o ateliê.' },
  { d: '23–24 out', t: 'Conceito e desdobramentos', p: '32 peças propostas; 26 aprovadas para desdobrar em embalagens, papelaria e digital.' },
  { d: '24 out', t: 'Catálogo e controles', p: 'Primeiro catálogo de 12 páginas, índice e inventário de todos os arquivos.' },
  { d: '27 out', t: 'Revisão de cores', p: '13 famílias de artes planas em vetor, em versão CORES e PRETO NO BRANCO para a gráfica.' },
  { d: '18 nov', t: 'Ensaio fotográfico', p: '193 fotos com a família, os produtos e as embalagens da coleção.' },
  { d: '22 nov', t: 'Seleção e tratamento', p: 'Folha de contato, tratamento de cor (LUT “Natal Feed Intenso”) e catálogo com fotos oficiais.' },
  { d: '24–25 nov', t: 'Carrosséis', p: '13 versões de carrossel (V46 a V58) até a aprovação: fotos originais, sem cenário artificial.' },
  { d: '26 nov', t: 'Stories', p: '26 stories montados a partir das fotos do ensaio.' },
  { d: '28 nov', t: 'Entrega oficial', p: '119 arquivos: feed, carrosséis, stories, catálogo, legendas e as 11 fotos selecionadas.' },
];

export const NUMBERS = [
  { n: 32, l: 'peças propostas' },
  { n: 26, l: 'aprovadas para desdobrar' },
  { n: 13, l: 'famílias gráficas' },
  { n: 193, l: 'fotos no ensaio' },
  { n: 13, l: 'versões de carrossel' },
  { n: 119, l: 'arquivos na entrega final' },
];

// Paleta (amostrada das artes planas e das fotos).
export const PALETTE = [
  { name: 'Ouro do logo', hex: '#CFA154', deco: '#FFF3D6', icon: 'estrela', text: 'O dourado do logotipo, da fita e do lacre.' },
  { name: 'Ouro do padrão', hex: '#AC7C2B', deco: '#FFF3D6', icon: 'floco', text: 'Os losangos do padrão gráfico nas caixas.' },
  { name: 'Vermelho Noël', hex: '#B21827', deco: '#F8E3A6', icon: 'guirlanda', text: 'Advento, tag e as caixas vermelhas.' },
  { name: 'Creme', hex: '#FEF7EA', deco: '#B21827', icon: 'bala', text: 'O fundo das embalagens, do vale e do catálogo.' },
  { name: 'Vinho', hex: '#7A1B24', deco: '#F8E3A6', icon: 'estrela', text: 'Títulos e fundos profundos.' },
  { name: 'Pinheiro', hex: '#1F3A2A', deco: '#CFA154', icon: 'floco', text: 'O verde escuro do rodapé dos carrosséis e stories.' },
  { name: 'Pistache', hex: '#8DB84A', deco: '#B21827', icon: 'guirlanda', text: 'O verde dos macarons da guirlanda e da árvore.' },
  { name: 'Preto K100', hex: '#1A1A1A', deco: '#F4F4F1', icon: 'bala', text: 'A versão preto no branco, para impressão econômica.' },
];
