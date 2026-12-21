# Toast

Toast da AI Suite.

## Propriedades

- **Type:** Success, Zal.ia, Warning, Information, Persistent error.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Largura:** 360
- **Raio:** 16
- **Padding:** 12 16 · gap 12 · a área de clique do X avança 6 para cada lado; no fluxo ele ocupa só o desenho (20)
- **Ícone:** 20, só o ícone na cor do status, alinhado à primeira linha do título
- **Título:** Body 14 Medium · altura de linha 20
- **Descrição:** Body 12 Regular · content/secondary · 4 abaixo do título
- **Fechar:** Icon Button terciário · 32
- **Barra:** 3
- **Tempo:** 5 s · 8 s com ação

## Tokens

- `surface-container`
- `content-feedback-*`
- `ai-accent`
- `stroke-divider`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-icon-button-tertiary-padding)`. No Figma: coleção Component.

- `space/icon-button/tertiary/padding` · 6
- `space/toast/content/gap` · 12
- `space/toast/content/padding-x` · 16
- `space/toast/content/padding-y` · 12
- `space/toast/texts/gap` · 4
- `radius/toast` · 16

## Diretrizes

- **Pausa no hover.** Passar o mouse ou focar pausa a barra.
- **Erro não some.** Erros que pedem ação não têm barra.

## Nomes no código e no Figma

- **Componente:** `Toast` no Figma = `.toast` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="toast surface"><div class="toast__content"><span class="toast__status-icon" style="color:var(--content-feedback-success)"><span class="icon " aria-hidden="true"><svg>…</svg></span></span><div class="toast__texts"><div class="toast__title">Dashboard salvo</div><div class="toast__description">A nova ordem já vale para você.</div></div><button type="button" class="button button--tertiary icon-button" aria-label="Fechar" title="Fechar"><span class="icon " aria-hidden="true"><svg>…</svg></span></button></div><div class="toast__timer-bar"><i class="toast__progress" style="background:var(--content-feedback-success)"></i></div></div>
```
