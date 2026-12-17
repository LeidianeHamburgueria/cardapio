# Inventário de Mídia — Projeto Taca Bacon

Todas as **29 imagens** originais presentes em `arquivoshamburgueria/` foram **preservadas intactas como backup** e copiadas com nomes padronizados para web (minúsculos, sem espaços e sem acentos) dentro de `assets/img/`.

---

## 1. Logotipos (`assets/img/logo/`)

| Arquivo Original | Caminho Organizado | Dimensões | Proporção | Tamanho | Uso Recomendado |
| --- | --- | --- | --- | --- | --- |
| `Logo/LogoPadrao.jpg` | `assets/img/logo/logo-padrao.jpg` | `1080×1080` | `1:1` | `192.9 KB` | Favicon, Open Graph / compartilhamento WhatsApp/Instagram, selo circular no rodapé |
| `Logo/LogoPadraoSFUNDO.png` | `assets/img/logo/logo-sem-fundo.png` | `1080×1080` | `1:1` | `58.3 KB` | Header HUD, preloader, marca d'água sobre fundos escuros (obs.: texto `"TACA"` é branco, por isso tem contraste perfeito em fundo escuro!) |

---

## 2. Burgers — Linha Taca (`assets/img/burgers/`)

Todas as 10 fotos de hambúrgueres têm excelente resolução quadrada (`1:1`), iluminação quente em tábua de madeira e fundo escuro — totalmente compatíveis com o estilo noir da referência.

| Arquivo Original | Caminho Organizado | Dimensões | Tamanho | Produto Sugerido |
| --- | --- | --- | --- | --- |
| `Tacabacon.jpeg` | `assets/img/burgers/taca-bacon.jpg` | `1280×1280` | `148.3 KB` | Taca Bacon (assinatura da casa) |
| `TacaTudo.jpeg` | `assets/img/burgers/taca-tudo.jpg` | `1280×1280` | `157.6 KB` | Taca Tudo (forte candidato a destaque no Hero!) |
| `TacaDuplo.jpeg` | `assets/img/burgers/taca-duplo.jpg` | `1280×1280` | `168.3 KB` | Taca Duplo |
| `TacaSmash.jpeg` | `assets/img/burgers/taca-smash.jpg` | `1496×1496` | `171.3 KB` | Taca Smash |
| `TacaPinhaca.jpeg` | `assets/img/burgers/taca-picanha.jpg` | `1280×1280` | `154.2 KB` | Taca Picanha *(corrigido slug de "Pinhaca")* |
| `TacaMineiro.jpeg` | `assets/img/burgers/taca-mineiro.jpg` | `1280×1280` | `178.5 KB` | Taca Mineiro |
| `TacaToscana.jpeg` | `assets/img/burgers/taca-toscana.jpg` | `1280×1280` | `143.9 KB` | Taca Toscana |
| `TacaFrango.jpeg` | `assets/img/burgers/taca-frango.jpg` | `1280×1280` | `167.2 KB` | Taca Frango |
| `TacaSalada.jpeg` | `assets/img/burgers/taca-salada.jpg` | `1280×1280` | `170.6 KB` | Taca Salada |
| `Taca Economico.jpeg` | `assets/img/burgers/taca-economico.jpg` | `1496×1496` | `218.8 KB` | Taca Econômico |

---

## 3. Dogões / Hot Dogs (`assets/img/dogoes/`)

