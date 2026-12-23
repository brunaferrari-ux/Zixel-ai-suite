# Tab

Aba com sublinhado para trocar seções do conteúdo da página. Diferente das Group Tabs, que agrupam dados num estilo de controle. O contador é opcional.

## Propriedades

- **State:** Default, Hover, Focus, Active, Disabled.

## Especificações

- **Altura:** 44
- **Padding:** 0 8
- **Gap entre abas:** 12 (24 entre os textos)
- **Gap no item:** 8
- **Texto:** Body 14 Medium · content/secondary; ativa e hover em content/default
- **Indicador:** traço de 2 embaixo, por dentro · surface/inverse
- **Linha de base:** 1 · stroke/divider, no contêiner .tabs
- **Contador:** Badge Subtle (opcional)

## Tokens

- `content-default`
- `content-secondary`
- `surface-inverse`
- `stroke-divider`
- `surface-brand-subtle`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-tab-gap)`. No Figma: coleção Component.

- `space/tab/gap` · 8
- `space/tab/padding-x` · 8
- `space/tabs/gap` · 12
- `radius/tab` · 12

## Diretrizes

- **Ativa sem cor de produto.** O indicador usa o preto/branco invertido, como o item ativo da Top Navigation.
- **Status opcional.** Quando a aba é um item que pode estar ativo ou inativo (um produto, por exemplo), use o Badge Dot Success ou Warning depois do texto, e uma legenda embaixo do card das abas: "Legenda:" + os mesmos Dots com Ativo e Inativo, em Body 12, `content-secondary`, alinhada ao texto do card (`space-card-padding`), a `space-stack-related` do card.
- **Contador opcional.** Show count liga o Badge Subtle, na cor suave do produto.

## Nomes no código e no Figma

- **Componente:** `Tab` no Figma = `.tab` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<button type="button" class="tab" role="tab" aria-selected="false"><span class="tab__label">Com ruptura</span><span class="badge badge--subtle" data-vis="Count">6</span></button>
```
