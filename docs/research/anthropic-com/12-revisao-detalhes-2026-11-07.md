# 12 — Revisão de detalhes (2026-11-07, a partir dos prints e vídeos do Henrique)

Fonte: prints do original (dropdowns, cards, Learn more, footer, menu em tela cheia), vídeo 1 (animação do logo)
e vídeo 2 (passeio pelo site). Tudo foi medido de novo no original com Playwright antes de implementar.

## Implementado nesta revisão

| Item | O que o original faz (medido) | Na réplica |
|---|---|---|
| Chip "···" | 36×18, borda 1px, fundo gray-200 → hover gray-250; aberto = botão primário (preto) com X; ícones cruzam em .25s (opacity + scale .25→1) | `more-chip.tsx` |
| Popover "Related articles" | `role=dialog`, 320px, p-16, gap 12, raio 16, borda gray-250, sombra `0 4px 5px rgba(0,0,0,.07)`, entra com scale(.95)+opacity 150ms. Título 15→17px bold; resumo 13px gray-600; constelação SVG 280×105 com 5 nós (r 10,73; atual com anel), 4 arestas; 1 card (11px eyebrows, título 13px em 3 linhas) e botão "View more" | dados de `related-articles.json` (`scripts/capture-related.mjs`), miniaturas por `scripts/fetch-related-images.mjs` |
| Posição do popover | abaixo do chip (+8px), alinhado ao início com −16px; sem espaço, acima; sem espaço nos dois, à direita; alinhamento "end" quando estoura a lateral; limite superior 100px (header + 16) | `place()` em `more-chip.tsx` |
| Hover dos cards | hover/foco no título apaga título e descrição para gray-500 (.2s ease-out); o link do título cobre o bloco (Announcements) ou o card (Learn more) | classes `.a-card*` |
| Linhas Model Details / System Card | 14→15px; o rótulo do link sublinha no hover | `.a-row-link` |
| Dropdowns | colunas fixas: Research 5+4, Commitments 4+2; pílula preta e chevron girado quando aberto | `split` em `links.ts` |
| Footer | gatilho 52px, 16→17px gray-500; aberto/hover branco; outros apagam para gray-600; a partir de 768px os subitens sobem para a linha do gatilho (colunas 4–8 de 8; ≥1512: 3–6 de 6), 52px cada, gray-400; ≥1512 layout logo/sidebar 3 col · acordeões 6 col · missão 2 col; altura+opacidade .4s cubic-bezier(.4,0,.2,1). Company ganhou "Customers ↗"; Terms começa com o botão "Privacy choices" | `footer.tsx` |
| Logo do footer | wordmark ≥1280, símbolo abaixo; some (opacity .15s) quando o footer chega a 164px do topo | `footer.tsx` |
| Header sobre o footer | o footer escuro passa sob o header e a parte sobreposta fica escura (pílulas #262624, borda #3d3d3a) | camada `.a-header-dark` com clip-path |
| Menu em tela cheia | acordeões com conteúdo próprio: Solutions sem "Managed Agents" e com "Sales"; Help e Terms em duas colunas na ordem do original; Status aponta para status.anthropic.com (no footer é status.claude.com); "Contact Sales →" com seta e "Download app" sem ícone | `menuGroups` em `links.ts` |
| Privacy choices | abre as preferências de cookies | reexibe o banner local (`openCookieSettings`) |

## Substituição autorizada: nome da Syntropic no lugar do logo

O vídeo 1 mostra a animação do logo do header: o "A\" se abre em "ANTHROP\C" com as letras surgindo em cascata,
primeiro cinza e depois escuras, e se fecha de novo ao rolar. O Henrique pediu, em 2026-11-07:
- trocar a animação pela da Syntropic Studio;
- não usar o selo, só o nome, centralizado e reagindo ao scroll;
- a mesma animação de abertura do site;
- a fonte da empresa;
- aplicar também no menu e no footer.

Correção do mesmo dia (vídeo 1 revisto a 12 fps): o original **começa inteiro** e não anima ao carregar.
Ao recolher, as letras do meio somem em cerca de 120ms enquanto o "A" e a "\\" se juntam no centro; ao abrir,
os dois se afastam primeiro e as letras voltam depois, cinza e então escuras.

Como foi feito:
- **Fonte:** Sora 800, o mesmo arquivo `sora-syntropic-800.woff2` da página no ar
  (`hriqueboregesdev/syntropic-studio/site-em-breve/fonts`), com as regras de `.marca-nome`: 20px,
  letter-spacing −0,03em, line-height 1. Nada foi alterado no repositório da Syntropic.
- **Recolher (rolar para baixo, ≥1100px):** "Syntropic Studio" → "S/". As letras somem (120ms) enquanto o "S" e a
  "/" deslizam até formar "S/" centralizado (350ms, cubic-bezier(.65,0,.35,1)). A "/" sai do espaço entre as palavras.
- **Abrir (rolar para cima):** caminho inverso. "S" e "/" se afastam; depois de 240ms as letras reaparecem
  (opacidade .18s, cor cinza → escura .3s) e a "/" some no espaço entre as palavras.
- **< 1024px:** só "S/", à esquerda, como o "A\" do original.
- **Footer:** nome inteiro a partir de 1280px e "S/" abaixo disso, como o wordmark e o "A\" do original.
- **Menu em tela cheia:** "S/" no mobile.
- **Movimento reduzido:** sem animação com `prefers-reduced-motion`.
- **Comparação:** `?logo=anthropic` mostra o logo original em todos os lugares (usado por `scripts/compare.mjs`).

## Ainda diferente ou não inspecionado

- Entrada dos nós da constelação (escala com cascata de 40ms): estimada, não medida.
- O botão de pausa do collage no original desliza os ícones (faixa "window/strip"); aqui troca direto.
- O que "Privacy choices" abre no original (painel completo de preferências) não foi reproduzido; aqui reabre o banner.
- O nome da Syntropic tem 163px de largura; o wordmark original tem 170px.