| Arquivo Original | Caminho Organizado | Dimensões | Proporção | Tamanho | Notas Visuais / Tratamento CSS |
| --- | --- | --- | --- | --- | --- |
| `DogaoCostela.jpeg` | `assets/img/dogoes/dogao-costela-1.jpg` | `1200×1600` | `3:4` | `232.7 KB` | Foto de cima em papel branco claro → aplicar vinheta interna escura no card |
| `DogaoCostela2.jpeg` | `assets/img/dogoes/dogao-costela-2.jpg` | `1200×1600` | `3:4` | `176.5 KB` | Variação/galeria do Dogão de Costela |
| `DogaoCostela3.jpeg` | `assets/img/dogoes/dogao-costela-3.jpg` | `1200×1600` | `3:4` | `306.4 KB` | Variação/galeria do Dogão de Costela |
| `Hot Dog.jpg` | `assets/img/dogoes/hot-dog-tradicional.jpg` | `1170×874` | `4:3` | `115.8 KB` | Foto horizontal do Hot Dog tradicional |
| `HotDogFinal.jpeg` | `assets/img/dogoes/hot-dog-final.jpg` | `960×1280` | `3:4` | `107.7 KB` | **Melhor foto para destaque noir**: tábua de madeira + ambiente escuro + potinho de maionese |

---

## 4. Pastéis (`assets/img/pasteis/`)

| Arquivo Original | Caminho Organizado | Dimensões | Proporção | Tamanho | Notas Visuais |
| --- | --- | --- | --- | --- | --- |
| `PasteldeCostela.jpeg` | `assets/img/pasteis/pastel-costela.jpg` | `1496×1496` | `1:1` | `231.3 KB` | Excelente iluminação quente e fundo escuro, ideal para destaque |
| `PastelCarneQueijo.jpeg` | `assets/img/pasteis/pastel-carne-queijo.jpg` | `1200×1600` | `3:4` | `212.5 KB` | Confirmar enquadramento `object-position: center` |
| `Pastel1.jpeg` | `assets/img/pasteis/pastel-var-1.jpg` | `1600×1600` | `1:1` | `277.0 KB` | Confirmar sabor real com o dono |
| `Pastel2.jpeg` | `assets/img/pasteis/pastel-var-2.jpg` | `1200×1600` | `3:4` | `218.7 KB` | Confirmar sabor real com o dono |
| `Pastel3.jpeg` | `assets/img/pasteis/pastel-var-3.jpg` | `1600×1600` | `1:1` | `345.3 KB` | Confirmar sabor real com o dono |

---

## 5. Porções (`assets/img/porcoes/`)

| Arquivo Original | Caminho Organizado | Dimensões | Proporção | Tamanho | Notas Visuais / Tratamento CSS |
| --- | --- | --- | --- | --- | --- |
| `porcBatata.jpeg` | `assets/img/porcoes/batata-frita.jpg` | `1170×929` | `1.26` | `129.5 KB` | Possui faixas pretas no topo e na base → usar `object-fit: cover` + classe `.img-crop-bars` (`transform: scale(1.08)`) |
| `PorcBatataEspecial.jpg` | `assets/img/porcoes/batata-especial.jpg` | `548×364` | `3:2` | `37.5 KB` | **Resolução reduzida** — evitar uso em tela cheia; boa para card compacto até obter foto maior |
| `PorcBolinhoArroz.jpeg` | `assets/img/porcoes/bolinho-arroz.jpg` | `1170×827` | `1.41` | `136.4 KB` | Boa resolução horizontal |
| `PorcFrango.jpeg` | `assets/img/porcoes/porcao-frango.jpg` | `1170×785` | `3:2` | `136.5 KB` | Boa resolução horizontal |
| `PorcOnion-rings.webp` | `assets/img/porcoes/onion-rings.webp` | WebP | `1:1` | `114.7 KB` | **Priorizar esta versão**: visual de estúdio em madeira escura + papel kraft |
| `oninRing.jpg` | `assets/img/porcoes/onion-rings-alt.jpg` | `554×554` | `1:1` | `35.0 KB` | Alternativa de menor resolução (manter como reserva) |
| `PorcTilapia.jpeg` | `assets/img/porcoes/porcao-tilapia.jpg` | `1170×784` | `3:2` | `173.0 KB` | Boa resolução horizontal |

---

