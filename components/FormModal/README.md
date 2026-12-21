# Form Modal

Formulários que precisam de resposta agora, sem sair da tela.

## Propriedades

- **Size:** Médio · 560.
- **Size:** Medium (560). Também valem Pequeno (440) e Grande (800).
- **Sem variante Glass:** o modal tem sempre fundo sólido, `surface-base` (branco no claro), em todos os estilos, inclusive no Futuristic.

## Especificações

- **Largura:** 560
- **Raio:** 16
- **Entre campos:** 16
- **Fechar:** Icon Button Tertiary 32 · ícone 20 · `content-default` · preso ao canto: o desenho do X fica a 20 do topo e 20 da direita
- **Cabeçalho:** padding 20 48 0 24 (os 48 à direita reservam o espaço do X)

## Tokens

- `surface-overlay`
- `surface-floating`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-dialog-body-gap)`. No Figma: coleção Component.

- `space/dialog/body/gap` · 16
- `space/dialog/body/padding-bottom` · 8
- `space/dialog/body/padding-top` · 12
- `space/dialog/body/padding-x` · 24
- `space/dialog/footer/gap` · 8
- `space/dialog/footer/padding-bottom` · 24
- `space/dialog/footer/padding-top` · 16
- `space/dialog/footer/padding-x` · 24
- `space/dialog/header/gap` · 12
- `space/dialog/header/padding-left` · 24
- `space/dialog/header/padding-right` · 48
- `space/dialog/header/padding-top` · 20
- `space/overlay/padding` · 32
- `radius/dialog` · 16
- `radius/icon-button` · total (pílula)
- `radius/overlay` · 16

## Diretrizes

- **Fechar no canto.** O X fica preso ao canto do modal, a 20 do topo e 20 da direita, e não à linha do título. Assim ele não muda de lugar com títulos longos ou de duas linhas, e o título nunca passa por baixo dele.
- **Sempre fundo sólido.** Modal nunca usa vidro: o fundo é `surface-base` (branco no claro) e os campos dentro dele seguem o visual Default, para tudo ficar legível.
- **Tamanho máximo.** Até 90% da largura e 85% da altura da tela. Se passar disso, só o corpo rola; o título e os botões ficam fixos. Se precisar de mais, use o Drawer ou uma página.

## Nomes no código e no Figma

- **Componente:** `Form Modal` no Figma = `.form-modal` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="form-modal overlay"><div class="dialog dialog--medium" role="dialog" aria-modal="true"><div class="dialog__header"><h4 class="dialog__title">Novo dashboard</h4><button type="button" class="button button--tertiary icon-button" aria-label="Fechar" title="Fechar"><span class="icon " aria-hidden="true"><svg>…</svg></span></button></div><div class="dialog__body"><div class="input field"><label class="field__label">Nome</label><div class="field__container"><input class="field__text" data-layer="Text"  type="text"  placeholder="Ex.: Campanha de dezembro" value=""  aria-label="Nome"></div></div><div class="dropdown field"  data-value="v"><span class="field__label">Começar a partir de</span><button type="button" class="field__container" aria-haspopup="listbox" aria-expanded="false"><span class="field__value">Dashboard vazio</span><span class="icon field__chevron" aria-hidden="true"><svg>…</svg></span></button><div class="option-list" role="listbox"><button type="button" class="option-list__option" role="option" data-value="v" aria-selected="true">Dashboard vazio<span class="icon option-list__check" aria-hidden="true"><svg>…</svg></span></button><button type="button" class="option-list__option" role="option" data-value="g" aria-selected="false">Visão geral</button></div></div><label class="checkbox"><input type="checkbox"  ><span class="checkbox__box"><span class="icon " aria-hidden="true"><svg>…</svg></span></span>Compartilhar com a minha equipe</label></div><div class="dialog__footer"><button type="button" class="button button--secondary">Cancelar</button><button type="button" class="button button--primary">Criar dashboard</button></div></div></div>
```
