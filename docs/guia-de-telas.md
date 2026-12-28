# Guia de telas · como montar telas com o Zixel AI Suite

> Regras de composição de tela para pessoas e IAs. Os itens marcados **[validar]** ainda não foram decididos pela UX. Este guia é um **ponto de partida**: o design system e a base das telas ainda podem mudar, e cada produto pode ganhar identidade própria. Ver [GOVERNANCA.md](../GOVERNANCA.md).

## 0. Antes de tudo

**Fontes de verdade**, nesta ordem:
1. **Figma**, arquivo DS `mWiqSk8khbPyKR6otuVjKf`: componentes, variantes e estados. Quando o Figma e o código diferirem, o Figma prevalece.
2. **Este repositório:** `dist/zixel-ai.css` (classes dos componentes, com os mesmos nomes do Figma), `tokens/tokens.json` e `components/<Nome>/README.md`.
3. **Playground** (`playground/index.html`) e **Documentação** (`storybook/index.html`): prévia viva e regras de uso.

Regras gerais:
- **Não invente componente, cor, medida ou nome.** Se faltar algo, monte com componentes existentes e avise o que faltou. Não crie uma variante nova por conta própria.
- **Exceção:** componentes próprios do projeto montados só com peças do DS, como o KPI enxuto (seção 5.1).
- **Figma = código = documentação:** o mesmo nome em todos. A conversão está no README (seção "Nomes").
- **A biblioteca Zixel UI KIT é só para leitura.** Nunca altere.

## 1. Perguntas antes de montar a tela

1. **Qual produto?** Vyzio, Taxz, Geniuz, Zal.ia, B.it ou Zetti (padrão, neutro).
2. **Qual estilo?**
   - **Futuristic:** telas de destaque, painéis e área da Zal.ia.
   - **Modern:** uso geral, com a cara do produto.
   - **Clean:** telas densas de trabalho, como tabelas e cadastros.
   - Um estilo só por tela.
3. **Que tipo de tela é?** Uma área principal do produto, uma subpágina, um fluxo de etapas, um formulário, um detalhe ou uma tela de acesso (login).
4. **Quantas áreas principais o produto tem?** Isso decide a navegação (seção 3).
5. **Como o usuário chega e sai da tela?**

## 2. Estrutura da tela

```
Até 5 áreas
┌──────────────────────────────────────────────────────────────┐
│ Logo do produto    [ Top Navigation ]   Loja ▾  🎨  ☀  (MS)▾ │  barra superior
├────────────┬─────────────────────────────────────────────────┤
│ Side Menu  │   Título da página               [ações]        │
│ (opcional) │   conteúdo · até 1440 px, centralizado          │
│ 300 / 46   │                                                 │
└────────────┴─────────────────────────────────────────────────┘

6 áreas ou mais
┌──────────────────────────────────────────────────────────────┐
│ Logo do produto                         Loja ▾  🎨  ☀  (MS)▾ │  barra superior
├────────────┬─────────────────────────────────────────────────┤
│ Side Menu  │   Título da página               [ações]        │
│ (áreas)    │   conteúdo · até 1440 px, centralizado          │
│ 300 / 46   │                                                 │
└────────────┴─────────────────────────────────────────────────┘
```

**Barra superior = componente App Header** (sem fundo próprio: os itens ficam sobre o plano de fundo). Use sempre o componente, nunca monte a barra à mão:
- **Esquerda:** a logo do produto (Product logo). A **altura das letras do nome é sempre 17 px**, então a altura da imagem muda por produto: Vyzio e B.it 28, Taxz 38, Zal.ia 26, Geniuz e Zetti 23. A largura acompanha o nome. A logo já tem "by Zetti": não repita em rodapé.
- **Centro:** a Top Navigation, só quando o produto tem de 2 a 5 áreas (seção 3). Com 6 ou mais, use Navigation=None: o centro fica vazio.
- **Direita, sempre nesta ordem:** loja · estilo · modo · usuário, com 8 entre eles. Os itens **nunca trocam de lugar**; o que não existe some sem deixar espaço.
  - **Loja (Show store):** Dropdown em pílula com o ícone de loja. Só existe quando o produto trabalha por loja.
  - **Botões de tema (Show theme buttons):** estilo (paleta) e modo (sol/lua), Icon Button Secondary (Glass no Futuristic). O produto escolhe: **ou ficam na barra, ou ficam só no menu do usuário e em Configurações**. A escolha vale para todas as telas do produto.
  - **Usuário:** o User Menu (avatar), sempre o último item. É o único item obrigatório.
