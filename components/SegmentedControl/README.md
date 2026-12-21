# Segmented Control

Alternar entre 2 a 4 visões da mesma informação.

## Propriedades

- **Size:** Medium, Small.
- **State:** Default, Hover, Focus, Disabled.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Contêiner:** 44 · padding 4 (Médio) · 38 (Pequeno)
- **Item:** 36 (Médio) · 30 (Pequeno)
- **Padding do item:** 0 16
- **Gap:** 4

## Tokens

- `surface-container`
- `stroke-control`
- `surface-inverse`
- `content-inverse`
- `surface-container-hover`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-segmented-control-gap)`. No Figma: coleção Component.

- `space/segmented-control/gap` · 4
- `space/segmented-control/padding` · 4
- `space/segmented-control/segment/gap` · 8
- `space/segmented-control/segment/padding-x` · 16
- `space/segmented-control/segment/small/padding-x` · 12
- `radius/segmented-control` · total (pílula)
- `radius/segmented-control/segment` · total (pílula)

## Diretrizes

- **Não é filtro.** Filtros usam dropdown. O segmented troca a visão.

## Nomes no código e no Figma

- **Componente:** `Segmented Control` no Figma = `.segmented-control` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="segmented-control" role="radiogroup"  aria-label="Opções"><button type="button" role="radio" data-value="f" aria-checked="true" class="segmented-control__segment">Futurista</button><button type="button" role="radio" data-value="m" aria-checked="false" class="segmented-control__segment">Moderno</button><button type="button" role="radio" data-value="c" aria-checked="false" class="segmented-control__segment">Clean</button></div>
```
