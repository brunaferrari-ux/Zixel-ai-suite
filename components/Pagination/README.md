# Pagination

Pagination da AI Suite.

## Propriedades

- **Type:** Default, With page size.
- **Current page:** Page 1, Page 2.

## Especificações

- **Botão:** 36
- **Gap:** 4
- **With page size:** "Itens por página" (Body 12 Regular · content/secondary) + Dropdown em pílula 76 × 36 + intervalo ("1–20 de 356") à esquerda; a paginação à direita
- **Opções:** 10, 20, 50 e 100 · a lista abre para cima

## Tokens

- `surface-inverse`
- `surface-container-hover`
- `content-secondary`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-pagination-bar-gap)`. No Figma: coleção Component.

- `space/pagination-bar/gap` · 16
- `space/pagination-bar/range/margin-left` · 8
- `space/pagination-bar/size/gap` · 8
- `space/pagination-bar/size/padding-left` · 16
- `space/pagination-bar/size/padding-right` · 12
- `space/pagination/gap` · 4
- `radius/pagination-bar/size` · total (pílula)
- `radius/pagination/button` · total (pílula)

## Diretrizes

- **Sempre à direita.** A paginação fica embaixo da tabela, à direita.
- **Itens por página só quando ajuda.** Use a variante With page size em tabelas longas. O seletor fica à esquerda, separado da paginação (`.pagination-bar.pagination-bar--split`).

## Nomes no código e no Figma

- **Componente:** `Pagination` no Figma = `.pagination` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="pagination"><button type="button" class="pagination__previous-page" aria-label="Anterior"><span class="icon " aria-hidden="true"><svg>…</svg></span></button><button type="button" class="pagination__page" aria-current="page">1</button><button type="button" class="pagination__page" >2</button><button type="button" class="pagination__page" >3</button><button type="button" class="pagination__next-page" aria-label="Próxima"><span class="icon " aria-hidden="true"><svg>…</svg></span></button></div>
```