- A barra tem 48 de altura e fica no topo. A largura é a mesma do corpo da página (`size-page-max`), centralizada: 1440 sem Side Menu e 1772 com Side Menu ou Chat History (300 + 32 + 1440). Assim o logo alinha com o menu. Em telas menores, fica entre as margens da página.
- **O header é fixo.** Ao rolar a página, ele fica parado no topo e só o corpo (menu lateral + conteúdo) rola, por baixo dele. O espaço de 32 entre o header e o corpo (`space-layout-gap`) vira uma faixa de fade: o conteúdo some aos poucos antes de encostar no header. O fade é uma máscara no corpo, então funciona em qualquer fundo, estilo e modo. Não coloque fundo nem sombra no header para esconder o conteúdo. O projeto inicial já faz isso.

**Configuração da página (igual em todos os produtos):**
1. App Header no topo, com 24 de margem em cima e 48 nas laterais.
2. 32 abaixo da barra começa o corpo.
3. Se houver Side Menu, ele fica **sempre à esquerda**, colado à margem de 48, com 300 de largura (46 recolhido). Nunca à direita.
4. 32 entre o Side Menu e o conteúdo.
5. O conteúdo vai até 1440 px. O header e o corpo (menu + conteúdo) ficam juntos, centralizados na tela, com a mesma largura máxima (`size-page-max`).
   - **A grade cresce com a largura:** quando o conteúdo passa de 1200, as grades de cartões ganham uma coluna (nos Insights, 3 colunas de cartões + a coluna de prioridade = 4). Nos Dashboards, os KPIs já ficam 4 por linha.
6. No topo do conteúdo: título da página à esquerda e ações à direita, na mesma linha.
7. Painéis de apoio (Drawer, chat flutuante da Zal.ia) abrem **sempre pela direita**.

**Página:**
- Margem `space-page-margin-x` (48) nas laterais e `space-page-margin-top` (24) no topo.
- 32 entre o menu lateral e o conteúdo, e entre a barra superior e o corpo. Essa faixa de 32 é a do fade quando a página rola (o header é fixo).
- O conteúdo vai até `size-content-max` (1440 px). O header e o corpo vão até `size-page-max`: 1440 sem menu lateral, 1772 com ele, sempre centralizados.
- Título da página em `display-26-medium`. As ações da página ficam à direita do título, na mesma linha.
- 24 entre seções e 16 entre itens de grade (`space-grid-gap`).
- Tudo no grid de 4. Controles com 44 de altura.

## 3. Navegação: quando usar cada uma

**A regra principal depende de quantas áreas o produto tem:**
- **Até 5 áreas:** a **Top Navigation** leva as áreas principais (nível 1), como Insights, Dashboards, Zal.ia e Relatórios. Use de 2 a 5 itens, todos visíveis. Se o produto tem uma área só, não use Top Navigation.
- **6 áreas ou mais:** **sem Top Navigation.** O **Side Menu** leva as áreas principais, separadas em grupos quando fizer sentido. A barra superior fica só com a logo à esquerda e as ações à direita.
- **Nunca os dois com o mesmo papel:** a Top Navigation e o Side Menu não mostram as mesmas áreas ao mesmo tempo.

**Side Menu:**
- Com Top Navigation, ele é a navegação dentro de uma área (nível 2) ou guarda filtros fixos da área. Exemplos: a lista de dashboards, os relatórios e as categorias de insights. Só aparece quando a área precisa.
- Sem Top Navigation, ele leva as áreas principais.
- Tem 300 de largura e recolhe para um botão de 46. O "Recolher menu" fica sempre no fim.
- Abaixo de 1180 px, a tela abre com o menu recolhido.

**Subpáginas quando o Side Menu já mostra as áreas (6 áreas ou mais):**
- Se a área tem até 5 subpáginas, elas aparecem como itens recuados embaixo da área, no próprio Side Menu. **(O item de segundo nível do Side Menu ainda vai ser criado no DS.)**
- Se tem mais de 5 subpáginas, ou se elas são vistas de um mesmo conteúdo, vão para Tabs no topo da página.

**Zal.ia:**
- **Até 5 áreas:** na área da Zal.ia, o **Chat History** ocupa o lugar do Side Menu. Ele também recolhe.
- **6 áreas ou mais:** o Side Menu fica recolhido (46), e o Chat History aparece ao lado dele. Quando o usuário sai da Zal.ia, o Side Menu volta a abrir.

