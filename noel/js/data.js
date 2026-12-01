// Conteúdo da campanha Noël Sucré (Tete Ateliê Sucré), a partir do catálogo e dos mockups aprovados.

export const driveImg = (id, w = 1600) => `https://lh3.googleusercontent.com/d/${id}=w${w}`;
export const driveThumb = (id, w = 1600) => `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;
export const driveView = (id) => `https://drive.google.com/file/d/${id}/view`;

const a = (f) => `assets/${f}.jpg`;
// `local`: cópia leve no repositório; `id`: arquivo aprovado no Drive.
export const MK = {
  caixaVisor: { local: a('caixa-visor'), id: '1Dqr8LYcaFRyeXYtTCp2Q-DGkBrKRkRxC', name: 'Caixa retangular com visor', spec: 'Seis macarons à mostra, padrão dourado e laço de cetim' },
  caixaQuadrada: { local: a('caixa-quadrada'), id: '1L921E9xiilq2RQHRSnGVqucevvHJLqlh', name: 'Caixa quadrada com tampa', spec: 'Nove macarons e o monograma tt na tampa' },
  caixaGuirlanda: { local: a('caixa-guirlanda'), id: '1QKLi4oTjbTnb3J6PGOVaFR8CAdbxJb6X', name: 'Caixa redonda da guirlanda', spec: 'Tampa com o QR “Um carinho de volta”' },
  embArvore: { local: a('emb-arvore'), id: '1Y26QubVz7VRuqRdabThyCCbx8T4Hg0tQ', name: 'Embalagem da árvore', spec: 'Cubo transparente, padrão e logo na base' },
  embCake: { local: a('emb-macaron-cake'), id: '1jPFI2edmH_fqHpUgaTSdBZxFMFWxtOUh', name: 'Embalagem do macaron cake', spec: 'Caixa transparente com cartão de QR' },
  advento: { local: a('advento'), id: '1l2glDOPS6WlSYeZqohcsTq66lX1HwZRh', name: 'Advento Sucré', spec: 'Árvore com 24 gavetas numeradas' },
  embIndividual: { local: a('emb-individual'), id: '11ZVPXRW4PsicwdEVW-pwcujG9M-mnPbb', name: 'Embalagem individual com tag', spec: 'Saquinho com cordão dourado e tag natalina' },
  caixaLivro: { local: a('caixa-livro'), id: '1gdGyOQY87LtfYPuqr3fhQmdZ6WKjzAQw', name: 'Caixa-livro corporativa', spec: '12 macarons; a tampa diz “Celebre o que torna a vida mais doce.”' },
  vale: { local: a('vale-presente'), id: '1_1bFMKhPLi07C6n8p4UUIgi8XRdEgeFQ', name: 'Vale-presente', spec: 'Frente e verso com dourado e padrão' },
  envelope: { local: a('envelope'), id: '1JLDZrimGDKHG7Mjj86Zw7vzY39sDxmDq', name: 'Envelope do vale-presente', spec: 'Creme com padrão e logo dourados' },
  fita: { local: a('fita'), id: '1Rb3FDLMFeWt2VSApOB2G2dlMMr4xFE8r', name: 'Fita personalizada', spec: 'Cetim champanhe com o logo em dourado' },
  lacre: { local: a('lacre'), id: '16KweIvty3blAIey67foz9NwKeky9hhuk', name: 'Adesivo de lacre', spec: 'Logo dourado com anel de losangos' },
  postLancamento: { local: a('post-lancamento'), id: '18z-8Mxq8kzY8dWN4wtl48JE4G4mTrjcS', name: 'Post de lançamento', spec: '“Celebre o que torna a vida mais doce.”' },
  postCorporativo: { local: a('post-corporativo'), id: '1hiNWTfEHQXdTwk0iYIN6Wl53kT_hWrTg', name: 'Presentes corporativos', spec: '“Reconheça quem fez parte do seu ano.”' },
  carinho: { local: a('carinho-de-volta'), id: '1Rej1ywgxem0iJY39dZIo_vqk0hPffbOv', name: 'Um carinho de volta', spec: '“Quem te presenteou também merece um carinho.”' },
  preVenda: { local: a('pre-venda'), id: '1uxBMhAY2ZwSxCldtcpV70_tz-8OkflKl', name: 'Pré-venda exclusiva', spec: '“Seu Natal começa antes.”' },
  postGuirlanda: { local: a('post-guirlanda'), id: '1aTp6cQuLlpsKyJIMB6qzNE1xEn_KFTnR', name: 'Guirlanda de macarons', spec: '“Para reunir, celebrar e compartilhar.”' },
  postArvore: { local: a('post-arvore'), id: '1V4x9YrPA9tyxhCRmenh2YBKVh0iQBlgD', name: 'Árvore de macarons', spec: '“Um Natal doce em cada detalhe.”' },
  postCake: { local: a('post-macaron-cake'), id: '1CrsfV591eLHqkGMT69oAGmTTxNHH7Nkd', name: 'Macaron cake', spec: '“O encontro merece um doce à altura.”' },
  postVale: { local: a('post-vale'), id: '1KbwKP7-XqNxeNy4ii7_1YUis_wOoTv9S', name: 'Post do vale-presente', spec: '“O carinho é seu. A escolha é de quem recebe.”' },
  postCaixas: { local: a('post-caixas'), id: '1ILwmoiH9wYSXC-GeTJLFtojWjAY6Ezj0', name: 'Caixas natalinas', spec: '“Para quem adoça a sua vida.”' },
  capaCatalogo: { local: a('capa-catalogo'), id: '1NtiD__qI-gKQMCK9K_Sxd-z4E4u0qPwR', name: 'Capa do catálogo', spec: 'Coleção de Natal · 12 páginas' },
  banner: { local: a('banner-whatsapp'), id: '1AtydhILBf3yM1i-eBeknPt4-9jSBPpl4', name: 'Banner do WhatsApp', spec: 'A coleção completa' },
  perfilWpp: { local: a('perfil-whatsapp'), id: '1iM4P7BojRMGe2JSga3rvS6MfRrwS1LsG', name: 'Perfil do WhatsApp', spec: 'Logo dourado sobre veludo' },
  destaque: { local: a('destaque'), id: '1y5cbjuypswPDGumRLQdXrol4NEKgyRFi', name: 'Destaque do Instagram', spec: 'Ícone de presente sobre veludo' },
  story: { local: a('story-interativo'), id: '1VKK9QnmshX-iRoytZiKEBPXDrm8pQpnh', name: 'Story interativo', spec: '“Quem deixa o seu Natal mais doce?”' },
  perfilTT: { local: a('perfil-tt'), id: '1wpQA-cOIpVgaHmnX23auSny5Sts4dAuF', name: 'Perfil tt Natal', spec: 'Monograma tt sobre veludo' },
  catP03: { local: a('catalogo-p03'), name: 'Catálogo · Caixas natalinas', spec: 'Página 03' },
  catP06: { local: a('catalogo-p06'), name: 'Catálogo · Árvore de macarons', spec: 'Página 06' },
  catP07: { local: a('catalogo-p07'), name: 'Catálogo · Macaron cake', spec: 'Página 07' },
};

