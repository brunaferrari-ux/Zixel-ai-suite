# Chart

Dois grupos. Sem comparação (faturamento por dia, ranking, linha e área): cores do próprio produto, primária e de suporte. Comparativos (rosca, barras agrupadas e empilhadas, linhas múltiplas): a paleta de 10 cores, a mesma em todos os produtos, começando pela cor do produto. Escolha o produto nos controles.

## Propriedades

- **Type:** Single series · Daily revenue, Single series · Ranking, Single series · Line, Single series · Area, Comparison · Donut, Comparison · Grouped bars, Comparison · Stacked bars, Comparison · Multiple lines, Intensity · Heatmap.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Padding do cartão:** 24
- **Raio do cartão:** 24
- **Barras:** raio 5 no topo
- **Linha:** 3 px
- **Rosca:** traço 7
- **Fatias da rosca:** até 6, com Outras

## Tokens

- `chart-categorical-1`
- `chart-categorical-1–10`
- `chart-highlight`
- `chart-sequential-1–7`
- `chart-support`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-chart-donut-li-gap)`. No Figma: coleção Component.

- `space/chart/donut-li/gap` · 8
- `space/chart/donut-ul/gap` · 8
- `space/chart/donut/gap` · 24
- `space/chart/donut/padding` · 24
- `space/chart/gap` · 12
- `space/chart/legend/gap` · 16
- `space/chart/legend/margin-top` · 12
- `space/chart/legend/marker-gap` · 8
- `space/chart/padding` · 24
- `radius/chart` · 24
- `radius/chart/donut` · 24
- `radius/chart/donut-i` · 2
- `radius/chart/marker` · 2

## Diretrizes

- **Sem comparação: cores do produto.** Faturamento por dia, ranking, linha e área usam a primária do produto (destaque na primária forte) e a cor de suporte em trilhos e preenchimentos. Nunca a paleta comparativa.
- **Ruptura fica no Bloco de métrica.** Estoque e dias até a ruptura são o componente Bloco de métrica, com o vermelho de erro.
- **Comparativos: paleta de 10 cores.** Só rosca, barras agrupadas, empilhadas e linhas múltiplas usam a paleta de 10 cores. A cor 1 é a do produto e as outras são as mesmas em toda a suíte. No escuro, o roxo do B.it usa o tom 300.
- **Sem pizza.** Use a rosca, com até 6 fatias e Outras agrupando o resto.

## Nomes no código e no Figma

- **Componente:** `Chart` no Figma = `.chart` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="chart surface"><h5 class="chart__title">Faturamento por dia</h5><svg>…</svg></div>
```
