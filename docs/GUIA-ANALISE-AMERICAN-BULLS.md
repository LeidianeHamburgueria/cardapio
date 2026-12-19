# Guia Detalhado de Análise — Referência American Bulls (`/cardapio` & `/`)

> **URL analisada:** `https://american-bulls.com/cardapio` (e página inicial `https://american-bulls.com/`)  
> **Escopo:** Engenharia reversa completa de identidade visual, design system (cores e tipografia), arquitetura técnica, modelos de layout desktop/mobile, fotografia, efeitos visuais (VFX), animações, interações, conteúdo e diretrizes de adaptação para o projeto **Taca Bacon**.

---

## 1. Resumo Executivo e Conceito Criativo

O site da **American Bulls** adota uma estética autoral de **Steakhouse / Hamburgueria Artesanal Noir** ("Noir Brass & Butcher-Paper Ticket"): fundo escuro profundo em carvão quente (`#0d0c09`), acentos em ouro queimado/latão (`#ce8e1b`, `#e2aa3d`, `#f7bd19`) e superfícies secundárias que simulam **papel kraft/creme envelhecido** (`#f3e6d0`) com **recortes serrilhados de ticket/comanda**.

### Diferenciais Centrais da Experiência
1. **SPA Unificada (`/` e `/cardapio`)**: Não existem duas páginas desconectadas. A home (`/`) e o cardápio (`/cardapio`) compartilham exatamente o mesmo shell, header HUD, tipografia, paleta e rodapé. Acessar `/cardapio` leva diretamente (deep-link) à seção `#menu-hub`.
2. **Motor Adaptativo por Orientação (Paisagem vs. Retrato)**:
   - **Desktop / Paisagem (`width > height`, classe `html.computador`)**: Experiência cinematográfica em palco fixo (`#palco` em `100vh`) controlada por scroll longo (`#trilho`, ~48.000 a 60.686 px), combinando vídeo hero, filme decodificado quadro-a-quadro em `<canvas>` e vitrine de balcão item por item (`N° 01` até `N° 38`).
   - **Mobile / Retrato (`height > width`, classe `html.celular` + `html.cardapio-lista`)**: Troca automaticamente o palco cinematográfico por uma **lista contínua vertical altamente usável**, com barra fixa horizontal de categorias (scroll-spy), cards em coluna única (2 colunas para cervejas) e atalho fixo para a **Lista Rápida**.
3. **Vitrine Sensorial + Redirecionamento Externo**: Não há carrinho nem checkout próprio. O site funciona como um **catálogo imersivo de alto apetite visual** que direciona o pedido final para **iFood** ou **WhatsApp** por unidade.

---

## 2. Arquitetura Técnica e Stack Observada

Uma descoberta crucial da análise: o site **não usa React, Next.js, Vue, Tailwind, Webflow ou WordPress**. Ele foi construído com **HTML5 + CSS3 modular + JavaScript Vanilla em ES Modules**, somado apenas ao **GSAP + ScrollTrigger** como biblioteca externa de animação.

### Estrutura Técnica Identificada no Site de Referência

| Camada | Implementação no American Bulls | Função |
| --- | --- | --- |
| **HTML & Meta** | SPA única (`color-scheme: dark`, `theme-color: #0d0c09`, `viewport-fit: cover`) | SEO, Open Graph (`og-american-bulls-hero-v3.jpg` 1200×630), favicons 32px/64px e CSP estrita (`script-src 'self'`) |
| **CSS Modular** | `site.css` (2.348 linhas), `conjunto-bebidas.css`, `gotas.css`, `cardapio-lista.css` (injetado dinamicamente no retrato) | Design tokens, palco 16:9, efeitos de ticket, condensação e lista mobile |
| **JS Modular (ES Modules)** | `inicio.js`, `site.js`, `config.js`, `dados.js`, `catalogo.js`, `camadas.js`, `painel.js`, `janela-unidade.js`, `borda-viva.js`, `conjunto-bebidas.js`, `gotas.js`, `cor-da-barra.js`, `cardapio-lista.js` | Separação limpa por responsabilidade (catálogo, UI, unidades, efeitos especiais) |
| **Animação de Scroll** | `vendor/gsap.min.js` + `vendor/ScrollTrigger.min.js` | Scrubbing sincronizado com scroll nas cenas desktop |
| **Motor de Vídeo** | `demux-mp4.js` + `motor-filme.js` (WebCodecs / MP4 Demuxer) | Decodifica `filme-computador-g8.mp4` (2520×1080) quadro-a-quadro em `<canvas>` |
| **Dados & APIs** | `/api/menu`, `/ab-api/pampulha/menu`, `centro-comida.json`, `mesa.json`, `gotas.json`, `conjuntos.json`, `retoque-filme.json` | Catálogo dinâmico por unidade (`revision`, `updatedAt`, `items`) e coordenadas visuais |

---

## 3. Sistema de Cores (Design Tokens Reais)

Todos os tokens abaixo foram extraídos diretamente de `:root` e dos estilos computados de `/css/site.css` e `/css/cardapio-lista.css`.

### 3.1 Variáveis Principais (`:root`)

| Token CSS | Valor Hex / CSS | Papel Visual |
| --- | --- | --- |
| `--preto` | `#0d0c09` | Fundo principal da página (carvão espresso super escuro) |
| `--creme` | `#f3e6d0` | Texto principal sobre escuro e cor base dos tickets/papéis |
| `--creme-claro` | `#fbf4e8` | Títulos hero, navegação HUD no topo e destaques claros |
| `--creme-fosco` | `#beb29d` | Descrições de pratos, textos secundários, metadados e rodapé |
| `--ouro` | `#ce8e1b` | Dourado metálico de badges, bordas de prêmios e acentos |
| `--ouro-claro` | `#e2aa3d` | Preços, eyebrows de categoria, ícones, divisórias e botão ouro |
| `--ouro-vivo` | `#f7bd19` | Amarelo-ouro vibrante do CTA `PEÇA AGORA`, sublinhado ativo e nome da unidade |
| `--papel` | `#f3e6d0` | Superfície de fundo para tickets e modais tipo comanda |
| `--tinta` | `#17120b` | Tinta escura (quase preto quente) para textos sobre papel creme |

### 3.2 Gradientes, Superfícies, Sombras e Overlays

| Elemento | Valor CSS Exato | Observação |
| --- | --- | --- |
| **CTA Primário (`PEÇA AGORA`)** | Fundo `#f7bd19`, Texto `#17110a`, Hover `#ffd04a` | Máximo contraste para conversão |
| **Botões Ticket** | Fundo `#f3e6d0` (padrão) ou `#e2aa3d` (`.botao-ouro`), Texto `#0d0c09` | Recorte lateral perfurado de ingresso/comanda |
| **Superfície Papel Envelhecido** | `radial-gradient(120% 90% at 30% 20%, #fbf2e2 0%, #f1e2c8 55%, #e3cfae 100%)` | Com `inset 0 0 calc(40 * var(--u)) rgba(120, 80, 30, .16)` |
| **Cards de Premiação (`.premio`)** | `linear-gradient(160deg, #19150e, #110f0b)` + borda `1px solid rgba(206, 142, 27, .35)` | Superfície elevada com chanfro de ticket |
| **Header / Gradiente de Topo** | `linear-gradient(rgba(13, 12, 9, .97) 0%, rgba(13, 12, 9, .88) 55%, rgba(13, 12, 9, 0) 100%)` | Transparente no hero; escurece suavemente nas seções seguintes |
| **Barra Sticky Mobile** | Fundo `#0d0c09`, `border-bottom: 1px solid rgba(226, 170, 61, .24)` | Mantém legibilidade com linha dourada sutil |
| **Véu Esquerdo do Hero (Desktop)** | `linear-gradient(90deg, rgba(13,12,9,.66) 0%, rgba(13,12,9,.44) 22%, rgba(13,12,9,.12) 38%, rgba(13,12,9,0) 48%)` | Garante leitura do texto à esquerda sem apagar o vídeo à direita |
| **Backdrop de Modais / Gaveta** | `rgba(6, 5, 4, .82)` (modais) / `rgba(6, 5, 4, .6)` + `backdrop-filter: blur(18px) saturate(.78)` (gaveta) | Efeito vidro fosco escuro |
| **Selo Campeão Burger Fest** | Fundo `rgba(23, 20, 15, .94)`, borda dupla `#c98c22`, texto `#e5ad3c` | Visual de medalha premium |
| **Borda Elétrica `NOVIDADE`** | `conic-gradient(..., rgba(255, 226, 150, .95) ...)` + glow `rgba(232, 144, 26, .3)` | Brilho giratório contínuo |
| **Halo de Legibilidade (`--halo`)** | `0 0 3u rgba(13,12,9,.92), 0 0 11u rgba(13,12,9,.78), 0 0 28u rgba(13,12,9,.6)` | Protege textos brancos/cremes sobre fotografias claras |
| **Sombra de Modal** | `0 0 0 1px rgba(247,189,25,.18), 0 0 16px rgba(247,189,25,.28), 0 30px 60px rgba(0,0,0,.55)` | Brilho dourado sutil ao redor da janela |
| **WhatsApp Accent** | `#25d366` | Usado exclusivamente no ícone de WhatsApp |

---

## 4. Sistema Tipográfico

O site combina **3 famílias tipográficas complementares** (hospedadas em `.woff2` com `font-display: swap`), cada uma com um papel semântico rigoroso:

1. **Display / Impacto (`'AB Titulo'` → Anton, peso `400`)**: Condensada, pesada, sempre em `UPPERCASE`. Usada em títulos hero, categorias, nomes de hambúrgueres, preços no mobile, prêmios e frase do rodapé.
2. **Interface e Leitura (`'AB Texto'` → Manrope Variable, pesos `200..800`)**: Sans-serif geométrica limpa e altamente legível. Usada em descrições de ingredientes, navegação, eyebrows com tracking largo, preços desktop (`800`) e CTAs sólidos.
3. **Carimbo / Comanda (`'AB Ticket'` → Special Elite, peso `400`)**: Fonte estilo máquina de escrever / carimbo retrô. Usada exclusivamente nos botões de ticket (`VER DETALHES`, `HOME`, `AVALIAR NO GOOGLE`) e rótulos de comanda.

### 4.1 Sistema de Unidade Proporcional (`--u` e `--s`)
Para manter proporções cinematográficas exatas em telas 16:9 e celulares, o site calcula unidades proporcionais à viewport:
- **Desktop (`1440×900`)**: `--u = largura / 1920` (≈ `0.75px` em 1440w).
- **Mobile (`390×844`)**: `--u = largura / 1080` (≈ `0.3611px` em 390w) e `--s = --u * 2.454545` (≈ `0.886px`) no CSS da lista mobile.

### 4.2 Escala Tipográfica Detalhada

| Elemento | Fonte | Peso | Tamanho Desktop (1440w) | Tamanho Mobile (390w) | Line-Height / Tracking / Transform |
| --- | --- | --- | --- | --- | --- |
| **H1 Hero (`.capa-titulo`)** | Anton | `400` | `70u` (~`52.5px`) | `76.5u` (~`27.6px`) | `lh: 72.3u` (desk) / `86.3u` (mob), `UPPERCASE` |
| **H2 Topo Cardápio (`.cl-topo-titulo`)** | Anton | `400` | — | `56s` (~`49.6px`) | `lh: 0.95`, `ls: 0.01em`, `UPPERCASE` |
| **Título de Categoria (`.cl-cap-titulo`)** | Anton | `400` | — | `46s` (~`40.7px`) | `lh: 1`, `UPPERCASE` |
| **Nome do Produto** | Anton | `400` | `150u` (~`112px` no palco) | `36s` (~`32px` lista / `21s` 2-col) | `lh: 1.0–1.04`, `UPPERCASE` |
| **Descrição do Produto** | Manrope | `500` | `24u` (~`18px`) | `14s` (~`12.4px`) | `lh: 34u` (desk, clamp 5 linhas) / `1.52` (mob), `--creme-fosco` |
| **Preço** | Manrope (`800` desk) / Anton (`400` mob) | `800` / `400` | `52u` (~`39px`) + medida `18u` | `46s` (~`40.7px`, `small: 0.42em`) | `--ouro-claro`; medida `700`, `ls: 0.16em`, `UPPERCASE` |
| **Navegação HUD (`.hud-nav`)** | Manrope | `800` | `26.5u` (~`19.8px`) | Gaveta lateral | `lh: 1.2`, `ls: 0.03em`, `UPPERCASE` |
| **Eyebrows / Rótulos** | Manrope | `800` | `16–18u` | `10s–10.5s` (~`9px`) | `ls: 0.24em–0.28em`, `UPPERCASE`, `--ouro-claro` |
| **Botão Ticket (`.corpo`)** | Special Elite | `400` | `28u` (~`21px`) / `17px` seções | `12.5s` (~`11px`) | `UPPERCASE` |
| **CTA Sólido (`PEÇA AGORA`)** | Manrope | `800` | `25.9u` (~`19.4px`) | `43u` (~`15.5px`) | `UPPERCASE` |
| **Frase do Rodapé / Meta** | Anton / Manrope | `400` / `500` | `24px` / `13.5px` | `24px` / `13.5px` | `lh: 1.1` (`UPPERCASE`) / normal |

