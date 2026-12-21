# Inline Alert

Aviso fixo dentro da página, perto do conteúdo a que se refere. Fala de uma situação que continua valendo e pode ter uma ação.

## Propriedades

- **Type:** Information, Success, Warning, Error.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Largura:** ocupa a largura do conteúdo · 560 no exemplo
- **Raio:** 16
- **Padding:** 12 16 · gap 12 (igual ao Toast) · a área de clique do X avança 6 para cada lado; no fluxo ele ocupa só o desenho (20)
- **Ícone:** 20, só o ícone na cor do status, alinhado à primeira linha do título
- **Título:** Body 14 Medium · altura de linha 20
- **Descrição:** Body 12 Regular · content/secondary · 4 abaixo do título
- **Ação:** Button terciário, alinhado à linha do título
- **Fechar:** Icon Button terciário · 32
- **Traço:** Default: 1 px stroke/neutral por dentro · Glass: o do vidro

## Tokens

- `surface-container`
- `surface-glass`
- `surface-feedback-error`
- `stroke-neutral`
- `content-feedback-*`
- `content-secondary`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-icon-button-tertiary-padding)`. No Figma: coleção Component.

- `space/icon-button/tertiary/padding` · 6
- `space/inline-alert/gap` · 12
- `space/inline-alert/padding-x` · 16
- `space/inline-alert/padding-y` · 12
- `space/inline-alert/texts/gap` · 4
- `radius/inline-alert` · 16

## Diretrizes

- **Toast ou Inline Alert.** O Toast responde a uma ação e some sozinho. O Inline Alert fala de uma situação que continua valendo e fica na página até ela mudar ou a pessoa fechar.
- **Fundo neutro.** Só o Error ganha fundo vermelho claro, e só no Default (Clean e Modern). No Futuristic todos são Glass.
- **Uma ação, terciária.** A ação é um Button terciário curto, com verbo: Sincronizar, Tentar de novo. Nada de link azul.

## Nomes no código e no Figma

- **Componente:** `Inline Alert` no Figma = `.inline-alert` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="inline-alert inline-alert--information surface" role="status"><span class="inline-alert__status-icon"><span class="icon " aria-hidden="true"><svg>…</svg></span></span><div class="inline-alert__texts"><div class="inline-alert__title">3 lojas ainda não enviaram as vendas de ontem</div><div class="inline-alert__description">Os totais podem mudar até as 12h.</div></div><div class="inline-alert__action"><button type="button" class="button button--tertiary">Ver lojas</button></div><button type="button" class="button button--tertiary icon-button" aria-label="Fechar" title="Fechar"><span class="icon " aria-hidden="true"><svg>…</svg></span></button></div>
```