// Catálogo: páginas 03 a 10 (o Advento tem seção própria).
export const PRODUCTS = [
  { name: 'Caixas natalinas', mk: 'postCaixas', tagline: 'Para quem adoça a sua vida.', text: 'Macarons redondos com decorações de Natal, em caixas para presentear. Composição e sabores alinhados com o ateliê.', tags: ['Visor', 'Quadrada', 'Caixa-livro'] },
  { name: 'Macarons individuais', mk: 'embIndividual', tagline: 'Pequenos gestos. Grandes sorrisos.', text: 'Um macaron, um carinho. Embalagens individuais com tag natalina para lembranças e confraternizações.', tags: ['Tag natalina', 'Lembrancinhas'] },
  { name: 'Guirlanda de macarons', mk: 'postGuirlanda', tagline: 'Para reunir, celebrar e compartilhar.', text: 'Macarons em uma composição circular para o centro da mesa. Um convite a dividir o doce e prolongar o encontro.', tags: ['Centro de mesa', 'Caixa redonda'] },
  { name: 'Árvore de macarons', mk: 'postArvore', tagline: 'Um Natal doce em cada detalhe.', text: 'Macarons em formato de árvore, com decorações natalinas e estrela no topo. Para presentear e celebrar à mesa.', tags: ['Estrela no topo', 'Cubo transparente'] },
  { name: 'Macaron cake', mk: 'postCake', tagline: 'O encontro merece um doce à altura.', text: 'O macaron em uma versão para compartilhar. Para a hora em que a sobremesa chega e a conversa continua.', tags: ['Para compartilhar'] },
  { name: 'Presentes corporativos', mk: 'postCorporativo', tagline: 'Reconheça quem fez parte do seu ano.', text: 'Para colaboradores, clientes e parceiros. Caixa-livro com 12 macarons; outros formatos sob consulta.', tags: ['Caixa-livro', '12 macarons'] },
  { name: 'Vale-presente', mk: 'postVale', tagline: 'O carinho é seu. A escolha é de quem recebe.', text: 'Um convite para escolher um momento mais doce. Defina o valor e confirme as condições de uso com o ateliê.', tags: ['Cartão', 'Envelope'] },
];

