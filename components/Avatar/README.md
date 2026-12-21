# Avatar

A pessoa, com as iniciais na cor suave do produto, ou o ícone de pessoa quando não há nome.

## Propriedades

- **Type:** Initials, Icon.
- **Size:** 24, 32, 40.

## Especificações

- **Tamanhos:** 24 · 32 · 40
- **Iniciais:** Body 10 · 12 · 14 Medium, duas letras
- **Ícone:** 60% do tamanho
- **Fundo:** surface/brand-subtle

## Tokens

- `surface-brand-subtle`
- `content-default`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--radius-avatar)`. No Figma: coleção Component.

- `radius/avatar` · total (pílula)

## Diretrizes

- **Duas letras.** Primeira letra do nome e do último sobrenome.
- **32 na barra superior.** O 40 fica no cabeçalho do User Menu; o 24, em listas.

## Nomes no código e no Figma

- **Componente:** `Avatar` no Figma = `.avatar` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<span class="avatar avatar--24">MS</span>
```
