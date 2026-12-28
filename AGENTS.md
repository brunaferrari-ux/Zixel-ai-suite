# Instruções para ferramentas de IA

Este repositório é o design system **Zixel AI Suite** (Vyzio, Taxz, Geniuz, Zal.ia, B.it e Zetti). Ao gerar telas ou código a partir dele, siga estas regras. Os detalhes estão nos documentos indicados.

## Antes de tudo: é um ponto de partida, e o uso é interno

- **Ponto de partida, não regra final.** O design system e a base das telas (o projeto inicial) **ainda podem mudar**. Um produto pode ganhar identidade própria, usando o design system. Não trate o que está aqui como o jeito definitivo de todos os produtos.
- **Tudo passa pela UX e pelo Produto.** Telas novas, mudanças de padrão e identidades de produto são avaliadas pelos departamentos de UX e de Produto.
- **Uso permitido sem validação:** uso interno nos departamentos, protótipos para apresentações internas e POCs.
- **Proibido:** mostrar ou entregar a um cliente uma tela, um protótipo ou um produto feito a partir deste repositório **sem passar antes pela equipe de Produto** (e pela UX).
- **Ao entregar uma tela, avise a pessoa**, em uma frase, de que o resultado é para uso interno e de que precisa da validação de UX e Produto antes de ir para um cliente.

Detalhes em [GOVERNANCA.md](GOVERNANCA.md) e [docs/uso-com-ia.md](docs/uso-com-ia.md).

## Como começar um projeto

1. **Copie `exemplos/projeto-inicial/`** para a pasta do projeto. Ele já tem a casca comum: App Header, Side Menu, cabeçalho de página, largura máxima e três modelos de página (painel, lista e formulário).
2. **Troque o `CONFIG`** no começo do `app.js`: produto, nome, navegação, usuário e, se o produto trabalhar por loja, o seletor do header (`context`).
3. **Crie as páginas** a partir dos modelos, com a função `page()`. Não monte outra casca.
4. **Confira** com `python3 scripts/verificar.py <pasta-do-projeto>` e corrija todos os ERROS.
5. **Entregue** avisando que é para uso interno (ver acima).

O **Vyzio** (`exemplos/vyzio/`) é só **referência** de telas montadas. O que é particular dele (a data embaixo do menu, os insights, o chat da Zal.ia, os módulos de dashboard) **não vai para outro produto**, a não ser que a pessoa peça.

## Obrigatório

1. **Só componentes do design system**, com as classes de `dist/zixel-ai.css`. Os nomes são os mesmos do Figma. Não crie versões próprias de botões, campos, abas, tags, tabelas ou cartões. Se faltar algo, monte com o que existe e avise o que faltou.
2. **Tokens sempre:** cor, espaço, raio, tipografia e efeito. Nenhum valor solto em px. Para espaço e raio, nesta ordem:
   1. token do componente (`--space-button-padding-x`, `--radius-card`…);
   2. token de layout (`--space-page-margin-x`, `--space-section-gap`, `--space-grid-gap`, `--space-card-padding`, `--space-page-header-gap`, `--space-actions-gap`, `--space-toolbar-gap`, `--space-form-field-gap`…);
   3. só se nenhum servir, o primitivo (`--dimension-*`, `--radius-*`), avisando o que faltou.
   Priorize sempre o semântico, mesmo quando o número do primitivo bate.
   Use o token do **caso certo**: tabela de lista (barra de filtros + tabela + paginação) usa `space-table-card-padding` (24) e `space-toolbar-content-gap` (16) entre as partes; `space-table-card-gap` (8) é só entre título e tabela, e o padding de Report (20) é só da variante Report. Modal sem rodapé usa embaixo o mesmo padding das laterais (24).
   **Cor pela família do papel:** fundo `surface-*`, texto e ícone `content-*`, traço e borda `stroke-*`. Foco e seleção usam `stroke-focus` (2 px por dentro), nunca `content-default`. Os nomes antigos `focus-ring`, `focus-gap`, `ai-bubble-stroke` e `ai-bubble-background` mudaram para `stroke-focus`, `stroke-focus-gap`, `stroke-ai-bubble` e `surface-ai-bubble`.
   **Confira por número, não só pela imagem:** quando a tela existe no código e no Figma, meça padding e gap de cada contêiner nos dois e confirme o mesmo token (ver a conferência em `docs/guia-de-telas.md`, seção 10).
