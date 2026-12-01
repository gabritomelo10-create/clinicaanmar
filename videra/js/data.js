// Conteúdo do Brandbook VÍDERA (Guia da Marca, BRITTO* GROUP).

export const C = {
  noite: '#161514', carvao: '#232220',
  horizon: '#6A3FA0', pulse: '#8A00F5', lilac: '#9E76A8', lavender: '#A094F6',
  motion: '#FD8B20', everyday: '#F89C25', beige: '#FDE5BF', white: '#F7F4EF',
};

export const PALETTE = [
  { name: 'Horizon Purple', hex: '#6A3FA0', rgb: 'R106 G63 B160', fam: 'roxo' },
  { name: 'Pulse Violet', hex: '#8A00F5', rgb: 'R138 G0 B245', fam: 'roxo' },
  { name: 'Urban Lilac', hex: '#9E76A8', rgb: 'R158 G118 B168', fam: 'roxo' },
  { name: 'Flow Lavender', hex: '#A094F6', rgb: 'R160 G148 B246', fam: 'roxo' },
  { name: 'Motion Orange', hex: '#FD8B20', rgb: 'R253 G139 B32', fam: 'laranja' },
  { name: 'Everyday Orange', hex: '#F89C25', rgb: 'R248 G156 B37', fam: 'laranja' },
  { name: 'Presence Beige', hex: '#FDE5BF', rgb: 'R253 G229 B191', fam: 'laranja' },
  { name: 'Living White', hex: '#F7F4EF', rgb: 'R247 G244 B239', fam: 'laranja' },
];

export const PILLARS = [
  { key: 'energia', name: 'Energia', shape: 'star', form: 'A estrela', meaning: 'a centelha de energia', quote: 'Se não for pra ir com <b>energia</b>, não é VÍDERA.', war: ['Mesmice', 'Rotina', 'Moleza'] },
  { key: 'profundidade', name: 'Profundidade', shape: 'tri', form: 'O triângulo para baixo', meaning: 'indica a profundidade', quote: 'Conteúdo real vem de <b>dentro</b> pra <b>fora</b>.', war: ['Superficial', 'Artificial', 'Genérico'] },
  { key: 'memorias', name: 'Memórias', shape: 'frame', form: 'O retângulo', meaning: 'forma uma polaroid', quote: 'Toda <b>jornada</b> tem uma história que <b>merece</b> ser contada.', war: ['Medo de se arriscar', 'Vida automática', 'Coleção de arrependimentos'] },
];

// Formas dos elementos gráficos, em caixa 100×100.
export const SHAPES = {
  // estrela de 4 pontas: quatro arcos côncavos centrados nos cantos do quadrado
  star: 'M50 0A50 50 0 0 0 100 50A50 50 0 0 0 50 100A50 50 0 0 0 0 50A50 50 0 0 0 50 0Z',
  tri: 'M9 10H91L50 92Z',
  frame: 'M8 7H92V67H8Z',
};

export const driveImg = (id, w = 1600) => `https://lh3.googleusercontent.com/d/${id}=w${w}`;
export const driveThumb = (id, w = 1600) => `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;
export const driveView = (id) => `https://drive.google.com/file/d/${id}/view`;

// `local`: cópia leve no repositório; `id`: arquivo original no Drive (público).
export const MK = {
  cartao: { id: '1w7tAhg1hHsG8pBcHxnPDS6Idsa-IcWDq', local: 'assets/mockup-cartao.jpg', name: 'Cartões de visita', spec: 'Versões escura e clara, borda em degradê' },
  agenda: { id: '1-vbCeBrCJ02rqEh-OdAa1VIGG9qSK2z-', local: 'assets/mockup-agenda.jpg', name: 'Agenda', spec: '“Se não for com energia, não é VÍDERA!”' },
  camisa: { id: '1Dt1iA2SoTzH11iK6c9iB-rf5zmXQDony', local: 'assets/mockup-camisa.jpg', name: 'Camiseta', spec: 'Logo branca e faixa em degradê nos ombros' },
  papelaria: { id: '1pK1TU0Ur13K375Yii-5kyNJypVw2C4Jr', name: 'Papelaria', spec: 'Conjunto institucional' },
  cracha: { id: '1igdNdV_d7mqtG4DB8_V9XEOrEGeig3tZ', name: 'Crachá', spec: 'Identificação da equipe' },
  copos: { id: '1tmTt3Pzc6IVv-WZY6ygMMLM5-9wDAW_5', name: 'Copos', spec: 'Três versões de estampa' },
  posters: { id: '1zVSCg9gRYl6AfB_T1kvbECV3ZocFHKnf', name: 'Pôsteres', spec: 'Peças de parede e campanha' },
};
export const CROPS = {
  agenda: { ...MK.agenda, local: 'assets/crop-agenda.jpg' },
  camisa: { ...MK.camisa, local: 'assets/crop-camisa.jpg' },
  cartao: { ...MK.cartao, local: 'assets/crop-cartao.jpg' },
};
export const MOCKUPS = Object.values(MK);

// Fotos das fundadoras: coloque os arquivos em videra/assets/ com estes nomes.
export const FOUNDERS = [
  { name: 'Ana Vitória', role: 'Founder', syl: 'VÍ', photo: 'assets/founder-ana.jpg', color: '#FD8B20' },
  { name: 'Raquel Cabral', role: 'Founder', syl: 'RA', photo: 'assets/founder-raquel.jpg', color: '#A094F6' },
];

export const PATTERN_IMG = '1_NsRRg6hAD2JbAhWcRxpKVF0v9DAnZTR';
