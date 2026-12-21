# File Upload

Área para arrastar ou escolher arquivos, como planilhas para importar. Neutra, sem cor de produto. Os arquivos aparecem embaixo, com o File Upload Item.

## Propriedades

- **State:** Default, Drag over, Error, Disabled.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Padding:** 28 24 · gap 8
- **Raio:** 16
- **Traço:** 1 tracejado · stroke/strong
- **Drag over:** linha contínua content/secondary · fundo surface/container-subtle
- **Ícone:** 24 · content/secondary
- **Título:** Body 14 Medium · o link é o Button terciário sublinhado
- **Descrição:** Body 12 Regular

## Tokens

- `stroke-strong`
- `surface-container-subtle`
- `content-default`
- `content-secondary`
- `content-feedback-error`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-file-upload-gap)`. No Figma: coleção Component.

- `space/file-upload/gap` · 8
- `space/file-upload/padding-x` · 24
- `space/file-upload/padding-y` · 28
- `space/file-upload/title/gap` · 4
- `radius/file-upload` · 16

## Diretrizes

- **Neutro.** Sem cor de produto em nenhum estado.
- **Diga o limite.** A descrição sempre traz os formatos e o tamanho máximo.

## Nomes no código e no Figma

- **Componente:** `File Upload` no Figma = `.file-upload` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="file-upload"><span class="icon file-upload__icon" aria-hidden="true"><svg>…</svg></span><span class="file-upload__title"><span class="file-upload__title-text">Arraste a planilha aqui ou</span><button type="button" class="button button--tertiary">escolha um arquivo</button></span><span class="file-upload__description">XLSX ou CSV, até 10 MB</span></div>
```
