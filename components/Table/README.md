# Table

Tabela de dados como no Figma (Relatórios): cabeçalho com ordenação, linhas de 44, datas como link, números à direita, total e a somatória das células selecionadas. Clique nos números para selecionar.

## Propriedades

- **Type:** Data table, Column dividers, Cell types.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Cabeçalho:** 44 · padding 8 12 · gap 4 · Body 14 Medium · content/default
- **Ordenar:** ícone swap_vert 14
- **Cartão · Glass:** surface/glass + efeito de vidro · sem borda · padding 20 · raio 24
- **Cartão · Default:** surface/container (branco) · borda 1 stroke/container · sombra `Effect/Shadow` (`effect-style-shadow`, escura no modo escuro) · raio 24
- **Cabeçalho · Glass:** surface/glass-table-header (branco sólido sobre o vidro) · sem raio
- **Cabeçalho · Default:** surface/table-header (#F1F1F1) · sem raio
- **Linha:** altura fixa `size-table-row` (44) · divisória 1 no topo (stroke/divider) · conteúdo centralizado na vertical
- **Linha com duas linhas de texto** (nome e CNPJ, data e hora): altura fixa `size-table-row-two-lines` (60) = Body 14 (20) + Body 12 (16), sem gap entre eles, mais 12 em cima e embaixo. Marque a célula com `.table__cell-stack` e a descrição com `.table__cell-description`.
- **Célula:** padding 12 nas laterais; na vertical, o conteúdo fica centralizado pela altura fixa da linha · Body 14 Regular
- **Link:** Body 14 Medium · content/link
- **Número:** alinhado à direita
- **Número selecionado:** Cor do produto: suporte clara no fundo · borda 1 tracejada (4 3) na primária forte
- **Total:** Body 14 Medium · divisória 1 no topo
- **Divisória de colunas (opcional):** 1 px stroke/divider entre as células (`.table--column-dividers`)
- **Somatória:** à direita, 8 abaixo do total · mesmas cores da seleção

## Tokens

- `surface-container`
- `stroke-container`
- `stroke-divider`
- `content-default`
- `surface-table-header`
- `content-link`
- `surface-cell-selected`
- `stroke-cell-selected`
- `content-brand`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-selection-sum-gap)`. No Figma: coleção Component.

- `space/selection-sum/gap` · 24
- `space/selection-sum/padding-x` · 16
- `space/selection-sum/padding-y` · 12
- `space/table-card/gap` · 8
- `space/table-card/header/padding-bottom` · 8
- `space/table-card/padding` · 24
- `space/table-card/report/padding` · 20
- `space/table-card/sum-row/padding-top` · 8
- `space/table/cell/padding` · 12
- `space/table/header-cell/icon-gap` · 4
- `space/table/header-cell/padding` · 12
- `space/table/header-cell/padding-x` · 12
- `space/table/header-cell/padding-y` · 8
- `space/table/report/cell/padding` · 12
- `space/table/report/header-cell/padding-x` · 12
- `space/table/report/header-cell/padding-y` · 8
- `radius/selection-sum` · 12
- `radius/table-card` · 24
- `radius/table/header-cell` · 12

## Diretrizes

- **Tabela de lista (com barra de filtros e paginação).** Padding do cartão `space-table-card-padding` (24). Entre a barra de filtros, a tabela e a paginação, `space-toolbar-content-gap` (16). Dentro da barra, entre os campos e os botões, `space-toolbar-gap` (8). O `space-table-card-gap` (8) é só entre o título do cartão e a tabela; não use entre a barra de filtros e a tabela. O `space-table-card-report-padding` (20) é só da variante Report; não use em tabela de lista.
- **Cabeçalho do mesmo tamanho do conteúdo, em preto.** Títulos das colunas em 14 Medium e content/default (preto), o mesmo tamanho e a mesma cor das linhas. Nunca cinza nem menor. A hierarquia vem do peso (Medium) e da divisória.
- **Divisória de colunas.** Opcional: use em tabelas com muitas colunas de números, para guiar a leitura na vertical.
- **Seleção na cor do produto.** As células selecionadas e a Somatória usam a cor do produto: suporte clara no fundo e primária forte na borda tracejada e no rótulo. No Vyzio fica azul, como no Figma.
- **Glass x Default.** No Glass (Futuristic), o cartão é de vidro e o cabeçalho fica branco sólido, para destacar. No Default (Modern e Clean), o cartão é branco com borda e o cabeçalho fica cinza (Zebrado). Linhas, seleção e total são iguais nos dois.
- **Alinhamento.** Textos à esquerda e números à direita, com o cabeçalho acompanhando a coluna.
- **Primeira coluna em destaque.** O nome (loja, produto) fica em Medium ou como link.

## Nomes no código e no Figma

- **Componente:** `Table` no Figma = `.table-card` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="table-card table-card--report surface"><table class="table table--report"><thead><tr class="table__row"><th class="table__header-cell">Data de movimento <span class="icon " aria-hidden="true"><svg>…</svg></span></th><th class="table__header-cell">Dia da semana <span class="icon " aria-hidden="true"><svg>…</svg></span></th><th class="table__header-cell table__header-cell--number">Valor pago <span class="icon " aria-hidden="true"><svg>…</svg></span></th><th class="table__header-cell table__header-cell--number">Valor taxa <span class="icon " aria-hidden="true"><svg>…</svg></span></th><th class="table__header-cell table__header-cell--number">% Taxa <span class="icon " aria-hidden="true"><svg>…</svg></span></th><th class="table__header-cell table__header-cell--number">Valor líq. <span class="icon " aria-hidden="true"><svg>…</svg></span></th><th class="table__header-cell table__header-cell--number">Saque <span class="icon " aria-hidden="true"><svg>…</svg></span></th><th class="table__header-cell table__header-cell--number">Qtd. de vendas <span class="icon " aria-hidden="true"><svg>…</svg></span></th><th class="table__header-cell table__header-cell--number">Doação <span class="icon " aria-hidden="true"><svg>…</svg></span></th></tr></thead><tbody class="table__body"><tr class="table__row"><td class="table__cell"><a class="table__link" href="#">25/05/2026</a></td><td class="table__cell">Segunda-feira</td><td class="table__number-cell">100,00</td><td class="table__number-cell">10,00</td><td class="table__number-cell">10 %</td><td class="table__number-cell">90,00</td><td class="table__number-cell">0,00</td><td class="table__number-cell table__selectable-cell" data-v="100">100</td><td class="table__number-cell">0,00</td></tr><tr class="table__row"><td class="table__cell"><a class="table__link" href="#">26/05/2026</a></td><td class="table__cell">Terça-feira</td><td class="table__number-cell">200,00</td><td class="table__number-cell">20,00</td><td class="table__number-cell">10 %</td><td class="table__number-cell">180,00</td><td class="table__number-cell">0,00</td><td class="table__number-cell table__selectable-cell" data-v="80">80</td><td class="table__number-cell">0,00</td></tr><tr class="table__row"><td class="table__cell"><a class="table__link" href="#">27/05/2026</a></td><td class="table__cell">Quarta-feira</td><td class="table__number-cell">300,00</td><td class="table__number-cell">30,00</td><td class="table__number-cell">10 %</td><td class="table__number-cell">270,00</td><td class="table__number-cell">0,00</td><td class="table__number-cell table__selectable-cell table__cell--selected" data-v="60">60</td><td class="table__number-cell">0,00</td></tr><tr class="table__row"><td class="table__cell"><a class="table__link" href="#">28/05/2026</a></td><td class="table__cell">Quinta-feira</td><td class="table__number-cell">400,00</td><td class="table__number-cell">40,00</td><td class="table__number-cell">10 %</td><td class="table__number-cell">360,00</td><td class="table__number-cell">0,00</td><td class="table__number-cell table__selectable-cell table__cell--selected" data-v="40">40</td><td class="table__number-cell">0,00</td></tr><tr class="table__row"><td class="table__cell"><a class="table__link" href="#">29/05/2026</a></td><td class="table__cell">Sexta-feira</td><td class="table__number-cell">500,00</td><td class="table__number-cell">50,00</td><td class="table__number-cell">10 %</td><td class="table__number-cell">450,00</td><td class="table__number-cell">0,00</td><td class="table__number-cell table__selectable-cell table__cell--selected" data-v="60">60</td><td class="table__number-cell">0,00</td></tr><tr class="table__row"><td class="table__cell"><a class="table__link" href="#">30/05/2026</a></td><td class="table__cell">Sábado</td><td class="table__number-cell">600,00</td><td class="table__number-cell">60,00</td><td class="table__number-cell">10 %</td><td class="table__number-cell">540,00</td><td class="table__number-cell">0,00</td><td class="table__number-cell table__selectable-cell table__cell--selected" data-v="80">80</td><td class="table__number-cell">0,00</td></tr><tr class="table__row"><td class="table__cell"><a class="table__link" href="#">31/05/2026</a></td><td class="table__cell">Domingo</td><td class="table__number-cell">700,00</td><td class="table__number-cell">70,00</td><td class="table__number-cell">10 %</td><td class="table__number-cell">630,00</td><td class="table__number-cell">0,00</td><td class="table__number-cell table__selectable-cell" data-v="100">100</td><td class="table__number-cell">0,00</td></tr></tbody><tfoot><tr class="table__row"><td class="table__cell">Total</td><td class="table__cell"></td><td class="table__number-cell">2.800,00</td><td class="table__number-cell">280,00</td><td class="table__number-cell">10 %</td><td class="table__number-cell">2.520,00</td><td class="table__number-cell">0,00</td><td class="table__number-cell">520</td><td class="table__number-cell">0,00</td></tr></tfoot></table><div class="table-card__sum-row"><div class="selection-sum"><span class="selection-sum__label">Somatória · 4 células</span><b class="selection-sum__value">240</b></div></div></div>
```
