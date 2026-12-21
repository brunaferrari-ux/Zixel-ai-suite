# Chat Bubble

Chat Bubble da AI Suite.

## Propriedades

- **Author:** User, Zal.ia, Zal.ia thinking.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Padding:** 16
- **Raio:** 24
- **Largura máx.:** 424
- **Texto:** Body 14 Regular
- **Autor:** Body 12 · content/secondary · gap 8
- **Ações do chat:** 22 · ícone 14 · gap 4
- **Borda (Zal.ia):** 1 · #ED80EF 50%
- **Brilho (Zal.ia):** Sombra 8 · #FD79F5 30%
- **Glass (Zal.ia):** Desfoque 24 · refração 0,35 · profundidade 18 · luz 0,6 a −45° (Figma)

## Tokens

- `surface-base`
- `surface-glass`
- `ai-bubble-stroke`
- `ai-glow`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-chat-bubble-action-padding)`. No Figma: coleção Component.

- `space/chat-bubble/action/padding` · 4
- `space/chat-bubble/bubble/padding` · 16
- `space/chat-bubble/dots/gap` · 4
- `space/chat-bubble/gap` · 8
- `space/chat-bubble/response-actions/gap` · 4
- `space/chat-bubble/thinking/gap` · 8
- `radius/chat-bubble/action` · total (pílula)
- `radius/chat-bubble/bubble` · 24
- `radius/chat-bubble/dot` · total (pílula)

## Diretrizes

- **Default e vidro.** Sobre fundo neutro, use o Default (branco). Sobre o plano de fundo do Futuristic, use o Glass.
- **O balão da Zal.ia tem vidro próprio.** Rosa a 2%, borda rosa a 50% e brilho rosa, como no Figma. O do usuário usa o vidro comum.

## Nomes no código e no Figma

- **Componente:** `Chat Bubble` no Figma = `.chat-bubble` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="chat-bubble__bubble chat-bubble__bubble--user">Quais lojas ficaram abaixo da meta em outubro?</div>
```
