# 04 — Componentes e estados (inventário interativo)

| Componente | Estados observados | Implementado | Testado (MCP/Playwright, 2026-11-02) |
|---|---|---|---|
| Skip link | foco | sim (header.tsx) | não |
| Pílulas do header + dropdowns (5) | hover, aberto, Esc, clique fora, troca entre menus | sim | abrir, trocar, Esc ✔; clique fora e teclado Tab: não |
| Logo wordmark → mark "A\" | scroll > 60px | sim (limiar estimado) | visual ✔ |
| Busca / Open menu | hover/foco | busca → /destino-pendente; **menu hambúrguer sem painel** (não inspecionado no original) | não |
| Banner de cookies | simulação local (localStorage) | sim | aceitar fecha ✔ |
| Collage canvas | timeline ~12.6s, float, pause/play | sim (estimativas, ver 05) | congelado `?collage=final`, mobile ✔; reduced motion ✔ |
| Botão Pause/Play | toggle | sim | ✔ |
| Cards Announcements | links, chip "···" (toggle de ícone; comportamento original NÃO verificado) | sim | chip toggle ✔ |
| Learn more (4 cards; carrossel no mobile) | setas prev/next no mobile; contador "01 / 04" do original **não** reproduzido | parcial | não |
| Footer acordeões (9) | aberto/fechado | sim | ✔ |
| Links externos | desativados → /destino-pendente | sim | 0 hrefs externos, 0 requisições a outros hosts ✔ |