---

## 5. Modelos de Layout, Grid e Anatomia dos Componentes

### 5.1 Header / HUD Fixo (`#hud`)
- Camada fixa (`position: fixed`, `z-index: 20`) com `pointer-events: none` no contêiner e `auto` nos controles, evitando bloquear a interação com o palco.
- **Esquerda**: Emblema circular da marca (`92u`) + wordmark empilhado (`92u` de altura).
- **Centro-esquerda (Desktop)**: Links `CARDÁPIO`, `AVALIAÇÕES`, `PRÊMIOS` com sublinhado dourado ativo (`3u`). Ocultos em `y = 0` sobre o hero para manter o visual cinematográfico limpo e revelados ao rolar.
- **Direita**: Atalho `LISTA RÁPIDA →`, divisor vertical dourado (`2u`), seletor de unidade (`UNIDADE SILVEIRA v`) e botão circular de menu hambúrguer (`62u`).

### 5.2 Hero (`#inicio` / `#capa`)
- **Viewport completa (`100vh`)** com vídeo em loop (`capa-viva-computador-larga.mp4`, `object-position: right top`) exibindo o combo em caixa personalizada à direita.
- **Pilha editorial à esquerda** (sobre véu escuro horizontal):
  1. Eyebrow dourado: `DESDE 2017 · BELO HORIZONTE`
  2. H1 em Anton (3 linhas): `SENTIR O SABOR DA FELICIDADE, É VIVER UM SONHO A CADA MORDIDA.`
  3. Divisor decorativo com 5 estrelas douradas
  4. Subtítulo em Manrope
  5. Par de CTAs: link sublinhado `VER BURGERS →` + botão sólido ouro `PEÇA AGORA` (`203×46.5px`)
- **Rodapé do Hero**: Atalhos rápidos (`Avaliar | Como chegar | WhatsApp`) à esquerda + indicador animado de mouse (`ROLE PARA DESCOBRIR`) ao centro/direita.

### 5.3 Vitrine do Cardápio: Desktop vs. Mobile

```mermaid
flowchart LR
    V["Viewport Detectada"] -->|"Largura > Altura (Desktop)"| D["Palco Fixo 100vh (#palco)"]
    V -->|"Altura > Largura (Mobile)"| M["Lista Vertical Contínua (#cardapio-lista)"]
    D --> D1["Dropdown de Seções (01/08..08/08)"]
    D --> D2["Prato Central + Fumaça VFX"]
    D --> D3["Régua Vertical Direita (N° 01..38)"]
    D --> D4["Info Inferior Esq. + Ticket Detalhes Dir."]
    M --> M1["Barra Sticky Horizontal de Categorias"]
    M --> M2["Cards Coluna Única (1px linha ouro)"]
    M --> M3["Grid 2 Colunas (Cervejas)"]
    M --> M4["Atalho Fixo LISTA RÁPIDA"]
```

#### Modelo Desktop (`#menu-hub` / `#palco`)
- **Apresentação 1 item por vez** sobre um balcão escurecido e desfocado, criando sensação de cardápio-palco de luxo.
- **Topo esquerdo**: Seletor dropdown de categorias (`SEÇÕES · 03 / 08 SUGESTÕES DO CHEF v`) acompanhado de avisos de upsell (`+ R$ 13` batata/maionese, `+ R$ 19` carne/queijo em dobro).
- **Centro**: Prato fotografado recortado em PNG/WebP + camada de sombra de apoio + animação de fumaça subindo.
- **Lateral direita**: Régua vertical interativa (`.hud-regua`) com marcações de `N° 01` a `38` e botões circulares de anterior/próximo.
- **Rodapé do palco**: Nome gigante, badges, descrição (máx. 5 linhas) e preço à esquerda; botão ticket `VER DETALHES →` à direita.

#### Modelo Mobile (`#cardapio-lista`)
- **Cabeçalho da seção**: `★ ★ ★ UNIDADE SILVEIRA ★ ★ ★` + título `NOSSO CARDÁPIO`.
- **Barra de navegação sticky (`.cl-barra`)**: Altura mínima `46px`, fixada logo abaixo do header (`top: calc(150u + safe-area)`). Contém pills horizontais deslizáveis (`01 BEBIDAS` .. `08 ADICIONAIS`) à esquerda e botão `LISTA RÁPIDA →` fixado à direita.
- **Anatomia do Card Mobile**:
  - **Sem caixa de fundo pesada**: fundo transparente sobre backdrop escurecido (`rgba(13,12,9,.82)`), separado apenas por fios dourados finos (`1px`).
  - Foto do item destacada acima, acompanhada de selo flutuante `NOVIDADE` (com borda elétrica giratória) ou pílula dupla `CAMPEÃO BURGER FEST`.
  - Título em Anton, descrição em Manrope fosco, preço grande em ouro claro e botão ticket creme `VER DETALHES →`.
  - **Exceção de grid**: Cervejas utilizam `.cl-duas` (`grid-template-columns: minmax(0,1fr) minmax(0,1fr)`) para otimizar rolagem.
  - **Conjuntos de bebidas interativos (`.cb-camada`)**: Agrupa múltiplas garrafas/latas (Sodas, Refrigerantes, Água) permitindo tocar diretamente na bebida para alternar nome/preço.

### 5.4 Seções Pós-Cardápio e Rodapé
- **Premiações (`#premiacoe`)**: Grid de 2 colunas no desktop (`1fr 1fr`) e 1 no mobile; cards escuros com cantos chanfrados de ticket destacando `Hambúrguer Perfeito 2024` e `Burger Fest 24/25 e 25/26`, encerrando com a frase de prova social afetiva: *"Nosso maior prêmio? Você voltar sempre."*
- **Avaliações (`#avaliacoe`)**: Nota `4,9/5` em destaque dourado + SVGs do iFood, Google e TripAdvisor + CTA ticket `AVALIAR NO GOOGLE`.
- **Fechamento (`.fecho`)**: *"PRONTO PARA ESCOLHER? SEU PRÓXIMO FAVORITO ESTÁ AQUI."* + ticket ouro `HOME ↑` + atalhos `PREMIAÇÕES →`, `CARDÁPIO →`, `DOCES →`.
- **Rodapé (`.rodape`)**: Grid 4 colunas no desktop (`auto minmax(0,1fr) auto auto`) e pilha centralizada no mobile (`326px` de altura): emblema circular (`96×96px`), slogan *"INGREDIENTES REAIS. SABOR DE VERDADE."*, ícones circulares dourados (Instagram, Facebook, TikTok), copyright, política de privacidade e créditos.

---

## 6. Fotografia, Estilo Visual e Efeitos Especiais (VFX)

1. **Estilo Fotográfico**:
   - Fotos de estúdio de alto contraste em ângulos de `45°` (hambúrgueres e porções) e `top-down` (algumas entradas/pratos), entregues em **WebP** (`-480.webp`, `-720.webp`).
   - Recortes sobre fundo transparente combinados com uma imagem separada de sombra/reflexo (`-apoio-p.webp` / `-apoio-c.webp`), integrando o prato fisicamente à superfície da mesa.
   - Padronização visual forte: pratos esmaltados brancos com identidade da marca na borda (`"nuuu..."`).
2. **Textura Cinematográfica**:
   - Sobreposição de grão de filme (`opacity: 0.036`, tile `180×180px`, keyframe `grao` em `steps(1)`) dando calor analógico ao fundo escuro sem prejudicar a performance.
3. **Efeitos Atmosféricos (VFX)**:
   - **Fumaça viva (`img/fumaca.webp`)**: Camadas translúcidas subindo suavemente sobre pratos quentes (`fumaca-sobe` e `fumaca-balanca`).
   - **Gotículas de condensação (`gotas.css`)**: Gotas em CSS aplicadas sobre garrafas e chopps gelados.
   - **Borda elétrica (`borda-viva.js`)**: Animação de faísca dourada rotativa via `@property --giro` em itens marcados como `NOVIDADE`.
4. **Recorte de Ticket Serrilhado em CSS Puro**:
   - Feito com máscaras `radial-gradient` combinadas (`mask-composite: intersect`) para criar meias-luas nas divisões laterais sem depender de PNGs rígidos.
5. **Iconografia**:
   - SVGs autorais limpos com `stroke-width` entre `1.7` e `3` e terminações quadradas, reforçando o visual industrial/artesanal.

---

## 7. Animações, Transições e Microinterações

| Keyframe / Técnica | Duração / Easing | Onde Atua e Efeito Visual |
| --- | --- | --- |
| `loader-float-in` / `loader-orbit` | Contínuo no carregamento | Preloader temático com anel dourado orbital e frases (*"Abrindo a cozinha"*) |
| `ticket-aperta` / `ticket-rasga` / `ticket-volta` / `rasgo-canhoto` | `1.1s` (rasgo) / `0.45s` (retorno) | **Microinteração assinatura**: clicar em qualquer botão ticket destaca/rasga fisicamente o canhoto direito antes de abrir o modal ou link |
| `borda-viva` (`@property --giro <angle>`) | `2.4s linear infinite` | Gradiente cônico dourado girando continuamente no selo `NOVIDADE` |
| `fumaca-sobe` / `fumaca-balanca` | `9s` / `13s` | Vapor sutil subindo e oscilando sobre os burgers quentes |
| `rolar-ponto` | `1.6s` | Bolinha do ícone de mouse no hero indicando rolagem |
| `grao` | `0.9s steps(1)` | Ruído sutil de película cinematográfica em tela cheia |
| `seta-viva` / hover `.ticket` | `2.8s` / transição curta | Setas deslizando `translateX(4u)` ao passar o mouse |
| `choque-lista` | `3.6s step-end` | Pulsos elétricos discretos nos itens em destaque da lista mobile |
| **GSAP + ScrollTrigger** | Scrub contínuo | Sincroniza o vídeo em `<canvas>` e aplica um feixe dourado (`brilho`) na entrada do cardápio |
| **IntersectionObserver (`.cl-rev` → `.cl-visto`)** | `0.35s cubic-bezier(.2,.7,.25,1)` | Revelação única (slide-up + fade-in) dos itens na lista mobile + scroll-spy das pills |

---

## 8. Interações, Fluxos de Usuário e Integrações

```mermaid
sequenceDiagram
    actor Cliente
    participant Site as Cardápio Digital
    participant Modal as Modal Ticket / Lista Rápida
    participant Ext as iFood / WhatsApp / Maps

    Cliente->>Site: Acessa Hero ou /cardapio
    Cliente->>Site: Navega por categorias (Sticky Pills ou Régua)
    Cliente->>Modal: Clica em "VER DETALHES" (animação de rasgar ticket)
    Modal-->>Cliente: Exibe foto, ingredientes, gramatura em ouro e preço
    Cliente->>Modal: Abre "LISTA RÁPIDA" (comanda completa)
    Cliente->>Site: Clica em um item da comanda (scroll suave + destaque ouro)
    Cliente->>Site: Clica em "PEÇA AGORA" ou escolhe unidade
    Site->>Ext: Redireciona para iFood / WhatsApp da unidade escolhida
```

### Componentes Interativos Principais
1. **Modal de Detalhes em Formato Ticket (`.detalhes-ticket`, `395×447px`)**:
   - Topo escuro com a foto recortada do produto; corpo em papel creme envelhecido destacando numericamente pesos/medidas em dourado (ex.: `160 g`); rodapé perfurado com carimbo `"★ ★ SEU PEDIDO COMEÇA AQUI ★ ★"`.
2. **Lista Rápida (`.lista-rapida`, `560×725px`)**:
   - Overlay em estilo **nota fiscal / cardápio impresso** em papel creme com bordas tracejadas, nomes de seções, pontilhados ligando item ao preço e **navegação direta**: clicar em qualquer linha fecha o modal, rola até o prato e aplica um pulso dourado (`.cl-alvo`).
3. **Seletor Multi-Unidade (`Escolha sua unidade`)**:
   - Permite alternar entre **Silveira** e **Pampulha**, ajustando automaticamente itens exclusivos, preços por loja e os links externos (iFood, WhatsApp, Google Avaliações e rotas no Google Maps).
