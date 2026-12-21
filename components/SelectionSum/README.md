# Selection Sum

Aparece abaixo da tabela quando a pessoa seleciona células numéricas.

## Propriedades


## Especificações

- **Padding:** 12 16
- **Gap:** 24
- **Raio:** 12
- **Rótulo:** Body 12 Medium · content/feedback/info
- **Valor:** Body 14 Medium

## Tokens

- `surface-feedback-info`
- `content-feedback-info`
- `content-default`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-selection-sum-gap)`. No Figma: coleção Component.

- `space/selection-sum/gap` · 24
- `space/selection-sum/padding-x` · 16
- `space/selection-sum/padding-y` · 12
- `radius/selection-sum` · 12

## Diretrizes

- **Só com seleção.** Some quando não há células selecionadas.

## Nomes no código e no Figma

- **Componente:** `Selection Sum` no Figma = `.selection-sum` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="selection-sum"><span class="selection-sum__label">Somatória · 3 células</span><b class="selection-sum__value">R$ 1.032.800,00</b></div>
```
