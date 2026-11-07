# 05 — Animações e interações (medidas em 2026-11-07)

Fonte: `getComputedStyle`, `document.getAnimations()` e amostragem temporal no Chromium. "Estimado" = não verificável no original.

## Entrada da página
| Elemento | Medido | Implementação |
|---|---|---|
| h1 | opacidade 0→1, início ≈0,45 s, ~1,5 s, curva ease-out (amostras 0,17@0,58 s … 1,0@1,98 s) | `.a-h1-in`: 1,5 s, delay 0,4 s, `cubic-bezier(.215,.61,.355,1)` |
| Collage (canvas 2D) | linha do tempo de 12,6 s (beats extraídos do bundle público), depois flutuação | `collage/engine.ts`; congelável com `?collage=final` |
| Palco do collage | recuo inicial 30/32/52 px (<768 / 768–1279 / ≥1280) que some ao rolar; depois de crescer, não volta | `public-benefit.tsx` (curva de mola **estimada**) |

## Hover, foco e transições
| Elemento | Repouso → hover | Transição |
|---|---|---|
| Pílula-link (News, busca) | bg #f5f4ed → #e8e6dc; texto #3d3d3a → #141413 | .2s ease-in-out |
| Pílula com menu (Research…) | → bg/borda #141413, texto #faf9f5 (igual ao estado aberto) | .15s ease-in-out |
| Título do card (h3) | #141413 → #87867f | cor .2s ease-out |
| Read announcement | bg #e8e6dc → #dedcd1; texto #30302e → #141413 | .2s ease-in-out |
| Model/System card (dd) | #5e5d59 → #141413 | cor .2s |
| Chip "···" | bg #e8e6dc → #dedcd1 | .2s |
| Título do Learn more | #2f2e2c → #87867f | .2s ease-out |
| Ícones sociais (footer) | #b0aea5 → #faf9f5 | .15s |
| Accept all cookies | bg #faf9f5 → #f0eee6 | .2s cubic-bezier(.77,0,.175,1) |
| Foco (teclado) | outline 2px sólido #154c92, offset 4px; no tema escuro #90c3f6 | — |

## Menus
- **Dropdowns do header:** abrem ao clicar, painel branco com raio 16, borda #dedcd1, sombra 0 4px 24px rgb(0 0 0 / 5%). Fecham com Esc, com clique fora ou ao abrir outro. A animação do painel não foi medida.
- **Menu em tela cheia (hambúrguer):** fade de opacidade em 150 ms ease. Acordeões animam a altura em 100 ms ease-out. Abrir o menu trava o scroll do body e leva o foco ao botão Close; Esc fecha.
  - Coluna de notícias (desktop): loop vertical infinito movido pela roda do mouse sobre a coluna (300 px de roda = 300 px de deslocamento, medido).
  - Mobile: faixa horizontal com contador.
- **Carrossel do Learn more (<1280):** controles "Previous/Next slide" e contador mono "01 / 04". O anterior fica desabilitado no início. O deslocamento é por transform; duração e curva são **estimadas** (0,5 s, cubic-bezier(.77,0,.175,1)).

## Movimento reduzido
Collage vai direto ao estado final, pausado (botão "Play animation"). Transições CSS ficam em 0,01 ms. O carrossel não anima. O comportamento do original com reduced motion **não foi verificado**.
