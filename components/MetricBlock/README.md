# Metric Block

O bloco de métrica dos cartões de insight, como no Figma: Estoque (barra de nível), Dias (segmentos) e Valor (linha de tendência).

## Propriedades

- **Type:** Value, Stock, Days.

## Especificações

- **Largura:** 320
- **Gap:** 8
- **Valor:** Heading 22 Bold
- **Unidade e referência:** Body 12 Regular · content/secondary
- **Barra de nível:** 6 · raio total
- **Dias:** 7 segmentos de 6 · gap 4
- **Tendência:** 40 de altura · linha 2

## Tokens

- `chart-highlight`
- `content-default`
- `content-feedback-error`
- `content-secondary`
- `stroke-divider`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-metric-block-days-gap)`. No Figma: coleção Component.

- `space/metric-block/days/gap` · 4
- `space/metric-block/gap` · 8
- `space/metric-block/value-row/gap` · 8
- `radius/metric-block/days-i` · total (pílula)
- `radius/metric-block/progress-bar` · total (pílula)
- `radius/metric-block/progress-bar-i` · total (pílula)

## Diretrizes

- **Vermelho só no problema.** Estoque abaixo do mínimo e dias até a ruptura usam o vermelho de erro; o resto fica em stroke/divider.
- **Tendência na cor do produto.** A linha do tipo Valor usa a primária forte do produto.

## Nomes no código e no Figma

- **Componente:** `Metric Block` no Figma = `.metric-block` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="metric-block"><svg>…</svg><div class="metric-block__value-row"><b class="metric-block__value">412,38</b><span class="metric-block__unit">mil reais</span><i class="metric-block__divider"></i><span class="metric-block__goal">meta 380 mil</span></div></div>
```
