# User Menu

Menu da conta, aberto pelo Avatar na barra superior: loja, perfil, configurações, tema e sair.

## Propriedades

- **State:** Default, Open.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Gatilho:** Avatar 32 + chevron 20 · padding 4 8 4 4 · raio cheio
- **Painel:** largura 280 · padding 8 · raio 16 · 8 abaixo do gatilho
- **Cabeçalho:** Avatar 40 · nome Body 14 Medium · e-mail Body 12
- **Item:** 40 · ícone 20 · raio 12, igual à lista do Dropdown
- **Divisória:** 1 · stroke/divider

## Tokens

- `surface-container`
- `surface-floating`
- `surface-glass-floating`
- `stroke-divider`
- `content-default`
- `content-secondary`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-option-list-count-padding-bottom)`. No Figma: coleção Component.

- `space/option-list/count/padding-bottom` · 4
- `space/option-list/count/padding-top` · 8
- `space/option-list/count/padding-x` · 12
- `space/option-list/gap` · 4
- `space/option-list/margin-top` · 8
- `space/option-list/option/gap` · 8
- `space/option-list/option/padding-x` · 12
- `space/option-list/option/padding-y` · 12
- `space/option-list/padding` · 8
- `space/user-menu/gap` · 8
- `space/user-menu/header/gap` · 12
- `space/user-menu/header/padding-bottom` · 12
- `space/user-menu/header/padding-top` · 12
- `space/user-menu/header/padding-x` · 12
- `space/user-menu/panel/gap` · 4
- `space/user-menu/panel/padding` · 8
- `space/user-menu/separator/padding-x` · 8
- `space/user-menu/separator/padding-y` · 4
- `space/user-menu/texts/gap` · 4
- `space/user-menu/trigger/gap` · 8
- `space/user-menu/trigger/padding-bottom` · 4
- `space/user-menu/trigger/padding-left` · 4
- `space/user-menu/trigger/padding-right` · 8
- `space/user-menu/trigger/padding-top` · 4
- `radius/option-list` · 16
- `radius/option-list/option` · 12
- `radius/user-menu/panel` · 16
- `radius/user-menu/trigger` · total (pílula)

## Diretrizes

- **Sair por último.** O Sair fica sozinho no fim, depois da divisória.
- **Tema no próprio menu.** O tema escuro usa o Toggle, sem fechar o menu.

## Nomes no código e no Figma

- **Componente:** `User Menu` no Figma = `.user-menu` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="user-menu"><button type="button" class="user-menu__trigger" aria-expanded="false" aria-label="Conta"><span class="avatar avatar--32">MS</span><span class="icon user-menu__chevron" aria-hidden="true"><svg>…</svg></span></button></div>
```
