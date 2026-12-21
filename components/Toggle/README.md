# Toggle

Ligar ou desligar uma configuração com efeito imediato.

## Propriedades

- **State:** Off, On, Hover, Focus, Disabled.

## Especificações

- **Trilho:** 44 × 24
- **Botão:** 20
- **Gap:** 8

## Tokens

- `surface-inverse`
- `stroke-divider`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-toggle-gap)`. No Figma: coleção Component.

- `space/toggle/gap` · 8
- `radius/toggle/track` · total (pílula)
- `radius/toggle/track/after` · total (pílula)

## Diretrizes

- **Efeito imediato.** Se a mudança só vale depois de salvar, use checkbox.

## Nomes no código e no Figma

- **Componente:** `Toggle` no Figma = `.toggle` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<label class="toggle"><input type="checkbox" role="switch"   ><span class="toggle__track"></span><span class="toggle__label" data-vis="Label">Mostrar medidas</span></label>
```
