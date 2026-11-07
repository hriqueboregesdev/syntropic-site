# 11 — Matriz de comparação (2026-11-07)

Legenda: **CONCLUÍDO** (medido dentro de ±2 px e/ou testado) · **DIFERENÇA IDENTIFICADA** (existe e foi medida) · **PENDENTE** (não implementado) · **NÃO INSPECIONADO**.
Medições: `08-comparacao-medida.md` (1440: 167/169 · 1024: 138/149 · 768: 145/149 · 390: 117/149 marcos). Capturas lado a lado: `docs/design-references/anthropic-com/compare/{orig,local}-<viewport>-<trecho>.png`.

| Área | 1440 | 1024 | 768 | 390 | Observação |
|---|---|---|---|---|---|
| Header: pílulas, ordem, larguras | CONCLUÍDO | CONCLUÍDO (compacto) | CONCLUÍDO (compacto) | CONCLUÍDO | breakpoints 768/1024/1100 medidos |
| Logo (wordmark 170 px, mark) | CONCLUÍDO | CONCLUÍDO | CONCLUÍDO | CONCLUÍDO | crossfade simples no lugar da animação Lottie: DIFERENÇA IDENTIFICADA |
| Dropdowns (5) + colunas Company | CONCLUÍDO | n/a | n/a | n/a | animação de abertura: NÃO INSPECIONADO |
| Menu em tela cheia | CONCLUÍDO | CONCLUÍDO | — | CONCLUÍDO | Try Claude do menu abre popover (comportamento original NÃO INSPECIONADO); botões quebram linha no mobile (DIFERENÇA) |
| Busca (`/search`) | PENDENTE | | | | página interna |
| h1 (tamanho, entrelinha, quebras) | CONCLUÍDO | CONCLUÍDO | CONCLUÍDO | CONCLUÍDO | fade de entrada medido |
| Collage: palco, copy, botão | CONCLUÍDO | CONCLUÍDO | min-height 506 (DIFERENÇA 8 px em 900 px) | CONCLUÍDO | |
| Collage: animação | DIFERENÇA IDENTIFICADA | | | | tempos reais; posições finais dos tiles e câmera aproximadas |
| Palco: recuo/crescimento | DIFERENÇA IDENTIFICADA | | | | métrica do original mostra palco cheio no topo após rolar; a curva da mola é estimada |
| Announcements (3 cards) | CONCLUÍDO | CONCLUÍDO | CONCLUÍDO | DIFERENÇA (card 2: +21 px) | quebra de linha diferente em 1 card no mobile |
| Chip "···" | DIFERENÇA IDENTIFICADA | | | | só alterna o ícone; o conteúdo relacionado do original NÃO foi inspecionado |
| Learn more (grade/carrossel) | CONCLUÍDO | CONCLUÍDO | CONCLUÍDO | CONCLUÍDO (+22 px herdados) | swipe por toque: implementado, sem medição |
| Footer (acordeões, colunas, ícones) | CONCLUÍDO | +3 px | CONCLUÍDO | CONCLUÍDO | link de missão atualizado |
| Banner de cookies | CONCLUÍDO (simulação local) | | | | "Customize" só fecha (simulação) |
| Clicáveis mapeados | 142/142 · hrefs 62/62 em `links.ts` | | | | `09-inventario-clicaveis.md` |
| Páginas de destino | PENDENTE | | | | rota `/destino-pendente`; ver `docs/PLANO-PAGINAS-INTERNAS.md` |
