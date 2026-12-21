# Chat History

Conversas anteriores com a Zal.ia. Na área da Zal.ia, fica no lugar do Side Menu e recolhe do mesmo jeito, pelo "Recolher histórico" no rodapé.

## Propriedades

- **State:** Expanded, Collapsed.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Largura:** 300 · 46 recolhido
- **Padding:** 16
- **Gap entre os blocos:** 16
- **Título do grupo:** 24 · Body 12 Medium
- **Item:** 40 · padding 0 12 · raio 12
- **Hora:** Body 12 Regular · content/secondary
- **Recolhido:** 46 × 46 · raio 24 · ícone 20

## Tokens

- `surface-glass`
- `surface-selected`
- `surface-container-hover`
- `surface-inverse`
- `content-secondary`
- `stroke-divider`
- `content-inverse`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-chat-history-gap)`. No Figma: coleção Component.

- `space/chat-history/gap` · 16
- `space/chat-history/group/gap` · 4
- `space/chat-history/item/gap` · 8
- `space/chat-history/item/padding-x` · 12
- `space/chat-history/padding` · 16
- `radius/chat-history` · 24
- `radius/chat-history/item` · 12

## Diretrizes

- **No lugar do Side Menu.** Na área da Zal.ia, o histórico ocupa o lugar do menu lateral.
- **Recolhe como o menu.** O "Recolher histórico" fica no fim, depois da divisória. Recolhido, vira o botão preto que expande de novo.
- **Agrupado por data.** Hoje, Ontem, Últimos 7 dias e depois por mês.

## Nomes no código e no Figma

- **Componente:** `Chat History` no Figma = `.chat-history` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="chat-history surface"><button type="button" class="button button--primary" style="width:100%"><span class="icon " aria-hidden="true"><svg>…</svg></span>Nova conversa</button><div class="input field"><div class="field__container"><span class="icon " aria-hidden="true"><svg>…</svg></span><input class="field__text" placeholder="Buscar conversa" aria-label="Buscar conversa"></div></div><div class="chat-history__group"><span class="chat-history__group-title">Hoje</span><button type="button" class="chat-history__item is-active"><span class="chat-history__title">Lojas abaixo da meta em outubro</span><span class="chat-history__time">14:32</span></button><button type="button" class="chat-history__item"><span class="chat-history__title">Ruptura de dermocosméticos</span><span class="chat-history__time">10:05</span></button></div><div class="chat-history__group"><span class="chat-history__group-title">Ontem</span><button type="button" class="chat-history__item"><span class="chat-history__title">Comparativo de ticket médio</span><span class="chat-history__time">18:40</span></button></div><div class="chat-history__group"><span class="chat-history__group-title">Últimos 7 dias</span><button type="button" class="chat-history__item"><span class="chat-history__title">Estoque parado acima de 90 dias</span><span class="chat-history__time">seg</span></button></div><hr class="chat-history__divider"><button type="button" class="chat-history__collapse menu-item side-menu__collapse" data-act="hist-close"><span class="icon " aria-hidden="true"><svg>…</svg></span>Recolher histórico</button></div>
```
