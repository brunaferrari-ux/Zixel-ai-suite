O design system dos produtos de inteligência artificial da Zetti: uma base única para Vyzio, Taxz, Geniuz, Zal.ia e B.it, em três estilos (Futuristic, Modern e Clean), com modo claro e escuro. Ele estende o Zixel UI: usa os mesmos primitivos e os mesmos papéis de texto, ícone, borda e feedback, e acrescenta vidro, os planos de fundo de cada estilo (a imagem de nuvens do produto e o degradê suave), os estilos e os componentes da suíte. Os produtos de ERP continuam no Zixel UI.

## Como montar uma tela

1. **Escolha o estilo da tela, não do componente.** Futuristic para telas de destaque (painéis, área da Zal.ia); Modern para o uso geral com a cara do produto; Clean para telas densas de trabalho (tabelas, cadastros). Um estilo por tela.
2. **Use a variante que o estilo pede.** Futuristic → variante Glass (`surface-glass` + `effect-style-glass`). Modern e Clean → variante Default (`surface-container` + traço `stroke-control`/`stroke-container`; `effect-style-shadow` só em cartões, menus, listas de opções, tooltip e modal, nunca em controles). Nunca misture as duas na mesma tela.
3. **Pinte o fundo com `background-page`.** No Futuristic, coloque por cima a imagem de nuvens do produto (`background-image`: a 80% sobre o branco no claro, inteira sobre o fundo escuro do produto no escuro); no Modern, `background-page` já é o degradê suave de `surface-brand-subtle` até o branco (ou o cinza escuro), sem degrau; no Clean, deixe liso.
4. **Defina tema e produto no contêiner da tela.** No código: `<div class="theme" data-style="futuristic" data-mode="light" data-product="vyzio">` (`data-style`: `futuristic`, `modern`, `clean`; `data-mode`: `light`, `dark`; produtos: `zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`). No Figma: aplique os modos das coleções Style, Semantic e Brand no frame da tela, nunca no componente. Os nomes dos atributos e dos valores são os mesmos dos modos do Figma.

Os temas deste sistema (`futuristic-light` … `clean-dark`) são as seis combinações de `data-style` e `data-mode`. As cores semânticas aqui estão resolvidas com o Vyzio; para outro produto, troque pelos tokens `<produto>-*` (`taxz-primary`, `geniuz-support-subtle`…). A Zetti (padrão) não tem cor própria: no lugar da cor do produto entram os neutros.

## Conteúdo e tom

- Escreva em português do Brasil, com frases curtas e diretas, na segunda pessoa implícita ("Escolha a loja", não "Por favor, selecione").
- Só a primeira letra maiúscula em rótulos, títulos e botões: "Salvar filtro", "Faturamento por dia".
- Botões começam com verbo e têm até três palavras: "Aplicar", "Baixar relatório", "Novo chat".
- A Zal.ia fala em frases completas e cita o dado: "Duas lojas ficaram abaixo da meta em outubro. A Loja Lago Azul teve o maior desvio."
- Números no formato brasileiro: `R$ 2,48 mi`, `+8,2%`, `25/05/2026`.
- Sem emoji na interface.

## Fundamentos visuais

### Marca acima dos produtos
A base é neutra e é da Zetti: preto, branco e cinzas, os mesmos componentes e o mesmo comportamento em todos os produtos. A cor do produto é acento e só aparece em tags (`surface-brand-subtle` + `content-brand`), gráficos (`chart-*`), links (`content-link`), seleção de células (`surface-cell-selected`, `stroke-cell-selected`) e planos de fundo. Em nenhum outro lugar.

