# Source Chip

Mostra, abaixo da resposta da Zal.ia, de qual tabela veio o dado. Ao clicar, abre o Source Card.

## Propriedades

- **State:** Default, Hover, Focus, Active.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Altura:** 28
- **Padding:** 0 12 0 8 · gap 8
- **Ícone:** 16
- **Texto:** Body 12 Medium
- **Active:** fundo surface/inverse, enquanto o Source Card está aberto

## Tokens

- `surface-base`
- `stroke-neutral`
- `surface-inverse`
- `content-default`
- `content-secondary`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-source-chip-gap)`. No Figma: coleção Component.

- `space/source-chip/gap` · 8
- `space/source-chip/padding-left` · 8
- `space/source-chip/padding-right` · 12
- `radius/source-chip` · total (pílula)

## Diretrizes

- **Entre a resposta e as ações.** Os chips ficam abaixo da resposta, depois do rótulo Fontes, e antes de copiar e avaliar.

## Nomes no código e no Figma

- **Componente:** `Source Chip` no Figma = `.source-chip` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<button type="button" class="source-chip"><span class="icon " aria-hidden="true"><svg>…</svg></span><span class="source-chip__label">Vendas por loja</span></button>
```