4. **Gaveta de Navegação (`.gaveta`)**:
   - Menu lateral deslizante com itens numerados (`01 INÍCIO` até `06 ENDEREÇOS` expansível) + CTAs diretos para WhatsApp e Instagram.

---

## 9. Inventário de Conteúdo, Categorias e Tom de Voz

O cardápio analisado organiza **43 itens base** (38 paradas no palco desktop por agrupamento de bebidas; 50 registros na API contando 10 sabores de Palha Italiana) em **8 seções**:

1. **01 Bebidas** (16 itens base): Chopp artesanal, cervejas long neck, sodas artesanais, milkshakes, refrigerantes, sucos e água.
2. **02 Entradas** (7 itens): Porções compartilháveis, croquetes e nuggets com molho incluso.
3. **03 Sugestões do Chef** (4 itens): Burgers autorais premiados e novidades, exibindo avisos de upsell (`+ R$ 13` batata + maionese / `+ R$ 19` dobro de carne + queijo).
4. **04 Tradicionais da Casa** (4 itens): Clássicos consagrados (`Explosão`, `Cheesebacon`, `Clássico Americano`, `Salad`).
5. **05 Turma da Canetinha** (3 itens): Linha 100g / kids e versões mais leves.
6. **06 Frango e Vegetariano** (3 itens): Opções de frango e vegetariana (`VG`).
7. **07 Sobremesas** (1 item base + 10 sabores selecionáveis): Palha Italiana.
8. **08 Adicionais** (5 itens): Potinho de molho, cheddar duplo, bacon crocante, geleia de bacon, disco empanado.

**Tom de voz**: Próximo, artesanal, sem formalidade excessiva, valorizando origem e textura (*"Pãozinho pincelado"*, *"blend da casa 160 g"*, *"queijo coalho selado com melado de cana"*), combinado com orgulho de premiações locais.

---

## 10. Pontos Fortes vs. Defeitos Observados (O que Replicar e o que Melhorar)

### O que DEVE ser replicado no nosso projeto
- Hierarquia tipográfica marcante (**Anton + Manrope + Special Elite**).
- Contraste memorável entre **preto carvão**, **dourado/âmbar** e **papel creme de ticket**.
- Microinteração do **ticket que rasga** e o modal de **Lista Rápida** estilo comanda com salto suave.
- Modo lista mobile ultralimpo com **barra sticky de categorias** (scroll-spy) e revelação suave.
- Arquitetura **Vanilla ES Modules + JSON** (extremamente leve, sem build complexo, fácil de hospedar e manter).

### Problemas encontrados no American Bulls que VAMOS CORRIGIR no nosso site
1. **Botão `X` da gaveta mobile cortado à direita (`390×844`)**: No site de referência, o botão de fechar da `.gaveta` fica parcialmente fora da tela em celulares estreitos. No nosso projeto, aplicaremos `box-sizing: border-box`, `max-width: min(100vw, 420px)` e padding seguro com `env(safe-area-inset-right)`.
2. **Trava de largura ao redimensionar a janela**: O layout depende de recarregar a página ao alternar orientação/largura. Nosso CSS usará breakpoints responsivos limpos (`@media`) e listeners de resize resilientes.
3. **Scroll desktop excessivamente longo (~60.000 px) e vídeo pesado (`2520×1080`)**: Impressiona visualmente, mas dificulta achar um lanche rápido no computador. No nosso projeto, ofereceremos um **Hero cinematográfico leve** + **Cardápio desktop rápido e escaneável** (com opção de alternar ou destacar itens em vitrine, sem exigir 60 mil pixels de rolagem!).
4. **Ausência de busca textual e pedido montado**: Quem já sabe o que quer não consegue pesquisar por ingrediente/nome nem montar uma sacola rápida para enviar no WhatsApp. Podemos incluir **busca instantânea** e **sacola/comanda direta para WhatsApp** (opcional, além do link do iFood).

---

## 11. Diagnóstico da Marca e Ativos do Nosso Projeto (`Taca Bacon`)

Ao inspecionar `arquivoshamburgueria/`, identificamos a marca **Taca Bacon**, com **2 arquivos de logo** e **27 fotos reais de produtos** distribuídas em 4 grandes categorias iniciais:

| Categoria Detectada | Qtd. Fotos | Produtos Identificados pelos Arquivos |
| --- | --- | --- |
| **Burgers (Linha Taca)** | 10 | Taca Bacon, Taca Tudo, Taca Duplo, Taca Smash, Taca Picanha (`TacaPinhaca`), Taca Mineiro, Taca Toscana, Taca Frango, Taca Salada, Taca Econômico |
| **Dogões / Hot Dogs** | 5 | Dogão de Costela (3 ângulos), Hot Dog Tradicional / Final (2 fotos) |
| **Pastéis** | 5 | Pastel de Costela, Pastel Carne com Queijo + 3 variações (`Pastel1`, `Pastel2`, `Pastel3`) |
| **Porções** | 7 | Batata Frita, Batata Especial (Cheddar e Bacon), Bolinho de Arroz, Porção de Frango, Onion Rings (2 fotos), Porção de Tilápia |

### Cores Extraídas da Logo `Taca Bacon` (`LogoPadrao.jpg`)
- **Roxo Noite (fundo da logo)**: `#271B41`
- **Laranja Brioche (pão)**: `#ED8911`
- **Amarelo Cheddar**: `#DAAF00`
- **Marrom Brasa / Carne**: `#400A00`
- **Verde Alface**: `#5C8914`
- **Branco Puro (`TACA`)**: `#FFFFFF`

### Atenção Técnica às Fotos Existentes
- **Ótimas para o tema escuro**: Os hambúrgueres (`1280×1280` e `1496×1496`), `PasteldeCostela.jpeg` (`1496×1496`), `HotDogFinal.jpeg` e `PorcOnion-rings.webp` já possuem iluminação quente sobre tábua de madeira e fundo escuro — encaixam perfeitamente no visual noir!
- **Ajustes necessários via CSS (ou substituição futura)**:
  - `porcBatata.jpeg` (`1170×929`): contém barras pretas finas no topo e base → usar `object-fit: cover` com leve `scale(1.06)` para eliminar as faixas automaticamente.
  - `DogaoCostela.jpeg` (fundo branco de papel, foto vista de cima `1200×1600`): aplicar moldura escura com vinheta interna sutil para não "estourar" contraste sobre o fundo escuro.
  - `oninRing.jpg` (`554×554`) e `PorcBatataEspecial.jpg` (`548×364`): resolução menor → priorizar `PorcOnion-rings.webp` para Onion Rings e limitar o tamanho de exibição da Batata Especial até obter foto em alta resolução.

---

## 12. Paleta Oficial Aplicada no Projeto Taca Bacon (`data-theme="taca-bacon"`)

Após a réplica inicial fiel em `noir-gold`, migramos o tema padrão do site para a **identidade oficial da Taca Bacon** (mantendo `data-theme="noir-gold"` preservado em `css/tokens.css` como tema de referência alternável):

| Token CSS | Valor Oficial Taca Bacon | Papel Visual |
| --- | --- | --- |
| `--bg-page` | `#0d0817` | Fundo principal **roxo bem escuro** (evolução editorial do `#271B41` da `LogoPadrao.jpg`) |
| `--bg-surface` | `#150e24` | Superfícies secundárias e pílulas |
| `--bg-elevated` / `--bg-elevated-end` | `#1e1434` → `#120b20` | Gradiente dos cards de destaque, bebidas e modais escuros |
| `--bg-footer` | `#080510` | Rodapé profundo com contraste máximo para a logo sem fundo |
| `--accent-deep` | `#c45d05` | Laranja brasa profundo (sombras quentes e degradês) |
| `--accent-main` | `#ed8911` | **Laranja brioche** exato da logo (`eyebrows`, ícones, divisórias, `R$`, botões ticket laranja) |
| `--accent-vivid` | `#ff8c1a` | **Laranja vibrante** (`BACON` no wordmark, botão `PEÇA AGORA`, preços gigantes, barra ativa e régua) |
| `--accent-hover` | `#ffa53d` | Estado hover de CTAs e botões |
| `--bg-rgb` / `--accent-rgb` / `--accent-vivid-rgb` | `13, 8, 23` / `237, 137, 17` / `255, 140, 26` | Variáveis RGB parametrizadas para véus do Hero, balcão, halos, sombras e pulsos sem sobras de marrom/amarelo |

---

## 13. Comparativo Lado a Lado (American Bulls vs. Taca Bacon) & Registro de Descobertas

> Esta seção é atualizada continuamente sempre que descobrimos um detalhe visual, técnico ou de UX ao comparar o nosso site com a referência.

| Aspecto | Referência (`american-bulls.com`) | Nossa v1 (Réplica Inicial) | Nossa v2 (Atualizada — Taca Bacon) | Descoberta / Por que Mudamos |
| --- | --- | --- | --- | --- |
| **Paleta de Fundo & Acento** | Carvão `#0d0c09` + Ouro `#f7bd19` | Carvão `#0d0c09` + Ouro `#f7bd19` com alguns `rgba(...)` fixos | **Roxo bem escuro (`#0d0817`) + Laranja (`#ed8911` / `#ff8c1a`)** 100% parametrizado via RGB | A logo oficial tem texto `"TACA"` branco + pão laranja sobre roxo escuro; remover `rgba` fixos garantiu coesão total sem vazamento de amarelo/marrom |
| **Apresentação da Logo** | Touro circular + wordmark empilhado | `logo-sem-fundo.png` encolhida dentro de um círculo com borda amarela (`48–54px`) | **Logo sem fundo livre e ampliada** (`72–94px` no HUD com `scale(1.26)`, `146px` no rodapé, `122px` no preloader) | **Descoberta**: `LogoPadraoSFUNDO.png` possui ~20% de margem transparente interna no canvas `1080×1080`; o círculo + padding reduzia a arte real pela metade |
| **Destaque dos Produtos no Cardápio** | Produto solto em balcão escuro com horizonte luminoso, reflexo abaixo da tábua e anel orbital sutil (sem moldura dura) | Foto recortada dentro de aro circular no palco desktop e caixa retangular com borda na lista | **Vitrine Aberta Editorial** (sem borda dura): foto fundida no fundo roxo via `radial-gradient` + **reflexo invertido desfocado no balcão** + anel orbital sutil + fio horizontal separador | **Descoberta**: mesmo sem PNG transparente recortado, combinar `mask-image: radial-gradient(...)` + reflexo `scaleY(-1)` + horizonte de balcão entrega o mesmo impacto cinematográfico da referência |
| **Linha de Preço & CTA** | Título `Anton` acima; na linha inferior `R$` menor + número gigante + medida à esquerda e `VER DETALHES | →` à direita | Preço `Manrope` no desktop e empilhado no mobile | **Alinhamento editorial idêntico**: `R$` pequeno + número gigante em `Anton` laranja + medida (`160 G`) na mesma linha base do ticket `VER DETALHES | →` | Melhora drasticamente a leitura rápida de preço + porção e aproxima o ritmo visual da referência |
| **Cards Compactos (`05 Bebidas` 2-col Mobile)** | Cervejas em 2 colunas sem sobreposição | Ticket horizontal estourou `+48px` fora do card em `390px` | Preço empilhado acima de botão ticket `100%` compacto + `min-width: 0; overflow: hidden` | **Descoberta de QA**: em colunas de `~164px`, preço + ticket lado a lado nunca cabem; empilhar elimina 100% do overflow |
| **Modal Ticket (`NOVIDADE` vs. `×`)** | Selos afastados do fechamento | Selo no canto superior direito colidia com o botão `×` | Selo movido para o **canto superior esquerdo** no modal (`left: 0.85rem; right: auto`) | Separação limpa de `>270px` entre selo e botão fechar |
| **Gaveta Mobile (`390px`)** | Botão `×` parcialmente cortado à direita no site de referência | Corrigido desde o início (`max-width: 100vw` + `safe-area-inset-right`) | Mantido 100% dentro da tela (`right: 370px <= 390px`) | Melhoria direta sobre um bug real encontrado na referência |
| **Acabamento do Reflexo no Balcão & Barra Mobile** | Reflexo contínuo sem bordas laterais | Máscara `linear-gradient(to bottom)` deixava laterais retas sutis visíveis no reflexo; fresta fina entre HUD e barra sticky mobile | **Máscara elíptica (`radial-gradient(ellipse 46% 88% at 50% 0%, ...)`)** no reflexo + `.hud.is-scrolled` opaco até 100% + `white-space: nowrap` no ticket | **Descoberta visual de QA**: reflexos invertidos em CSS exigem máscara elíptica bidimensional (vertical + horizontal) para desaparecerem organicamente sobre fundos escuros |

