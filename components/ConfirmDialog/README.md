# Confirm Dialog

Decisões curtas de sim ou não.

## Propriedades

- **Type:** Destructive, Neutral.
- **Sem variante Glass:** o modal tem sempre fundo sólido, `surface-base` (branco no claro), em todos os estilos, inclusive no Futuristic.

## Especificações

- **Largura:** 440
- **Raio:** 16
- **Padding:** 24
- **Título:** Heading 22 Medium
- **Fechar:** Icon Button Tertiary 32 · ícone 20 · `content-default` · preso ao canto: o desenho do X fica a 20 do topo e 20 da direita
- **Cabeçalho:** padding 20 48 0 24 (os 48 à direita reservam o espaço do X)

## Tokens

- `surface-overlay`
- `surface-floating`
- `surface-inverse`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-dialog-body-gap)`. No Figma: coleção Component.

- `space/dialog/body/gap` · 16
- `space/dialog/body/padding-bottom` · 8
- `space/dialog/body/padding-top` · 12
- `space/dialog/body/padding-x` · 24
- `space/dialog/footer/gap` · 8
- `space/dialog/footer/padding-bottom` · 24
- `space/dialog/footer/padding-top` · 16
- `space/dialog/footer/padding-x` · 24
- `space/dialog/header/gap` · 12
- `space/dialog/header/padding-left` · 24
- `space/dialog/header/padding-right` · 48
- `space/dialog/header/padding-top` · 20
- `space/overlay/padding` · 32
- `radius/dialog` · 16
- `radius/icon-button` · total (pílula)
- `radius/overlay` · 16

## Diretrizes

- **Fechar no canto.** O X fica preso ao canto do modal, a 20 do topo e 20 da direita, e não à linha do título. Assim ele não muda de lugar com títulos longos ou de duas linhas, e o título nunca passa por baixo dele.
- **Ação explícita.** O botão principal diz o que acontece; Cancelar à esquerda.
- **Clique fora.** Só fecha quando a ação não é destrutiva.

## Nomes no código e no Figma

- **Componente:** `Confirm Dialog` no Figma = `.confirm-dialog` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="confirm-dialog overlay"><div class="dialog" role="dialog" aria-modal="true"><div class="dialog__header"><h4 class="dialog__title">Excluir o dashboard?</h4><button type="button" class="button button--tertiary icon-button" aria-label="Fechar" title="Fechar"><span class="icon " aria-hidden="true"><svg>…</svg></span></button></div><div class="dialog__body">“Campanha de novembro” e os módulos dele serão apagados. Essa ação não pode ser desfeita.</div><div class="dialog__footer"><button type="button" class="button button--secondary">Cancelar</button><button type="button" class="button button--primary">Excluir dashboard</button></div></div></div>
```
