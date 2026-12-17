# Taca Bacon — Site Institucional & Cardápio Digital

Projeto web da hamburgueria **Taca Bacon**, inspirado na linguagem visual, tipografia, microinterações e arquitetura modular analisadas em `american-bulls.com/cardapio`.

## Documentação do Projeto
- [Guia Detalhado de Análise (American Bulls)](docs/GUIA-ANALISE-AMERICAN-BULLS.md)
- [Inventário de Mídia (Taca Bacon)](docs/INVENTARIO-MIDIA-TACA-BACON.md)
- [Arquitetura e Roadmap de Construção](docs/ARQUITETURA-E-ROADMAP.md)

## Estrutura Organizada
- `assets/img/` — Cópia padronizada (kebab-case) de todas as 29 imagens da loja (`logo/`, `burgers/`, `dogoes/`, `pasteis/`, `porcoes/`).
- `arquivoshamburgueria/` — Arquivos originais preservados intactos como backup.
- `css/` — Design System modular (`tokens.css`, `reset.css`, `layout.css`, `components.css`, `animations.css`).
- `data/` — Configuração da marca (`config.json`) e catálogo completo de produtos (`cardapio.json`).
- `js/` — Módulos ES6 separados por responsabilidade (`main.js`, `config.js`, `menu.js`, `modals.js`, `interactions.js`).
- `index.html` — Estrutura base HTML5 pronta para a fase de construção.

## Como Visualizar Localmente (Sem Precisar de Node.js)
Como o projeto usa ES Modules (`type="module"`) e `fetch()` de arquivos JSON, os navegadores exigem um servidor HTTP local (em vez de abrir `file://` diretamente):
1. **VS Code**: Instale a extensão **Live Server** e clique em *Go Live* no `index.html`.
2. **PowerShell (nativo no Windows)**: Na fase de construção, podemos rodar um micro-servidor HTTP local ou hospedar gratuitamente na **Netlify / Vercel / Cloudflare Pages / GitHub Pages**.
