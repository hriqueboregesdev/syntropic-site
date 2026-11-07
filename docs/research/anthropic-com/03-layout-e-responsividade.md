# 03 — Layout e responsividade

## Desktop 1440×900 (verificado, conteúdo 1425px)
- Header sticky 84px; pílulas 28px de altura, x inicial 80. Container: margem lateral 80 → 1265 útil.
- h1: top 132 (84 + 48 de spacer), 1265×153, 3 linhas.
- Seção Public Benefit: top 285, altura 898, canvas 1425×802 em y=333 (48 de respiro). Copy centralizada (x80, w1265, h282) sobre o canvas. **Scroll-linked:** com scroll 0 o bloco do canvas aparece inset (~52px por lado, visto em screenshot); com scroll ≥ ~285 ocupa 100% da largura (`growTiming: bottomEnters`, scroll offset `["end end","start 25%"]`).
- Announcements: top 1183, 3 cards 411×445 (x 80/507/934, gap 16), padding 32, bg #f5f4ed, raio ~16.
- Learn more: top 1707, altura 709, bg #faf9f5. Título 13px bold entre duas linhas. 4 `li` 320×527 (pitch ~320.5), imagem 4:5.
- Footer: top 2416, altura 788, tema slate. Acordeões a partir de x≈506 (largura ≈835), linhas de 52px. Rodapé inferior: © + ícones sociais (x80); "Our mission" (x506); "Log in" (x940).
## Mobile 390×844 (viewport efetivo 375) — verificado
h1 25px; collage 375×760; cards empilhados 311 de largura (x32); Learn more vira carrossel horizontal (cards 229×457, snap); footer com logo "A\" no topo, acordeões em largura total, "Our mission", "Log in", ©, sociais em coluna. Sem overflow horizontal (scrollW=375).
## Pendente
1024×768 e 768×1024 ainda não capturados (ver continuidade).

## Atualização 2026-11-07 — breakpoints medidos (14 larguras, de 390 a 1920)
- Margem do grid: 32 (<768) · 48 (768–1279) · 80 (≥1280). Grid de 12 colunas e calha de 16 a partir de 768.
- Header: só o mark (<1024; caixa do logo 170×24 a partir de 768) · wordmark à esquerda (1024–1099) · navegação completa com logo centralizado (≥1100).
- h1: padding superior 24/32/48 (<768 / 768–1279 / ≥1280); entrelinha 1,3 abaixo de 1280 e 1,25 acima. Fonte = 25 + 23·r px, com r = (100vw − 390)/1530.
- Collage: altura `100svh − 84` (<768); 16:9 com mínimo 506 (≥768). Copy com 100vw−96 / 8 colunas / 6 colunas.
- Announcements: empilhados até 1279 px, 3 colunas a partir de 1280.
- Learn more: carrossel com 1,33 card (<768) ou 2,4 cards (768–1279); grade de 4 a partir de 1280.
- `html { scrollbar-gutter: stable }`, igual ao original.
