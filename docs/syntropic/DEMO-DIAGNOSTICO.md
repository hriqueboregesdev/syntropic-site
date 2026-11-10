# Demonstração "Diagnóstico": primeira aplicação da arte original Syntropic

Claude 02, 07/11/2026. Passagem registrada na issue #59 de `hriqueboregesdev/syntropic-studio`.

## Base consultada
- Repositório `hriqueboregesdev/syntropic-studio`, branch `codex/consolidar-arte-original`, commit `2da9e00315c4db900a54fc58d00e65ea90807de0` (PR #58). Conferido via API: o branch é idêntico a esse SHA.
- Lidos: `AGENTS.md` e, em `contexto/marca/sistema-ilustracao/`, os arquivos README, PARA-CLAUDE02-SITE, MANUAL-DO-ESTILO v1.1, CATALOGO + `especificacoes/catalogo.json`, PEDIR-IMAGENS-AO-CODEX, CHECKLIST-DE-REVISAO, COMUNICACAO, `modelos/componente.html` e `modelos/ilustracao.css`. Também `contexto/marca/v5-editorial/tipografia.css` e o Guia Visual v1.1 (PDF).

## Arquivos copiados sem alteração
| Destino | Origem (no SHA acima) | SHA-256 |
|---|---|---|
| `public/syntropic/ilustracao/02_clareza_para_decidir.png` (1254×1254, RGB opaco) | `contexto/marca/sistema-ilustracao/estudos-editoriais/02_clareza_para_decidir.png` | `317ccde9c406eaca303e17fd622c8950b184d8521f15809ffd45bbde37f8c061` (confere com o catálogo) |
| `public/fonts/syntropic/v5-editorial/newsreader-latin-opsz-normal.woff2` | `contexto/marca/v5-editorial/fontes/` | `6e4f2958…d101` |
| `public/fonts/syntropic/v5-editorial/newsreader-latin-ext-opsz-normal.woff2` | idem | `45683de0…1278` |
| `public/fonts/syntropic/v5-editorial/instrument-sans-latin-wdth-normal.woff2` | idem | `8b74e9bc…caf2` |
| `public/fonts/syntropic/v5-editorial/instrument-sans-latin-ext-wdth-normal.woff2` | idem | `f21fc648…e779` |
| `public/fonts/syntropic/v5-editorial/LICENSE-*-OFL.txt` | idem | licenças SIL OFL 1.1 |

**Estado da arte:** "Clareza para decidir" é um **estudo em revisão artística**. A página o identifica na legenda e na nota. Não há aprovação de Henrique para uso público.

## Aplicação
- Componente `src/components/sites/syntropic/diagnostico-demo.tsx`, inserido na home logo após o hero.
- PNG inteiro, com `width`/`height` 1254, `object-fit: contain`, largura fluida, altura automática e proporção 1:1, sobre superfície Ivory igual ao fundo do PNG. Sem crop, filtro, blend mode, transform ou sombra.
- Usa `<img>` direto para servir a matriz original. Derivados WebP/AVIF ficam para uma etapa com comparação visual.
- Título em Newsreader 500. Texto em Instrument Sans 400. Passos e números em 500 com `tabular-nums`. Etiqueta, títulos menores e botão em 680, largura 96%. Sem itálico, sem mono.
- Texto de destaque em Clay 700 `#A5462B`. Botão Clay com texto Dark.
- Os textos são de **demonstração**, escritos na voz da marca. Só o CTA "Fazer o diagnóstico grátis" vem de `VOZ-DA-MARCA.md`. Não são copy aprovada.
- Layout em uma coluna abaixo de 1024 px e em duas colunas a partir de 1024 px. Arte com no máximo 560 px (640 px a partir de 1024 px).

## Verificação executada (`node scripts/check-diagnostico.mjs`)
| Largura | Arte (px) | 1:1 | Rolagem horizontal | Dentro da tela |
|---|---|---|---|---|
| 360 | 281 × 281 | sim | não | sim |
| 768 | 560 × 560 | sim | não | sim |
| 1440 | 596,5 × 596,5 | sim | não | sim |

- Contraste medido no fundo Ivory real:

  | Elemento | Contraste |
  |---|---|
  | Título Dark | 17,5:1 |
  | Etiqueta Clay 700 | 5,68:1 |
  | Nota #63615B | 5,88:1 |
  | Botão Dark sobre Clay | 5,9:1 |

- Fontes carregadas: Newsreader e Instrument Sans (`document.fonts.check`).
- Capturas em `docs/syntropic/capturas/diagnostico-{360,768,1440}.png`; dados em `diagnostico-verificacao.json`.
- E2E: o teste "Syntropic — demonstração de diagnóstico" roda nas 3 larguras. A suíte toda passou duas vezes seguidas: 46/46.
- O círculo "N" visto nas capturas é o indicador do Next.js em modo de desenvolvimento e não aparece em produção.

## Correção feita no caminho
Em 360 px, o header renderizava antes da hidratação o nome completo "Syntropic Studio" em fluxo e passava 28 px da largura da tela. O problema era intermitente e anterior a esta seção. Agora as duas variantes ("S/" abaixo de 1024 px; nome animado a partir de 1024 px) saem no HTML e o CSS escolhe qual mostrar. O comportamento depois da hidratação é o mesmo de antes.

## Pendências (pedidas ao Codex pela issue #59)
- Cena inédita: pessoa prendendo cartões de projeto em um mural, com recorte Blue. Estado: aguardando Codex.
- Hero/mosaico e miniaturas de "relacionados": decisão pendente; não recortar cenas.