---

## 14. Atualização v3 — Fundo Restaurante em Blur, Exibição Individual & Bíblia Fotográfica de Estúdio

Após comparar lado a lado o cardápio vertical real do **American Bulls** com a nossa v2, descobrimos 3 pilares fundamentais que elevam a fidelidade ao nível comercial da referência:

### 14.1 Fundo Atmosférico Fixo de Restaurante em Blur (`fundo-restaurante-blur.jpg`)
- **Descoberta**: O fundo do cardápio do American Bulls não é uma cor sólida — é uma **fotografia de salão de restaurante com bokeh acentuado** (terço superior com luzes âmbar/laranja de mesas e cadeiras desfocadas) sobre um **balcão escuro polido e reflexivo** (dois terços inferiores com rastros verticais de luz quente).
- **Implementação técnica**: Geramos `assets/img/produtos-studio/fundo-restaurante-blur.jpg` (`16:9`) na paleta **Taca Bacon** (roxo bem escuro `#0d0817` + reflexos laranja quentes) e aplicamos via camada **`position: sticky; top: 0; height: 100dvh; margin-bottom: -100dvh`** (`.menu-backdrop`), garantindo efeito fixo suave a 60 fps tanto no desktop quanto em celulares (onde `background-attachment: fixed` costuma falhar).

### 14.2 Exibição Individual em Coluna Única (1 Produto em Destaque por Vez)
- **Descoberta**: Colocar produtos lado a lado em 2 ou 3 colunas (como tínhamos feito na grade de Pastéis) quebra a sensação de vitrine gastronômica do American Bulls. Na referência, cada item recebe **palco individual centralizado** em coluna única (`max-width: 780px`):
  - Cabeçalho `NOSSO` (branco-creme) + `CARDÁPIO` (laranja) com divisor de 3 estrelas.
  - Barra sticky com pílulas contornadas (`01 BURGERS TACA` .. `06 ADICIONAIS`) e `LISTA / RÁPIDA →` à direita.
  - Cabeçalhos centralizados por categoria (`CATEGORIA 01 DE 06`, título gigante, `★ ★ ★`, faixa em pílula de aviso/combo e linha de subseção).
  - **Um único produto heróico centralizado por vez ao rolar**, com foco dinâmico via `IntersectionObserver` (`.is-focused`) e **régua lateral direita sincronizada com o scroll** no desktop (`N° 01 / 31`).

### 14.3 Bíblia Fotográfica de Estúdio Taca Bacon (`assets/img/produtos-studio/`)
Para reproduzir a padronização impecável das fotos do American Bulls (onde todos os pratos parecem fotografados na mesma sessão de estúdio), definimos e aplicamos a seguinte direção para geração via Nano Banana:

| Parâmetro de Estúdio | Padrão Unificado Taca Bacon |
| --- | --- |
| **Proporção** | `4:3` horizontal para todos os produtos (`16:9` para o fundo do restaurante) |
| **Ângulo da Câmera** | Frontal heróico a `18°–22°` (nunca misturando vista de cima/top-down com ângulo lateral) |
| **Base / Prato Padronizado** | Mesma **tábua rústica de nogueira escura oleada** com **guardanapo de tecido vinho-roxo escuro** dobrado na lateral esquerda + reflexo natural sobre balcão escuro polido |
| **Iluminação & Atmosfera** | Luz quente comercial de estúdio valorizando brilho do brioche, queijo derretido, crocância e vapor/condensação; halo quente `#ed8911` sutil atrás do produto |
| **Fundo & Recorte** | Degradê contínuo para `#0d0817` nas 4 bordas, permitindo fusão invisível sobre o fundo do restaurante via `radial-gradient` sem molduras nem reflexos falsos duplicados |

#### Status da Recriação de Estúdio (15 Prontos / 12 Pendentes de Reset de Cota ~5h)
- **Prontos e já aplicados no site (`15`)**: `fundo-restaurante-blur.jpg`, `taca-bacon.jpg`, `taca-mineiro.jpg`, `taca-toscana.jpg`, `taca-frango.jpg`, `dogao-costela.jpg`, `hot-dog-casa.jpg`, `pastel-costela.jpg`, `batata-especial.jpg`, `batata-frita.jpg`, `onion-rings.jpg`, `bolinho-arroz.jpg`, `porcao-frango.jpg`, `refri-lata.jpg`, `suco-natural.jpg`.
- **Pendentes para a 2ª leva após reset da cota de geração de imagens (`12`)**: `taca-tudo`, `taca-duplo`, `taca-smash`, `taca-picanha`, `taca-salada`, `taca-economico`, `pastel-carne-queijo`, `pastel-especial-1/2/3`, `porcao-tilapia`, `cerveja-long-neck`, `agua-mineral`.
- **Descoberta importante sobre `Pastel1.jpeg`, `Pastel2.jpeg` e `Pastel3.jpeg`**: As fotos originais desses 3 pastéis mostram pastéis fechados dentro de embalagens amarelas *"Pastel"*, sem revelar o recheio interno. Assim que você informar os sabores oficiais desses 3 pastéis (e a cota resetar), vamos recriá-los **cortados ao meio** mostrando o recheio real de cada um na mesma tábua de estúdio!

---

## 15. Atualização v4 — Cardápio Oficial do Canva (`51` Itens), Fundo da Loja Real em Roxo & Suavização de Transições

### 15.1 Integração Oficial com o Cardápio do Canva (`DAHct9lxyFU` — 5 páginas)
Extraímos e validamos visualmente (pelas 5 prévias de página) todos os **51 itens oficiais** da **Taca Bacon**, reorganizando o site exatamente nas **6 categorias oficiais da casa**:

| # | Categoria Oficial | Qtd. Itens | Destaques & Novas Descobertas do Canva |
| --- | --- | --- | --- |
| **01** | **Hambúrgueres** | `11` | Adicionado **`Taca Kids`** (`R$ 14,90`) e atualizadas descrições reais (ex.: *Taca Toscana* no pão francês com queijo coalho e chimichurri; *Taca Duplo* com abacaxi e geleia de pimenta; *Taca Bacon* com geleia de bacon artesanal `150 g` a `R$ 33,90`) |
| **02** | **Dogões** | `2` | **`Dog de Costela`** (`R$ 27,90`, pão brioche, costela desfiada e catupiry) e **`Dog Raiz`** (`R$ 12,00`) |
| **03** | **Combos** | `4` | Nova categoria oficial: `Combo Smash` (`R$ 29,90`), `Combo Individual` (`R$ 39,90`), `Combo Casal` (`R$ 74,90`) e `Combo Família` (`R$ 119,90`) |
| **04** | **Espetinhos** | `7` | Nova categoria oficial na brasa — todos `R$ 10,00` (`Contra Filé`, `Frango c/ Queijo`, `Coração`, `Queijo`, `Tulipa`, `Frango c/ Bacon`, `Linguiça`) |
| **05** | **Porções** | `12` | Adicionados `Torresmo c/ Mandioca` (`R$ 42,90`), `Torresmo` (`R$ 29,90`), `Batata Queijo c/ Bacon` (`R$ 39,90`), `Mini Salgadinhos` (`R$ 35,90`), `Mini Pastéis` (`R$ 39,90`), `Mini Churros` (`R$ 39,90`) e `Salada de Jiló` (`R$ 15,00`) com pesos oficiais (`500 g` e `20 un.`) |
| **06** | **Bebidas** | `15` | 9 cervejas (`Amstel`, `Boa`, `Original`, `Skol`, `Império`, `Brahma`, `Heineken`), `Coca-Cola` (`350 ml` e `1 L`), águas e `Suco Natural` (`300 ml` e `500 ml` nos sabores **Abacaxi, Laranja ou Maracujá**) |

> **Observações para conferência do dono encontradas no Canva**:
> - Corrigimos a grafia de `"Hanecken"` (Página 3 do Canva) para **`Heineken`** no site.
> - Na Página 3 do Canva, `Heineken 600 ml` aparece como `R$ 8,00` (enquanto `Amstel 600 ml` está `R$ 12,00` e `Boa 600 ml` está `R$ 13,00`) — mantivemos exatamente como no Canva, mas vale confirmar se é `Long Neck 330 ml` ou outro preço para `600 ml`.
> - Os centavos dos preços oficiais (`R$ 33,90`, `R$ 12,00`, `R$ 3,50`) passaram a usar hierarquia editorial (`R$` menor + inteiro gigante em `Anton` + `,90` proporcional).

### 15.2 Fundo Baseado na Loja Real em Roxo & Blur (`fundo-loja-roxo-blur.jpg`)
- Com base direta na **1ª foto real do interior da Taca Bacon** (parede de folhagem à esquerda, parede laranja com mosaico de 5 quadros de burger e banquetas ao centro, parede escura com pôsteres à direita), compusemos `assets/img/produtos-studio/fundo-loja-roxo-blur.jpg` (`1600×900`, `78.4 KB`):
  - **Geometria real preservada** no terço superior com desfoque cinematográfico e iluminação voltada ao **roxo noturno / violeta profundo** (`#0d0817` → `#2a144c`).
  - **Balcão escuro reflexivo** nos dois terços inferiores refletindo verticalmente os tons roxos e quentes da própria loja.
  - Vinhetas em `TileFlipXY` (zero linhas de 1px) dissolvendo as 4 bordas em `#0d0817`.
  - *(Nota: a cota do gerador Nano Banana ainda estava em resfriamento por ~4h26m; quando resetar, podemos opcionalmente gerar também uma variação IA dessa mesma composição e fotografar/gerar os novos itens do Canva sem foto própria).*

### 15.3 Suavização das Mudanças de Fundo (Correção Visual da Barra & Seções)
- **Barra sticky `.cl-barra`**: removemos as linhas duras (`border-top` / `border-bottom`) e o retângulo sólido opaco que cortava o fundo; substituímos por um **véu gradiente vertical suave** (`rgba(13,8,23,0.86) → 0`) + **máscara horizontal suave nas extremidades das pílulas** (`mask-image: linear-gradient(90deg, transparent, #000 18px, #000 calc(100% - 36px), transparent)`) e fundo transparente em `LISTA RÁPIDA →`.
- **Dissolução entre seções (`Hero → Cardápio → Destaques`)**: removemos a borda seca entre seções e adicionamos faixas de fusão vertical de `170px` (`.menu-hub::before` e `.menu-hub::after`) + `.hero__veil-bottom` prolongado, eliminando qualquer degrau abrupto de cor ao rolar.

---

## 16. Atualização v5 — Estudo de Teoria das Cores (Split-Toning Gastronômico), Perspectiva Frontal de Mesa & Eliminação Total de Costuras

Ao inspecionar o detalhe aproximado da v4, identificamos e resolvemos 4 erros clássicos de direção de arte em sites gastronômicos:

### 16.1 Teoria das Cores Aplicada à Gastronomia (Split-Toning por Luminância)
- **Problema na v4**: Aplicar roxo/magenta saturado sobre tons médios e luzes gera uma iluminação fria estilo "luz neon/boate" que briga com o dourado do pão brioche e reduz o apetite visual.
- **Regra de Teoria das Cores (Harmonia Complementar Dividida — Laranja Quente + Sombras Berinjela Suaves)**:
  - **Altas Luzes e Tons Médios (`L > 0.28`)**: devem ser **laranja/âmbar quente (`#ed8911` → `#ff9b2e`)**, reforçando calor de cozinha, velas/luminárias, pão selado, bacon e queijo derretido.
  - **Sombras Profundas apenas (`L < 0.28`)**: recebem um **roxo-berinjela muito suave e dessaturado (`#0f0a16` / `#161020`, saturação controlada)** — mantendo a assinatura roxa da logo **Taca Bacon** com elegância silenciosa, sem jamais ficar neon ou magenta.
  - **Resultado técnico**: Implementamos um compositor per-pixel com **Split-Toning por luminância** em C#/.NET (`LockBits`) + desfoque Gaussiano separável de 3 passadas em `fundo-loja-roxo-blur.jpg` (`101.8 KB`).

### 16.2 Perspectiva Frontal ao Nível da Mesa (`Vista Vertical / 1-Ponto`)
- **Problema na v4**: Usar um recorte em ângulo diagonal de cima para baixo (com corte reto no horizonte `y = 390`) fazia o fundo parecer uma parede inclinada colada atrás do lanche, deixando o hambúrguer "flutuando" sobre a linha do horizonte.
- **Solução v5**: Nivelamos a perspectiva em **vista frontal reta à altura da mesa** (paredes verticais alinhadas e desfocadas no terço superior, horizonte orgânico sem linha de corte, e amplo balcão reflexivo ocupando os dois terços inferiores). Assim, a tábua de madeira de cada lanche descansa fisicamente sobre a superfície iluminada da mesa.

