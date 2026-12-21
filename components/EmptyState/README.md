# Empty State

O que mostrar quando não há conteúdo: diz o motivo e o próximo passo. Fica dentro do cartão, da tabela ou da página que ficou vazia.

## Propriedades

- **Type:** No data, No results, No access, Error.
- **Size:** Section, Page.

## Especificações

- **Ícone:** 32 (Section) · 40 (Page) · content/secondary, sem fundo
- **Título:** Heading 16 Medium (Section) · Heading 18 Medium (Page)
- **Descrição:** Body 14 Regular · content/secondary · até 360 de largura
- **Gap:** 12
- **Padding:** 32 24 (Section) · 64 24 (Page)

## Tokens

- `content-default`
- `content-secondary`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-empty-state-actions-gap)`. No Figma: coleção Component.

- `space/empty-state/actions/gap` · 8
- `space/empty-state/gap` · 12
- `space/empty-state/padding-x` · 24
- `space/empty-state/padding-y` · 32
- `space/empty-state/page/padding-x` · 24
- `space/empty-state/page/padding-y` · 64

## Diretrizes

- **Diga o motivo.** O título explica o que aconteceu, sem culpar a pessoa.
- **Um próximo passo.** A ação resolve o motivo: mudar o período, limpar filtros, pedir acesso ou tentar de novo. Use o botão Secondary.
- **Tamanho pelo lugar.** Section dentro de cartões, gráficos e tabelas; Page quando a página inteira está vazia.

## Nomes no código e no Figma

- **Componente:** `Empty State` no Figma = `.empty-state` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="empty-state"><span class="icon empty-state__icon" aria-hidden="true"><svg>…</svg></span><p class="empty-state__title">Ainda não há dados neste período</p><p class="empty-state__description">Os dados aparecem aqui assim que as vendas forem sincronizadas.</p><div class="empty-state__actions"><button type="button" class="button button--secondary"><span class="icon " aria-hidden="true"><svg>…</svg></span>Mudar período</button></div></div>
```