3. **Grid de 4** no que se vê, **no tamanho final**, não só nos tokens. Controles com 44 de altura. As alturas de linha do texto estão no grid (14 com 20, 12 com 16, 16 e 18 com 24, 22 com 28, 26 com 32, 32 com 40), então uma caixa que cresce pelo texto fecha no grid se os espaços estiverem em token. Linha da tabela tem altura fixa: `size-table-row` (44) ou `size-table-row-two-lines` (60: Body 14 + Body 12 sem gap entre eles), com o conteúdo centralizado e sem padding vertical. Divisórias de 1 px são a exceção. Antes de entregar, meça: no código, `python3 scripts/medir-grid.py <url>`; no Figma, liste todo frame visível cuja altura não seja múltipla de 4.
4. **Tema no contêiner da tela, nunca no componente:** `class="theme"` com `data-style` (futuristic, modern ou clean), `data-mode` (light ou dark) e `data-product`. Um estilo só por tela; nunca misture Glass e Default.
5. **Fundo:** `class="theme background"` no contêiner da tela. Nunca desenhe outro fundo.
6. **Página:** margens de 48 nas laterais e 24 no topo; 32 entre o header e o corpo e entre o menu e o conteúdo; conteúdo até 1440, centralizado. O header segue a mesma largura máxima.
   **Header fixo:** ao rolar, o header fica parado e só o corpo rola, por baixo dele; os 32 entre o header e o corpo viram um fade (máscara no corpo). Sem fundo nem sombra no header. O projeto inicial já faz isso: não refaça a casca.
7. **Navegação:** até 5 áreas, Top Navigation; 6 ou mais, só Side Menu. Side Menu sempre à esquerda; Drawer e chat abrem pela direita.
8. **Header, à direita, sempre nesta ordem:** loja (se houver) · estilo · modo · usuário. O usuário é sempre o último.
9. **Botões:** um Primary por área, na ponta direita. Secondary vira Glass no Futuristic. Texto começa com verbo.
10. **Modais** sempre com fundo sólido; o X a 20 do topo e 20 da direita.
    **Toasts e snackbars** sempre no topo, à direita, a 24 px das bordas da tela, dentro de `.toast-region`, e na variante Default (fundo sólido), em todos os estilos. Nunca embaixo nem centralizados.
11. **Ícones:** Material Symbols Sharp (FILL 1, peso 400, tamanho óptico 24), de `dist/icones.js`, na cor do texto. O símbolo da Zal.ia só em pontos de IA.
12. **Textos** em português do Brasil, curtos, só a primeira letra maiúscula, números no formato brasileiro, sem emoji.
13. **Acessibilidade:** WCAG AA; tudo pelo teclado; botão só com ícone tem `aria-label`.
14. **Na dúvida, siga o README do componente** (`components/<Nome>/README.md`) e copie a estrutura do playground. Não invente comportamentos.

## Onde está cada coisa

| Assunto | Onde |
| --- | --- |
| Governança e uso com IA | [GOVERNANCA.md](GOVERNANCA.md) · [docs/uso-com-ia.md](docs/uso-com-ia.md) |
| Como montar telas (navegação, botões, componentes, tokens) | [docs/guia-de-telas.md](docs/guia-de-telas.md) |
| Como adaptar uma tela existente | [docs/criterios-adaptar-telas.md](docs/criterios-adaptar-telas.md) |
| Projeto inicial | [exemplos/projeto-inicial/](exemplos/projeto-inicial/README.md) |
| Cada componente | `components/<Nome>/README.md` |
| Tokens (com os nomes do Figma) | `tokens/tokens.json` |
| Conferência automática | `scripts/verificar.py` |
