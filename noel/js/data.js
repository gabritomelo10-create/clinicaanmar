// Conteúdo da campanha Noël Sucré (Tete Ateliê Sucré).
// Só fotos reais do ensaio (pasta “03 — FOTOS DO ENSAIO” e fontes do Carrossel V48); nada gerado por IA.

export const driveImg = (id, w = 1600) => `https://lh3.googleusercontent.com/d/${id}=w${w}`;
export const driveThumb = (id, w = 1600) => `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;
export const driveView = (id) => `https://drive.google.com/file/d/${id}/view`;

const e = (n, name, spec, id) => ({ local: `assets/ensaio/ensaio-${String(n).padStart(2, '0')}.jpg`, name, spec, id });
const s = (f, name, id) => ({ local: `assets/ensaio/slide-${f}.jpg`, name, spec: 'Carrossel da coleção · Instagram', id });

export const MK = {
  e01: e(1, 'Cesta de Natal', 'Caixa vermelha com macarons, café e mimos', '1sUPrMvgU9OvHs6oBbj8GnHeYL-A58Zhy'),
  e02: e(2, 'Cesta de Natal', 'Caixa vermelha com macarons e caneca'),
  e03: e(3, 'Para presentear a dois', 'Cesta de Natal aberta'),
  e04: e(4, 'Torre de macarons', 'Árvores, laços e azevinhos em cinco andares'),
  e05: e(5, 'Caixas com 6 macarons', 'Vermelha, verde e branca'),
  e06: e(6, 'Caixa com visor e fita Noël Sucré', 'Fita dourada com o logotipo', '1RmDDJ2lyxLlrWvZAtCqkHWlsfQ-oI_Fl'),
  e07: e(7, 'Guirlanda de macarons', 'Caixa redonda com fita vermelha Noël'),
  e08: e(8, 'Mini árvore de macarons', 'Em caixa branca'),
  e09: e(9, 'Macaron cake', 'Recheio de creme e frutas vermelhas'),
  e10: e(10, 'Caixa com 4 macarons', 'Tag “Doces momentos fazem um Natal mais doce”'),
  e11: e(11, 'Macarons avulsos', 'Árvore, laço e flor de Natal'),
  e12: e(12, 'Caixa com 6 macarons', 'Azevinho, estrela e flor', '16U3rGko1-jcpPf9MhNmMHuLtlLWfb1q6'),
  e13: e(13, 'Detalhe', 'Macaron com laço de açúcar e fita Noël', '1eV4V-Gkhm-qUuvYRvKqAHvlQ221sTwBp'),
  e14: e(14, 'Café com macaron', 'Mesa posta de Natal', '1oZANRv6DtOK5If56va6sM0TBo62i3W66'),
  e15: e(15, 'Luz de Natal', 'Macarons verdes, vermelhos e dourados', '1kzsNxuMlPJGogEkFMudmOwEbajoqnHkO'),
  e16: e(16, 'A mini árvore', 'Abrindo o presente', '19btKy3QRTv2s1ZW5P3zfOVHP0YC33yV7'),
  e17: e(17, 'A guirlanda', 'Pronta para a mesa', '1Ojk12wcWzSUVOx0OxtnVLTP6kb1ZNBdx'),
  e18: e(18, 'Dividir o doce', 'Um macaron, um carinho', '1t_6hvb9yhtrtuhGa0mzoT9yQnnh3OVHK'),
  e19: e(19, 'Olhos de Natal', 'Macarons de árvore e de flor', '1nmzkaYECmhxulcgOpulCxNOtC4cWwmNm'),
  e20: e(20, 'Brindes natalinos', 'Macarons para presentear'),
  e21: e(21, 'Macaron cake', 'A fatia', '1-p8fHMwlYgruJIvo4TJu678EiR9Ndex3'),
  sCaixa4: s('caixa-4', 'Caixa com 4 Macarons', '1mBSfhM7cQorNxHJlZpnlIzqbqG5S-ZOX'),
  sCaixa6: s('caixa-6', 'Caixas com 6 Macarons', '1N-6gi54graaIJXI9wqvgHd4B8guOzYwx'),
  sAvulsos: s('avulsos', 'Macarons Avulsos', '1nr-BHA_xTGbSrwJT0CAOeki2I16sUmND'),
  sMini: s('mini-arvore', 'Mini Árvore de Macarons', '1VVxFxZx_Vd4Bidjj-GyJrnbotEG5f9je'),
  sGuirlanda: s('guirlanda', 'Guirlanda de Macarons', '1nCzDxtqkbEOyAAnCQ-6SH85yoPQ-2n24'),
  sTorres: s('torres', 'Torres de Macarons', '13wZH7_VJeOWmF8olaRa6Qk-CxGCgBEMz'),
  sCake: s('macaron-cake', 'Macaron Cake', '141fFQCgAe7-6gDCpWfm6Jrbo7OZZQw3u'),
  sBrindes: s('brindes-natalinos', 'Brindes Natalinos', '18T9tZ6J8TeFzir4sTsc2JsHZ1DK5hmp5'),
  sCesta1: s('cesta-natal-1', 'Cesta de Natal #1', '1XNJ-0gHI_qak7iFjjxnDVptoJ99Ov7L4'),
  sCesta2: s('cesta-natal-2', 'Cesta de Natal #2', '1CJ0lCKAVMUv-Q_rFCIKu6zBsK8bT9TW4'),
};

