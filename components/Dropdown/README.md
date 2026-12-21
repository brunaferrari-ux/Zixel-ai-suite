# Dropdown

Escolha de uma ou de várias opções numa lista. Clique para abrir. O Searchable é para listas longas: a pessoa digita e a lista filtra.

## Propriedades

- **Type:** Single selection, Multiple selection, Searchable.
- **State:** Default, Hover, Open, Focus, Disabled.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Altura:** 44
- **Raio:** 12 · lista 16
- **Padding do campo:** 12 12 12 16 · gap 8
- **Rótulo (opcional):** Body 12 Medium · 4 acima · recuo de 4
- **Item da lista:** 44 · raio 12
- **Checkbox (seleção múltipla):** 20 · gap 8
- **Distância da lista:** 8
- **Contagem (Searchable, opcional):** Body 12 Medium · content/secondary · à direita · padding 8 12 4
- **Trecho encontrado (Searchable):** Body 14 Medium · content/default

## Tokens

- `surface-container`
- `stroke-control`
- `surface-floating`
- `stroke-container`
- `surface-selected`
- `surface-container-hover`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-field-container-gap)`. No Figma: coleção Component.

- `space/field/container/gap` · 8
- `space/field/container/padding-left` · 16
- `space/field/container/padding-right` · 12
- `space/field/container/padding-y` · 12
- `space/field/counter/padding-right` · 4
- `space/field/footer/gap` · 8
- `space/field/gap` · 4
- `space/field/helper-text/padding-left` · 4
- `space/field/label/padding-left` · 4
- `space/option-list/count/padding-bottom` · 4
- `space/option-list/count/padding-top` · 8
- `space/option-list/count/padding-x` · 12
- `space/option-list/gap` · 4
- `space/option-list/margin-top` · 8
- `space/option-list/option/gap` · 8
- `space/option-list/option/padding-x` · 12
- `space/option-list/option/padding-y` · 12
- `space/option-list/padding` · 8
- `radius/field/container` · 12
- `radius/option-list` · 16
- `radius/option-list/option` · 12

## Diretrizes

- **Rótulo opcional.** Use o rótulo quando o campo sozinho não deixar claro o que se escolhe. Sem rótulo visível, o campo continua com nome acessível (aria-label).
- **Para escolher entre opções.** Prefira o dropdown a segmented, radio ou checkbox em filtros.
- **Seleção múltipla com checkbox.** Quando a pessoa pode escolher várias opções, cada opção tem um checkbox e a lista fica aberta até ela clicar fora. O campo resume a escolha: o nome da opção, "2 lojas selecionadas" ou "Todas as lojas".
- **Opção atual marcada.** A opção escolhida fica destacada como o item ativo do menu.
- **Searchable a partir de 10 opções.** Com muitas opções, use o Searchable. A contagem ("3 de 48 lojas") é opcional: a propriedade Show count.

## Nomes no código e no Figma

- **Componente:** `Dropdown` no Figma = `.dropdown.field` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="dropdown field"  data-value="todas"><span class="field__label">Loja</span><button type="button" class="field__container" aria-haspopup="listbox" aria-expanded="false"><span class="icon " aria-hidden="true"><svg>…</svg></span><span class="field__value">Todas as lojas</span><span class="icon field__chevron" aria-hidden="true"><svg>…</svg></span></button><div class="option-list" role="listbox"><button type="button" class="option-list__option" role="option" data-value="todas" aria-selected="true"><span class="icon " aria-hidden="true"><svg>…</svg></span>Todas as lojas<span class="icon option-list__check" aria-hidden="true"><svg>…</svg></span></button><button type="button" class="option-list__option" role="option" data-value="centro" aria-selected="false">Loja Centro</button><button type="button" class="option-list__option" role="option" data-value="norte" aria-selected="false">Loja Jardim Norte</button><button type="button" class="option-list__option" role="option" data-value="batel" aria-selected="false">Loja Batel</button></div></div>
```
