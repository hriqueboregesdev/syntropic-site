# Plano das páginas internas (não implementadas — aguardando aprovação da home)

Derivado do inventário de 142 clicáveis (`research/anthropic-com/09-inventario-clicaveis.md`). As rotas locais seguem o caminho original e, por enquanto, caem em `/destino-pendente`. Complexidade: B (baixa), M (média), A (alta). **Layout e interações das páginas internas NÃO foram inspecionados**; colunas "layout" e "componentes" são hipóteses a validar na hora da reconstrução.

| Ordem | Página (URL original) | Relação com a home | Layout | Componentes prováveis | Complexidade |
|---|---|---|---|---|---|
| 1 | /news | header, menu | índice com filtros | lista de cards, filtros, paginação | M |
| 2 | /claude-haiku-5-5, /claude-sonnet-5-5, /claude-opus-5-5 | 3 cards | artigo | cabeçalho de post, corpo rich text, mídia | M |
| 3 | /claude/haiku, /claude/sonnet, /claude/opus (+ /claude/fable, /claude/mythos) | links "Model Details" e footer | página de produto | hero, tabelas, CTAs | A |
| 4 | /research (+ times: alignment, interpretability, economics, frontier-red-team, societal-impacts) | dropdown Research | índice + times | grid de publicações | M |
| 5 | /institute, /constitution, /responsible-scaling-policy, /news/core-views-on-ai-safety | Learn more | artigo longo | rich text, índice lateral | M |
| 6 | /company, /company/leadership, /careers, /events, /claude-corps, /economic-futures | Company | institucional | grids de pessoas/vagas | M–A |
| 7 | /policy, /policy-on-the-ai-exponential, /transparency, /threat-intelligence, /beneficial-deployments | Policy / Commitments | artigo/índice | rich text | M |
| 8 | /public-benefit-charter, /public-benefit-report | CTA do collage | relatório | seções longas, mídia | A |
| 9 | /search | ícone de busca | busca | campo, resultados (simulação local) | M |
| 10 | /legal/* e /document/*-system-card | footer, cards | documento/PDF | rich text; PDFs como referência | B–M |
| — | claude.com/*, claude.ai, platform.claude.com, redes sociais, mailto: | externos | — | permanecem como destino documentado (sem serviço real) | — |

Regra: reconstruir uma página por vez, cada uma com captura, medição (`scripts/compare.mjs` com `LOCAL_URL`/rota) e testes.