**Sem menu lateral:**
- Use quando a área tem uma tela só, em telas de foco (login, onboarding, fluxo com Stepper), em detalhes e formulários longos abertos a partir de uma lista, e em telas embutidas em outro sistema.
- Nesses casos, o conteúdo continua com até 1440 px, centralizado na tela.

**Sem barra superior:** login e telas de acesso. Os botões de estilo e de modo continuam no canto de cima à direita, no mesmo lugar.

**Breadcrumbs:** use quando houver 3 níveis ou mais, ou quando a tela foi aberta a partir de outra área. **[validar]**

**Tab, Group Tabs e Segmented Control:**
- **Tab:** troca o conteúdo dentro da mesma página.
- **Group Tabs:** muda o agrupamento dos dados de uma tabela (Por data, Por loja…).
- **Segmented Control:** de 2 a 4 opções que mudam a vista na hora.
- Nenhum dos três substitui a Top Navigation nem o Side Menu.

## 4. Botões

**Tipos:**
- **Primary** (preto): a ação que conclui a tarefa da área. **Um por área.**
- **Secondary:** ações de apoio. No Futuristic, use a variante **Glass**. O Secondary sempre tem o traço cinza claro.
- **Tertiary:** ações discretas em barras de ferramenta, ações dentro de alertas e opções como "Esqueci minha senha".
- **Icon Button:** ações conhecidas que cabem num ícone, sempre com `aria-label` e tooltip quando o ícone não for óbvio.

**Posição e ordem:**
- Grupos de botões ficam **alinhados à direita**, com o **Primary na ponta direita**. O Cancelar ou o Voltar fica à esquerda dele, como Secondary.
- Em modal, drawer e formulário, os botões vão no rodapé, à direita: **[Cancelar] [Ação principal]**.
- No cabeçalho da página, as ações ficam à direita do título, e o Primary fica por último.
- **Destrutivo:** o botão diz o que acontece ("Excluir dashboard"), e a ação passa por um Confirm Dialog do tipo Destructive.

**Texto:**
- Começa com verbo e tem até 3 palavras.
- Só a primeira letra maiúscula.
- Exemplos: "Salvar", "Baixar relatório", "Nova conversa".

**Ícone:**
- À esquerda, reforça a ação (Adicionar, Baixar).
- À direita, indica o que vem depois (abrir uma lista, avançar).

**Não faça:**
- dois Primary lado a lado;
- Primary para "Cancelar";
- link azul fazendo papel de botão;
- botão só com ícone sem nome acessível;
- mais de 3 botões num grupo (o resto vai para um menu de "mais opções"). **[validar]**

## 5. Qual componente usar

**Feedback:**
- **Toast:** confirma uma ação que acabou de acontecer e some sozinho. Sempre no topo, à direita, a 24 px das bordas da tela (contêiner `.toast-region`), na variante Default (fundo sólido), em todos os estilos.
- **Inline Alert:** uma situação da área que precisa ficar visível.
- **Confirm Dialog:** antes de algo irreversível.
- **Empty State:** quando não há dados.
- **Skeleton:** enquanto carrega.

**Status:**
- **Status Tag:** o estado de um item (Urgente, Ativo…), uma categoria neutra ou o produto (seção 5.4).
- **Badge:** uma contagem (por exemplo, no item de menu).
- **Status Indicator:** um ponto de estado ao lado de um texto.

**Escolha e entrada de dados:**
- **Dropdown:** listas de opções. **[validar: a partir de 5 opções]**
- **Radio:** de 2 a 4 opções num formulário.
- **Segmented Control:** troca de vista.
- **Checkbox:** marcar várias opções ou um aceite.
- **Toggle:** liga e desliga com efeito imediato.
- **Filter Chips:** filtros de lista.
- **Date Picker:** datas e períodos.

**Dados:**
- **KPI Card:** um número com variação (seção 5.1).
- **Card:** gráficos e blocos de conteúdo.
- **Table:** dados com ordenação (seção 5.5).
- **Summary Table:** resumo dentro de uma resposta da Zal.ia.
- **Metric Block:** a métrica dentro de um cartão.
- **Selection Sum:** a soma das células selecionadas.

**Painéis:**
- **Form Modal:** formulário que precisa de resposta agora, sem sair da tela.
- **Drawer:** detalhes ou formulário longo, lado a lado com a tela.

