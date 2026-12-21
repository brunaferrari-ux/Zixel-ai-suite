# Prompt Suggestion

Pergunta pronta para a pessoa começar ou continuar a conversa com a Zal.ia. Inline fica numa linha acima do Ask Field durante a conversa; Card aparece em lista, com ícone, quando a conversa está vazia.

## Propriedades

- **Type:** Inline, Card.
- **State:** Default, Hover, Focus.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Inline:** altura 36 · padding 0 16 · raio cheio · Body 14 Regular
- **Card:** largura 216 · padding 12 16 · raio 16 · ícone 20 · gap 12
- **Grupo:** gap 8 · até 3 na linha (Inline) e 4 em duas colunas (Card)

## Tokens

- `surface-container`
- `surface-container-hover`
- `stroke-control`
- `content-default`
- `content-secondary`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-prompt-suggestion-card-gap)`. No Figma: coleção Component.

- `space/prompt-suggestion/card/gap` · 12
- `space/prompt-suggestion/card/padding-x` · 16
- `space/prompt-suggestion/card/padding-y` · 12
- `space/prompt-suggestion/gap` · 8
- `space/prompt-suggestion/padding-x` · 16
- `radius/prompt-suggestion` · total (pílula)
- `radius/prompt-suggestion/card` · 16

## Diretrizes

- **Escrita como a pessoa falaria.** A sugestão é uma pergunta completa e curta, que vira a mensagem ao clicar.
- **Poucas por vez.** No máximo 3 na linha acima do Ask Field e 4 na lista da conversa vazia.

## Nomes no código e no Figma

- **Componente:** `Prompt Suggestion` no Figma = `.prompt-suggestion` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<button type="button" class="prompt-suggestion"><span class="prompt-suggestion__label">Quais lojas ficaram abaixo da meta?</span></button>
```
