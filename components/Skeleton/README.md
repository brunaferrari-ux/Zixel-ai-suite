# Skeleton

A forma do conteúdo enquanto ele carrega. Usa o cartão de verdade, para nada pular quando o dado chega.

## Propriedades

- **Type:** KPI Card, Chart, Table, Text.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Linha de texto:** altura 12 · raio 6
- **Título:** altura 28 · raio 6
- **Barra de gráfico:** raio 4
- **Movimento:** pulso de 1,4 s; para com movimento reduzido (só no código)

## Tokens

- `surface-container-subtle`
- `surface-glass-subtle`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-skeleton-card-gap)`. No Figma: coleção Component.

- `space/skeleton-card/gap` · 12
- `space/skeleton-chart-card/gap` · 16
- `space/skeleton-chart/gap` · 8
- `space/skeleton-row/gap` · 24
- `space/skeleton-row/padding-y` · 16
- `space/skeleton-table-card/padding-x` · 24
- `space/skeleton-table-card/padding-y` · 8
- `space/skeleton-text/gap` · 8
- `space/skeleton-text/padding` · 24
- `radius/skeleton` · 6
- `radius/skeleton-text` · 24
- `radius/skeleton/bar` · 4

## Diretrizes

- **Mesma forma do conteúdo.** O skeleton usa o cartão real e imita as linhas e as barras que vão aparecer.
- **Só para carregamento rápido.** Se demorar mais de alguns segundos, explique com texto.
- **Acessível.** O cartão carregando leva aria-busy="true".

## Nomes no código e no Figma

- **Componente:** `Skeleton` no Figma = `.skeleton` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="kpi-card surface skeleton-card" aria-busy="true"><span class="skeleton skeleton--text" style="width:40%"></span><span class="skeleton skeleton--title" style="width:70%"></span><span class="skeleton skeleton--text" style="width:55%"></span></div>
```