**Zal.ia:**
- Componentes: Ask Field, Chat Bubble, Prompt Suggestion, Source Chip e Source Card, Chat History.
- O símbolo da Zal.ia aparece **só** em pontos de IA, sempre na cor `ai-accent` (rosa).

### 5.1 KPIs

- O **KPI Card** do DS é um modelo completo, feito para o Vyzio. A IA pode **copiar o KPI e criar um componente próprio do projeto**, usando só as partes que a tela precisa e só peças do DS (textos, Status Tag, ícones e tokens).
- **Em painéis grandes, com muitos KPIs, use a versão enxuta:**
  - o título do KPI;
  - o valor;
  - no máximo **uma** Status Tag **ou** um insight curto.
- **Partes opcionais e específicas do Vyzio:** as ações (como "Ver SQL") e o comparativo com o período anterior. Só use quando o produto pedir.
- Mesmo padding, raio e tipografia do Card. Todos os KPIs de uma linha com a mesma altura.

### 5.2 Modais

- **Tamanhos:**
  - **Pequeno (440):** confirmações e formulários de 1 a 3 campos.
  - **Médio (560):** o padrão para formulários.
  - **Grande (800):** formulários longos, com seções ou duas colunas.
- **Tamanho máximo:** 90% da largura e 85% da altura da tela. Se o conteúdo passar disso, o modal fica com a altura máxima e **só o corpo rola**. O título e o rodapé com os botões ficam sempre visíveis.
- Se o formulário precisar de mais do que o modal grande, use um **Drawer** ou uma página própria.
- **Sempre fundo sólido:** modal nunca usa vidro, nem no Futuristic. O fundo é `surface-base` (branco no claro), e os campos dentro dele seguem o visual Default.
- **Fechar (X) no canto:** Icon Button Tertiary de 32 (ícone 20, `content-default`), preso ao canto do modal: o desenho do X fica a **20 do topo e 20 da direita**. Ele não segue a linha do título, então não muda de lugar com títulos longos ou de duas linhas.
- **Cabeçalho:** padding 20 48 0 24. Os 48 à direita reservam o espaço do X, para o título quebrar antes e nunca passar por baixo dele.
- **Todo modal novo segue este mesmo cabeçalho.** Não crie outra posição, tamanho ou cor para o X.
- Botões no rodapé, à direita: **[Cancelar] [Ação principal]**.
- **Corpo:** padding de cima `space-dialog-body-padding-top`, laterais `space-dialog-body-padding-x` (24). Embaixo, `space-dialog-body-padding-bottom` (8) só quando há rodapé, porque o rodapé completa o espaço. **Modal sem rodapé** (uma escolha que já fecha o modal, por exemplo): o corpo usa embaixo o mesmo valor das laterais (`space-dialog-body-padding-x`, 24).

### 5.3 Campos desativados

- Um campo desativado continua sendo um campo: fundo cinza translúcido (`surface-disabled`), traço `stroke-disabled` e texto em `content-secondary`, legível.
- Use para valores preenchidos automaticamente que não podem ser editados. Sem ícone de cadeado.

### 5.3a Date Picker (período)

- **Nunca vazio:** o campo nunca fica vazio nem com 00/00/00. Sempre começa com um período: o padrão é **Última semana**; a tela pode começar com outro (Hoje, Último mês ou um período já definido).
- **Opção marcada:** a opção que corresponde ao período mostrado aparece marcada na lista (`aria-selected="true"`, com o estilo de selecionado).
- **Personalizado:** depois da data inicial e da final, o campo mostra o período (dd/mm/aaaa – dd/mm/aaaa), Personalizado fica marcado ao reabrir a lista e o calendário reabre mostrando esse período.
- **Sair sem terminar:** se a pessoa sair do calendário sem escolher as duas datas, o período anterior continua, e a opção marcada também.
- **Períodos prontos:** Última semana = os 7 dias até ontem; Último mês = os 30 dias até ontem.
- **Largura:** mínimo de 256, para caber "00/00/0000 – 00/00/0000" com os ícones, sem cortar o texto.

### 5.4 Tags