## 6. Lacunas de Mídia (Opcional para Etapas Futuras)
- **Sobremesas & Adicionais**: estrutura pronta em `data/cardapio.json`.

---

## 7. Acervo Padronizado de Estúdio (`assets/img/produtos-studio/`) — Recriado com Nano Banana

Todas as imagens abaixo seguem a **Bíblia Fotográfica Unificada Taca Bacon** (tábua rústica de nogueira escura + pano vinho-roxo escuro + reflexo natural + halo quente `#ed8911` + fundo `#0d0817` contínuo).

### Imagens Já Geradas e Ativas no Cardápio (`15`)
| Arquivo em `assets/img/produtos-studio/` | Tipo / Categoria | Tamanho | Status |
| --- | --- | --- | --- |
| `fundo-loja-roxo-blur.jpg` | **Fundo Oficial v4** — Geometria da loja real em tons roxos + blur + balcão reflexivo (`1600×900`) | `78.4 KB` | **Ativo em `#cardapio`** |
| `fundo-restaurante-blur.jpg` | Fundo Restaurante Blur 16:9 genérico (v3 — mantido como opção alternativa) | `490.1 KB` | Reserva |
| `taca-bacon.jpg` | Burger (também usado no Hero!) | `493.0 KB` | Ativo |
| `taca-mineiro.jpg` | Burger | `584.4 KB` | Ativo |
| `taca-toscana.jpg` | Burger | `541.7 KB` | Ativo |
| `taca-frango.jpg` | Burger | `568.7 KB` | Ativo |
| `dogao-costela.jpg` | Dogão (reangulado de top-down para 20° heróico) | `569.3 KB` | Ativo |
| `hot-dog-casa.jpg` | Dogão (sem embalagem plástica, com molho) | `543.9 KB` | Ativo |
| `pastel-costela.jpg` | Pastel | `582.1 KB` | Ativo |
| `batata-especial.jpg` | Porção (substituiu foto baixa resolução `548×364`) | `565.1 KB` | Ativo |
| `batata-frita.jpg` | Porção (eliminou faixas pretas de letterbox) | `535.3 KB` | Ativo |
| `onion-rings.jpg` | Porção | `498.9 KB` | Ativo |
| `bolinho-arroz.jpg` | Porção | `544.3 KB` | Ativo |
| `porcao-frango.jpg` | Porção | `579.8 KB` | Ativo |
| `refri-lata.jpg` | Bebida | `484.8 KB` | Ativo |
| `suco-natural.jpg` | Bebida | `467.4 KB` | Ativo |

### Segunda Leva Concluída (`v6` — Total: `22` Fotos de Estúdio + `22` Recortes PNG Sólidos em `produtos-studio/recortes/`)
- **100% dos 11 Hambúrgueres completos em estúdio + recorte PNG sólido**: `taca-bacon.png`, `taca-mineiro.png`, `taca-toscana.png`, `taca-frango.png`, `taca-smash.png`, `taca-tudo.png`, `taca-salada.png`, `taca-duplo.png`, `taca-picanha.png`, `taca-economico.png`, `taca-kids.png`.
- **100% dos 2 Dogões em estúdio + recorte PNG**: `dogao-costela.png`, `hot-dog-casa.png`.
- **7 Porções em estúdio + recorte PNG**: `batata-especial.png`, `batata-frita.png`, `onion-rings.png`, `bolinho-arroz.png`, `porcao-frango.png`, `porcao-tilapia.png`, `pastel-costela.png`.
- **2 Bebidas em estúdio + recorte PNG**: `refri-lata.png`, `suco-natural.png`.
- **Novos itens do Canva ainda sem foto própria (exibidos em linhas editoriais limpas)**: `Espetinhos` (7), `Torresmo c/ Mandioca`, `Torresmo`, `Mini Salgadinhos`, `Mini Churros`, `Salada de Jiló`, cervejas individuais e águas.