// A coleção, na ordem do Carrossel V48. Frases do catálogo quando existem.
export const PRODUCTS = [
  { name: 'Caixa com 4 macarons', mk: 'e10', tagline: 'Doces momentos fazem um Natal mais doce.', text: 'Caixa branca com quatro macarons decorados, fechada com a fita Noël Sucré.', tags: ['4 macarons', 'Tag natalina'] },
  { name: 'Caixas com 6 macarons', mk: 'e05', tagline: 'Para quem adoça a sua vida.', text: 'Macarons redondos com decorações de Natal, em caixas para presentear. Composição e sabores alinhados com o ateliê.', tags: ['Vermelha', 'Verde', 'Branca'] },
  { name: 'Macarons avulsos', mk: 'e11', tagline: 'Pequenos gestos. Grandes sorrisos.', text: 'Um macaron, um carinho. Árvore, laço e flor de Natal em cada um.', tags: ['Lembrancinhas'] },
  { name: 'Mini árvore de macarons', mk: 'e08', tagline: 'Um Natal doce em cada detalhe.', text: 'Macarons em formato de árvore, com decorações natalinas. Para presentear e celebrar à mesa.', tags: ['Caixa branca'] },
  { name: 'Guirlanda de macarons', mk: 'e07', tagline: 'Para reunir, celebrar e compartilhar.', text: 'Macarons em uma composição circular para o centro da mesa. Um convite a dividir o doce e prolongar o encontro.', tags: ['Centro de mesa', 'Caixa redonda'] },
  { name: 'Torres de macarons', mk: 'e04', tagline: 'Para o centro da festa.', text: 'Macarons empilhados em torre, com árvores, laços e azevinhos de açúcar.', tags: ['Vários andares'] },
  { name: 'Macaron cake', mk: 'e09', tagline: 'O encontro merece um doce à altura.', text: 'O macaron em uma versão para compartilhar. Para a hora em que a sobremesa chega e a conversa continua.', tags: ['Para compartilhar'] },
  { name: 'Brindes natalinos', mk: 'e20', tagline: 'Reconheça quem fez parte do seu ano.', text: 'Para colaboradores, clientes e parceiros. Formatos sob consulta.', tags: ['Corporativo'] },
  { name: 'Cestas de Natal', mk: 'e03', tagline: 'Presentes com afeto.', text: 'Caixa vermelha com macarons e mimos para a ceia. Duas versões: Cesta de Natal #1 e #2.', tags: ['#1', '#2'] },
];

// Galeria giratória: o ensaio.
export const GALLERY = ['e01', 'e16', 'e17', 'e18', 'e19', 'e21', 'e13', 'e14', 'e15', 'e06', 'e12', 'e02'];

// Celular: o carrossel publicado (slides feitos com as fotos do ensaio).
export const DIGITAL = ['sCaixa4', 'sCaixa6', 'sAvulsos', 'sMini', 'sGuirlanda', 'sTorres', 'sCake', 'sBrindes', 'sCesta1', 'sCesta2'];

// Catálogo, páginas 11 e 12.
export const STEPS = [
  { name: 'Pré-venda exclusiva', mk: 'e12', text: 'No grupo, você pode reservar seus macarons natalinos um dia antes da abertura geral.' },
  { name: 'Escolha o seu presente', mk: 'e14', text: 'Conte qual formato combina, informe a quantidade e a data. O ateliê confirma composição, sabores e disponibilidade.' },
  { name: 'Presenteie com afeto', mk: 'e02', text: 'Valores, pagamento, retirada ou entrega são confirmados no atendimento.' },
  { name: 'Um carinho de volta', mk: 'e18', text: 'Recebeu um presente especial? Escaneie, agradeça e surpreenda quem presenteou você.' },
];

// Paleta tirada das fotos do ensaio e do vetor oficial (ouro).
export const PALETTE = [
  { name: 'Ouro Noël', hex: '#CE9C3F', deco: '#FFF3D6', icon: 'estrela', text: 'O dourado do logotipo e da fita Noël Sucré.' },
  { name: 'Vermelho Natal', hex: '#C8102E', deco: '#F8E3A6', icon: 'floco', text: 'O vermelho das caixas, das fitas e dos macarons de árvore.' },
  { name: 'Vinho', hex: '#7A1B24', deco: '#F8E3A6', icon: 'guirlanda', text: 'Títulos e detalhes; a cor das roupas do ensaio.' },
  { name: 'Veludo', hex: '#4A0710', deco: '#E2BD6A', icon: 'estrela', text: 'O fundo profundo da campanha.' },
  { name: 'Pistache', hex: '#8DB84A', deco: '#C8102E', icon: 'guirlanda', text: 'O verde claro dos macarons da guirlanda e da mini árvore.' },
  { name: 'Esmeralda', hex: '#0F6B3A', deco: '#F8E3A6', icon: 'floco', text: 'O verde do vestido e das caixas verdes.' },
  { name: 'Creme', hex: '#F3E3CC', deco: '#C8102E', icon: 'bala', text: 'Os macarons de baunilha, as caixas brancas e o fundo das peças.' },
  { name: 'Neve', hex: '#F4F4F1', deco: '#0F6B3A', icon: 'floco', text: 'A árvore nevada que acompanha todo o ensaio.' },
];
