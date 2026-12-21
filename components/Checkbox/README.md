# Checkbox

Marcar um ou mais itens. Usado para selecionar linhas e aceitar termos.

## Propriedades

- **State:** Unchecked, Checked, Hover, Focus, Disabled.

## Especificações

- **Caixa:** 20 · raio 6
- **Gap:** 8
- **Texto:** Body 14 Regular

## Tokens

- `surface-inverse`
- `content-inverse`
- `stroke-strong`
- `surface-base`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-checkbox-gap)`. No Figma: coleção Component.

- `space/checkbox/gap` · 8
- `radius/checkbox/box` · 6
- `radius/checkbox/box/after` · total (pílula)

## Diretrizes

- **Uso restrito.** Seleção de linhas de tabela e aceite de termos. Para escolher opções, prefira o dropdown.

## Nomes no código e no Figma

- **Componente:** `Checkbox` no Figma = `.checkbox` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<label class="checkbox"><input type="checkbox"  ><span class="checkbox__box"><span class="icon " aria-hidden="true"><svg>…</svg></span></span>Lembrar minha escolha</label>
```
