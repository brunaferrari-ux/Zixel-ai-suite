# Date Picker

Escolha de um período: Hoje, Última semana, Último mês ou Personalizado. O Personalizado abre o calendário.

## Propriedades

- **State:** Default, Hover, Focus, Open options, Open calendar, Disabled.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Campo:** 44 · raio 12 · padding 12 12 12 16 · gap 8 · largura mínima 256
- **Rótulo (opcional):** Body 12 Medium · 4 acima · recuo de 4
- **Ícones:** Calendário 18 · seta 20
- **Lista de opções:** Item 40 · raio 12
- **Calendário:** 296 · raio 24
- **Dia:** 34

## Tokens

- `surface-container`
- `stroke-control`
- `surface-floating`
- `stroke-container`
- `surface-selected`
- `surface-inverse`
- `surface-brand-subtle`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-calendar-day-grid-gap)`. No Figma: coleção Component.

- `space/calendar/day-grid/gap` · 4
- `space/calendar/footer/gap` · 8
- `space/calendar/footer/margin-top` · 12
- `space/calendar/gap` · 8
- `space/calendar/margin-top` · 8
- `space/calendar/padding` · 16
- `space/calendar/weekday/padding-y` · 4
- `space/date-chip/gap` · 8
- `space/date-chip/padding-left` · 16
- `space/date-chip/padding-right` · 12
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
- `radius/calendar` · 24
- `radius/calendar/day` · total (pílula)
- `radius/date-chip` · total (pílula)
- `radius/field/container` · 12
- `radius/icon-trigger` · total (pílula)
- `radius/option-list` · 16
- `radius/option-list/option` · 12

## Diretrizes

- **Quatro opções.** Hoje, Última semana, Último mês e Personalizado.
- **Nunca vazio.** O campo nunca fica vazio nem com 00/00/00: ele sempre começa com um período. O padrão é Última semana; a tela pode começar com outro (Hoje, Último mês ou um período já definido).
- **A opção do período fica marcada.** A opção que corresponde ao período mostrado aparece marcada na lista (`aria-selected="true"`, com o estilo de selecionado).
- **Personalizado abre o calendário.** A pessoa clica na data inicial e na final. Depois das duas, o campo mostra o período (dd/mm/aaaa – dd/mm/aaaa), Personalizado fica marcado ao reabrir a lista e o calendário reabre mostrando esse período.
- **Sair sem terminar não muda nada.** Se a pessoa abrir o calendário e sair sem escolher as duas datas, o período anterior continua, e a opção marcada também.
- **Períodos prontos.** Última semana são os 7 dias até ontem; Último mês, os 30 dias até ontem. Hoje é só o dia de hoje.
- **Cabe o período inteiro.** O campo tem largura mínima de 256, que comporta "00/00/0000 – 00/00/0000" com os ícones, sem cortar o texto.
- **Formato.** dd/mm/aaaa, com o período separado por travessão.

## Nomes no código e no Figma

- **Componente:** `Date Picker` no Figma = `.date-picker.field` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="date-picker field"><span class="field__label">Período</span><button type="button" class="field__container" aria-haspopup="listbox" aria-expanded="false"><span class="icon " aria-hidden="true"><svg>…</svg></span><span class="field__value">19/05/2026 – 25/05/2026</span><span class="icon field__chevron" aria-hidden="true"><svg>…</svg></span></button><div class="option-list" role="listbox"><button type="button" class="option-list__option" role="option" data-value="today" data-text="26/05/2026" aria-selected="false">Hoje</button><button type="button" class="option-list__option" role="option" data-value="week" data-text="19/05/2026 – 25/05/2026" aria-selected="true">Última semana</button><button type="button" class="option-list__option" role="option" data-value="month" data-text="26/04/2026 – 25/05/2026" aria-selected="false">Último mês</button><button type="button" class="option-list__option" role="option" data-value="custom" data-text="" aria-selected="false">Personalizado</button></div><div class="calendar" role="dialog" aria-label="Escolher período"><div class="calendar__month-header"><button type="button" class="calendar__previous-month icon-trigger icon-trigger--ghost" aria-label="Mês anterior"><span class="icon " aria-hidden="true"><svg>…</svg></span></button>Maio de 2026<button type="button" class="calendar__next-month icon-trigger icon-trigger--ghost" aria-label="Próximo mês"><span class="icon " aria-hidden="true"><svg>…</svg></span></button></div><div class="calendar__day-grid"><span class="calendar__weekday">D</span><span class="calendar__weekday">S</span><span class="calendar__weekday">T</span><span class="calendar__weekday">Q</span><span class="calendar__weekday">Q</span><span class="calendar__weekday">S</span><span class="calendar__weekday">S</span><button type="button" class="calendar__day calendar__day--outside  ">26</button><button type="button" class="calendar__day calendar__day--outside  ">27</button><button type="button" class="calendar__day calendar__day--outside  ">28</button><button type="button" class="calendar__day calendar__day--outside  ">29</button><button type="button" class="calendar__day calendar__day--outside  ">30</button><button type="button" class="calendar__day   ">1</button><button type="button" class="calendar__day   ">2</button><button type="button" class="calendar__day   ">3</button><button type="button" class="calendar__day   ">4</button><button type="button" class="calendar__day   ">5</button><button type="button" class="calendar__day   ">6</button><button type="button" class="calendar__day   ">7</button><button type="button" class="calendar__day   ">8</button><button type="button" class="calendar__day   ">9</button><button type="button" class="calendar__day   ">10</button><button type="button" class="calendar__day   ">11</button><button type="button" class="calendar__day   ">12</button><button type="button" class="calendar__day   ">13</button><button type="button" class="calendar__day   ">14</button><button type="button" class="calendar__day   ">15</button><button type="button" class="calendar__day   ">16</button><button type="button" class="calendar__day   ">17</button><button type="button" class="calendar__day   ">18</button><button type="button" class="calendar__day   ">19</button><button type="button" class="calendar__day   ">20</button><button type="button" class="calendar__day   ">21</button><button type="button" class="calendar__day   ">22</button><button type="button" class="calendar__day   ">23</button><button type="button" class="calendar__day   ">24</button><button type="button" class="calendar__day   ">25</button><button type="button" class="calendar__day   calendar__day--today">26</button><button type="button" class="calendar__day   ">27</button><button type="button" class="calendar__day   ">28</button><button type="button" class="calendar__day   ">29</button><button type="button" class="calendar__day   ">30</button></div></div></div>
```
