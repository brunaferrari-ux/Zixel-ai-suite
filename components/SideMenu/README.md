# Side Menu

Navegação secundária da área. Recolhe pelo botão "Recolher menu", no rodapé, e vira um botão preto.

## Propriedades

- **State:** Expanded, Collapsed.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Largura:** 288 · 44 recolhido (`size-control`)
- **Padding:** 16
- **Gap entre os blocos:** 16
- **Título do grupo:** 24 · Body 12 Medium
- **Gap no grupo:** 4
- **Item:** 41 · padding 12 16 · raio 12
- **Divisória:** 1 · stroke/divider
- **Recolher menu:** 44 · ícone 20
- **Recolhido:** 44 × 44 (`size-control`, no grid de 4) · raio 24 · ícone 20

## Tokens

- `surface-glass`
- `surface-selected`
- `surface-inverse`
- `content-secondary`
- `stroke-divider`
- `content-inverse`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-menu-item-gap)`. No Figma: coleção Component.

- `space/menu-item/gap` · 8
- `space/menu-item/padding-x` · 16
- `space/side-menu/gap` · 16
- `space/side-menu/group-title/padding-y` · 4
- `space/side-menu/group/gap` · 4
- `space/side-menu/padding` · 16
- `radius/menu-item` · 12
- `radius/side-menu` · 24

## Diretrizes

- **Recolher no rodapé.** O "Recolher menu" fica no fim do menu, depois da divisória. Recolhido, o menu vira um botão preto que expande de novo.
- **Um item ativo.** Só o item da página atual fica ativo.

## Nomes no código e no Figma

- **Componente:** `Side Menu` no Figma = `.side-menu` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="side-menu surface"><button type="button" class="button button--primary" style="width:100%"><span class="icon " aria-hidden="true"><svg>…</svg></span>Novo dashboard</button><div class="side-menu__group"><span class="side-menu__group-title">Da rede</span><button type="button" class="menu-item is-active">Visão geral</button><button type="button" class="menu-item">Vendas por loja</button><button type="button" class="menu-item">Estoque e ruptura</button></div><div class="side-menu__group"><span class="side-menu__group-title">Meus dashboards</span><button type="button" class="menu-item">Campanha de novembro</button></div><hr class="side-menu__divider"><button type="button" class="menu-item side-menu__collapse" data-act="side-close"><span class="icon " aria-hidden="true"><svg>…</svg></span>Recolher menu</button></div>
```
