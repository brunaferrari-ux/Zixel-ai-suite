# Status Tag

Status Tag da AI Suite.

## Propriedades

- **Type:** Success, Error, Warning, Information, Neutral, Product brand.
- **Product** (só no Product brand): Current (segue o produto do tema), Zetti, Farma, Beauty, Empório, Zash, Klozis, Vyzio, Taxz, Geniuz, Zal.ia, Bit.

## Especificações

- **Altura:** 22
- **Padding:** 4 8
- **Gap:** 4
- **Ícone:** 14
- **Texto:** Body 12 Medium
- **Neutral:** surface/tag/neutral (cinza) · content/tag/neutral
- **Product brand:** fundo na cor de suporte clarinha da marca · texto na cor da marca, no tom que passa 4,5:1

## Tokens

- `content-feedback-*`
- `surface-feedback-*`
- `surface-tag-*`
- `content-tag-*`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-status-tag-gap)`. No Figma: coleção Component.

- `space/status-tag/gap` · 4
- `space/status-tag/padding-x` · 8
- `space/status-tag/padding-y` · 4
- `radius/status-tag` · total (pílula)

## Diretrizes

- **Vermelho só para erro real.** Atenção e bloqueios usam o amarelo.
- **Neutral para o que não é estado.** Categorias e informações sem juízo de valor, como Rascunho ou Manual.
- **Product brand para identificar o produto.** Uma tag por produto, inclusive os ERPs. Não crie cores novas.

## Nomes no código e no Figma

- **Componente:** `Status Tag` no Figma = `.status-tag` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<span class="status-tag status-tag--success">Concluído</span>
<span class="status-tag status-tag--neutral">Rascunho</span>
<span class="status-tag status-tag--product-farma">Farma</span>
```
