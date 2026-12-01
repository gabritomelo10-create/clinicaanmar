# ANMAR · Brandbook interativo

Apresentação interativa da marca **Clínica ANMAR — “Plenitude”**, feita a partir do Guia da Marca e dos arquivos da pasta oficial no Google Drive.

## Seções

1. **Herói 3D** — o símbolo AM extrudado em dourado metálico (Three.js), com luz que segue o mouse, partículas em profundidade (bokeh) e rotação por arraste.
2. **Manifesto** — o texto acende palavra a palavra conforme a rolagem.
3. **O conceito** — sequência fixada na rolagem: *Ângelo* + *Marina* → **ANMAR** → **AMAR** → o símbolo se desenha.
4. **Construção do símbolo** — grade, guias, contorno, preenchimento e assinatura, passo a passo.
5. **Essência** — os quatro pilares (Deus, Saúde, Família, Trabalho) em cards com inclinação 3D e luz no hover.
6. **Assinatura** — versões principal, negativa, monocromática e símbolo, com área de proteção e download do SVG.
7. **Paleta** — Marfim, Areia, Dourado e Taupe (HEX, RGB, CMYK); clique para copiar.
8. **Tipografia** — Baskerville e Inter, com testador ao vivo.
9. **Texturas** — pattern “Camadas Translúcidas” gerado em tempo real a partir do símbolo (paralaxe com o mouse) + os patterns oficiais.
10. **Showroom 3D** — mockups refeitos em 3D: cartão de visita (vira), caderno (abre), garrafa (gira), crachá e cordão (balança e vira) e fachada letra-caixa (acende a iluminação noturna).
11. **Aplicações** — carrossel horizontal com os mockups em destaque e galeria completa (27 mockups oficiais) com filtros e lightbox.
12. **Digital** — stories em celular 3D, destaques, feed e a proposta do site num notebook.
13. **Marca em movimento** — as animações da marca (vídeos do Drive).

## Como rodar

Os scripts usam módulos ES, então o site precisa ser servido por HTTP (abrir o `index.html` direto do disco não funciona):

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

Também funciona em qualquer hospedagem estática (GitHub Pages, Netlify, Vercel).

## Arquivos

- `index.html`, `css/style.css` — estrutura e estilo.
- `js/main.js` — interações, rolagem suave (Lenis) e animações (GSAP + ScrollTrigger).
- `js/hero3d.js`, `js/showroom.js`, `js/three-common.js`, `js/textures.js` — cenas 3D (Three.js).
- `js/brand-paths.js` — vetores oficiais do símbolo e da assinatura (extraídos de `Logo_principal_EDITAVEL.svg`).
- `js/data.js` — paleta, pilares e IDs dos arquivos do Drive.
- `assets/` — logos em SVG.

## Observações

- Os mockups, patterns e peças digitais são carregados diretamente da pasta do Google Drive, que está compartilhada como “qualquer pessoa com o link”. Se o compartilhamento for removido, as imagens dão lugar a um marcador com o símbolo.
- Bibliotecas por CDN: Three.js 0.160, GSAP 3.12.5, Lenis 1.1.13 e Google Fonts (Libre Baskerville como substituta web da Baskerville, e Inter).
- Respeita `prefers-reduced-motion`.

---

# VÍDERA · Brandbook interativo (`/videra/`)

Página da marca **VÍDERA Publicidade** (“Extrair o melhor de cada marca”), feita a partir do brandbook e dos arquivos da pasta VÍDERA PUBLICIDADE no Drive da BRITTO* GROUP. Apresentação guiada por imagens: cada seção traz um mockup oficial, com pouco texto, na fonte da marca (Bricolage Grotesque).

- **Abertura** com o pattern oficial (estrela, triângulo e quadro) sobre o degradê da marca; as formas acendem sob o mouse. A logo (vetorizada de `LOGO PRETO.png`) monta os recortes em degradê.
- **Conceito do logotipo**: a história monta a logo — VÍ de Vitória, RA de Raquel, de uma pra outra e de volta, o caminho vira os recortes em degradê: “Movimento. Ação.”
- **Origem** (VIDERE → VÍDERA → VIDA) com a agenda entrando em foco; frase-manifesto sobre a camiseta.
- **Pilares** em painéis com imagem que se abrem e mostram a “guerra contra”.
- **Elementos gráficos**: uma forma para cada valor — estrela = Energia (a centelha), triângulo para baixo = Profundidade, retângulo = Memórias (a polaroid) — e o pattern interativo.
- **Logotipo** (4 versões), **cores**, **tipografia** e **promessa**.
- **Galeria giratória**: todos os mockups num anel 3D em CSS que gira sozinho, com arraste e inércia, setas, giro extra no scroll e clique para ampliar (sem WebGL).
- Créditos BRITTO* GROUP no topo, em uma seção final e no rodapé.

Endereço com o GitHub Pages ativado: `https://gabritomelo10-create.github.io/clinicaanmar/videra/`

---

## Case Noël Sucré — como a BRITTO* desenvolveu a campanha de Natal da Tete Ateliê Sucré (`/noel/`)

Página da campanha **Noël Sucré** (“Celebre o que torna a vida mais doce.”), feita a partir da pasta TETE ATELIÊ SUCRÉ no Drive: **só fotos reais do ensaio** (nenhuma imagem de IA), padrão gráfico oficial, logotipo vetorial (fita) e texto do catálogo.

- **Abertura** em veludo com o padrão de losangos dourados que acende sob o mouse, neve dourada e luzes desfocadas em profundidade. O “o” do logotipo é o enfeite: ele balança com o mouse, com o clique e com a rolagem.
- **Conceito do logotipo** (rolagem fixa): o fio dourado desce, o enfeite cai, a estrela brilha, as letras formam “Noël” e “Sucré” assina.
- **Padrão gráfico** interativo: acende ao passar o mouse, clique para uma onda de losangos; fundos creme, veludo e pinheiro.
- **Cores** numa caixa de macarons que se abre na rolagem; clique em cada macaron para ver o tom e copiar o código.
- **Tipografia** com campo para escrever uma mensagem de Natal.
- **Coleção** com os produtos do carrossel (caixas com 4 e 6, avulsos, mini árvore, guirlanda, torres, macaron cake, brindes, cestas), **galeria giratória** do ensaio, **celular** com o carrossel publicado e **jornada** (pré-venda → presente → “Um carinho de volta”).
- Créditos BRITTO* GROUP no topo, em uma seção final e no rodapé.

Fotos em `noel/assets/ensaio/` (JPG otimizados das pastas “03 — FOTOS DO ENSAIO” e das fontes do Carrossel V48).

Endereço com o GitHub Pages ativado: `https://gabritomelo10-create.github.io/clinicaanmar/noel/`
