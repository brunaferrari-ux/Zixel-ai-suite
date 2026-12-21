# Menu Item

Menu Item da AI Suite.

## Propriedades

- **State:** Default, Hover, Active, Focus.

## Especificações

- **Altura:** 41
- **Padding:** 12 16
- **Raio:** 12

## Tokens

- `surface-selected`
- `surface-container-hover`
- `content-default`
- `content-secondary`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-menu-item-gap)`. No Figma: coleção Component.

- `space/menu-item/gap` · 8
- `space/menu-item/padding-x` · 16
- `radius/menu-item` · 12

## Diretrizes

- **Um ativo.** Só o item da página atual fica ativo.

## Nomes no código e no Figma

- **Componente:** `Menu Item` no Figma = `.menu-item` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<button type="button" class="menu-item">Visão geral</button>
```
