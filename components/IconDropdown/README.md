# Icon Dropdown

Lista de opções aberta por um botão de ícone. Ex.: todas as visões de um relatório.

## Propriedades

- **State:** Default, Hover, Focus, Open.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Botão:** 44
- **Lista:** 220 de largura

## Tokens

- `surface-container`
- `stroke-control`
- `surface-floating`
- `stroke-container`
- `surface-selected`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-option-list-count-padding-bottom)`. No Figma: coleção Component.

- `space/option-list/count/padding-bottom` · 4
- `space/option-list/count/padding-top` · 8
- `space/option-list/count/padding-x` · 12
- `space/option-list/gap` · 4
- `space/option-list/margin-top` · 8
- `space/option-list/option/gap` · 8
- `space/option-list/option/padding-x` · 12
- `space/option-list/option/padding-y` · 12
- `space/option-list/padding` · 8
- `radius/icon-trigger` · total (pílula)
- `radius/option-list` · 16
- `radius/option-list/option` · 12

## Diretrizes

- **Alinhado à direita.** A lista abre alinhada pela borda direita do botão.

## Nomes no código e no Figma

- **Componente:** `Icon Dropdown` no Figma = `.icon-dropdown` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="icon-dropdown"><button type="button" class="icon-dropdown__trigger icon-trigger" aria-label="Todas as visões" aria-haspopup="listbox"><span class="icon " aria-hidden="true"><svg>…</svg></span></button><div class="option-list" role="listbox"><button type="button" class="option-list__option" role="option" aria-selected="true"><span class="icon " aria-hidden="true"><svg>…</svg></span>Por data<span class="icon option-list__check" aria-hidden="true"><svg>…</svg></span></button><button type="button" class="option-list__option" role="option" aria-selected="false"><span class="icon " aria-hidden="true"><svg>…</svg></span>Por loja</button><button type="button" class="option-list__option" role="option" aria-selected="false"><span class="icon " aria-hidden="true"><svg>…</svg></span>Por categoria</button></div></div>
```
