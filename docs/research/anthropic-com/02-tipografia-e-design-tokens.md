# 02 — Tipografia e design tokens

**Fonte dos dados:** computed styles + CSS variables (`:root`) da home em 2026-11-02. Escala fluida: `--responsive-scale-min-breakpoint 390px`, `max 1920px`.

## Fontes (carregadas, WOFF2 variáveis) — ver 06
anthropicSans (Roman/Italic), anthropicSerif (Roman/Italic), anthropicMono (Roman/Italic). **Direitos: proprietárias da Anthropic; uso apenas local/privado de estudo; pendente de autorização.**

## Cores (verificado)
gray-000 #fff · 050 #faf9f5 (fundo da página) · 100 #f5f4ed · 150 #f0eee6 · 200 #e8e6dc · 250 #dedcd1 · 300 #d1cfc5 · 400 #b0aea5 · 500 #87867f · 600 #5e5d59 · 700 #3d3d3a · 750 #30302e · 800 #262624 · 950 #141413 (texto/footer).
Acentos: clay #d97757 / #c6613f, oat #e3dacc, olive #788c5d, sky #6a9bcc, fig #c46686, iris #dfdbfd, periwinkle #cde2fb.
Temas: `theme-ivory` (bg 100 #f5f4ed), `theme-slate` (footer, #141413).

## Espaçamento/grid
`--grid-columns 4`, `--grid-margin 32px` (mobile) / **80px** em 1440, `--grid-gutter 16px`, `--grid-max-width 1920px`. Escala: 2,4,8,12,16,24,32,48,64,80,96,128,200. Raio xs 4px; pílulas 999999px.

## Texto (desktop 1440, medido)
| Elemento | Família | Tam/Entrelinha | Peso | Cor |
|---|---|---|---|---|
| h1 lead | Sans | 40.78/50.98 | 600 | #141413 |
| h1 resto | Serif | 40.78/50.98 | 400 | #141413 |
| h3 card | Sans | 21.37/26.72 | 700 | #141413 |
| corpo card | Sans | 14.69/22.03 | 400 | #30302e |
| meta (data, categoria) | Sans | 13/20.02 | 400 | #5e5d59 |
| botões nav | Sans | 13/20 | 400 | — |
| mono (contador) | Mono | 11/16.5 | 400 | #5e5d59 |
Mobile 390: h1 25px/32.5px, letter-spacing -0.25px.

## Estimativas/limitações
letter-spacing de desktop e tamanhos do título do collage (≈48px) e do footer ainda não medidos → ver 07.