- **Status Tag de feedback:** Success, Error, Warning e Information, só para o estado de um item.
- **Neutral (cinza):** para informação sem juízo de valor, como "Rascunho", "Manual" ou uma categoria.
- **Product brand:** uma tag para cada produto: Zetti, Farma, Beauty, Empório, Zash, Klozis, Vyzio, Taxz, Geniuz, Zal.ia e Bit. O fundo é a cor de suporte clarinha da marca, e o texto, a cor da marca. A opção **Current** segue o produto do tema da tela.
- Não crie cores de tag novas.

### 5.5 Tabelas e paginação

- **Tabela de lista (com barra de filtros e paginação).** Padding do cartão `space-table-card-padding` (24). Entre a barra de filtros, a tabela e a paginação, `space-toolbar-content-gap` (16). Dentro da barra, entre os campos e os botões, `space-toolbar-gap` (8). O `space-table-card-gap` (8) é só entre o título do cartão e a tabela; não use entre a barra de filtros e a tabela. O `space-table-card-report-padding` (20) é só da variante Report; não use em tabela de lista.
- **Card com abas (detalhe de um item).** Padding `space-card-padding` (24). Entre a linha das abas e o conteúdo, `space-section-gap` (24). Na linha das abas, entre as abas e os botões, `space-card-gap` (16).
- **Cabeçalho da tabela:** texto preto (`content-default`), no mesmo tamanho e tipografia do resto da tabela (`body-14-medium`). Nunca cinza nem menor.
- **Divisória de colunas:** opcional, para tabelas com muitas colunas de números.
- **Paginação:** fica à direita, embaixo da tabela. Quando o usuário precisa escolher quantos itens vê, use a variante **With page size**: "Itens por página" com um Dropdown em pílula (10, 20, 50 ou 100) e o intervalo ("1–20 de 356") à esquerda, e a paginação à direita.

## 6. Estilo, tema e fundo

- **O tema fica no contêiner da tela, nunca no componente:**
  - código: `<div class="theme" data-style="futuristic|modern|clean" data-mode="light|dark" data-product="vyzio|…">`;
  - Figma: os modos Style, Semantic e Brand no frame da tela.
- **Futuristic:**
  - todos os componentes na variante **Glass**, com o vidro universal: o mesmo efeito em tudo, e só os estados mudam. **Exceção: modais** (Form Modal e Confirm Dialog), sempre com fundo sólido;
  - plano de fundo: a imagem de nuvens do produto (Futuristic Background no Figma). No código, basta `class="theme background"` no contêiner da tela: a imagem já vem no `dist/zixel-ai.css` (e em `assets/Backgrounds/`). **Nunca desenhe outro fundo** (degradês, canvas, nuvens feitas à mão).
- **Modern:** variante Default, sobre o degradê suave do produto (Modern Background).
- **Modern e Clean:** controles (campos, dropdown, contador, seletor de data) com o traço cinza e **sem sombra**. A sombra fica só em cartões, menus, listas de opções, tooltip e modal.
- **Clean:** variante Default, sobre o fundo liso.
- **Nunca misture Glass e Default na mesma tela.**
- **A cor do produto é acento.** Ela só aparece em tags de marca, gráficos, links, seleção de células e planos de fundo. A base é sempre neutra.

## 7. Tokens e medidas

- **Tudo por token:** cor, espaço, raio, tipografia e efeito. Nenhum valor solto em px.
- **Espaço e raio: qual token usar, nesta ordem:**
  1. montando um componente do DS: o token do componente (`space-button-padding-x`, `radius-card`…). A lista de cada um está no README do componente, em "Tokens de espaço e raio";
  2. arrumando componentes numa tela: o token de layout (`space-page-margin-x`, `space-section-gap`, `space-grid-gap`, `space-card-padding`, `space-page-header-gap`, `space-actions-gap`, `space-toolbar-gap`, `space-toolbar-content-gap`, `space-form-field-gap`…);
  3. nenhum dos dois serve: o primitivo (`dimension-*`, `radius-*`), avisando o que faltou para virar token.
  - **Priorize sempre o semântico.** Não use `dimension-*` só porque o número bate.
  - **Grid de 4 no que se vê** (texto, desenho do ícone, borda). Números que vêm da área de clique de um botão de ícone, como 6 = (32 − 20) ÷ 2, são derivados e ficam como estão.
  - **No Figma:** os tokens estão na coleção Component, com os mesmos nomes (com `/` no lugar de `-`).
- **Cartões:**
  - padding `space-card-padding` (24) e raio 24;
  - elementos internos com raio menor (16 ou 12), de forma concêntrica;
  - nunca some o padding do cartão com o padding interno.
