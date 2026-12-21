# Card

O contêiner neutro do dashboard: título, descrição opcional, as ações do KPI Card e um conteúdo livre. Para o que não é KPI Card nem Chart.

## Propriedades

- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Largura:** livre · 440 no exemplo
- **Padding:** 24
- **Raio:** 24
- **Gap:** 16
- **Título:** Heading 16 Medium
- **Descrição (opcional):** Body 12 Regular · content/secondary
- **Ações:** as do KPI Card: configurar, ver SQL, arrastar
- **Conteúdo:** slot livre (no Figma, troque a instância)

## Tokens

- `surface-container`
- `surface-glass`
- `content-default`
- `content-secondary`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-card-actions-action-padding)`. No Figma: coleção Component.

- `space/card-actions/action/padding` · 4
- `space/card-actions/gap` · 4
- `space/card/gap` · 16
- `space/card/header/gap` · 8
- `space/card/padding` · 24
- `space/card/texts/gap` · 4
- `radius/card` · 24
- `radius/card-actions/action` · total (pílula)
- `radius/card/slot` · 12

## Diretrizes

- **Conteúdo livre.** Tabela, lista, gráfico ou texto. Se for um número com variação, use o KPI Card; se for só um gráfico, o Chart.

## Nomes no código e no Figma

- **Componente:** `Card` no Figma = `.card` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="card surface"><div class="card__header"><div class="card__texts"><h5 class="card__title">Ranking de lojas</h5><p class="card__description" data-vis="Card description">Faturamento do mês, por loja</p></div><span class="card-actions"><button type="button" class="card-actions__action" aria-label="Configurar"><span class="icon " aria-hidden="true"><svg>…</svg></span></button><button type="button" class="card-actions__action" aria-label="Ver SQL de origem"><span class="icon " aria-hidden="true"><svg>…</svg></span></button><i class="card-actions__divider"></i><button type="button" class="card-actions__action" aria-label="Arrastar"><span class="icon " aria-hidden="true"><svg>…</svg></span></button></span></div><div class="card__content"><div class="card__slot">Slot · qualquer conteúdo</div></div></div>
```
