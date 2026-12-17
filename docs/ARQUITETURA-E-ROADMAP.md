# Arquitetura e Roadmap de Construção — Site Taca Bacon

## 1. Decisão de Stack Técnica

Seguindo fielmente a engenharia observada em `american-bulls.com` **e** respeitando o ambiente local (Windows sem Node.js/npm instalados), o projeto foi organizado em **Arquitetura Web Nativa Modular**:

- **HTML5 Semântico** (`index.html`) — SPA leve com seções ancoradas (`#inicio`, `#cardapio`, `#avaliacoes`, `#sobre`, `#contato`) e suporte a deep-link (`#cardapio`).
- **CSS3 Modular com Design Tokens** (`css/tokens.css`, `reset.css`, `layout.css`, `components.css`, `animations.css`) — zero dependência de pré-processador, com suporte nativo a troca de tema (`data-theme="noir-gold"` vs `data-theme="taca-bacon"`).
- **JavaScript Vanilla em ES Modules** (`js/main.js`, `config.js`, `menu.js`, `modals.js`, `interactions.js`) — organização por responsabilidade, fácil manutenção e carregamento instantâneo.
- **Catálogo Orientado a Dados** (`data/config.json`, `data/cardapio.json`) — alterar preços, descrições, selos (`NOVIDADE`, `MAIS PEDIDO`) ou adicionar produtos não exige mexer no HTML/JS.
- **Animações**: CSS `@keyframes` + `IntersectionObserver` nativo (e GSAP/ScrollTrigger opcional via CDN apenas se desejarmos parallax/scroll avançado).

---

## 2. Mapa de Pastas do Projeto

```text
SiteProject/
├── index.html                           # Ponto de entrada semântico (HUD, Hero, Cardápio, Modais, Rodapé)
├── README.md                            # Guia rápido do repositório e como visualizar localmente
├── arquivoshamburgueria/                # [BACKUP ORIGINAL] Mantido intacto sem modificações
├── assets/
│   ├── fonts/                           # Opcional: fontes .woff2 locais (Anton, Manrope, Special Elite)
│   └── img/
│       ├── logo/                        # Logo padrão (JPG) e sem fundo (PNG)
│       ├── burgers/                     # 10 fotos normalizadas da linha Taca
│       ├── dogoes/                      # 5 fotos de Dogão de Costela e Hot Dog
│       ├── pasteis/                     # 5 fotos de Pastéis
│       └── porcoes/                     # 7 fotos de Porções
├── css/
│   ├── tokens.css                       # Paleta, tipografia, sombras, raios, espaçamentos e temas
│   ├── reset.css                        # Reset moderno e acessibilidade base
│   ├── layout.css                       # HUD fixo, Hero 100vh, grid responsivo do cardápio e rodapé
│   ├── components.css                   # Botão Ticket serrilhado, Cards, Modais, Lista Rápida e Gaveta
│   └── animations.css                   # Rasgo de ticket, borda elétrica, grão de filme, reveals
├── data/
│   ├── config.json                      # Dados da marca (WhatsApp, iFood, Instagram, endereço, horários)
│   └── cardapio.json                    # Categorias e itens mapeados com todas as fotos reais
├── docs/
│   ├── GUIA-ANALISE-AMERICAN-BULLS.md   # Relatório técnico e visual completo da referência
│   ├── INVENTARIO-MIDIA-TACA-BACON.md   # Auditoria das 29 imagens e tratamento visual
│   └── ARQUITETURA-E-ROADMAP.md         # Este documento
└── js/
    ├── main.js                          # Bootstrap da aplicação e carregamento de dados
    ├── config.js                        # Loader de configuração da loja e links externos
    ├── menu.js                          # Renderização do cardápio, filtros, busca e scroll-spy
    ├── modals.js                        # Modal Ticket de detalhes, Lista Rápida e Gaveta mobile
    └── interactions.js                  # Efeito de rasgar ticket, reveals e comanda WhatsApp (opcional)
```

---

## 3. Roadmap de Construção (Próximas Etapas)

### Fase 1 — Identidade, Hero & Navegação HUD
- Definir o tema final (`noir-gold` fiel ao American Bulls ou `taca-bacon` híbrido) e preencher `data/config.json`.
- Implementar Preloader temático, HUD fixo transparente → sólido no scroll, Gaveta mobile corrigida (sem botão `X` cortado) e Hero em tela cheia com foto/vídeo, véu cinematográfico, 5 estrelas, CTAs (`VER CARDÁPIO →` + `PEÇA AGORA`) e barra inferior de atalhos.

### Fase 2 — Cardápio Inteligente (Desktop & Mobile)
- Preencher preços reais, descrições finais e nomes exatos dos pastéis/dogões em `data/cardapio.json`.
- Construir a barra sticky horizontal de categorias com scroll-spy, busca rápida opcional e cards inspirados no American Bulls (separadores dourados, selos `NOVIDADE` com borda elétrica giratória, `MAIS PEDIDO`, tratamento de corte de imagem para `batata-frita.jpg` e vinheta para `dogao-costela-1.jpg`).

### Fase 3 — Microinterações Assinatura & Modais
- Implementar o **efeito físico de rasgar o canhoto do ticket** ao clicar em `VER DETALHES →`.
- Construir o **Modal Ticket de Detalhes** (foto no topo escuro, papel creme envelhecido com pesos em destaque dourado e carimbo inferior).
- Construir a **Lista Rápida** (overlay estilo comanda/nota fiscal com linhas pontilhadas e salto suave + pulso dourado no item escolhido).
- Integrar o fluxo de pedido escolhido (**iFood**, **WhatsApp direto** ou **Comanda/Sacola montada para WhatsApp**).

### Fase 4 — Prova Social, Rodapé, VFX & Polimento
- Criar seções de Destaques/Avaliações (estrelas, link Google Avaliações), Fechamento com atalhos e Rodapé completo.
- Adicionar textura sutil de grão de filme (`grao`), efeitos de vapor/fumaça em CSS, `prefers-reduced-motion`, SEO/Open Graph e validação responsiva (`1440×900`, `768×1024`, `390×844`) pelo navegador.
