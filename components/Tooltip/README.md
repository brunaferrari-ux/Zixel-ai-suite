# Tooltip

Tooltip da AI Suite.

## Propriedades

- **State:** Closed, Open.

## Especificações

- **Padding:** 8 12
- **Raio:** 8
- **Distância:** 8

## Tokens

- `surface-inverse`
- `content-inverse`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-tooltip-content-padding-x)`. No Figma: coleção Component.

- `space/tooltip/content/padding-x` · 12
- `space/tooltip/content/padding-y` · 8
- `space/tooltip/offset` · 8
- `radius/icon-trigger` · total (pílula)
- `radius/tooltip/content` · 8

## Diretrizes

- **Sempre contrasta.** Escuro no claro e claro no escuro.

## Nomes no código e no Figma

- **Componente:** `Tooltip` no Figma = `.tooltip` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<span class="tooltip"><button type="button" class="tooltip__trigger icon-trigger" aria-label="Ver SQL de origem"><span class="icon " aria-hidden="true"><svg>…</svg></span></button><span class="tooltip__content" role="tooltip">Ver SQL de origem</span></span>
```
