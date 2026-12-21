# Button

A ação principal ou de apoio de uma área. Com texto, com ou sem ícone.

## Propriedades

- **Type:** Primary, Secondary, Glass, Tertiary.
- **State:** Default, Hover, Focus, Disabled.

## Especificações

- **Altura:** 44
- **Raio:** Total (pílula)
- **Padding:** 12 24 (o Terciário também; só não tem fundo)
- **Gap entre ícone e rótulo:** 8
- **Rótulo:** Body 14 Medium
- **Ícone:** 20 · à esquerda, à direita ou nos dois lados

## Tokens

- `Effect/Glass`
- `content-default`
- `content-inverse`
- `stroke-control`
- `surface-base`
- `surface-container`
- `surface-container-hover`
- `surface-inverse`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-button-gap)`. No Figma: coleção Component.

- `space/button/gap` · 8
- `space/button/padding-x` · 24
- `space/button/padding-y` · 12
- `radius/button` · total (pílula)

## Diretrizes

- **Ícone à esquerda ou à direita.** À esquerda, o ícone reforça a ação (Adicionar, Baixar). À direita, indica o que acontece depois: abrir uma lista ou avançar.
- **Um principal por área.** O principal é preto (surface/inverse). Só um por grupo de botões.
- **Glass para apoio.** Filtros, sugestões e ações sobre o fundo usam o botão de vidro.
- **Texto curto.** Um verbo, até três palavras, só a primeira letra maiúscula.

## Nomes no código e no Figma

- **Componente:** `Button` no Figma = `.button` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<button type="button" class="button button--primary" ><span class="icon button__left-icon" aria-hidden="true"><svg>…</svg></span><span class="button__label">Salvar alterações</span><span class="icon button__right-icon" aria-hidden="true"><svg>…</svg></span></button>
```
