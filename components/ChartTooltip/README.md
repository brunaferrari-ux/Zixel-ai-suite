# Chart Tooltip

O valor que aparece ao passar o mouse numa barra ou num ponto do gráfico: data, cor da série, valor e, se houver, a comparação.

## Propriedades

- **Type:** Single, Multiple.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Padding:** 12
- **Raio:** 12
- **Gap:** 8
- **Título:** Body 12 Medium · content/secondary
- **Linha:** Body 12 · marcador de 8 · valor Medium à direita
- **Comparação (opcional):** Status Tag

## Tokens

- `surface-floating`
- `surface-glass-floating`
- `stroke-container`
- `content-default`
- `content-secondary`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-chart-tooltip-gap)`. No Figma: coleção Component.

- `space/chart-tooltip/gap` · 8
- `space/chart-tooltip/padding-x` · 12
- `space/chart-tooltip/padding-y` · 12
- `space/chart-tooltip/row/gap` · 8
- `radius/chart-tooltip` · 12
- `radius/chart-tooltip/marker` · 2

## Diretrizes

- **Mesma superfície da lista.** Usa a superfície flutuante, igual à lista do Dropdown.
- **Perto do ponto.** Aparece acima do ponto ou da barra, sem cobrir o valor destacado.

## Nomes no código e no Figma

- **Componente:** `Chart Tooltip` no Figma = `.chart-tooltip` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="chart-tooltip" role="tooltip"><span class="chart-tooltip__title">Quinta, 14 nov</span><div class="chart-tooltip__row"><i class="chart-tooltip__marker" style="background:var(--chart-highlight)"></i><span class="chart-tooltip__label">Faturamento</span><span class="chart-tooltip__value">R$ 96,2 mil</span></div><span class="status-tag status-tag--success" data-vis="Comparison"><span class="icon " aria-hidden="true"><svg>…</svg></span>+12,4% vs. quinta anterior</span></div>
```
