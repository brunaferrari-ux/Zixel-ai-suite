# Badge

Contador ou ponto para chamar atenção, como nas notificações ou ao lado de uma aba. Não usa vermelho: o vermelho fica só para erro real.

## Propriedades

- **Type:** Count, Dot.
- **Tone:** Strong, Subtle. **Novo (aguarda validação da UX):** Success e Warning, só no Dot, para status (`.badge--dot.badge--success`, `.badge--dot.badge--warning`).

## Especificações

- **Altura:** 20 · Dot 8
- **Largura mínima:** 20
- **Padding:** 0 8
- **Texto:** Body 12 Medium · números tabulares
- **Strong:** surface/inverse com content/inverse
- **Subtle:** surface/brand-subtle, a cor suave do produto
- **No Icon Button:** Count na borda do círculo de 44, 6 para fora · Dot de 8 dentro, com 2 de contorno da cor do botão · no terciário, só Dot

## Tokens

- `surface-inverse`
- `content-inverse`
- `surface-brand-subtle`
- `content-default`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-badge-padding-x)`. No Figma: coleção Component.

- `space/badge/padding-x` · 8
- `radius/badge` · total (pílula)

## Diretrizes

- **Acima de 99, 99+.** O número nunca passa de três caracteres.
- **Dot de status com legenda.** O Dot Success (verde, ativo) e o Dot Warning (amarelo, inativo) marcam o status de um item, como um produto numa aba. Sempre com uma legenda na tela ("Legenda: ● Ativo ● Inativo"), porque a cor sozinha não explica. Cada Dot tem `aria-label` com o status. Item que nunca foi adicionado não aparece.
- **Strong chama, Subtle informa.** Strong para o que pede atenção (notificações). Subtle para contagens dentro de abas e filtros.

## Nomes no código e no Figma

- **Componente:** `Badge` no Figma = `.badge` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<span class="badge badge--strong">12</span>
```
