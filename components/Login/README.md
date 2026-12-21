# Login

A tela padrão de entrada dos produtos da AI Suite, em duas versões: com e-mail e senha, ou com a conta Google da Zetti (Email Zetti).

## Propriedades

- **Type:** E-mail e senha · Email Zetti.
- **Style (Figma):** Futuristic · Modern. A tela já vem montada nos dois estilos: no Futuristic, componentes Glass e cartão de vidro sobre a imagem de nuvens do produto; no Modern, componentes Default e cartão branco com sombra sobre o degradê suave.
- **Produto:** troque a logo (Product logo) e o símbolo grande (Product symbol) pelos do produto. A logo de cada produto já traz o "by Zetti", então a tela não tem rodapé.
- **Estilo e modo:** seguem a tela. No Futuristic, os componentes usam as variantes Glass e o cartão vira vidro sobre a imagem de nuvens do produto; no Modern e no Clean, as variantes Default sobre o degradê ou o fundo liso.

## Especificações

- **Página:** fundo do estilo (background-page; imagem de nuvens no Futuristic), conteúdo centralizado
- **Botões de estilo e modo:** Icon Button Secondary (Glass no Futuristic), no canto de cima à direita · 24 do topo · 48 da direita · gap 8 · paleta para o estilo, sol ou lua para o modo
- **Cartão:** Surface · 880 × 576 · padding 24 (space/card/padding) · gap 24 · raio 24, como o Card
- **Arte:** 416 de largura · raio 16 · surface/brand-subtle (a 40% no Futuristic, com o efeito de vidro Effect/Glass por cima; no Modern, cheia e sem efeito) · símbolo do produto com 200 de largura, em brand/primary (content/default na Zetti)
- **Formulário:** sem padding próprio (o do cartão basta) · logo com 24 de altura no topo · conteúdo centralizado na altura, gap 32
- **Título:** Display 26 Medium · content/default · "Bem-vindo ao Painel Techfin"
- **Subtítulo:** Body 14 Regular · content/secondary · gap 8 do título
- **E-mail e senha:** Input Email e Input Password com largura total · gap 16 · linha de opções · Button Primary "Entrar" com largura total
- **Email Zetti:** o bloco de conteúdo é mais estreito, com 340 de largura, centralizado no formulário (o texto continua alinhado à esquerda; a logo fica no topo, à esquerda) · Button Primary "Entrar com Email Zetti" com largura total e o símbolo do Google (20) à esquerda · **logo abaixo, a linha de opções**, com gap 16
- **Linha de opções:** Checkbox "Me manter conectado" à esquerda e Button Tertiary "Esqueci minha senha" à direita

## Tokens

- `background-page`
- `background-image`
- `surface-container`
- `surface-brand-subtle`
- `brand-primary`
- `content-default`
- `content-secondary`

## Tokens de espaço e raio

No código: troque `/` por `-` e use `var(--…)`, por exemplo `var(--space-login-card-access-gap)`. No Figma: coleção Component.

- `space/login-card/access/gap` · 16
- `space/login-card/body/gap` · 32
- `space/login-card/fields/gap` · 16
- `space/login-card/gap` · 24
- `space/login-card/hint/margin-top` · 4
- `space/login-card/options/gap` · 8
- `space/login-card/padding` · 24
- `space/login-card/texts/gap` · 8
- `space/login/actions/gap` · 8
- `radius/login-card` · 24
- `radius/login-card/art` · 16

## Diretrizes

- **Uma tela por produto.** O texto do título pode mudar com o produto; a estrutura não.
- **Símbolo do Google só no botão Email Zetti.** Use a imagem oficial, sem recolorir.
- **Os botões de estilo e de modo ficam no mesmo lugar da barra de topo das outras telas,** para a pessoa já entrar com o tema que prefere.

## Nomes no código e no Figma

- **Componente:** `Login` no Figma (página Telas) = `.login` e `.login-card` no código.
- **Camadas:** Theme actions → `.login__actions`, Card → `.login-card`, Art → `.login-card__art`, Product symbol → `.login-card__symbol`, Form → `.login-card__form`, Product logo → `.login-card__logo`, Body → `.login-card__body`, Texts → `.login-card__texts` (Title, Subtitle), Fields/Access → `.login-card__fields`, Options → `.login-card__options`. Na versão Email Zetti, o cartão leva `.login-card--zetti`.

## O que você fornece

A marcação dentro de um contêiner `.login.theme.background` com `data-style`, `data-mode` e `data-product`, com `dist/zixel-ai.css` carregado. A logo, o símbolo do produto e a imagem do Google são seus. Os botões de entrar são Primary nos dois estilos.
