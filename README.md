# Zixel AI Suite

Design system dos produtos web com IA da Zetti: **Vyzio, Taxz, Geniuz, Zal.ia, B.it e Zetti**. Serve para protótipos de alta fidelidade, POCs e telas internas, feitos por pessoas ou por IAs.

> **Versão 0.1 · POC · ponto de partida.** O design system e a base das telas ainda podem mudar, e um produto pode ganhar identidade própria usando o design system. Toda mudança de padrão passa pelos departamentos de UX e de Produto. O Figma é a fonte da verdade.

## Uso com inteligência artificial

O repositório foi feito para que uma IA crie telas consistentes: as regras obrigatórias estão no **[AGENTS.md](AGENTS.md)** (o Claude Code lê pelo `CLAUDE.md`).

- **Pode, sem validação:** uso interno, protótipos para apresentações internas e POCs.
- **Não pode:** mostrar ou entregar a um cliente sem passar antes pela equipe de **Produto** e pela **UX**.

Ver [GOVERNANCA.md](GOVERNANCA.md) e [docs/uso-com-ia.md](docs/uso-com-ia.md).

## Começando

1. Abra `exemplos/projeto-inicial/index.html` no navegador para ver a casca.
2. Copie a pasta para o seu projeto e troque o `CONFIG` no começo do `app.js`.
3. Monte as páginas com os componentes. Consulte o `playground/index.html` (todos os componentes e estados) e o `storybook/index.html` (documentação).
4. Rode `python3 scripts/verificar.py <sua-pasta>` antes de entregar.

## Estrutura

```
zixel-ai-suite/
├── AGENTS.md          Regras obrigatórias para IAs (CLAUDE.md aponta para ele)
├── GOVERNANCA.md      Ponto de partida, validação e fluxo de mudança
├── CHANGELOG.md       Versões e pendências
├── dist/              Arquivos prontos: zixel-ai.css, icones.js, marcas.js
├── tokens/            tokens.json (com os nomes do Figma) e design-system.json
├── components/        Um README e uma prévia por componente
├── docs/              Guia de telas, critérios para adaptar telas, fundamentos e uso com IA
├── exemplos/
│   ├── projeto-inicial/   Casca comum + modelos de página (o ponto de partida)
│   └── vyzio/             Protótipo completo, só como referência
├── playground/        Todos os componentes, estados, medidas e código
├── storybook/         Documentação navegável
├── assets/            Logos, planos de fundo e ícones em SVG
├── fonts/             Neue Montreal
└── scripts/           verificar.py
```

**Não edite `dist/` à mão:** ele é gerado a partir do design system.

## Tema

No contêiner da tela (normalmente o `<html>`): `class="theme"` com `data-style` (`futuristic`, `modern`, `clean`), `data-mode` (`light`, `dark`) e `data-product` (`zetti`, `vyzio`, `taxz`, `geniuz`, `zalia`, `bit`). Para o plano de fundo do estilo, `class="theme background"`.

## Regras de contribuição

1. **O Figma é a fonte da verdade.** Toda mudança visual começa no Figma.
2. **Tokens sempre.** Nenhuma cor, espaço, raio ou tamanho solto.
3. **Nada fora do Figma** entra no código.
4. **Mudanças passam pela UX e pelo Produto** (ver [GOVERNANCA.md](GOVERNANCA.md)).

## Antes de abrir o repositório

A Neue Montreal é uma fonte comercial. Até a licença web ser confirmada, o repositório fica **privado**.
