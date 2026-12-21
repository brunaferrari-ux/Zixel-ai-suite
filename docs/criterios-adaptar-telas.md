# Critérios para adaptar uma tela ao Zixel AI Suite

Use sempre que for pedido para adaptar uma tela (protótipo, print, Figma) ao design system e ao novo visual. Confira cada item antes de mostrar a proposta.

## 1. Tudo vem do design system
- Só componentes do DS (Button, Icon Button, Input, Checkbox, Card…), nas variantes certas. No Figma, sempre instâncias dos componentes, nunca cópias desenhadas.
- Cores, espaços, raios, tipografia e efeitos só por token. Nada de valor solto.
- Espaço e raio, nesta ordem: token do componente (`space/button/padding-x`, `radius/card`…) → token de layout (`space/page/margin-x`, `space/section/gap`, `space/grid/gap`, `space/page-header/gap`, `space/toolbar/gap`, `space/form/field-gap`…) → primitivo (`Dimension/*`, `Radius/*`) só quando nenhum servir, avisando o que faltou. Priorize sempre o semântico, mesmo quando o número do primitivo bate. No código, os mesmos nomes com `-` no lugar de `/`.
- Medidas na regra do 4 no que se vê (texto, desenho do ícone, borda). Números que vêm da área de clique de um botão de ícone (como 6 = (32 − 20) ÷ 2) são derivados e ficam como estão. Controles com 44 de altura.

## 2. Espaçamento coerente com os componentes
- Um contêiner tipo cartão segue o Card: padding 24 (`space/card/padding`), raio 24, gap 16 ou 24. Não some o padding do cartão com o padding interno: o conteúdo fica a 24 da borda.
- Elementos internos com raio menor (16 ou 12), de forma concêntrica.
- Distâncias iguais dos dois lados (arte e formulário, topo e base).

## 3. Estilo, modo e produto
- Três estilos: Futuristic (variantes Glass sobre a imagem de nuvens do produto), Modern (Default sobre o degradê suave) e Clean (Default sobre fundo liso). Claro e escuro.
- Modern e Clean usam o mesmo traço cinza (`stroke/neutral`) em campos, botões secundários e contêineres.
- Futuristic = tudo Glass, com o vidro universal (o mesmo em tudo; só os estados mudam).
- Exceção: modais (Form Modal e Confirm Dialog) nunca usam vidro. Fundo sólido `surface/base`, e os campos dentro deles no visual Default.
- Logo e símbolo do produto certo. A logo já tem "by Zetti": não repita em rodapé.
- Barra superior = App Header do DS (à direita: loja · estilo · modo · usuário).

## 4. Fundos
- As prévias de componentes (playground, storybook, DS) têm um fundo próprio para mostrar o vidro: ele não muda.
- A imagem de nuvens (Futuristic) e o degradê suave (Modern) são o fundo das TELAS. No código, `class="theme background"` no contêiner da tela já traz a imagem. Nunca desenhe outro fundo.

## 5. Antes de entregar
- Mostre a proposta antes de mudar o DS, o Figma ou o playground.
- Não mexa no que não foi pedido.
- No Figma, confira pelo desenho exportado, não só pelas propriedades.
- Nada de redimensionar que quebre: filhos que ocupam a largura toda em Fill.
- Rode `python3 scripts/verificar.py` no projeto.
- Lembre que é para uso interno: para ir a um cliente, passa antes pela UX e pelo Produto.
