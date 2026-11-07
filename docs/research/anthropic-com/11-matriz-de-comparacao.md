# 11 — Matriz de comparação (2026-11-07, revisão 2)

Legenda: **CONCLUÍDO** (medido dentro de ±2 px e/ou testado) · **DIFERENÇA IDENTIFICADA** (existe e foi medida) · **PENDENTE** (não implementado) · **NÃO INSPECIONADO**.
Medições: `08-comparacao-medida.md`, com `?logo=anthropic` (1440: 169/169 · 1024: 149/149 · 768: 147/149 · 390: 119/149 marcos; antes desta revisão: 167 · 138 · 145 · 117). Capturas lado a lado: `docs/design-references/anthropic-com/compare/{orig,local}-<viewport>-<trecho>.png`.

| Área | 1440 | 1024 | 768 | 390 | Observação |
|---|---|---|---|---|---|
| Header: pílulas, ordem, larguras | CONCLUÍDO | CONCLUÍDO (compacto) | CONCLUÍDO (compacto) | CONCLUÍDO | breakpoints 768/1024/1100 medidos |
| Logo (header, menu, footer) | SUBSTITUÍDO | SUBSTITUÍDO | SUBSTITUÍDO | SUBSTITUÍDO | a pedido do Henrique (2026-11-07): nome "Syntropic Studio" em Sora 800 (fonte da empresa), sem selo, que começa inteiro e recolhe para "S/" ao rolar (e volta ao subir), como o original; `?logo=anthropic` mostra o original |
| Dropdowns (5) + colunas Company | CONCLUÍDO | n/a | n/a | n/a | colunas medidas (Research 5+4, Commitments 4+2), pílula preta e chevron girado quando aberto; animação de abertura: NÃO INSPECIONADO |
| Menu em tela cheia | CONCLUÍDO | CONCLUÍDO | — | CONCLUÍDO | acordeões com conteúdo e ordem próprios (Solutions + Sales, Help/Terms em colunas, Privacy choices); Contact Sales com seta; Try Claude do menu: NÃO INSPECIONADO; botões quebram linha no mobile (DIFERENÇA) |
| Busca (`/search`) | PENDENTE | | | | página interna |
| h1 (tamanho, entrelinha, quebras) | CONCLUÍDO | CONCLUÍDO | CONCLUÍDO | CONCLUÍDO | fade de entrada medido |
| Collage: palco, copy, botão | CONCLUÍDO | CONCLUÍDO | min-height 506 (DIFERENÇA 8 px em 900 px) | CONCLUÍDO | |
| Collage: animação | DIFERENÇA IDENTIFICADA | | | | tempos reais; posições finais dos tiles e câmera aproximadas |
| Palco: recuo/crescimento | DIFERENÇA IDENTIFICADA | | | | métrica do original mostra palco cheio no topo após rolar; a curva da mola é estimada |
| Announcements (3 cards) | CONCLUÍDO | CONCLUÍDO | CONCLUÍDO | CONCLUÍDO (medição direta) | hover no título apaga título+descrição; links das linhas sublinham; o script ainda acusa +21 px no card 2 em 390, mas a medição direta dá alturas iguais (437/461 px) — efeito do momento da captura |
| Chip "···" + popover Related articles | CONCLUÍDO | CONCLUÍDO | CONCLUÍDO | CONCLUÍDO | 7 popovers com resumo, constelação de 5 nós, card e View more capturados do original (`related-articles.json`); posição medida (abaixo → acima → direita, melhor encaixe); entrada dos nós é estimada |
| Learn more (grade/carrossel) | CONCLUÍDO | CONCLUÍDO | CONCLUÍDO | CONCLUÍDO (+22 px herdados) | swipe por toque: implementado, sem medição |
| Footer (acordeões, colunas, ícones) | CONCLUÍDO | CONCLUÍDO | CONCLUÍDO | CONCLUÍDO | subitens na linha do gatilho (≥768), layout de 3 colunas ≥1512, logo visível (some sob o header), Customers e Privacy choices, hover que apaga os vizinhos, altura .4s |
| Header sobre o footer | CONCLUÍDO | | | | faixa escura recortada (clip-path) quando o footer passa sob o header |
| Banner de cookies | CONCLUÍDO (simulação local) | | | | "Customize" só fecha (simulação) |
| Clicáveis mapeados | 142/142 · hrefs 62/62 em `links.ts` | | | | `09-inventario-clicaveis.md` |
| Páginas de destino | PENDENTE | | | | rota `/destino-pendente`; ver `docs/PLANO-PAGINAS-INTERNAS.md` |
