# Drawer

Conteúdo longo ou detalhes, à direita.

## Propriedades

- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Largura:** 400
- **Raio:** 16
- **Cabeçalho e rodapé:** Fixos
- **Fechar:** Botão de ícone terciário · 32

## Tokens

- `surface-container`
- `surface-floating`
- `stroke-container`
- `stroke-divider`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-drawer-body-gap)`. No Figma: coleção Component.

- `space/drawer/body/gap` · 16
- `space/drawer/body/padding-x` · 24
- `space/drawer/body/padding-y` · 16
- `space/drawer/footer/gap` · 8
- `space/drawer/footer/padding-x` · 24
- `space/drawer/footer/padding-y` · 16
- `space/drawer/header/gap` · 12
- `space/drawer/header/padding-bottom` · 12
- `space/drawer/header/padding-left` · 24
- `space/drawer/header/padding-right` · 20
- `space/drawer/header/padding-top` · 20
- `radius/drawer/panel` · 16

## Diretrizes

- **Só o corpo rola.** O cabeçalho e o rodapé ficam fixos.

## Nomes no código e no Figma

- **Componente:** `Drawer` no Figma = `.drawer` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="drawer overlay" style="padding:0;place-items:stretch"><div class="drawer__panel" role="dialog" aria-modal="true"><div class="drawer__header"><h4 class="drawer__title">Filtros</h4><button type="button" class="button button--tertiary icon-button" aria-label="Fechar" title="Fechar"><span class="icon " aria-hidden="true"><svg>…</svg></span></button></div><div class="drawer__body"><div class="dropdown field"  data-value="t"><span class="field__label">Loja</span><button type="button" class="field__container" aria-haspopup="listbox" aria-expanded="false"><span class="field__value">Todas as lojas</span><span class="icon field__chevron" aria-hidden="true"><svg>…</svg></span></button><div class="option-list" role="listbox"><button type="button" class="option-list__option" role="option" data-value="t" aria-selected="true">Todas as lojas<span class="icon option-list__check" aria-hidden="true"><svg>…</svg></span></button><button type="button" class="option-list__option" role="option" data-value="c" aria-selected="false">Loja Centro</button></div></div><div class="date-picker field"><span class="field__label">Período</span><button type="button" class="field__container" aria-haspopup="listbox" aria-expanded="false"><span class="icon " aria-hidden="true"><svg>…</svg></span><span class="field__value">19/05/2026 – 25/05/2026</span><span class="icon field__chevron" aria-hidden="true"><svg>…</svg></span></button><div class="option-list" role="listbox"><button type="button" class="option-list__option" role="option" data-value="today" data-text="26/05/2026" aria-selected="false">Hoje</button><button type="button" class="option-list__option" role="option" data-value="week" data-text="19/05/2026 – 25/05/2026" aria-selected="true">Última semana</button><button type="button" class="option-list__option" role="option" data-value="month" data-text="26/04/2026 – 25/05/2026" aria-selected="false">Último mês</button><button type="button" class="option-list__option" role="option" data-value="custom" data-text="Escolha as datas" aria-selected="false">Personalizado</button></div><div class="calendar" role="dialog" aria-label="Escolher período"><div class="calendar__month-header"><button type="button" class="calendar__previous-month icon-trigger icon-trigger--ghost" aria-label="Mês anterior"><span class="icon " aria-hidden="true"><svg>…</svg></span></button>Maio de 2026<button type="button" class="calendar__next-month icon-trigger icon-trigger--ghost" aria-label="Próximo mês"><span class="icon " aria-hidden="true"><svg>…</svg></span></button></div><div class="calendar__day-grid"><span class="calendar__weekday">D</span><span class="calendar__weekday">S</span><span class="calendar__weekday">T</span><span class="calendar__weekday">Q</span><span class="calendar__weekday">Q</span><span class="calendar__weekday">S</span><span class="calendar__weekday">S</span><button type="button" class="calendar__day calendar__day--outside  ">26</button><button type="button" class="calendar__day calendar__day--outside  ">27</button><button type="button" class="calendar__day calendar__day--outside  ">28</button><button type="button" class="calendar__day calendar__day--outside  ">29</button><button type="button" class="calendar__day calendar__day--outside  ">30</button><button type="button" class="calendar__day   ">1</button><button type="button" class="calendar__day   ">2</button><button type="button" class="calendar__day   ">3</button><button type="button" class="calendar__day   ">4</button><button type="button" class="calendar__day   ">5</button><button type="button" class="calendar__day   ">6</button><button type="button" class="calendar__day   ">7</button><button type="button" class="calendar__day   ">8</button><button type="button" class="calendar__day   ">9</button><button type="button" class="calendar__day   ">10</button><button type="button" class="calendar__day   ">11</button><button type="button" class="calendar__day   ">12</button><button type="button" class="calendar__day   ">13</button><button type="button" class="calendar__day   ">14</button><button type="button" class="calendar__day   ">15</button><button type="button" class="calendar__day   ">16</button><button type="button" class="calendar__day   ">17</button><button type="button" class="calendar__day  calendar__day--selected ">18</button><button type="button" class="calendar__day  calendar__day--in-range ">19</button><button type="button" class="calendar__day  calendar__day--in-range ">20</button><button type="button" class="calendar__day  calendar__day--in-range ">21</button><button type="button" class="calendar__day  calendar__day--in-range ">22</button><button type="button" class="calendar__day  calendar__day--in-range ">23</button><button type="button" class="calendar__day  calendar__day--selected ">24</button><button type="button" class="calendar__day   ">25</button><button type="button" class="calendar__day   calendar__day--today">26</button><button type="button" class="calendar__day   ">27</button><button type="button" class="calendar__day   ">28</button><button type="button" class="calendar__day   ">29</button><button type="button" class="calendar__day   ">30</button></div></div></div><label class="toggle"><input type="checkbox" role="switch"   ><span class="toggle__track"></span><span class="toggle__label" data-vis="Label">Só itens com ruptura</span></label></div><div class="drawer__footer"><button type="button" class="button button--secondary">Limpar</button><button type="button" class="button button--primary">Aplicar</button></div></div></div>
```
