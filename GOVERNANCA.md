# Governança do Zixel AI Suite

> **Rascunho.** Os pontos marcados com **[a definir]** ainda precisam de decisão.

## 1. Um ponto de partida

O Zixel AI Suite e o projeto inicial são **o começo**, e não o formato final dos nossos produtos web.

- **O design system ainda pode mudar:** componentes, tokens e regras.
- **A base das telas ainda pode mudar:** header, menu lateral, largura e modelos de página.
- **Um produto pode criar identidade própria**, usando o design system. Isso não quer dizer que todos os produtos vão continuar iguais.
- **Toda mudança de padrão e toda identidade de produto passam pelos departamentos de UX e de Produto**, para avaliação e entendimento.

## 2. Uso com inteligência artificial

O repositório dá autonomia para criar telas com IA. Essa autonomia é para **explorar ideias**, e não para criar produtos finais.

| Uso | Precisa de validação? |
| --- | --- |
| Uso interno, dentro do próprio departamento | Não |
| Protótipos para apresentações internas | Não |
| POCs e testes de conceito | Não |
| **Mostrar ou entregar a um cliente** (telas, protótipos, demonstrações ou produtos) | **Sim:** passa antes pela equipe de Produto e pela UX |

- **É estritamente proibido** mostrar um produto a um cliente sem passar antes pela equipe de Produto.
- **Quem valida:** UX e Produto. Conforme a complexidade, o Desenvolvimento também. **[a definir]** os critérios de complexidade.
- **Por quê:** o que a IA gera parece pronto, mas nem sempre tem a arquitetura certa nem segue as regras de negócio dos nossos produtos. O design system garante a aparência e os componentes; não garante que a tela funcione como o negócio precisa.

Detalhes em [docs/uso-com-ia.md](docs/uso-com-ia.md).

## 3. Papéis

| Papel | Responsabilidade | Quem |
| --- | --- | --- |
| **Responsável pelo design system** | Avalia os pedidos, decide as mudanças, cuida do Figma e da documentação e revisa as telas | Bruna Ferrari (UX) |
| **Produto** | Valida o que vai a cliente e as identidades de produto | Daisy Amaral (Produto) |
| **Desenvolvimento** | Participa das validações técnicas | Mauro Douglas (Desenvolvimento) |
| **Código do repositório** | Implementa as mudanças (componentes, tokens e arquivos gerados) | **[a definir]** |

## 4. Fluxo de mudança

1. **Pedido:** qualquer pessoa registra o que precisa, onde e por quê.
2. **Avaliação:** UX e Produto decidem se entra e com qual prioridade.
3. **Figma:** a UX desenha ou ajusta. **Nada entra no código sem estar no Figma.**
4. **Documentação:** README do componente, guia de telas e playground.
5. **Código:** `dist/`, `tokens/` e o projeto inicial, conferidos contra o Figma.
6. **Versão:** registrada no [CHANGELOG](CHANGELOG.md) e avisada aos times.

## 5. Versões

O número diz **em que fase o design system está** e **o quanto quem usa precisa se preocupar** ao atualizar. A lógica é a mesma do Zixel UI.

### Fase de teste: números começando com 0

| Versão | O que significa |
| --- | --- |
| **0.1 · POC** | Primeira entrega (esta) |
| **0.2, 0.3…** | Cada entrega nova sobe o segundo número |
| **0.x · MVP** | Quando UX e Produto decidirem que deixou de ser POC, a próxima entrega leva o rótulo MVP |

- **Enquanto começar com 0, tudo pode mudar**, inclusive o que quebra telas. Quem usa deve ler o CHANGELOG a cada versão.
- **Quem decide a troca de fase** (POC → MVP → 1.0): UX e Produto, juntos.

### Primeira versão oficial: 1.0

Sai quando UX e Produto aprovarem o design system e a base das telas. A partir dela, o rótulo de fase deixa de ser usado.

### Depois da 1.0

| Versão | Quando usar | Exemplos |
| --- | --- | --- |
| **1.1, 1.2…** | Novidades e correções **que não quebram nada**: atualizar é seguro | Um componente novo; uma variante nova; uma regra de uso nova; uma correção |
| **2.0** | Mudanças que **podem quebrar telas existentes** | Renomear ou remover um componente ou token; mudar a casca das telas |

- **Mudanças de 2.0** são avisadas com antecedência, explicando o que precisa ser revisado.

### Registro

- **CHANGELOG:** cada versão com número, fase e mês: "0.1 · POC (dezembro de 2026)".
- **GitHub:** cada versão ganha uma tag e uma release com o número (`v0.1`, `v0.2`, `v1.0`). Isso é **automático**: basta registrar a versão no CHANGELOG, numa linha `## X.Y · Fase (mês)`, e enviar para a `main`. A automação (`.github/workflows/versao.yml`) cria a tag no commit que adicionou essa linha e a release com as notas da versão.

## 6. Antes de abrir o repositório

- **Licença das fontes:** a Neue Montreal (Pangram Pangram) e a Recital (Optimo) são fontes comerciais. Os arquivos de `fonts/` foram gerados a partir dos arquivos originais enviados pelo marketing, mas os arquivos não dizem qual licença foi comprada. Falta o comprovante de compra, com o tipo de licença (Desktop, Web ou App). Até isso ser confirmado, o repositório fica **privado**.
