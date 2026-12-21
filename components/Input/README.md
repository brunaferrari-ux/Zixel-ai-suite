# Input

Campo de texto: texto, busca, e-mail, senha, valor em dinheiro ou várias linhas (Textarea). O rótulo vem ligado. O texto de ajuda e o ícone do tipo Texto vêm desligados.

## Propriedades

- **Type:** Text, Search, Email, Password, Currency, Textarea.
- **State:** Default, Hover, Focus, Error, Disabled.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.

## Especificações

- **Altura:** 44
- **Raio:** 12
- **Padding:** 12 12 12 16 · gap 8
- **Rótulo:** Body 12 Medium · 4 acima · recuo de 4
- **Texto:** Body 14 Regular
- **Ajuda:** Body 12 Regular · 4 abaixo · recuo de 4
- **Ícones:** 20 · Busca: lupa · E-mail: envelope · Senha: cadeado e olho
- **Currency:** Moeda à esquerda (padrão R$) · Body 14 Medium · content/secondary · gap 8
- **Value:** 0,00 alinhado à direita · Body 14 Regular · números tabulares
- **Textarea:** Altura mínima 104 · padding 12 16 · cresce até 240 e depois rola · contador Body 12 Regular à direita da ajuda

## Tokens

- `surface-container`
- `stroke-control`
- `surface-container-hover`
- `Effect/Glass`
- `content-secondary`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-field-container-gap)`. No Figma: coleção Component.

- `space/field/container/gap` · 8
- `space/field/container/multiline/padding-x` · 16
- `space/field/container/multiline/padding-y` · 12
- `space/field/container/padding-left` · 16
- `space/field/container/padding-right` · 12
- `space/field/container/padding-y` · 12
- `space/field/counter/padding-right` · 4
- `space/field/footer/gap` · 8
- `space/field/gap` · 4
- `space/field/helper-text/padding-left` · 4
- `space/field/label/padding-left` · 4
- `radius/field/container` · 12

## Diretrizes

- **Rótulo e ajuda opcionais.** Use o rótulo quando o campo pedir um dado. Sem rótulo visível, o campo continua com nome acessível (aria-label). O texto de ajuda vem desligado; ligue quando houver uma regra a explicar.
- **Ícone pelo tipo.** Busca, E-mail e Senha já vêm com o ícone do tipo. No tipo Texto, o ícone é opcional e vem desligado.
- **Senha.** O olho à direita mostra ou esconde a senha.
- **Várias linhas.** Use o tipo Textarea para descrições e observações. O contador (0/500) vem ligado e mostra o limite de caracteres.
- **Valor em dinheiro.** Use o tipo Currency: a moeda fica à esquerda (R$ por padrão; troque pelo símbolo de outra moeda quando precisar) e o valor, à direita, com duas casas decimais (0,00).
- **Erro explicado.** O erro diz o que corrigir, em texto, abaixo do campo, mesmo quando o texto de ajuda está desligado.

## Nomes no código e no Figma

- **Componente:** `Input` no Figma = `.input.field` no código (minúsculas, palavras separadas por hífen).
- **Camadas:** cada camada do Figma é uma classe `componente__camada` (Container → `.field__container`, Header → `.drawer__header`). Camadas de texto usam o papel: Label, Text, Value, Title, Description.
- **Propriedades:** o valor vira modificador (`Type=Primary` → `--primary`); o estado fica em `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`), com `dist/zixel-ai.css` carregado. Os textos e dados são seus; os ícones são Material Symbols Sharp em SVG.

```html
<div class="input field"><label class="field__label">Nome do relatório</label><div class="field__container"><span class="icon " aria-hidden="true"><svg>…</svg></span><input class="field__text" data-layer="Text"  type="text"  placeholder="Digite o nome do relatório" value=""  aria-label="Nome do relatório"></div><span class="field__helper-text">Aparece no menu de relatórios.</span></div>
```
