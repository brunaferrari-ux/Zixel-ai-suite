# Source Card

Detalhe da fonte do dado de uma resposta: tabela, período, filtros, hora da atualização e o atalho para ver o SQL.

## Propriedades

- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Largura:** 320
- **Padding:** 16
- **Raio:** 16
- **Linhas:** altura 20 · gap 8 · chave com 76 de largura
- **Ação:** Button terciário, separado por stroke/divider

## Tokens

- `surface-floating`
- `surface-glass-floating`
- `stroke-divider`
- `content-default`
- `content-secondary`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-source-card-footer-padding-top)`. No Figma: coleção Component.

- `space/source-card/footer/padding-top` · 12
- `space/source-card/gap` · 12
- `space/source-card/header/gap` · 8
- `space/source-card/padding` · 16
- `space/source-card/row/gap` · 12
- `space/source-card/rows/gap` · 8
- `radius/source-card` · 16

## Diretrizes

- **Mesma superfície da lista.** O cartão usa a superfície flutuante, a mesma da lista do Dropdown e do Chart Tooltip.

## Nomes no código e no Figma

- **Componente:** `Source Card` no Figma = `.source-card` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="source-card" role="dialog" aria-label="Fonte do dado"><div class="source-card__header"><span class="icon source-card__icon" aria-hidden="true"><svg>…</svg></span><span class="source-card__title">Vendas por loja</span><button type="button" class="button button--tertiary icon-button" aria-label="Fechar" title="Fechar"><span class="icon " aria-hidden="true"><svg>…</svg></span></button></div><div class="source-card__rows"><div class="source-card__row"><span class="source-card__key">Tabela</span><span class="source-card__value">Vendas por loja</span></div><div class="source-card__row"><span class="source-card__key">Período</span><span class="source-card__value">1 a 31 out 2026</span></div><div class="source-card__row"><span class="source-card__key">Filtros</span><span class="source-card__value">Rede Sul · 18 lojas</span></div><div class="source-card__row"><span class="source-card__key">Atualizado</span><span class="source-card__value">hoje, 06:00</span></div></div><div class="source-card__footer"><button type="button" class="button button--tertiary">Ver SQL de origem</button></div></div>
```