### Cor
- Texto: `content-default` sobre `background-page`, `surface-container` e `surface-base`; apoio em `content-secondary`; desativado em `content-disabled`.
- Ação principal: `surface-inverse` com `content-inverse` (preto no claro, branco no escuro). Um principal por grupo de botões.
- Hover: `surface-container-hover` (Default), `surface-glass-hover` (Glass), `surface-card-hover` só no cartão de KPI.
- Seleção de item (menu, opção de lista): `surface-selected`, neutro em todos os produtos.
- Listas flutuantes e calendário: `surface-floating` (Default) ou o mesmo vidro de tudo no Glass (`surface-glass-floating` tem o valor de `surface-glass`). Véu de modal: `surface-overlay`.
- Feedback: `content-feedback-*` sobre `surface-feedback-*` (success, error, info, warning). Vermelho só para erro real. No claro, success, error e warning ficam abaixo de 4,5:1 sobre o próprio fundo: use-os em texto de 14 px Medium ou maior e sempre com ícone.
- Zal.ia: `ai-accent`, igual em todos os produtos; o balão usa `surface-ai-bubble`, `stroke-ai-bubble` e `effect-style-ai`.
- Traçados: `stroke-divider` entre itens; `stroke-control` e `stroke-container` na variante Default (o mesmo cinza no Modern e no Clean); `stroke-strong` em checkbox e radio; `stroke-glass*` no vidro.

### Tipografia
Neue Montreal em quatro pesos (Light 300, Regular 400, Medium 500, Bold 700), arquivos em `fonts/`. Use os estilos como os componentes usam: valor do KPI em `display-32-medium`; título de página em `display-26-medium`; título de diálogo e modal em `heading-22-medium`; título de cartão em `heading-18-medium`; rótulo de botão, cabeçalho e links da tabela em `body-14-medium`; texto de campos, células e balões em `body-14-regular`; rótulos de campo, tags e contadores em `body-12-medium`; ajuda e legendas em `body-12-regular`. Sobre vidro, nunca abaixo de `body-12-regular` e nunca Light.

### Espaço e layout
**Todo gap, padding e margem usa token. Nunca um valor solto em px.** Escolha nesta ordem:
1. **Montando um componente do DS:** o token do componente, como `space-button-padding-x` ou `space-toast-content-padding-y`. A lista de cada componente está no README dele, em "Tokens de espaço e raio".
2. **Arrumando componentes numa tela:** o token de layout. Página: `space-page-margin-x` e `space-page-margin-top`; entre menu e conteúdo, `space-layout-gap`; entre seções, `space-section-gap`; grades, `space-grid-gap`; cartões, `space-card-padding` e `space-card-gap`; painéis, `space-panel-padding`; título da página e ações, `space-page-header-gap`; título e subtítulo, `space-page-header-texts-gap`; botões lado a lado, `space-actions-gap`; filtros numa barra, `space-toolbar-gap`; barra de filtros e conteúdo, `space-toolbar-content-gap`; campos de formulário, `space-form-field-gap`; itens relacionados, `space-stack-related`; rótulo, campo e ajuda, `space-stack-tight`.
3. **Nenhum dos dois serve:** o primitivo `dimension-*` (de `dimension-none` a `dimension-128`), avisando o que faltou para virar um token.

Tudo no grid de 4 **no que se vê**: distâncias até o texto, o desenho do ícone e a borda. A área de clique de um botão de ícone pode gerar números derivados, como o 6 de (32 − 20) ÷ 2 em `space-icon-button-tertiary-padding`. Esses ficam documentados e não são arredondados. Conteúdo até `size-content-max`, centralizado. O App Header e o corpo da página vão até `size-page-max`, também centralizados: 1440 sem Side Menu e 1772 com Side Menu ou Chat History (300 + 32 + 1440), para o logo alinhar com o menu. Campos com altura `size-control`.

### Forma
Todo raio usa token. Use o do componente (`radius-card`, `radius-button`, `radius-toast`…); o primitivo só quando nenhum servir. Primitivos: `radius-0`, `radius-2` (marcas de gráfico), `radius-4`, `radius-6` (Checkbox e barras de texto do Skeleton), `radius-8`, `radius-12`, `radius-16`, `radius-24` e `radius-full`. Na prática: 24 em cartões, menu lateral (Side Menu), painéis, balões e KPI; 16 em modais, Drawer, menus e listas de opções (Dropdown, User Menu) e alertas temporários; 12 em campos, itens de menu e somatória; total em botões, botões de ícone, abas, chips e campo de pergunta da Zal.ia; cabeçalho de tabela sem raio. O pixel é a origem da marca; as curvas trazem a modernização.

