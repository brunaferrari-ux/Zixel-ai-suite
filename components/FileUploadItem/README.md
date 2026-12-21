# File Upload Item

Um arquivo enviado pelo File Upload: enviando, enviado ou com erro. Mesmo desenho do Inline Alert.

## Propriedades

- **State:** Uploading, Done, Error.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Padding:** 12 12 12 16 · gap 12
- **Raio:** 16
- **Traço:** Default: 1 stroke/neutral por dentro · Glass: o do vidro
- **Progresso:** 4 · trilho stroke/divider · barra surface/inverse
- **Status:** ícone 14 em content/feedback/success ou error

## Tokens

- `surface-container`
- `stroke-neutral`
- `stroke-divider`
- `surface-inverse`
- `content-feedback-success`
- `content-feedback-error`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-file-upload-item-gap)`. No Figma: coleção Component.

- `space/file-upload-item/gap` · 12
- `space/file-upload-item/meta/gap` · 8
- `space/file-upload-item/padding-x` · 16
- `space/file-upload-item/padding-y` · 12
- `space/file-upload-item/progress/padding-top` · 4
- `space/file-upload-item/texts/gap` · 4
- `space/icon-button/tertiary/padding` · 6
- `radius/file-upload-item` · 16
- `radius/file-upload-item/progress-bar` · total (pílula)
- `radius/file-upload-item/progress-track` · total (pílula)

## Diretrizes

- **Erro com saída.** O erro diz o motivo e oferece Tentar de novo.

## Nomes no código e no Figma

- **Componente:** `File Upload Item` no Figma = `.file-upload-item` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="file-upload-item surface"><span class="file-upload-item__icon"><span class="icon " aria-hidden="true"><svg>…</svg></span></span><div class="file-upload-item__texts"><span class="file-upload-item__name">metas-outubro.xlsx</span><span class="file-upload-item__meta"><span class="file-upload-item__meta-text">1,2 MB · 60%</span></span><span class="file-upload-item__progress"><span class="file-upload-item__progress-track"><i class="file-upload-item__progress-bar" style="width:60%"></i></span></span></div><button type="button" class="button button--tertiary icon-button" aria-label="Remover" title="Remover"><span class="icon " aria-hidden="true"><svg>…</svg></span></button></div>
```
