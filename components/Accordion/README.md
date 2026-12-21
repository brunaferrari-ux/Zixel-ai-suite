# Accordion

Seção que abre e fecha, por exemplo em filtros longos no Drawer. O resumo à direita mostra o que está escolhido mesmo com a seção fechada.

## Propriedades

- **Open:** False, True.
- **State:** Default, Hover, Focus.

## Especificações

- **Cabeçalho:** 48 · padding 0 12 · gap 8
- **Título:** Body 14 Medium
- **Resumo (opcional):** Body 12 Regular · content/secondary
- **Chevron:** 20 · gira 180° aberto
- **Conteúdo:** gap 12 · padding 4 12 16
- **Entre itens:** divisória de 1 · stroke/divider

## Tokens

- `content-default`
- `content-secondary`
- `stroke-divider`
- `surface-container-hover`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-accordion-content-gap)`. No Figma: coleção Component.

- `space/accordion/content/gap` · 12
- `space/accordion/content/padding-bottom` · 16
- `space/accordion/content/padding-top` · 4
- `space/accordion/content/padding-x` · 12
- `space/accordion/header/gap` · 8
- `space/accordion/header/padding-x` · 12
- `radius/accordion/header` · 12

## Diretrizes

- **Resumo opcional.** Show summary mostra a escolha atual com a seção fechada.
- **Vários abertos.** Mais de uma seção pode ficar aberta ao mesmo tempo.

## Nomes no código e no Figma

- **Componente:** `Accordion` no Figma = `.accordion` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="accordion"><button type="button" class="accordion__header" aria-expanded="false"><span class="accordion__title">Loja</span><span class="accordion__summary" data-vis="Summary">2 selecionadas</span><span class="icon accordion__chevron" aria-hidden="true"><svg>…</svg></span></button></div>
```
