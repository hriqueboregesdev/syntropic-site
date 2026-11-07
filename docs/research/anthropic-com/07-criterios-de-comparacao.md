# 07 — Critérios de comparação

Mesmo viewport (1440×900, 1024×768, 768×1024, 390×844), mesmo scroll, fontes carregadas, canvas no estado final (≥13s ou pausado), banner de cookies no mesmo estado.
Por componente: posição/dimensão (getBoundingClientRect), tipografia (computed), cor, quebras de linha, bordas/raios. Sem % de fidelidade sem método.
Referências: docs/design-references/anthropic-com/ (home 1440 full, home 390 full, 2 quadros do intro).
## Diferenças conhecidas (iniciais)
Medido em viewport 1425 (original e local, mesma largura útil 1410): h1 40.5588px ✔ idêntico; pílulas do header ±1px; seções Announcements/Learn more com alturas iguais (493 / 709 após ajuste); card 445px ✔; li Learn more 527px ✔.
Pendentes/diferenças:
1. **Collage**: posições aleatórias dos tiles no estado final diferem do original (PRNG/algoritmo de campo aproximado); `endScale`, `breathe`, curva de pop e tempos de zoom são estimativas.
2. Crescimento do palco com o scroll (inset 52/30px) é estimado.
3. Menu hambúrguer, busca, chip "···", contador do carrossel e animação de entrada do h1: não reproduzidos/verificados.
4. 1024×768 e 768×1024 não comparados; margens de grid em 768/1024 estimadas (48/64).
5. Logo é crossfade wordmark↔mark, não a animação Lottie original.
6. Footer: tamanhos de texto de "Our mission"/links internos estimados.
