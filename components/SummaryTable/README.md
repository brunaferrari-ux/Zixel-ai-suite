# Summary Table

Summary Table da AI Suite.

## Propriedades

- **Type:** Tela cheia.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Padding:** 24
- **Largura:** 512
- **Título:** Heading 16 Medium
- **Contagem:** Body 12 Regular
- **Linha:** padding 12 0 · gap 16 · divisória 1
- **Texto da linha:** Body 14 · nome em Medium

## Tokens

- `surface-container`
- `stroke-container`
- `stroke-divider`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-summary-table-header-padding-bottom)`. No Figma: coleção Component.

- `space/summary-table/header/padding-bottom` · 8
- `space/summary-table/padding` · 24
- `space/summary-table/row/gap` · 16
- `space/summary-table/row/padding-y` · 12
- `radius/summary-table` · 24

## Diretrizes

- **Título.** Heading 14 Bold, com a contagem à direita.

## Nomes no código e no Figma

- **Componente:** `Summary Table` no Figma = `.summary-table` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="summary-table surface"><div class="summary-table__header"><b class="summary-table__title">Lojas abaixo da meta · outubro</b><span class="summary-table__subtitle" style="color:var(--content-secondary);font-size:12px">2 de 12 lojas</span></div><div class="summary-table__row"><span class="summary-table__label">Loja Lago Azul</span><span class="summary-table__label">R$ 263.500</span><span class="summary-table__label" style="color:var(--content-feedback-error)">−R$ 16.500</span><span class="status-tag status-tag--error">94%</span></div><div class="summary-table__row"><span class="summary-table__label">Loja Vila Nova</span><span class="summary-table__label">R$ 298.140</span><span class="summary-table__label" style="color:var(--content-feedback-error)">−R$ 1.860</span><span class="status-tag status-tag--error">99%</span></div></div>
```
