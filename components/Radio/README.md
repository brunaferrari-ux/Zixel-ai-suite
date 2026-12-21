# Radio

Escolher uma opção entre poucas, todas visíveis.

## Propriedades

- **State:** Unchecked, Checked, Hover, Focus, Disabled.

## Especificações

- **Círculo:** 20
- **Ponto:** 10
- **Gap:** 8

## Tokens

- `surface-inverse`
- `stroke-strong`
- `surface-base`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-radio-gap)`. No Figma: coleção Component.

- `space/radio/gap` · 8
- `radius/radio/circle` · total (pílula)
- `radius/radio/circle/after` · total (pílula)

## Diretrizes

- **Só com o Figma.** Use radio só quando o Figma da tela pedir.

## Nomes no código e no Figma

- **Componente:** `Radio` no Figma = `.radio` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<label class="radio"><input type="radio" name="r0.4268964090877476"  ><span class="radio__circle"></span>Por data de emissão</label>
```
