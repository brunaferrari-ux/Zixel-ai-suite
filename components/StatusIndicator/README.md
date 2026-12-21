# Status Indicator

Informação curta de estado no cabeçalho da página, como a hora da última atualização.

## Propriedades


## Especificações

- **Ícone:** 18
- **Gap:** 8
- **Linha 1:** Body 12 Medium · content/default
- **Linha 2:** Body 12 Regular · content/secondary

## Tokens

- `content-secondary`
- `content-default`
- `content-secondary`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-status-indicator-gap)`. No Figma: coleção Component.

- `space/status-indicator/gap` · 8

## Diretrizes

- **Duas linhas curtas.** O valor em cima e a legenda embaixo.

## Nomes no código e no Figma

- **Componente:** `Status Indicator` no Figma = `.status-indicator` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="status-indicator"><span class="icon " aria-hidden="true"><svg>…</svg></span><span class="status-indicator__label"><b class="status-indicator__title">Atualizado às 9h41</b><span class="status-indicator__subtitle">Próxima em 15 min</span></span></div>
```
