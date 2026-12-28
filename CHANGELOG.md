# Histórico de versões

Como as versões são numeradas: ver [GOVERNANCA.md](GOVERNANCA.md#5-versões). Enquanto o número começar com 0, tudo pode mudar.

## 0.12 · POC (dezembro de 2026)

**Corrigiu (biblioteca do Figma, grid de 4)**
- Rótulo, texto de ajuda e contador do Input, rótulo do Dropdown e do Date Picker, e textos do Quantity Stepper, Stepper, Chart e Metric Block: os blocos tinham altura presa na altura de linha antiga (14, 22, 26) e agora acompanham o texto. Campo com rótulo fica com 64.
- Breadcrumbs: a altura estava presa em 25; agora acompanha o conteúdo (28).
- Login: a borda do card não conta mais no layout, e a arte e o formulário ficam com 528.
- O código já estava certo nesses pontos; a mudança é só no Figma.

## 0.11 · POC (dezembro de 2026)

**Mudou (tipografia no grid de 4)**
- Alturas de linha: 32 com 40, 26 com 32, 22 com 28, 18 e 16 com 24, 14 com 20, 12 com 16, 10 com 12. Nos tokens, no CSS e nas variáveis `Line Height/Default/*` da biblioteca do Figma (os estilos de texto seguem as variáveis).
- Linha de duas linhas na tabela: 60, sem gap entre o texto e a descrição.
- Célula da tabela sem padding vertical: o conteúdo fica centralizado pela altura fixa da linha (antes a divisória de 1 px empurrava a linha para 45 e 61).
- Status Tag passa a ter 24 e campo com rótulo 64, sem altura fixa.

## 0.10 · POC (dezembro de 2026)

**Corrigiu (grid de 4)**
- Side Menu recolhido: de 46 × 46 para 44 × 44 (`size-control`), no CSS e no Figma.
- Figma: o contêiner do Input de texto e de busca tem altura fixa `size/control` (44); antes ficava com 41.
- Figma: o Button tem altura fixa `size/control` (44); sem ícone, ficava com 41.

## 0.9 · POC (dezembro de 2026)

**Entrou**
- Tokens de altura da linha da tabela: `size-table-row` (44) e `size-table-row-two-lines` (60). A linha não cresce mais pelo conteúdo; o conteúdo fica centralizado. Classes `.table__cell-stack` e `.table__cell-description` para a célula de duas linhas.
- `scripts/medir-grid.py`: abre a tela e lista as caixas cuja altura não fecha no grid de 4.
- Proposta para a UX: alturas de linha do texto no grid de 4 (`docs/proposta-alturas-de-linha.md`). Não aplicada.

**Mudou (regras)**
- Grid de 4 vale para o tamanho final, não só para os tokens. Regra no `AGENTS.md` e na conferência do guia de telas.

## 0.8 · POC (dezembro de 2026)

**Mudou (nomes de tokens)**
- Todo token de cor começa pelo papel: fundo `surface-*`, texto e ícone `content-*`, traço `stroke-*`. Quatro nomes mudaram:
  - `focus-ring` → `stroke-focus`
  - `focus-gap` → `stroke-focus-gap`
  - `ai-bubble-stroke` → `stroke-ai-bubble`
  - `ai-bubble-background` → `surface-ai-bubble`
- Os valores não mudaram. Os nomes antigos continuam no CSS como apelido dos novos até a 0.9.
- No Figma, as variáveis foram renomeadas na biblioteca (`stroke/focus`, `stroke/focus-gap`, `surface/ai-bubble`, `stroke/ai-bubble`); as ligações continuam.

**Entrou (conferência)**
- Regra no guia de telas e no `AGENTS.md`: item selecionado ou em foco (como o KPI de filtro) usa `stroke-focus`, 2 px por dentro, nunca `content-default`.
- `scripts/verificar.py` avisa quando um traço usa token de texto ou de fundo e quando aparece um nome antigo.

## 0.7 · POC (dezembro de 2026)

**Mudou (documentação e instruções para IA)**
- Tabela de lista: padding `space-table-card-padding` (24) e `space-toolbar-content-gap` (16) entre a barra de filtros, a tabela e a paginação. O `space-table-card-gap` (8) fica só entre o título e a tabela, e o padding de Report (20) só na variante Report. Regra no README do Table, no guia de telas e no `AGENTS.md`.
- Card com abas: `space-section-gap` (24) entre as abas e o conteúdo.
- Modal sem rodapé: o corpo usa embaixo o mesmo padding das laterais (24).
- Conferência antes de entregar: medir padding e gap no código e no Figma e comparar os tokens, conferir o ícone dentro dos botões e procurar contêineres sobrando.

## 0.6 · POC (dezembro de 2026)

**Entrou (aguarda validação da UX)**
- Badge Dot com os tons Success e Warning, para status: verde para ativo e amarelo para inativo (`.badge--dot.badge--success` e `.badge--dot.badge--warning`). Sempre com legenda na tela.
- No README do Tab: o status de um item na aba (Badge Dot depois do texto) e a legenda embaixo do card das abas.

## 0.5 · POC (dezembro de 2026)

**Mudou**
- App Header fixo: ao rolar, o header fica parado no topo e só o corpo da página rola, por baixo dele. Os 32 px entre o header e o corpo (`space-layout-gap`) viram uma faixa de fade, feita com máscara, que funciona em qualquer fundo. O projeto inicial e o Vyzio foram ajustados.
- A regra entrou no guia de telas, no README do App Header e nas instruções para IA (`AGENTS.md`).

## 0.4 · POC (dezembro de 2026)

**Corrigiu**
- Tabela no Modern e no Clean, modo escuro: a sombra do cartão usava a cor clara e parecia um brilho em volta da tabela. Agora usa `effect-style-shadow`, que fica escura no modo escuro, como no Figma.

## 0.3 · POC (dezembro de 2026)

**Mudou**
- Toast: sempre na variante Default (fundo sólido), em todos os estilos, inclusive no Futuristic. No Futuristic o fundo usa `surface-base`, porque `surface-container` é translúcido.
- Toast: sempre no topo, à direita, a 24 px das bordas da tela, por cima do App Header. Nunca embaixo nem centralizado. O projeto inicial e o Vyzio foram ajustados.

**Entrou**
- `.toast-region`: contêiner já posicionado para os toasts (topo, à direita, `dimension-24`), com `space-stack-related` entre eles.
- A regra dos toasts no README do Toast, no guia de telas e nas instruções para IA (`AGENTS.md`).

**Em aberto**
- No Figma, a variante Default do Toast usa `surface/container`, que é translúcido no Futuristic. Trocar para `surface/base`.

## 0.2 · POC (dezembro de 2026)

**Mudou**
- Largura máxima do conteúdo (`size-content-max`) de 1280 para **1440**. Com Side Menu ou Chat History, o header e o corpo vão até 1772 (300 + 32 + 1440). Pensado para os monitores de 1920 que a equipe e os clientes usam: a tela fica praticamente cheia, só com as margens.
- Fontes geradas a partir dos arquivos originais da Neue Montreal e da Recital (enviados pelo marketing). Mesmas medidas; nada muda de lugar.

**Entrou**
- Tags e releases automáticas: cada versão registrada aqui ganha a sua tag (`vX.Y`) e a sua release no GitHub.

## 0.1 · POC (dezembro de 2026)

Primeira versão do repositório. **É um ponto de partida:** o design system e a base das telas ainda podem mudar.

**Entrou**
- 52 componentes com README e prévia, com os mesmos nomes do Figma (`mWiqSk8khbPyKR6otuVjKf`).
- Tokens de cor, tipografia, espaço e raio em três camadas: primitivos, layout e componente (`tokens/tokens.json`).
- Três estilos (Futuristic, Modern e Clean), claro e escuro, para Vyzio, Taxz, Geniuz, Zal.ia, B.it e Zetti.
- Ícones Material Symbols Sharp (FILL 1, peso 400, tamanho óptico 24) e o símbolo da Zal.ia.
- Projeto inicial (`exemplos/projeto-inicial/`) com a casca comum e três modelos de página.
- App Header e corpo da página com a mesma largura máxima (`size-page-max`): 1280 sem Side Menu, 1612 com Side Menu ou Chat History, centralizados.
- Vyzio como referência (`exemplos/vyzio/`).
- Verificador de tokens (`scripts/verificar.py`).
- Governança e regras de uso com IA.

**Em aberto**
- KPI Card: o texto "vs. período anterior" tem 10 px, abaixo do mínimo de 12 sobre vidro.
- Group Tabs: avaliar uma variante com o nome sempre visível.
- Item de segundo nível do Side Menu, para produtos com 6 áreas ou mais.
- Estilos de texto como tokens de código (hoje os tamanhos de texto do layout ainda são escritos em px).
- Licença das fontes: os arquivos já são os originais (marketing), mas falta o comprovante com o tipo de licença (Desktop, Web ou App). Até lá, o repositório fica privado.
