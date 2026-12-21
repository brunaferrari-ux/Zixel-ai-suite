# Projeto inicial

A casca comum a todos os produtos web do Zixel AI Suite. **É um ponto de partida:** a base das telas ainda pode mudar, e um produto pode ganhar identidade própria com a avaliação da UX e do Produto.

## O que vem pronto

- **App Header** na largura máxima: logo do produto, Top Navigation e, à direita, estilo · modo · usuário. O seletor de loja é opcional (`CONFIG.context`), só para produtos que trabalham por loja.
- **Side Menu** à esquerda, com botão principal, grupos e "Recolher menu". Abaixo de 1180 px abre recolhido.
- **Cabeçalho de página** (`page()`): título, subtítulo e ações à direita, com o Primary na ponta.
- **Três modelos de página:**
  - **Painel:** 4 KPIs por linha e cards em 7 + 5 colunas (grade de 12).
  - **Lista:** tabela na largura toda, com busca, filtros e paginação no mesmo card.
  - **Formulário:** campos em duas colunas, com Cancelar e Salvar à direita.
- Troca de estilo (paleta) e de modo (sol e lua), claro e escuro.

## Como usar

1. Copie esta pasta para o seu projeto e ajuste os caminhos de `../../dist/` se precisar.
2. Troque o `CONFIG` no começo do `app.js`.
3. Crie cada página com `page(chave, {title, subtitle, actions}, conteúdo)` e registre em `PAGES` e em `CONFIG.nav`.
4. Monte o conteúdo só com componentes de `dist/zixel-ai.css`. O `app.css` é só layout e usa só tokens.
5. Rode `python3 scripts/verificar.py <sua-pasta>`.

## O que não está aqui (de propósito)

Coisas de um produto só ficam no produto. Exemplos do Vyzio: a data embaixo do menu, os insights, o chat da Zal.ia e os módulos editáveis de dashboard. Veja `exemplos/vyzio/` como referência, sem copiar para outros produtos.