### 16.3 Descobertas Técnicas de Transição CSS (Zero Costuras e Zero Halo Escuro)
1. **Armadilha do `backdrop-filter` em barras sticky**: Mesmo com `background: linear-gradient(..., rgba(...,0))`, aplicar `backdrop-filter: blur(...)` em `.cl-barra` cria uma **linha retangular visível** onde o blur termina. Como o fundo atrás já é desfocado, removemos `backdrop-filter` de `.cl-barra` e alinhamos exatamente a opacidade de saída do `.hud.is-scrolled` (`0.90`) com a opacidade inicial de `.cl-barra` (`0.90 → 0.72 → 0.28 → 0`), produzindo uma fusão 100% contínua.
2. **Máscara radial deslocada para baixo (`at 50% 55%`)**: Nas fotos de estúdio (`4:3`), há espaço escuro vazio acima do pão. Centralizar a máscara em `50% 55%` com raio mais justo (`ellipse 43% 43%`) elimina o "borrão escuro" acima do pão brioche e deixa as luzes quentes do restaurante respirarem logo atrás do lanche.
3. **Divisores horizontais com fade lateral**: Substituímos bordas retas de ponta a ponta por `linear-gradient(90deg, transparent, rgba(var(--accent-rgb), 0.22), transparent)` + faixas de dissolução de `220px` nas extremidades de `#cardapio` casadas com `#0f0a16`.

---

## 17. Atualização v6 — 100% dos Lanches em Estúdio + Recortes PNG Sólidos (Sem Bordas Transparentes)

### 17.1 Descoberta Visual Crítica (Comparativo `Taca Mineiro` vs. `Eisenbahn`)
- **Problema na v5**: Embora o fundo em split-toning tenha resolvido as cores e a perspectiva da mesa, a máscara CSS `mask-image: radial-gradient(...)` usada nas fotos `.jpg` deixava o **pano vinho à esquerda e a borda inferior da tábua semitransparentes**, diminuindo o peso visual e a presença do produto.
- **Como o American Bulls resolve**: Usa **recortes PNG/WebP transparentes reais**, mantendo 100% do produto, tábua e pano completamente sólidos e nítidos, com sombra de contato real apoiada na mesa.

### 17.2 Solução Aplicada na v6 (`assets/img/produtos-studio/recortes/*.png`)
1. **Conclusão de 100% dos 11 Hambúrgueres + Tilápia em Estúdio**:
   - Geramos os **7 hambúrgueres restantes** (`Taca Smash`, `Taca Tudo`, `Taca Salada`, `Taca Duplo`, `Taca Picanha`, `Taca Econômico` e a foto exclusiva do `Taca Kids`) + `Porção de Tilápia`, totalizando **22 fotos de estúdio padronizadas** na mesma tábua de nogueira e pano vinho.
