# KPI Card

Cartão de indicador, como no Figma (KPI Card): rótulo e ações do módulo no topo, valor e a variação com a comparação.

## Propriedades

- **Trend:** Positive, Negative.
- **State:** Default, Hover.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Largura:** 300 (no Figma)
- **Padding:** 24
- **Gap:** 12
- **Raio:** 24
- **Rótulo:** Body 14 Regular · content/default
- **Ações do módulo:** 24 · ícone 16 · gap 4 · separador 1 × 16
- **Valor:** Display 32 Medium
- **Variação:** 24 · padding 4 8 · ícone 16 · Body 12 Medium
- **Comparação:** 10 Regular · content/secondary · gap 8
- **Hover (vidro):** surface/glass-hover (branco 50%) · brilho branco 80%, desfoque 32, y 8 (Effect/Glow)
- **Hover (Default):** surface/card-hover (branco 80%) · Effect/Shadow

## Tokens

- `content-default`
- `content-feedback-error`
- `content-feedback-success`
- `surface-feedback-error`
- `surface-feedback-success`
- `surface-glass`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-card-actions-action-padding)`. No Figma: coleção Component.

- `space/card-actions/action/padding` · 4
- `space/card-actions/gap` · 4
- `space/kpi-card/gap` · 12
- `space/kpi-card/header/gap` · 8
- `space/kpi-card/padding` · 24
- `space/kpi-card/variation/gap` · 8
- `radius/card-actions/action` · total (pílula)
- `radius/kpi-card` · 24

## Diretrizes

- **Cor só no status.** O valor fica na cor do texto; a variação usa verde ou vermelho.
- **Sempre com a comparação.** A variação vem com o período comparado ("vs. período anterior").

## Nomes no código e no Figma

- **Componente:** `KPI Card` no Figma = `.kpi-card` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="kpi-card surface"><div class="kpi-card__header"><span class="kpi-card__label">Faturamento</span><span class="card-actions"><button type="button" class="card-actions__action" aria-label="Configurar"><span class="icon " aria-hidden="true"><svg>…</svg></span></button><button type="button" class="card-actions__action" aria-label="Ver SQL de origem"><span class="icon " aria-hidden="true"><svg>…</svg></span></button><i class="card-actions__divider"></i><button type="button" class="card-actions__action" aria-label="Arrastar"><span class="icon " aria-hidden="true"><svg>…</svg></span></button></span></div><span class="kpi-card__value">R$ 2,48 mi</span><div class="kpi-card__variation"><span class="status-tag status-tag--success"><span class="icon " aria-hidden="true"><svg>…</svg></span>+8,2%</span><span class="kpi-card__comparison">vs. período anterior</span></div></div>
```