### Efeitos
- `effect-style-shadow` (Effect/Shadow): cartões, menus, listas de opções, tooltip e modal da variante Default. **Controles não têm sombra** no Modern e no Clean (campo, dropdown, seletor de data, contador, Ask Field, gatilho do menu do usuário e do Icon Dropdown): só o traço cinza.
- `effect-style-glass` com desfoque `effect-glass-blur` (Effect/Glass): o vidro universal. Tudo que é vidro usa o mesmo efeito: fundo `surface-glass`, traço de 1 px por dentro em `stroke-glass`, efeito Glass (no Figma: frost 4, luz 80% a -45°, refração 80%, profundidade 20, dispersão 50%; no código: desfoque de 6 px e borda que reflete a luz) e sombra `effect-glass-shadow`. Só os estados mudam (hover, foco, erro, ativo).
- `effect-style-glow` (Effect/Glow): hover do KPI de vidro.
- `effect-style-ai` com desfoque `effect-ai-blur` (Effect/Ai): balão da Zal.ia, igual em todos os estilos.
As cores das sombras mudam sozinhas no escuro (`effect-shadow`, `effect-glass-shadow`, `effect-glow`).

### Planos de fundo
Cada estilo tem o seu, sempre no tom do produto:
- **Futuristic:** a imagem de nuvens desfocadas do produto (`background-image`), a mesma do primeiro protótipo do Vyzio, uma para o claro e outra para o escuro. No claro, fica a 80% sobre o branco; no escuro, sobre o fundo escuro do produto. Cobre a tela inteira, centralizada. Na Zetti, a imagem é em cinza.
- **Modern:** degradê suave de `surface-brand-subtle` para o branco (no escuro, para o cinza escuro), que clareia desde o topo, sem degrau.
- **Clean:** liso.

No Figma, use os componentes Futuristic Background e Modern Background (Product × Mode) e estique até o tamanho da tela. No Clean, o fundo é só `background-page`.

**No código, o fundo já vem pronto no `dist/zixel-ai.css`.** Coloque as classes `theme background` no contêiner da tela, com o estilo, o modo e o produto: `<div class="theme background" data-style="futuristic" data-mode="light" data-product="vyzio">`. No Futuristic, a imagem de nuvens do produto entra sozinha. As imagens também estão em `assets/Backgrounds/` (`<produto>-light.jpg` e `<produto>-dark.jpg`) para quem precisar delas fora do bundle; a clara vai a 80% de opacidade sobre o branco.

**Não desenhe outro fundo.** Nada de nuvens feitas com degradê, canvas, formas desfocadas ou imagens de outro lugar: o único plano de fundo do Futuristic é a imagem do produto.

### Gráficos
Sem comparação (faturamento por dia, ranking, linha, área): `chart-categorical-1` nas barras, `chart-highlight` no destaque e na tendência, `chart-support` em trilhos e preenchimentos. Comparativos (rosca, barras agrupadas e empilhadas, linhas múltiplas): `chart-categorical-1` a `-10`, na ordem; a 1 é a do produto. Mapa de calor: paleta sequencial do produto. Fora dos gráficos, essas paletas não são usadas.

### Estados e foco
Estados sempre com os mesmos nomes do Figma: Default, Hover, Focus, Disabled, Active (no código: `is-hover`, `is-focus`, `is-disabled`, `is-active`). Foco: traço de 2 px por dentro em `stroke-focus` (como nos campos), em todos os componentes, inclusive nos de vidro. Só nos botões Primary (fundo preto): respiro de 1 px por dentro em `stroke-focus-gap` e anel de 2 px por fora em `stroke-focus`. O foco não muda o tamanho do componente e não usa camadas extras no Figma. O toque encolhe o botão para 97% (só no código; o Figma não tem variante de pressionado).

