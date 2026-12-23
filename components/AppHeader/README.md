# App Header

A barra superior padrão de todos os produtos: logo à esquerda, Top Navigation no centro (só com 2 a 5 áreas) e, à direita, sempre nesta ordem: loja, estilo, modo e usuário.

## Propriedades

- **Product:** Vyzio, Taxz, Geniuz, Zal.ia, B.it, Zetti.
- **Variant:** Default e Glass. A tela escolhe: Glass no estilo Futuristic, Default no Modern e no Clean.
- **Navigation:** Top Navigation (até 5 áreas) ou None (6 áreas ou mais; as áreas vão para o Side Menu).
- **Show store:** liga e desliga o seletor de loja.
- **Show theme buttons:** liga e desliga os botões de estilo e de modo.

## Especificações

- **Altura:** 48 (a altura da Top Navigation), itens centralizados na vertical
- **Grade:** três colunas `1fr auto 1fr`, gap 16; a Top Navigation fica sempre no centro da tela
- **Logo:** as letras do nome do produto têm sempre 17 px. Por isso a altura da imagem muda por produto: Vyzio e B.it 28 · Taxz 38 · Zal.ia 26 · Geniuz e Zetti 23. A largura acompanha o nome.
- **Direita:** loja · estilo · modo · usuário, gap 8
- **Loja:** Dropdown em pílula, 44 de altura, ícone storefront, padding 0 16
- **Tema:** Icon Button Secondary (Glass no Futuristic), 44
- **Usuário:** User Menu (Avatar 32 + chevron), sempre o último item
- **Largura:** Fill até `size-page-max`, centralizado (`max-width` + `margin-inline: auto`): 1440 sem Side Menu; 1772 com Side Menu ou Chat History (300 + 32 + 1440), alinhado ao corpo da página. Em telas menores, fica entre as margens de 48 (`space-page-margin-x`); 24 no topo. Mínimo de 1160 com Top Navigation. O tema troca o valor sozinho quando a tela tem Side Menu.

## Tokens

- `surface-container`
- `stroke-control`
- `content-default`
- `space-page-margin-x`
- `space-page-margin-top`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-app-header-actions-gap)`. No Figma: coleção Component.

- `space/app-header/actions/gap` · 8
- `space/app-header/gap` · 16
- `space/app-header/store/padding-left` · 16
- `space/app-header/store/padding-right` · 16
- `space/app-header/theme/gap` · 8
- `radius/app-header/store` · total (pílula)

## Diretrizes

- **Mesma barra em todos os produtos.** Os itens nunca trocam de lugar. O que não existe some sem deixar espaço.
- **Logo pela altura das letras.** Não use a mesma altura de imagem para todas as logos: o que fica igual é a altura das letras do nome. As imagens estão em `assets/Logos/` (`<produto>-light.png` e `<produto>-dark.png`).
- **Loja só com contexto de loja.** Se o produto não trabalha por loja, use sem o seletor.
- **Tema na barra ou nas configurações.** O produto escolhe uma das duas formas e usa a mesma em todas as telas. Sem os botões, o tema fica no User Menu (Tema escuro) e em Configurações.
- **Navegação pela quantidade de áreas.** Até 5 áreas: Top Navigation no centro. 6 ou mais: sem Top Navigation; as áreas vão para o Side Menu.
- **Sem fundo próprio.** Os itens ficam direto sobre o plano de fundo da página.
- **Fixo no topo, com fade.** Ao rolar, o header fica parado e só o corpo da página rola, por baixo dele. O espaço de 32 entre o header e o corpo (`space-layout-gap`) vira uma faixa de fade (máscara no corpo, de transparente a opaco), para o conteúdo sumir aos poucos antes de encostar no header. Não use fundo nem sombra no header para isso.
- **Login e telas de acesso não têm App Header.** Os botões de estilo e de modo ficam no canto de cima à direita, no mesmo lugar.

## Nomes no código e no Figma

- **Componente:** `App Header` no Figma = `.app-header` no código.
- **Camadas:** Brand → `.app-header__logo`, Top Navigation → `.app-header__center` com `.top-navigation`, Actions → `.app-header__actions`, Store → `.app-header__store`, Theme buttons → `.app-header__theme`, User Menu → `.user-menu`.
- **Tokens:** a variável CSS tem o nome do token, com hífen no lugar da barra (`surface/container` → `var(--surface-container)`).

## O que você fornece

Marcação HTML dentro de um contêiner `.theme` com `data-style`, `data-mode` e `data-product`, com `dist/zixel-ai.css` carregado. Coloque as duas imagens da logo do produto (clara e escura) com `data-p` igual ao `data-product`: o CSS mostra a certa em cada modo e aplica a altura do produto.

```html
<header class="app-header">
  <a class="app-header__logo" href="#" aria-label="Vyzio, página inicial">
    <img class="lg-light" data-p="vyzio" src="assets/Logos/vyzio-light.png" alt="Vyzio by Zetti">
    <img class="lg-dark" data-p="vyzio" src="assets/Logos/vyzio-dark.png" alt="" aria-hidden="true">
  </a>
  <div class="app-header__center"><nav class="top-navigation surface" aria-label="Principal">…</nav></div>
  <div class="app-header__actions">
    <div class="dropdown field app-header__store"><button type="button" class="field__container" aria-label="Loja: Drogaria Teste">…<span class="field__value">Drogaria Teste</span>…</button></div>
    <div class="app-header__theme">
      <button type="button" class="button button--glass icon-button" aria-label="Mudar estilo">…</button>
      <button type="button" class="button button--glass icon-button" aria-label="Usar modo escuro">…</button>
    </div>
    <div class="user-menu"><button type="button" class="user-menu__trigger" aria-label="Conta">…</button></div>
  </div>
</header>
```