export const PACKS = ['caixaVisor', 'caixaQuadrada', 'caixaGuirlanda', 'embArvore', 'embCake', 'advento', 'embIndividual', 'caixaLivro', 'vale', 'envelope', 'fita', 'lacre'];

export const DIGITAL = ['postLancamento', 'story', 'preVenda', 'postCorporativo', 'carinho', 'postCaixas', 'postGuirlanda', 'postArvore', 'capaCatalogo', 'catP03', 'perfilWpp', 'destaque'];

// Catálogo, páginas 11 e 12, e post de pré-venda.
export const STEPS = [
  { name: 'Pré-venda exclusiva', mk: 'preVenda', text: 'No grupo, você pode reservar seus macarons natalinos um dia antes da abertura geral.' },
  { name: 'Escolha o seu presente', mk: 'capaCatalogo', text: 'Conte qual formato combina, informe a quantidade e a data. O ateliê confirma composição, sabores e disponibilidade.' },
  { name: 'Presenteie com afeto', mk: 'caixaGuirlanda', text: 'Cada embalagem leva um QR: “Um carinho de volta. Escaneie e agradeça.”' },
  { name: 'Um carinho de volta', mk: 'carinho', text: 'Recebeu um presente especial? Escaneie, agradeça e surpreenda quem presenteou você.' },
];

// Paleta (tons observados nas peças aprovadas; ouro exato do vetor oficial).
export const PALETTE = [
  { name: 'Ouro Noël', hex: '#CE9C3F', deco: '#FFF3D6', icon: 'estrela', text: 'O dourado do logotipo, das fitas, do padrão e dos lacres.' },
  { name: 'Vermelho Natal', hex: '#B3121A', deco: '#F8E3A6', icon: 'floco', text: 'O vermelho das caixas, do Advento e dos macarons de floco de neve.' },
  { name: 'Vinho', hex: '#7A1B24', deco: '#F8E3A6', icon: 'guirlanda', text: 'Títulos do catálogo e dos posts.' },
  { name: 'Veludo', hex: '#4A0710', deco: '#E2BD6A', icon: 'estrela', text: 'O fundo de veludo profundo: perfis, destaques e pré-venda.' },
  { name: 'Pinheiro', hex: '#4C6B3A', deco: '#F8E3A6', icon: 'guirlanda', text: 'O verde dos macarons, das guirlandas e do envelope.' },
  { name: 'Floresta', hex: '#212E1A', deco: '#E2BD6A', icon: 'floco', text: 'O verde escuro dos posts da árvore e das caixas.' },
  { name: 'Creme', hex: '#FAE9D0', deco: '#CE9C3F', icon: 'bala', text: 'O fundo das embalagens, do vale-presente e do catálogo.' },
  { name: 'Champanhe', hex: '#E8D3A8', deco: '#9A6D22', icon: 'floco', text: 'O cetim da fita e o brilho das luzes.' },
];