2. **Motor de Recorte PNG Sólido (`batch_cutout.ps1` em C# `LockBits`)**:
   - Extraiu o recorte transparente de todas as **22 fotos de estúdio** preservando 100% de opacidade (`alpha = 255`) em todo o lanche, tábua e pano vinho — usando:
     - **Proteção cromática do pano vinho** (`R - G > 16` e `G - B < 10`, separando vinho/carmim de halos âmbar/amarelados).
     - **Detecção de horizonte plano** (`|gx| < 18`) para remover limpo o horizonte do estúdio sem tocar no bacon ou na carne.
     - **Filtro de Componente Conectado Principal** para eliminar 100% das manchinhas soltas de reflexo abaixo da tábua.
     - **Recorte justo (`crop` com 3.5% de respiro)** para que todo produto apareça muito maior e mais imponente.
3. **Máxima Evidência no CSS (`components.css`)**:
   - Removemos **completamente** `mask-image: radial-gradient(...)` de `.showcase-card__media`.
   - Ampliamos a largura de exibição do palco individual para `min(100%, 720px)` (`max-height: clamp(290px, 50vh, 470px)`), com `drop-shadow` duplo realista + sombra oval de contato direto na mesa (`.showcase-card__media::after`) e opacidade base `0.94 → 1.0`.
   - No **Modal Ticket de Detalhes**, imagens PNG recortadas usam `object-fit: contain` com padding e `drop-shadow`, exibindo a tábua e o pano por inteiro sem cortes.

---

## 18. Atualização v7 — Polimento Fino: Curva em Sino na Barra Sticky & Recorte v4 por Textura Local

1. **Eliminação da Divisão Horizontal Acima de `01 HAMBÚRGUERES`** (`layout.css`, `interactions.js`, `fundo-loja-roxo-blur.jpg`):
   - *Causa raiz*: `.cl-barra` começava já em `rgba(15,10,22, 0.90)` no pixel `0` do topo, criando um degrau horizontal nítido logo abaixo de `NOSSO CARDÁPIO`, agravado pelo contraste súbito da linha do horizonte da mesa logo atrás.
   - *Solução*: `.cl-barra` agora usa uma **curva em sino transparente no topo e na base (`0% → 58% → 0%`)** enquanto repousa abaixo de `NOSSO CARDÁPIO`, alternando suavemente para `.cl-barra.is-stuck` (`0.90 → 0%`) apenas quando gruda no `.hud` durante a rolagem — somado a um desfoque vertical localizado (`3 passadas`, raio `24px`) sobre a faixa do horizonte de `fundo-loja-roxo-blur.jpg`.
2. **Limpeza Cirúrgica das Falhas de Recorte (`StudioCutoutV4` — Textura 7×7 + Descontaminação de Borda)**:
   - *Causa raiz*: Sobras escuras entre o pão e a tábua aconteciam porque uma proteção frouxa do pano (`R > 32`) capturava sombras escuras do fundo roxo-âmbar no lado direito.
   - *Solução*: Substituímos limites fixos por **análise de textura local 7×7 (desvio-padrão via imagem integral)** + proteção calibrada do pano vinho real (`R > 52`, `R - G > 24`, `x < 72%`) + **suavização Gaussiana de contorno em 3 passadas** + **descontaminação cromática de borda**, validado em zoom 1:1 no *Taca Bacon* com zero manchas e bordas totalmente lisas.

---

## 19. Atualização v8 — Reflexo Espelhado na Mesa, Centralização Exata do Lanche, Zero Linhas Pretas, Pano Cortado Suave & Animação de Subida no Scroll

Ao comparar lado a lado a superfície reflexiva do *American Bulls* com o nosso *Taca Mineiro*, implementamos o motor **`StudioCutoutV5`** em todos os **22 recortes PNG** e coreografamos a entrada dos produtos ao rolar:

1. **Eliminação Total das Linhas Pretas Verticais (`1–3 px`)**:
   - *Causa raiz*: No buffer de saída anterior, as colunas de borda (`0..2` e `w-3..w-1`) não eram explicitamente zeradas antes da escrita, vazando pixels pretos opacos quando um objeto (como o pano vinho do *Taca Mineiro*) tocava a margem da foto original.
   - *Solução*: O buffer RGBA de saída nasce **100% transparente (`alpha = 0`)** e escreve exclusivamente na área interna válida (`3..w-4`), erradicando definitivamente qualquer linha preta vertical.
2. **Centralização Matemática do Lanche (`foodCenterX = 50%`)**:
   - *Causa raiz*: O recorte pela largura total (`minX..maxX`) fazia com que panos vinho projetados à esquerda deslocassem o hambúrguer para a direita do centro da tela.
   - *Solução*: Calculamos o **centroide horizontal exclusivo do alimento principal** (64% superiores da altura útil, ignorando o pano lateral) e aplicamos um **crop simétrico em torno de `foodCenterX`**, garantindo que **22 de 22 produtos** fiquem matematicamente no eixo central (`50%`), com `.showcase-card__stage` ampliado para `min(100%, 820px)`.
3. **Detecção Automática + Desfoque/Transparência Apenas em Panos com Corte Seco**:
   - *Regra automática*: O algoritmo mede se o recorte encosta na margem original (`x ≤ 14` ou `x ≥ w - 15`). Somente os itens cujo pano teve corte reto na foto original (**`taca-mineiro`** e **`taca-toscana`**) recebem uma faixa combinada de **transparência suave (`SmoothStep` de `10..132 px`) + desfoque óptico (`2 passadas`, raio `5 px`)**, mantendo os demais 20 produtos com bordas 100% nítidas.
4. **Reflexo Realista de Mesa Escura Polida (Contorno da Tábua + Sombra de Contato)**:
   - *Como o American Bulls faz*: Abaixo da tábua de madeira, há uma **linha fina e nítida de oclusão de contato** seguida por um **reflexo especular quente e suavemente desfocado** da própria frente da tábua acompanhando sua curva na mesa.
   - *Implementação v5 (`StudioCutoutV5` + `components.css`)*: Para cada coluna `x`, localizamos o contorno inferior suavizado `smoothBot[x]`, projetamos o espelho da tábua/pano por `112 px` com atenuação exponencial (`0.58 * (1 - t)^1.85`), aquecimento tonal de nogueira laqueada (`R 0.95 / G 0.85 / B 0.78`) e desfoque óptico (`2 passadas`, raio `3 px`), selado por uma linha justa de oclusão de contato (`-3..+10 px`). No CSS, removemos a antiga sombra oval `.showcase-card__media::after` e o `drop-shadow` externo de `.showcase-card__media img` e `.modal-ticket__top img.is-cutout` — evitando escurecer ou sujar o reflexo translúcido.
5. **Animação de Fade-In + Subida Suave ao Rolar (`animations.css`, `menu.js`, `interactions.js`)**:
   - Inspirada na cadência editorial do `#menu-hub` da referência, cada categoria (`.cl-cap-head.reveal-head`), produto individual (`.showcase-card.reveal-card`) e linha editorial (`.addon-row.reveal`) entra em tela por `IntersectionObserver` (`threshold: 0.03`, `rootMargin: 0px 0px -4% 0px`) usando a curva `cubic-bezier(0.16, 1, 0.3, 1)` em cascata:
     - **Palco + Foto + Reflexo**: `translateY(36px) scale(0.965) → 0` (`0 ms`);
     - **Fio horizontal**: `scaleX(0 → 1)` (`90 ms`);
     - **Nome do lanche**: `translateY(22px) → 0` (`110 ms`);
     - **Descrição**: `translateY(22px) → 0` (`190 ms`);
     - **Preço + Botão Ticket**: `translateY(22px) → 0` (`265 ms`).
   - Saltos via `LISTA RÁPIDA`, pílulas ou régua lateral revelam o alvo imediatamente, e `@media (prefers-reduced-motion: reduce)` exibe tudo instantaneamente sem movimento.

---

## 20. Atualização v9 — Dados Oficiais (Google + 99Food), Correção de `DESTAQUES`, Recortes v6 Sem Mordidas & Escala Reduzida Centralizada

1. **Integração Oficial do Google Meu Negócio & Canal 99Food (Sem iFood)** (`data/config.json`, `data/dados-fallback.js`, `index.html`, `js/modals.js`, `js/main.js`):
   - Extraímos diretamente da página oficial no Google (`https://share.google/fNfC8EXG9QukFEnpT`) os dados reais da **Taca Bacon — Hamburgueria e Espetaria**:
     - **Endereço**: `R. Nair de Castro Morais, 256 — José Valim de Melo, Uberaba - MG, 38037-845`
     - **Telefone / WhatsApp**: `(34) 99152-7207` (`5534991527207`)
     - **Horário oficial**: `Terça a Domingo · 18h às 00h (Segunda: Fechado)`
     - **Avaliação real no Google**: **`5,0 / 5`** (`20` avaliações 5 estrelas)
     - **Instagram oficial**: `@taca_bacon_` (`https://instagram.com/taca_bacon_`)
     - **Slogan oficial**: `"Taca Bacon: se tem bacon, a gente taca!"`
   - Substituímos **100% das referências a iFood** pelo link oficial da **99Food** (`https://oia.99app.com/dlp9/4LE3vT?share_media=WHATSAPP`) no modal de pedido (`PEDIR NA 99FOOD`), modal de detalhes de cada item (`OU PEDIR PELA 99FOOD →`), pílulas clicáveis de avaliações e Política de Privacidade.
2. **Correção Definitiva da Navegação `DESTAQUES`** (`js/interactions.js`, `js/main.js`, `css/layout.css`, `css/components.css`):
   - *Causa raiz*: Ao clicar em `DESTAQUES` no topo, as 26 imagens `loading="lazy"` de `#cardapio` ainda não tinham altura reservada e carregavam durante a rolagem, deslocando `#destaques` milhares de pixels para baixo e fazendo o scroll parar no meio do cardápio; além disso, os cartões de `#destaques` não tinham atalhos interativos.
   - *Solução*: Reservamos altura mínima estável em `.showcase-card__media`, adicionamos `scroll-margin-top` em `.depois-sec`, criamos `scrollToSection()` em `js/interactions.js` (que revela a seção alvo imediatamente e reajusta a posição após `480 ms` / `960 ms` contra qualquer shift de imagens lazy) e adicionamos botões interativos em cada destaque (`VER HAMBÚRGUERES →` e `VER PORÇÕES E ESPETOS →`).
3. **Motor de Recorte `StudioCutoutV6` — Zero Bordas Mordidas nas Tábuas e Panos (`22/22` validados em zoom 2×)**:
   - *Causa raiz*: Nas fotos originais, o pano vinho dobrado sobre a tábua projeta uma sombra quase preta na face frontal da madeira, e a linha `isBottomRefl` (`ny > h * 0.87`) + `isNearBlack` (`lum < 0.085`) entravam por essa sombra e comiam pedaços retos/serrilhados da tábua e das dobras do pano (ex.: *Pastel de Costela*, *Porção de Tilápia*, *Onion Rings*, *Suco Natural*).
   - *Solução*: Calibramos proteção cromática para madeira nogueira escura (`R > G > B`, textura > 3.6) e dobras escuras do pano vinho (`R > 24`, `R - G > 12`), removemos o corte arbitrário em `87%`, aplicamos **abertura morfológica (`5 px`)** contra fiapos soltos de reflexo (como a lateral direita de *Onion Rings*) e **fechamento morfológico (`14×10 px`) + ponte horizontal de sombra projetada (`≤ 175 px` com teto sólido)** na metade inferior — selando 100% das mordidas com os pixels reais da tábua e do pano, mantendo centralização exata (`foodCenterX = 50%`), zero linhas pretas, desfoque suave nos panos cortados (*Taca Mineiro* / *Taca Toscana*) e reflexo polido na mesa.
4. **Redução Proporcional das Imagens Mantendo Centralização Absoluta (`css/components.css`)**:
   - Reduzimos `.showcase-card__stage` para `min(100%, 660px)` e `.showcase-card__media img` para `max-width: min(100%, 540px); max-height: clamp(220px, 38vh, 360px)` com `margin-inline: auto`, deixando o produto refinado, perfeitamente centralizado (`0,0 px` de desvio) e com foto, reflexo, título, descrição, preço e botão ticket confortavelmente enquadrados na mesma tela (além de ajustar o selo `NOVIDADE` em `scale(0.84)` no mobile).

---

## 21. Atualização v10 — Arquitetura Dual Responsiva Real da Referência (Palco Desktop 100dvh vs Lista Estreita), Régua Visível de 11 Traços & Restauração do Tamanho Grande

Ao inspecionar diretamente os scripts e folhas de estilo do site de referência (`https://american-bulls.com/cardapio`), descobrimos e replicamos fielmente o sistema dual completo:

1. **Troca Dinâmica por Proporção de Tela (`innerWidth / innerHeight`)**:
   - *Descoberta no site de referência*: o *American Bulls* não usa apenas largura fixa — ele verifica a proporção `innerWidth / innerHeight < 1` (**modo retrato / janela estreita → Lista Vertical com pílulas sticky**) versus `innerWidth / innerHeight >= 1` (**janela esticada / desktop paisagem → Palco 100dvh em destaque**).
   - *Implementação na Taca Bacon* (`js/menu.js`, `css/layout.css`): além de aplicar a regra no carregamento (`ratio >= 1 && innerWidth >= 760`), reagimos **ao vivo no `resize` da janela** mantendo o item ativo (`activeIndex`) sincronizado ao esticar ou encolher o navegador (`html.modo-palco` ↔ `html.modo-lista`).
2. **Palco Desktop 100dvh em Destaque (`#trilho-desktop` + `#palco-desktop`)**:
   - **Trilho rolável + palco sticky**: `#palco-desktop` fica fixo em `100dvh` enquanto o scroll vertical (ou as setas circulares `< >` no rodapé central / teclas `ArrowLeft`/`ArrowRight`) percorre suavemente os **51 itens** com interpolação `requestAnimationFrame`, deslocamento lateral `translate3d`, escala `1 → 0.94` e curva assimétrica de opacidade (saída antecipada à esquerda + entrada suave à direita sobre o balcão).
   - **Overlay de Categorias `SEÇÕES` (`CATEGORIA 1 DE 6 ∨`)**: no canto superior esquerdo, o botão abre o painel escuro translúcido em tela cheia com todas as 6 categorias e contagem real de itens (`01 HAMBÚRGUERES · 11 itens` … `06 BEBIDAS · 15 itens`); saltos longos usam o véu elegante de `170 ms` (`.stage-jump-veil`) igual ao `#veuPulo` da referência.
   - **Entrada escalonada dos textos**: na base esquerda (`.stage-info`), título (`translateY(32% → 0)`), descrição e preço entram em cascata a cada troca de produto, enquanto o ticket serrilhado `VER DETALHES →` ancora na base direita.
   - **Transição limpa pós-cardápio**: após o item `N° 51`, o palco destrava suavemente e revela `#destaques`, `#avaliacoes` e o rodapé.
3. **Correção Definitiva da Régua Lateral (`N° 01 | 11 traços | 51`)**:
   - *Causa raiz da invisibilidade anterior*: renderizar `51` botões de `2 px` dentro de um contêiner flex comprimido colapsava e apagava os traços com `opacity: 0.3`.
   - *Solução fiel à referência*: construímos a **escala fixa de 11 traços explícitos** (`.hud-regua` com `N°`, número ativo em destaque laranja, barra horizontal laranja brilhante, `11` traços clicáveis com `flex: 0 0 auto`, `22×2.5 px`, creme `0.62` inativos e laranja vibrante `scaleX(1.62)` com brilho no ativo, e total `51` na base), 100% visível em qualquer monitor.
4. **Restauração do Tamanho Grande Anterior das Imagens (Centralizadas)**:
   - Restauramos o porte destacado anterior tanto no **Modo Lista** (`max-width: min(100%, 760px); max-height: clamp(320px, 56vh, 520px)`) quanto no **Palco Desktop** (`width: min(62vw, 760px); height: clamp(320px, 55vh, 520px)`), mantendo centralização exata (`0,0 px` de desvio).

---

## 22. Atualização v11 — Nova Categoria `04 Pastéis` (5 Sabores), `7/7 Espetinhos` em Estúdio, Correção da Batata com Mussarela, `08 Adicionais` (27 Ingredientes) & Recorte v6 Sem Halo de Fumaça

1. **Ampliação do Banco de Estúdio (`22 → 36` Fotos + Recortes PNG v6)**:
   - **Batata Mussarela c/ Bacon (`batata-mussarela-bacon.png`)**: corrigimos o descompasso visual da *Batata Queijo c/ Bacon* que antes exibia molho cheddar alaranjado — agora exibe mussarela derretida clara puxando + bacon crocante + orégano na mesma tábua de nogueira e pano vinho.
   - **Nova Categoria `04 Pastéis` (`5` sabores completos em estúdio)**: partindo exatamente da massa, tábua e pano de `pastel-costela.jpg`, geramos 4 variações trocando apenas o recheio visível (`pastel-carne.png`, `pastel-frango-catupiry.png`, `pastel-misto.png` com presunto/carne/mussarela, e `pastel-carne-bacon-queijo.png`), além de uma foto dedicada para a porção `Mini Pastéis` (`mini-pasteis.png`).
   - **100% dos `7 Espetinhos` de `arquivoshamburgueria/arquivosnovos` em Estúdio**: geramos `espetinho-contra-file.png`, `espetinho-frango-queijo.png`, `espetinho-coracao.png`, `espetinho-queijo.png`, `espetinho-tulipa.png`, `espetinho-frango-bacon.png` e `espetinho-linguica.png`, promovendo a categoria `05 Espetinhos` para vitrine individual completa (`layout: "individual"`).
   - **Nova Porção em Estúdio**: `torresmo-mandioca.png` gerada a partir da referência em `arquivosnovos`.
   - *Descoberta técnica no recorte v6*: nos 7 espetinhos, a fumaça âmbar brilhante logo acima dos palitos excedia `lum = 0.36`, deixando uma nuvem laranja recortada; ampliamos `isSmoothBackdrop` no topo para `lum < 0.72` (mantendo filtro rigoroso de textura local `tex < 5.2` e gradiente `< 28`), removendo 100% do halo de fumaça preservando todos os palitos e carnes nítidos.
2. **Nova Categoria `08 Adicionais` (`27` Ingredientes dos Lanches) & Suporte a Preço `A DEFINIR`**:
   - Extraímos todos os **27 ingredientes únicos** presentes nos 11 hambúrgueres oficiais (carnes/proteínas, queijos, geleias/molhos e crocantes/saladas) na categoria `08 Adicionais`.
   - Atualizamos `formatPrice` / `formatPriceHtml` em `js/config.js` e `.preco-definir` em `css/components.css` para exibir a pílula elegante **`A DEFINIR`** quando `price: null` (em `04 Pastéis` e `08 Adicionais`, aguardando os valores finais do proprietário).
3. **Fila Pendente para a Próxima Janela de Cota de Geração de Imagens (~4h55m)**:
   - Após gerar as **14 novas imagens de estúdio** desta rodada, a cota do gerador de imagens atingiu o limite temporário (`HTTP 429 RESOURCE_EXHAUSTED`, reset em ~4h55m). Ficam mapeados na fila para a próxima leva:
     - **4 Porções**: `Torresmo`, `Mini Salgadinhos`, `Mini Churros` (com referências já organizadas em `assets/img/porcoes/`) e `Salada de Jiló`.
     - **4 Combos**: composições próprias (`Combo Individual`, `Combo Smash`, `Combo Casal`, `Combo Família`).
     - **13 Bebidas**: `Coca-Cola Lata (rótulo oficial)`, `Coca-Cola 1 L`, `Suco Natural 300 ml`, `Água s/ Gás`, `Água c/ Gás`, `Amstel 350/600`, `Boa 350/600`, `Original 350`, `Skol 350`, `Império 350`, `Brahma 350` e `Heineken 600 ml`.

---

## 23. Atualização v12 — 100% Bebidas com Fotos Reais em Estúdio & Opções de `ml/L` no Modal, Adicionais Limpos, Unidade `g` Sem Quebra, Nova Capa na Chapa & Botão Lista Rápida no Palco

1. **100% das `10 Bebidas` com Fotos Reais em Estúdio (`bebida-*.png` + `suco-natural.png`) & Seletor de Tamanhos em `VER DETALHES`**:
   - Eliminamos a duplicidade de bebidas repetidas em diferentes volumes (`15 → 10` itens únicos: *Coca-Cola*, *Suco Natural*, *Água Mineral*, *Heineken*, *Amstel*, *Antarctica Boa*, *Original*, *Brahma*, *Skol* e *Império*), atualizando o total do cardápio para **`78` itens**.
   - Pesquisamos packshots oficiais em alta resolução de cada marca brasileira e criamos um compositor de estúdio (`compose_drinks_studio.ps1`) aplicando iluminação cilíndrica noturna, brilho de borda âmbar `#ed8911`, sombra de contato e reflexo sobre a **mesma tábua de nogueira e pano vinho** das demais fotos (`45` recortes PNG totais).
   - Em `js/modals.js` e `css/components.css`, adicionamos o seletor interativo **`.modal-ticket__variants`** dentro de `VER DETALHES` (ex.: *Coca-Cola* → `Lata 350 ml · R$ 5,00` | `Garrafa 1 Litro · R$ 9,00`; *Suco Natural* → `300 ml · R$ 12,00` | `500 ml · R$ 14,00`; *Amstel* / *Antarctica Boa* → `350 ml` | `600 ml`; *Água Mineral* → `Sem Gás` | `Com Gás`), atualizando o preço exibido e a mensagem do WhatsApp ao clicar — além de exibir a faixa de preço na `LISTA RÁPIDA` e o selo `A PARTIR DE` nos cards com múltiplos tamanhos.
2. **Polimento de `08 Adicionais` & Unidade `g` Menor Sem Quebra de Linha**:
   - Removemos o botão `VER DETALHES` de todos os itens de `08 Adicionais` (`hideDetails: true`) tanto no Modo Lista quanto no Palco Desktop.
   - Removemos *Maionese de Chimichurri* e separamos *Alface e Tomate* em dois itens independentes (**Alface** e **Tomate**).
   - Criamos `formatItemTitleHtml()` em `js/config.js` + `.unit-keep` / `.unit-suffix` em `css/components.css`, prendendo número e unidade (`white-space: nowrap`) e reduzindo a escala do sufixo em minúsculo (`150g`, `100g`), impedindo definitivamente o `"G"` solto na linha de baixo.
3. **Nova Capa de Chapa / Brasa (`hero-chapa.jpg`) & Alinhamento do Hero (`#inicio`)**:
   - Criamos [hero-chapa.jpg](file:///c:/Users/User/Downloads/SiteProject/assets/img/produtos-studio/hero-chapa.jpg) a partir de fotografia real de hambúrgueres selando na chapa/grelha em chamas com espátula, tratada em split-toning (fogo laranja-âmbar `#ed8911` à direita + espaço escuro `#0f0a16` limpo à esquerda).
   - Alinhamos `.hero__inner` e `.hero__footer` exatamente ao mesmo trilho lateral do `.hud` (`padding-inline: clamp(1.5rem, 4.2vw, 4rem)`), mantendo o texto editorial sem qualquer sobreposição sobre a chama/carne.
4. **Botão Direto `LISTA RÁPIDA DE PREÇOS →` no Modo Retangular + Snap Magnético Centralizado**:
   - Adicionamos a pílula direta `.stage-cat-hud__quicklist` (`LISTA RÁPIDA DE PREÇOS →`) dentro do Palco Desktop (`modo-palco`) logo abaixo do seletor de categorias.
   - Implementamos um **snap magnético suave** (`190 ms` após cessar o scroll em `#trilho-desktop`) garantindo que nenhum lanche pare deslocado no meio da transição entre dois itens.

---

## 24. Atualização v13 — Recorte/Posição das 9 Bebidas Corrigidos, 100% Porções em Estúdio (c/ Novo Onion Rings), 4 Combos Completos, Fix do Bug das Pílulas, Adicionais em Subcategorias & Polimento Final de Animações

1. **Base de Tábua Intacta & Reposicionamento de Todas as `9 Bebidas` (`bebida-*.png`)**:
   - *Causa raiz da v12*: cortar a faixa `y < 0.65` de `suco-natural.png` decepava o topo da dobra do pano vinho em linha reta horizontal e deixava as bebidas muito à esquerda/frente sobre o tecido com filete claro sob a base.
   - *Solução definitiva*: reconstruímos `empty_board_raw.png` pintando **somente a coluna estreita do copo** (`x = 38.8%..59.2%`) rente à borda traseira da madeira (`y = 63.5%`) e passando o resultado pelo nosso extrator `StudioCutoutV6`. Todas as 9 bebidas (`coca-cola`, `agua-mineral`, `amstel`, `antarctica-boa`, `original`, `skol`, `imperio`, `brahma`, `heineken`) foram assentadas centralizadas sobre a superfície plana da madeira (`woodCenterX = 65%`, 100% livres do tecido vinho), com recorte de base sem halo branco e reflexo quente sobre a nogueira.
2. **100% das `12 Porções` em Estúdio + Novo `Anel de Cebola` (`onion-rings.png`)**:
   - Substituímos `onion-rings.png` pela referência real de `arquivoshamburgueria/arquivosnovos/onion.jpg` e geramos em estúdio sobre a mesma tábua e pano as 4 porções que faltavam: `torresmo.png` (porco dourado crocante + limão fresco sem o fundo verde da foto original), `mini-salgadinhos.png`, `mini-churros.png` (contorno cirúrgico da travessa terracota sem mãos nem pano xadrez) e `salada-jilo.png` (tigela em perspectiva 3/4 natural sobre a mesa).
   - A categoria `06 Porções` foi promovida para `layout: "individual"` (`12/12` itens com recorte PNG em estúdio!).
3. **Fotos Completas e Fieis dos `4 Combos` (`combo-*.png`)**:
   - Extraímos nossos próprios recortes de estúdio de `taca-bacon.png`, `taca-smash.png` (com contorno inferior arredondado do pão brioche) e `batata-frita.png`, combinando-os com os packshots oficiais de `Coca-Cola Lata 350 ml` e `Coca-Cola Garrafa 1 Litro` em **`53` recortes PNG totais** no projeto:
     - `combo-individual.png`: `1× Taca Bacon + 1× Batata Frita + 1× Coca-Cola Lata 350 ml`.
     - `combo-smash.png`: `1× Taca Smash + 1× Batata Frita + 1× Coca-Cola 210 ml`.
     - `combo-casal.png`: **`2× Taca Smash + 2× Batatas Fritas + 1× Coca-Cola 1 Litro`** (corrigindo a foto antiga do Taca Duplo!).
     - `combo-familia.png`: **`4× Taca Smash + 4× Batatas Fritas + 1× Coca-Cola 1 Litro`** (corrigindo a foto antiga do Taca Tudo!).
4. **Correção Definitiva do Bug de Dupla Troca nas Pílulas de Categoria (`js/menu.js` + `css/layout.css`)**:
   - *Causa raiz*: ao clicar numa pílula (ex.: `07 BEBIDAS`), `productObserver` e `catSpy` competiam durante o smooth-scroll passando por `06 PORÇÕES`, devolvendo `.is-active` para a categoria anterior até o scroll terminar — enquanto o `:focus` do navegador deixava o anel laranja preso na pílula clicada.
   - *Solução*: substituímos os dois observers conflitantes por um **scroll-spy determinístico único via `requestAnimationFrame`** + trava temporária `categoryLockUntil` (`1150 ms`, liberada instantaneamente em `wheel`/`touchstart` manuais) + `pill.blur()` em cliques de ponteiro + `.cl-pill:focus { outline: none }` mantendo `.cl-pill:focus-visible` acessível para teclado.
5. **Agrupamento de `08 Adicionais` em `5 Subcategorias` Visuais**:
   - Organizamos os 27 adicionais em ordem contígua sob cabeçalhos editoriais (`★ CARNES & PROTEÍNAS · 9`, `★ QUEIJOS · 5`, `★ MOLHOS & GELEIAS · 4`, `★ COMPLEMENTOS · 5`, `★ SALADAS & FRESCOS · 4`) no **Modo Lista** (`.addon-group-head`), na **Lista Rápida** (`.receipt-subcat`) e no **Palco Desktop** (`★ ADICIONAIS · CARNES & PROTEÍNAS ★` + medalhão da subcategoria).
6. **Polimento Final de Todas as Animações (100% GPU + `prefers-reduced-motion`)**:
   - **Barra luminosa de progresso** no topo (`2.5 px` gradiente laranja controlada por `scaleX` em rAF).
   - **Brasas vivas** (`.hero__embers` com 8 faíscas GPU subindo sobre a chapa) + **entrada coreografada pós-preloader** (`body.is-ready` com cascata de 40 ms a 450 ms e expansão das linhas das estrelas).
   - **Palco Desktop vivo**: flutuação sutil de respiração (`stage-float` `5.6s`) no produto ativo, micro-roll vertical no dígito `N°` da régua (`regua-tick-roll`) e refresh animado no nome da categoria (`hud-cat-pop`).
   - **Microinterações táteis**: brilho diagonal (shimmer) no hover dos `.btn-cta`, barra lateral laranja + deslize nos `.addon-row`, elevação luminosa nos `.award-card`, cascata sequencial nos itens da gaveta mobile (`.drawer.is-open`) e fade cinematográfico nos véus de modais.

---

## 25. Atualização v14 — Fotos Reais em Estúdio (Sem Recorte/Colagem) para 4 Combos e 5 Porções + Bebidas Avulsas Sem Tábua com Cor do Site & Reflexo Espelhado

1. **Fim do Recorte/Colagem — 9 Novas Fotos Reais em Estúdio (Nano Banana + `StudioCutoutV6`)**:
   - **4 Combos em clique único de estúdio** (usando `taca-bacon.jpg`, `taca-smash.jpg` e `batata-frita.jpg` como referência de coerência de luz, sombra e pão brioche):
     - `combo-individual.jpg/.png`: `1× Taca Bacon + 1× cesta de batata frita + 1× Coca-Cola Lata 350 ml` gelada.
     - `combo-smash.jpg/.png`: `1× Taca Smash + 1× cesta de batata frita + 1× mini Coca-Cola 210 ml` gelada.
     - `combo-casal.jpg/.png`: **`2× Taca Smash + 2× cestas de batata frita + 1× Coca-Cola 1 Litro`** fotografados juntos na tábua.
     - `combo-familia.jpg/.png`: **`4× Taca Smash + 4× cestas de batata frita + 1× Coca-Cola 1 Litro`** em banquete coeso na tábua.
   - **5 Porções em clique único de estúdio** (eliminando papéis, pratos, mãos, fundo verde e ângulos divergentes):
     - `onion-rings.jpg/.png` (anéis dourados empilhados diretamente na tábua + molhinho da casa), `torresmo.jpg/.png` (pururuca crocante + gomos de limão frescos), `mini-salgadinhos.jpg/.png` (coxinhas, bolinhas e risoles sobre a nogueira), `mini-churros.jpg/.png` (churros com açúcar, canela e doce de leite em travessa escura fosca) e `salada-jilo.jpg/.png` (**autêntica Salada de Jiló** com jiló fatiado no azeite, cebola roxa, tomate e cheiro-verde em tigela preta fosca no ângulo 3/4 da mesa).
   - *Ajuste técnico de recorte*: em `salada-jilo.png`, adicionamos proteção elíptica à borda da tigela preta fosca para evitar que o flood-fill de fundo escuro invadisse a parede interna da cerâmica.
2. **100% das `10 Bebidas` Avulsas Sem Tábua (Padrão Heineken Zero do American Bulls), Cor Harmonizada & Reflexo Espelhado**:
   - Retiramos a tábua de madeira e o pano vinho de **todas as 10 bebidas** (`bebida-coca-cola.png`, `suco-natural.png`, `bebida-agua-mineral.png`, `bebida-heineken.png`, `bebida-amstel.png`, `bebida-antarctica-boa.png`, `bebida-original.png`, `bebida-brahma.png`, `bebida-skol.png`, `bebida-imperio.png`), deixando somente as latas, garrafas e o copo de suco natural direto sobre o balcão escuro.
   - Aplicamos tratamento fotográfico noturno (`compose_drinks_v14.ps1`): compressão de brilho/saturação de foto de mercado, sombreamento cilíndrico 3D adaptado ao contorno de cada garrafa/lata, preenchimento suave roxo-berinjela `#120a1c` nas sombras, duplo brilho de borda âmbar `#ed8911` acompanhando os pontos de luz do fundo e **reflexo espelhado vertical com desfoque progressivo e queda Fresnel** diretamente sob a base.

---

## 26. Atualização v15 — Correção de Brilho das Pílulas, Modal Vidro Fosco Semitransparente, Adicionais em Lista no Fim da Tela Larga, Recortes `Original`/`Tulipa`, Título Branco & Novo WhatsApp

1. **Correção do Corte no Brilho das Pílulas (`.cl-pills`)**:
   - *Causa raiz*: `overflow-x: auto` cria clipe vertical nos limites da caixa; com apenas `0.55rem` de padding vertical, o `box-shadow: 0 4px 16px` da pílula laranja ativa era cortado reto na base.
   - *Solução*: ampliamos o respiro interno de `.cl-pills` para `padding: 1.2rem 1.8rem 1.35rem 1rem` compensado com `margin-block: -0.55rem`, mantendo a barra fina e deixando 100% do halo luminoso intacto.
2. **Fundo Semitransparente de Vidro Fosco no Modal `VER DETALHES`**:
   - Em `css/components.css`, trocamos o fundo opaco de `.modal-ticket` / `.modal-ticket__top` por vidro fosco semitransparente (`rgba(22, 13, 36, 0.34)` → `rgba(15, 10, 22, 0.54)` + `backdrop-filter: blur(16px) saturate(1.15)` + borda âmbar sutil), deixando o ambiente iluminado do restaurante transparecer suavemente atrás do recorte do lanche enquanto o papel creme da comanda abaixo permanece 100% nítido.
3. **Recortes Corrigidos (`bebida-original.png` & `espetinho-tulipa.png`)**:
   - **Original (e todas as 9 latas/garrafas)**: restringimos `botShadow` no extrator de bebidas (`ny > 0.945`, `lum > 224`) e adicionamos fechamento horizontal na base metálica para nunca mais morder o brilho prata do aro inferior da lata.
   - **Espetinho de Tulipa**: aplicamos abertura morfológica seletiva na margem superior removendo os fios finos de fumaça sobre as asinhas sem afetar nenhum espeto nem carne.
4. **`08 Adicionais` Removidos do Palco Desktop → Seção de Lista Dedicada no Final da Página (`#adicionais-desktop`)**:
   - No modo Tela Larga (`html.modo-palco`), o palco agora exibe exclusivamente os **51 itens fotografados (`01` a `07` — `CATEGORIA 1 DE 7` e régua `01..51`)**, eliminando medalhões `+` sem foto.
   - Adicionamos `<section id="adicionais-desktop" class="depois-sec addons-desktop-sec">` no final da página (antes do fechamento e rodapé, visível somente em `html.modo-palco`), exibindo os 27 adicionais em **grade limpa de 2 colunas agrupada nas 5 subcategorias** — com atalho direto em `SEÇÕES` (`08 ADICIONAIS · Lista ↓`) e na `LISTA RÁPIDA`.
5. **Cabeçalho do Modo Lista & Novo Link Oficial do WhatsApp**:
   - Trocamos `.cl-topo-titulo span` (`CARDÁPIO`) para branco (`var(--text-bright)`) e simplificamos o banner superior para **`★ ★ ★ TACA BACON ★ ★ ★`** (removendo `— JOSÉ VALIM DE MELO`).
   - Atualizamos o WhatsApp oficial em `data/config.json` e `data/dados-fallback.js` (`window.TACA_FALLBACK_DATA`) para `553492438752` com a mensagem padrão exata: `https://wa.me/553492438752?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20fazer%20um%20pedido.`.
6. **Ordem Pós-Cardápio (v15.1) & Repositório Git Pronto para GitHub Pages**:
   - Movemos `#adicionais-desktop` para logo após `#cardapio` e **antes** de `#destaques` (*Nosso maior prêmio? Você voltar sempre.*) e `#avaliacoes` (`5,0/5`), ajustando o gatilho `depois-visivel` em `js/interactions.js` para esconder `.stage-viewport` assim que `#adicionais-desktop` entra na tela.
   - Criamos `.gitignore` e `.nojekyll` e inicializamos o repositório Git local na branch `main` (`82` arquivos limpos, `~44,8 MB` no total, maior arquivo `1,15 MB`) pronto para publicação no **GitHub Pages**.

---

## 27. Atualização v16 — Polimento Final de Produção: Preços Oficiais, Garrafas 600 ml Dinâmicas, Otimização Mobile 60 FPS, Redução de 69,7% nas Imagens & Expansão das Brasas

1. **Performance Mobile 60 FPS & Otimização Massiva de Assets (`69,7%` Mais Leve)**:
   - **Compressão e Centralização Matemática de Todos os 58 Recortes (`optimize_all_assets_v16.ps1`)**:
     - Todos os 58 recortes PNG em `assets/img/produtos-studio/recortes/` foram **centralizados exatamente em 50,0%** usando a caixa delimitadora opaca real `[minX, maxX]` (corrigindo desvios horizontais de `3,7%–9,2%` em 13 itens), redimensionados para resolução nítida ideal (`≤ 720×540` comidas / `≤ 540×640` bebidas) e recomprimidos com filtragem adaptativa Paeth + zeroing RGB de pixels transparentes: peso total caiu de **`44,46 MB` → `13,49 MB` (`-69,7%`)**, acelerando em mais de 3× o carregamento no 4G!
     - `hero-chapa.jpg` otimizado de `129 KB → 76 KB` (com `<link rel="preload" as="image">`) e `fundo-loja-roxo-blur.jpg` de `96 KB → 36 KB`.
   - **Eliminação de Lag no Scroll Mobile (`@media (max-width: 959px), (hover: none)`)**:
     - Desativamos `.film-grain` (filtro SVG `<feTurbulence>` animado em tela inteira), `.hero__steam` (`blur(30px)`), `.stage__steam` e `.stage__orbit-accent` em telas touch/mobile.
     - Substituímos `backdrop-filter: blur(...)` nos cards roláveis (`.addon-row`, `.cl-pill`, `.cl-notice-pill`) por fundo translúcido leve `rgba(15, 10, 22, 0.84)`, mantendo o vidro fosco apenas no modal estático `.modal-ticket__top`.
     - Adicionamos `content-visibility: auto`, `decoding="async"`, `fetchpriority="high"` nos 2 primeiros burgers, `contain: layout style paint` na `.menu-backdrop`, `prevFocusedCard` no `IntersectionObserver` (sem varrer todo o DOM), cache de `hudHeight`/`maxScroll` em `js/interactions.js` (zero layout thrashing) e loop `requestAnimationFrame` sob demanda no Palco Desktop (`0%` CPU quando parado).
2. **Garrafas 600 ml como Foto Principal + Troca Dinâmica de Imagem por Opção no Modal + Nova Água Mineral**:
   - **Antarctica Boa**, **Amstel** e **Original** agora exibem **garrafa de vidro 600 ml** (sem tábua, com luz do site e reflexo espelhado) como foto principal e a **lata 350 ml** como 2ª opção; **Heineken** atualizada para **`Garrafa 600 ml` (`R$ 18,00`)** e **`Long Neck 330 ml` (`R$ 8,00`)**; **Coca-Cola** alterna entre lata 350 ml e garrafa 1 L.
   - Em `js/modals.js`, ao clicar nas opções de tamanho (`Garrafa 600 ml` ↔ `Lata 350 ml` / `Long Neck 330 ml` / `1 Litro`), a foto principal do modal faz crossfade suave para a embalagem escolhida!
   - **Água Mineral (`bebida-agua-mineral.png`)** substituída pela foto enviada em `arquivosnovos/Agua.png` com iluminação noturna e reflexo espelhado.
   - Corrigido `formatPriceRange()` em `js/config.js` para ignorar preços `null` (`Number(null) === 0`) ao calcular faixas na `Lista Rápida`.
3. **Cardápio & Preços Finais de Produção (`75` itens totais / `50` fotografados no Palco Desktop)**:
   - **Hambúrgueres**: ingrediente **`"frango empanado"` → `"frango grelhado"`** em *Taca Frango* e *Taca Tudo*.
   - **Pastéis**: **`R$ 16,00`** (*Carne*, *Frango c/ Catupiry*, *Misto*, *Carne, Bacon e Queijo*) e **`R$ 18,00`** (*Pastel de Costela c/ Queijo*).
   - **Espetinhos (`7 → 6` itens)**: removido *Frango c/ Queijo* (`esp-frango-queijo`); régua Desktop atualizada para `50`.
   - **Adicionais (`25` itens com preços oficiais nas 5 subcategorias)**:
     - *Carnes & Proteínas (8)*: Hambúrguer de Picanha 100 g (`R$ 8,00`), Hambúrguer Bovino 100 g (`R$ 7,50` — substituiu 150 g e Smash), Filé de Frango Grelhado 100 g (`R$ 7,00`), Carne Suína 100 g (`R$ 6,50`), Bacon (`R$ 5,00`), Presunto (`R$ 3,00`), Ovo 1 un. (`R$ 3,00`), Salsicha Extra (`R$ 2,00`).
     - *Queijos (7)*: Queijo Coalho 20 g (`R$ 10,00`), Queijo Minas 40 g (`R$ 5,00`), Queijo Mussarela 40 g (`R$ 4,00`), Catupiry (`R$ 4,00`), Cream Cheese 50 g (`R$ 4,00`), Cheddar Cremoso 40 g (`R$ 3,00`), Cheddar Fatiado 2 fatias (`R$ 2,50`).
     - *Molhos & Geleias (4)*: Geleia de Bacon Artesanal (`R$ 4,00`), Geleia de Pimenta (`R$ 3,00`), **Cebola Caramelizada (`R$ 3,00`, movida para cá)**, Maionese da Casa (`R$ 1,50`); removido *Molho Especial*.
     - *Complementos (3)*: Cebola Crispy (`R$ 3,00`), Abacaxi Grelhado (`R$ 3,00`), Picles (`R$ 2,00`); removido *Onion Rings*.
     - *Saladas & Frescos (3)*: Cebola Roxa (`R$ 3,00`), Alface Extra (`R$ 2,00`), Tomate (`R$ 2,00`).
4. **Correções Visuais de Precisão & Expansão das Brasas Luminosas**:
   - **Bloco `"FEITOS NA HORA"` removido no modo Desktop** (`html.modo-palco .stage-cat-hud__notice { display: none }`).
   - **Brilho quadrado no `N°` da régua corrigido**: `.regua-num { overflow: visible }` libera 100% do halo laranja sem caixa de corte.
   - **Barra horizontal em `SEÇÕES` corrigida**: `.cat-overlay__list { overflow-x: hidden; padding-right: 12px }`.
   - **Quadrado interno no selo `NOVIDADE` corrigido**: substituímos `mask-composite: exclude` por círculo duplo nativo (`::before` gradiente giratório + `::after` disco interno `inset: 2.5px; border-radius: 50%` + texto em `z-index: 2`).
   - **Proporções do Hero e Modal Mobile**: Hero reequilibrado com eyebrow em linha única (`HAMBURGUERIA E ESPETARIA · UBERABA - MG`), título proporcional e centralização vertical; modal `VER DETALHES` em flex-column `max-height: calc(100dvh - 1.5rem)` com foto compacta no celular (`clamp(148px, 23dvh, 198px)`) para caber 100% na tela sem cortar o botão `X`.
   - **Efeito de Brasas Subindo Expandido (`.ambient-embers`)**: levado em GPU pura (`translate3d` + `opacity`) também para o **Preloader**, **Palco Desktop** e **Seção de Fechamento**.

---

## 28. Atualização v17 — Novo Espeto de Queijo em Estúdio, Água Mineral Cristalina & Correção Definitiva do Fundo Azul (Seleção Nativa)

1. **Novo Espeto de Queijo (`espetinho-queijo.jpg/.png`)**:
   - Recriado em estúdio (Nano Banana + `StudioCutoutV6` + otimização `250,6 KB`) fiel à foto de referência enviada (gomos/bolinhas de queijo dourado e brilhante assados na brasa em dois espetos paralelos sobre a tábua de nogueira e pano vinho, com reflexo espelhado).
   - Descrição de `esp-queijo` ajustada em `data/cardapio.json` para `"Espetinho de queijo douradinho por fora e macio por dentro, assado na brasa."`.
2. **Água Mineral Cristalina (`bebida-agua-mineral.png`, `83,0 KB`)**:
   - *Causa raiz do aspecto escuro na v16*: o PNG original (`Agua.png`) tinha centro quase 100% transparente (`alpha 0..19`, extraído de fundo branco), deixando o fundo escuro do site vazar somado ao escurecimento padrão de cervejas.
   - *Solução (`build_crystal_water_v17.ps1`)*: reconstruímos a garrafa com ótica de vidro/PET iluminado em estúdio escuro — transparência cristalina controlada (`alpha 0,27..0,36` no miolo para o brilho âmbar do bar refratar sutilmente pela água), gotículas frias em relevo 3D, filetes especulares finos nas curvas, tampa azul brilhante e reflexo limpo na mesa.
3. **Correção Definitiva do "Site Ficando Azul" ao Navegar**:
   - *Causa raiz*: ao clicar repetidamente em `< >` ou arrastar o mouse no Palco Desktop, o navegador selecionava a imagem de fundo `.stage-bg__img`, aplicando o destaque azul nativo do Windows (`::selection` `#0078d7`) sobre toda a tela.
   - *Solução* (`css/reset.css`, `css/layout.css`, `index.html`): aplicamos `user-select: none`, `-webkit-user-select: none`, `-webkit-user-drag: none` e `draggable="false"` em todas as imagens, botões e contêineres do palco/fundo (`.hud`, `.hero__media`, `.stage-viewport`, `.menu-backdrop`), `img::selection { background: transparent }` e `::selection` global em âmbar suave da marca (`rgba(237, 137, 17, 0.34)`) — eliminando qualquer flash ou tela azul tanto no desktop quanto no mobile (`-webkit-tap-highlight-color: transparent`).
4. **Atualização da Coca-Cola (`4 opções` com troca dinâmica de foto)**:
   - Atualizamos `beb-coca-cola` (`A PARTIR DE R$ 3,50`, `210 ml · 350 ml · 1 L · 2 L`) com 4 opções em grade `2×2` e foto própria otimizada com reflexo para cada embalagem: **Lata 350 ml (`R$ 6,00`)**, **Garrafinha 210 ml (`R$ 3,50`, `bebida-coca-cola-210ml.png`)**, **Garrafa 1 Litro (`R$ 10,00`, `bebida-coca-cola-1l.png`)** e **Garrafa 2 Litros (`R$ 13,00`, `bebida-coca-cola-2l.png`)**.














