# Alturas de linha do texto no grid de 4

**Situação:** aplicada na 0.11, aprovada pela UX. A linha de duas linhas da tabela ficou em 60, sem gap entre as duas linhas de texto.

## O problema

As alturas de linha do DS são 120% do tamanho da letra. Nenhuma é múltipla de 4, e toda caixa que se ajusta ao texto sai do grid, mesmo com todos os espaços em token:

| Onde | Conta hoje | Resultado |
| --- | --- | --- |
| Campo com rótulo | rótulo 14 + 4 + campo 44 | 62 |
| Status Tag | 4 + texto 14 + 4 | 22 |
| Linha da tabela com duas linhas | 12 + 17 + 4 + 14 + 12 | 59 |
| Breadcrumbs | texto 17 + padding | 25 |
| Card de KPI | rótulo 17, valor 31, variação 22 e paddings | 115 / 151 |
| Item da Atividade recente | 2 ou 3 linhas de 17 e 14 | 69 / 86 |

A altura fixa por token (já aplicada na linha da tabela) resolve caixa por caixa. Esta proposta resolve na origem.

## O que mudou

| Estilo | Hoje | Proposta |
| --- | --- | --- |
| Display 32 | 38 | 40 |
| Display 26 | 31 | 32 |
| Título 22 | 26 | 28 |
| Título e Corpo 18 | 22 | 24 |
| Título e Corpo 16 | 19 | 24 |
| Título e Corpo 14 | 17 | 20 |
| Corpo 12 | 14 | 16 |
| Corpo 10 | 12 | 12 |

Com isso: campo com rótulo 16 + 4 + 44 = 64; Status Tag 4 + 16 + 4 = 24; linha de duas linhas 12 + 20 + 4 + 16 + 12 = 64 (ou 60 com gap 0); Breadcrumbs 20 + padding.

## O que muda na prática

- Os textos ficam um pouco mais espaçados, principalmente em parágrafos de 14 e 16.
- Muda no DS inteiro: tokens, estilos de texto do Figma, CSS e todas as telas. Precisa revisar a densidade das tabelas e dos cards.
- Depois disso, a maior parte das alturas fixas por token deixa de ser necessária.

## Correções de componente (aplicadas na 0.10)

- **Side Menu recolhido:** era 46 × 46; agora 44 (`size-control`), no CSS e no Figma.
- **Input de texto e de busca (Figma):** o contêiner se ajustava ao conteúdo e ficava com 41; agora tem altura fixa `size/control` (44).
- **Button (Figma):** sem ícone ficava com 41; agora tem altura fixa `size/control` (44).
