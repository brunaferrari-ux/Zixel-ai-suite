# Top Navigation

As áreas do produto, no centro da barra superior.

## Propriedades

- **Active item:** Dashboards, Zal.ia, Insights.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Item:** 40 · padding 0 16
- **Contêiner:** padding 4 · gap 4

## Tokens

- `surface-container`
- `surface-inverse`
- `content-secondary`
- `ai-accent`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-top-navigation-gap)`. No Figma: coleção Component.

- `space/top-navigation/gap` · 4
- `space/top-navigation/item/gap` · 8
- `space/top-navigation/item/padding-x` · 16
- `space/top-navigation/padding` · 4
- `radius/top-navigation` · total (pílula)
- `radius/top-navigation/item` · total (pílula)

## Diretrizes

- **Símbolo da Zal.ia sempre rosa.** Inclusive no item ativo.

## Nomes no código e no Figma

- **Componente:** `Top Navigation` no Figma = `.top-navigation` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<nav class="top-navigation surface"><button type="button" class="top-navigation__item is-active">Dashboards</button><button type="button" class="top-navigation__item"><span class="icon icon--zalia" aria-hidden="true"><svg>…</svg></span>Zal.ia</button><button type="button" class="top-navigation__item">Relatórios</button><button type="button" class="top-navigation__item">Insights</button></nav>
```
