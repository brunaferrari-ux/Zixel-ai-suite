# Breadcrumbs

Onde a pessoa está e o caminho de volta.

## Propriedades

- **Levels:** 3 levels, 2 levels.

## Especificações

- **Texto:** Body 14
- **Separador:** 16
- **Gap:** 8

## Tokens

- `content-secondary`
- `content-default`
- `surface-container-hover`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-breadcrumbs-current-page-padding-x)`. No Figma: coleção Component.

- `space/breadcrumbs/current-page/padding-x` · 8
- `space/breadcrumbs/current-page/padding-y` · 4
- `space/breadcrumbs/gap` · 8
- `space/breadcrumbs/link/padding-x` · 8
- `space/breadcrumbs/link/padding-y` · 4
- `radius/breadcrumbs/link` · 8

## Diretrizes

- **Último sem link.** O nível atual é texto, não link.

## Nomes no código e no Figma

- **Componente:** `Breadcrumbs` no Figma = `.breadcrumbs` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<nav class="breadcrumbs" aria-label="Você está em"><a class="breadcrumbs__link" href="#">Relatórios</a><span class="icon breadcrumbs__separator" aria-hidden="true"><svg>…</svg></span><a class="breadcrumbs__link" href="#">Vendas</a><span class="icon breadcrumbs__separator" aria-hidden="true"><svg>…</svg></span><span class="breadcrumbs__current-page" aria-current="page">Hub de vendas</span></nav>
```