**Campo desativado** (Input, Dropdown, Date Picker, Ask Field, File Upload): o campo continua inteiro e legível, sem transparência. Fundo `surface-disabled`, traço de 1 px por dentro em `stroke-disabled`, sem sombra e sem vidro; valor e ícones em `content-secondary`; rótulo e ajuda normais. É igual nos três estilos. Use também para um dado já salvo ou preenchido automaticamente que não pode ser editado.

### Movimento
Transições curtas em hover e foco. Plano de fundo, barras de tempo e hover respeitam a preferência por movimento reduzido.

## Iconografia
Material Symbols Sharp (preenchido, peso 400, tamanho óptico 24, o padrão do Google), em SVG, com preenchimento na cor do texto (`content-default` ou `content-secondary`); 20 px em botões e campos, 18 px em abas, 14 px em tags e no ordenar da tabela. O conjunto usado está em `assets/Icons/` (tinta #2b2b2b nos arquivos; no código, o ícone herda a cor do texto). O símbolo da Zal.ia (`zalia.svg`) aparece só nos pontos de IA. As logos dos produtos estão em `assets/Logos/` (`<produto>-light.png` e `<produto>-dark.png`); na barra superior, use o App Header, que deixa as letras do nome com a mesma altura em todos os produtos. Elementos só com ícone têm `aria-label` e, quando o ícone não é óbvio, tooltip.

## Acessibilidade
WCAG AA: 4,5:1 para texto e 3:1 para ícones, bordas e foco. Sobre vidro o contraste depende do fundo: confira sobre o plano de fundo real. Cores que precisam ser diferenciadas variam em claridade, e feedback sempre vem com ícone ou palavra.

## Componentes
Cada componente tem as variantes Default e Glass (quando faz sentido), os estados e as medidas no seu cartão. As classes estão em `dist/zixel-ai.css`; as prévias mudam de estilo e de modo com o tema escolhido nesta página.

## Telas
Telas padrão montadas só com os componentes e os tokens daqui. A primeira é o **Login** (grupo Telas), em duas versões: e-mail e senha, ou Email Zetti (conta Google da Zetti). No Figma, ficam na página Telas.

## Nomes: Figma = código

O mesmo nome vale no Figma, no código e aqui. Para converter, não é preciso tabela:

- **Componente:** nome do Figma em minúsculas, com hífen. `Button` → `.button`, `Icon Button` → `.button.icon-button`, `Date Picker` → `.date-picker`.
- **Camada:** `componente__camada`. O Container do Input → `.field__container`; o Header do Drawer → `.drawer__header`. Camadas que vários componentes compartilham ficam no bloco que formam: `field` (Input, Dropdown, Date Picker, Ask Field), `option-list`, `calendar`, `dialog`.
- **Camada de texto:** nomeada pelo papel: Label, Text, Value, Title, Subtitle, Description.
- **Propriedade:** o valor vira modificador. `Type=Primary` → `.button--primary`; `Type=Information` → `.status-tag--information`. O estado é uma classe `is-*`: `is-hover`, `is-focus`, `is-disabled`, `is-open`, `is-active`, `is-checked`.
- **Token:** a variável CSS tem o nome do token com hífen no lugar da barra. `surface/container` → `var(--surface-container)`; `content/feedback/info` → `var(--content-feedback-info)`. Os tokens da Brand com `-light` e `-dark` viram uma variável só, que troca sozinha com `data-mode` (`--brand-primary-strong`, `--brand-support-subtle`).
- **Estilos de efeito:** `Effect/Shadow`, `Effect/Glass`, `Effect/Glow` e `Effect/Ai` são os tokens `effect-style-shadow`, `effect-style-glass`, `effect-style-glow` e `effect-style-ai`. No CSS, a sombra e o brilho da IA são `--effect-style-shadow` e `--effect-style-ai`; o vidro é montado com `--effect-glass-blur`, `--effect-glass-highlight` e `--effect-glass-sheen`; o brilho do KPI usa a cor `--effect-glow`.
- **Tema:** `data-style` (Style: futuristic, modern, clean), `data-mode` (Semantic: light, dark) e `data-product` (Brand).
