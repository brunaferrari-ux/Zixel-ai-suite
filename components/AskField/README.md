# Ask Field

Campo onde a pessoa escreve para a Zal.ia. Não tem rótulo: o lugar e o texto de exemplo já dizem o que fazer.

## Propriedades

- **State:** Default, Hover, Focus, Recording, Disabled.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Altura:** 56
- **Largura:** 520
- **Raio:** Total (pílula)
- **Padding:** 6 6 6 20 · gap 4
- **Texto:** Body 14 Regular
- **Falar (opcional):** Botão de ícone Terciário · 32 · desligado por padrão · pressionado enquanto grava
- **Gravando:** Onda 4 barras · ai/accent · texto Ouvindo…
- **Enviar:** Botão de ícone Principal · 44

## Tokens

- `surface-container`
- `stroke-control`
- `surface-container-hover`
- `Effect/Glass`
- `content-secondary`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-ask-field-recording-text-margin-left)`. No Figma: coleção Component.

- `space/ask-field/recording-text/margin-left` · 8
- `space/ask-field/voice-wave/gap` · 4
- `space/field/container/ask/gap` · 4
- `space/field/container/ask/padding-left` · 20
- `space/field/container/ask/padding-right` · 6
- `space/field/container/ask/padding-y` · 6
- `radius/ask-field/secondary-button` · total (pílula)
- `radius/ask-field/send-button` · total (pílula)
- `radius/ask-field/voice-wave-i` · 2
- `radius/field/container/ask` · total (pílula)

## Diretrizes

- **Sem rótulo.** O campo fica sem rótulo porque é o único da área de conversa. O nome para leitores de tela fica no código (aria-label).
- **Botões.** Falar usa o Botão de ícone Terciário e é opcional (desligado por padrão). Enviar usa o Botão de ícone Principal.
- **Gravando.** Ao tocar no microfone, o campo mostra a onda e o texto Ouvindo…, e o microfone fica pressionado. Tocar de novo para de ouvir.
- **Só para a Zal.ia.** Em formulários, use o Input, que tem rótulo e raio 12.

## Nomes no código e no Figma

- **Componente:** `Ask Field` no Figma = `.ask-field.field` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="ask-field field"><div class="field__container field__container--ask ask-field__container"><input class="field__text" placeholder="Pergunte qualquer coisa sobre os seus dados" value=""  aria-label="Mensagem para a Zal.ia"><button type="button" class="button button--tertiary icon-button ask-field__microphone" aria-label="Falar" aria-pressed="false" title="Falar" ><span class="icon " aria-hidden="true"><svg>…</svg></span></button><button type="button" class="button button--primary icon-button ask-field__send" aria-label="Enviar" title="Enviar" ><span class="icon " aria-hidden="true"><svg>…</svg></span></button></div></div>
```
