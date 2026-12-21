# Group Tabs

Troca o agrupamento de um relatório. As inativas mostram só o ícone.

## Propriedades

- **State:** Default, Inactive tab hover, Inactive tab focus.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Barra:** 44 · padding 4 · gap 4
- **Tab inativa:** 36 × 36 · ícone 18
- **Tab ativa:** 34 · padding 8 16 · gap 8

## Tokens

- `surface-container-subtle`
- `surface-inverse`
- `content-inverse`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-group-tabs-gap)`. No Figma: coleção Component.

- `space/group-tabs/gap` · 4
- `space/group-tabs/padding` · 4
- `space/group-tabs/tab/gap` · 8
- `space/group-tabs/tab/hover/padding-x` · 12
- `space/group-tabs/tab/padding-x` · 16
- `radius/group-tabs` · total (pílula)
- `radius/group-tabs/tab` · total (pílula)

## Diretrizes

- **Rótulo só na ativa.** O nome aparece na ativa e no hover.

## Nomes no código e no Figma

- **Componente:** `Group Tabs` no Figma = `.group-tabs` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="group-tabs"><button type="button" class="group-tabs__tab is-active"><span class="icon " aria-hidden="true"><svg>…</svg></span><span class="group-tabs__label">Por data</span></button><button type="button" class="group-tabs__tab "><span class="icon " aria-hidden="true"><svg>…</svg></span><span class="group-tabs__label">Por loja</span></button><button type="button" class="group-tabs__tab "><span class="icon " aria-hidden="true"><svg>…</svg></span><span class="group-tabs__label">Por supervisor</span></button><button type="button" class="group-tabs__tab "><span class="icon " aria-hidden="true"><svg>…</svg></span><span class="group-tabs__label">Por categoria</span></button></div>
```
