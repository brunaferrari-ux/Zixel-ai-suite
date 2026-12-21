# Stepper

As etapas de um fluxo e em qual a pessoa está. Segue o padrão dos segmentos de dias do Figma: uma barra por etapa.

## Propriedades

- **Current step:** Step 1, Step 2, Step 3, Completed.

## Especificações

- **Barra:** 4 · raio total · gap 4 entre etapas
- **Número:** 20 · Body 12 Medium
- **Rótulo:** Body 14 · Medium na atual
- **Descrição:** Body 12 · só na atual
- **Contador:** Body 12 Medium

## Tokens

- `surface-inverse`
- `stroke-divider`
- `content-secondary`
- `content-inverse`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-stepper-description-padding-left)`. No Figma: coleção Component.

- `space/stepper/description/padding-left` · 28
- `space/stepper/gap` · 12
- `space/stepper/heading/gap` · 8
- `space/stepper/step/gap` · 8
- `space/stepper/steps/gap` · 4
- `radius/stepper/number` · total (pílula)
- `radius/stepper/track` · total (pílula)

## Diretrizes

- **Até 5 etapas.** Mais que isso, quebre o fluxo.
- **Etapas feitas e atual em preto.** As próximas ficam em stroke/divider, como os dias da ruptura.

## Nomes no código e no Figma

- **Componente:** `Stepper` no Figma = `.stepper` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="stepper"><span class="stepper__counter">Etapa 1 de 3</span><ol class="stepper__steps"><li class="stepper__step stepper__step--current"><span class="stepper__track"></span><span class="stepper__heading"><span class="stepper__number">1</span><span class="stepper__title">Dados</span></span><span class="stepper__description">Nome e período</span></li><li class="stepper__step "><span class="stepper__track"></span><span class="stepper__heading"><span class="stepper__number">2</span><span class="stepper__title">Lojas</span></span></li><li class="stepper__step "><span class="stepper__track"></span><span class="stepper__heading"><span class="stepper__number">3</span><span class="stepper__title">Revisão</span></span></li></ol></div>
```
