# Quantity Stepper

Aumentar ou diminuir um número inteiro.

## Propriedades

- **State:** Default, At minimum, Focus, Disabled.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Contêiner:** 44 · padding 4
- **Botões:** 36
- **Valor:** Body 16 Medium · 48 de largura

## Tokens

- `surface-container`
- `stroke-control`
- `surface-container-hover`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-quantity-stepper-gap)`. No Figma: coleção Component.

- `space/quantity-stepper/gap` · 4
- `space/quantity-stepper/padding` · 4
- `radius/quantity-stepper` · total (pílula)
- `radius/quantity-stepper/button` · total (pílula)

## Diretrizes

- **Limites claros.** No mínimo, o botão de diminuir fica desabilitado.

## Nomes no código e no Figma

- **Componente:** `Quantity Stepper` no Figma = `.quantity-stepper` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="quantity-stepper"><button type="button" class="quantity-stepper__decrease" aria-label="Diminuir" ><span class="icon " aria-hidden="true"><svg>…</svg></span></button><input class="quantity-stepper__value" value="12" inputmode="numeric" aria-label="Quantidade"><button type="button" class="quantity-stepper__increase" aria-label="Aumentar"><span class="icon " aria-hidden="true"><svg>…</svg></span></button></div>
```
