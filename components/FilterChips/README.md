# Filter Chips

Filter Chips da AI Suite.

## Propriedades

- **State:** Default, Hover, Focus, Active.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Altura:** 32 · 30 quando ativo
- **Padding:** 8 8 8 16
- **Gap:** 8
- **Ícone:** 16
- **Contador:** 22 · padding 4 8 · Body 12 Medium
- **Borda (inativo):** 1 · stroke/control

## Tokens

- `surface-container`
- `stroke-control`
- `surface-brand-subtle`
- `surface-inverse`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-filter-chips-counter-padding-x)`. No Figma: coleção Component.

- `space/filter-chips/counter/padding-x` · 8
- `space/filter-chips/counter/padding-y` · 4
- `space/filter-chips/gap` · 8
- `space/filter-chips/padding-bottom` · 8
- `space/filter-chips/padding-left` · 16
- `space/filter-chips/padding-right` · 8
- `space/filter-chips/padding-top` · 8
- `radius/filter-chips` · total (pílula)
- `radius/filter-chips/counter` · total (pílula)

## Diretrizes

- **Contador real.** O número mostra quantos itens o filtro traz.

## Nomes no código e no Figma

- **Componente:** `Filter Chips` no Figma = `.filter-chips` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<button type="button" class="filter-chips"><span class="icon " aria-hidden="true"><svg>…</svg></span>Estoque <i class="filter-chips__counter">9</i></button>
```