- **Raios:**
  - 24: cartões, menu lateral (Side Menu) e painéis;
  - 16: modais, Drawer, menus e listas de opções (Dropdown, User Menu);
  - 12: campos e itens de menu;
  - total (`radius-full`): botões, chips, abas, tags e o campo da Zal.ia.
- **Tipografia:** Neue Montreal.
  - página: `display-26-medium`;
  - título de cartão: `heading-18-medium`;
  - texto: `body-14-regular`;
  - apoio: `body-12-regular`;
  - sobre vidro, nunca abaixo de 12 e nunca Light.
- **Ícones:** Material Symbols Sharp, preenchido, peso 400, tamanho óptico 24.
  - não use o tamanho óptico 48: o traço fica fino e o ícone parece cinza ao lado do texto;
  - 20 em botões e campos, 18 em abas e 14 em tags;
  - sempre na cor do texto.

## 8. Texto e tom

- Português do Brasil, frases curtas e diretas: "Escolha a loja", e não "Por favor, selecione".
- Só a primeira letra maiúscula em rótulos, títulos e botões.
- Números no formato brasileiro: `R$ 2,48 mi`, `+8,2%`, `25/05/2026`.
- A Zal.ia responde em frases completas e cita o dado.
- Sem emoji na interface.

## 9. Acessibilidade

- WCAG AA: 4,5:1 para texto e 3:1 para ícones, bordas e foco.
- Sobre vidro, confira o contraste sobre o fundo real.
- **Foco:**
  - traço de 2 px por dentro em todos os componentes;
  - no Primary, respiro de 1 px por dentro e anel de 2 px por fora;
  - o foco não muda o tamanho do componente.
- Feedback sempre com ícone ou palavra, nunca só com cor.
- Tudo funciona pelo teclado. Elemento só com ícone tem nome acessível.

## 10. Conferência antes de entregar

- [ ] Só componentes do DS, nas variantes certas. No Figma, só instâncias.
- [ ] Tudo por token: gap, padding, margem e raio com o token do componente ou de layout, nunca px solto; no grid de 4, com controles de 44.
- [ ] Cartões com o mesmo padding do Card, e distâncias iguais dos dois lados.
- [ ] Um estilo só, sem misturar Glass e Default, com o fundo certo do estilo.
- [ ] App Header do DS, com a logo certa na altura certa, e os itens da direita na ordem: loja · estilo · modo · usuário.
- [ ] Side Menu à esquerda; Drawer e chat abrindo pela direita.
- [ ] Navegação pela quantidade de áreas: até 5 com Top Navigation, 6 ou mais só com Side Menu.
- [ ] Um Primary por área, à direita.
- [ ] KPIs enxutos em painéis grandes; modais dentro do tamanho máximo, com rolagem só no corpo e o X no canto (20 do topo e da direita).
- [ ] Cabeçalho da tabela preto, do mesmo tamanho do resto.
- [ ] A tela testada no claro e no escuro.
- [ ] A largura redimensiona sem quebrar: os filhos que ocupam a largura toda estão em Fill.
- [ ] No Figma, conferido pelo desenho exportado, e não só pelas propriedades.
- [ ] **Conferência numérica entre código e Figma:** quando a mesma tela existe nos dois, meça o padding e o gap de cada contêiner (página, corpo, cabeçalho, KPIs, cartão, barra de filtros, tabela, paginação, modal) nos dois lados e confirme que usam o mesmo token. A imagem sozinha não mostra uma diferença de 8 para 16.
- [ ] Nenhum token de outra variante usado fora dela (por exemplo, o padding da tabela Report numa tabela de lista).
- [ ] Ícone trocado dentro de um botão usa a mesma cor do texto do botão.
- [ ] Sem contêiner sobrando: frame com um filho só, sem padding, fundo, borda ou função.
- [ ] **Grid de 4 no tamanho final:** meça as caixas prontas, não só os tokens. No código, `python3 scripts/medir-grid.py <url>`; no Figma, liste os frames visíveis com altura fora do grid. Linha de tabela com altura fixa: `size-table-row` (44) ou `size-table-row-two-lines` (60).
- [ ] Token de cor da família certa: fundo com `surface-*`, texto e ícone com `content-*`, traço e borda com `stroke-*`. Nunca um traço com token de texto. Item selecionado ou em foco (KPI de filtro, card escolhido, campo) usa o traço de foco `stroke-focus`, 2 px por dentro.
