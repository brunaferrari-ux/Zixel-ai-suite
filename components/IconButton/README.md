# Icon Button

A mesma ação do botão, representada só por um ícone. Mesmas variantes, estados e tokens do botão. Sempre com nome acessível (aria-label).

## Propriedades

- **Type:** Primary, Secondary, Glass, Tertiary.
- **State:** Default, Hover, Focus, Disabled.

## Especificações

- **Tamanho:** 44 × 44 · Terciário 32 × 32 (padding 6, ícone 20)
- **Raio:** Circular
- **Ícone:** 20
- **Padding:** 12 · Terciário 4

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

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-icon-button-padding)`. No Figma: coleção Component.

- `space/icon-button/padding` · 12
- `space/icon-button/tertiary/padding` · 6
- `radius/icon-button` · total (pílula)

## Diretrizes

- **Mesmas regras do botão.** Um principal por área; vidro para ações de apoio sobre o fundo; terciário para ações discretas.
- **Sempre com nome.** Todo botão de ícone tem aria-label e tooltip quando o ícone não for óbvio.

## Nomes no código e no Figma

- **Componente:** `Icon Button` no Figma = `.button.icon-button` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<button type="button" class="button button--primary icon-button"  aria-label="Atualizar" title="Atualizar"><span class="icon " aria-hidden="true"><svg>…</svg></span></button>
```
