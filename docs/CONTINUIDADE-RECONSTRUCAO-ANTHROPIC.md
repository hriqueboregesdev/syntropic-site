# Continuidade — reconstrução da home da Anthropic (privada, só estudo)

**Diretório:** ~/Documentos/Estudos-Interfaces-Web/anthropic-com-reconstrucao-interface-local (template JCodesMore/ai-website-cloner-template). Escopo: **somente a homepage `/`**. Única troca de identidade autorizada (2026-11-07): no lugar do logo (header, menu e footer) aparece o nome "Syntropic Studio" em Sora 800, sem selo, que começa inteiro e recolhe para "S/" ao rolar (e volta ao subir), como o original (`?logo=anthropic` mostra o original).
**Rodar:** `bash scripts/fetch-reference-assets.sh` (1ª vez, recursos de terceiros e miniaturas dos popovers) → `npm ci` → `npm run dev -- -p 3101` → http://localhost:3101/ (congelar collage: `/?collage=final`).
**Dica:** depois de editar `globals.css`, reinicie o dev server (o Turbopack às vezes serve CSS antigo).

## Concluído
- Fase 1 (2026-11-02): auditoria, docs 01–07.
- Fase 2 (2026-11-02): 1ª passada da home.
- Fase 3 (2026-11-07, Missão 02):
  - menu em tela cheia completo;
  - hovers, foco e fades medidos;
  - breakpoints reais (768/1024/1100/1280);
  - Company com colunas e Customers;
  - texto do footer atualizado;
  - carrossel com contador;
  - comparação medida em 4 resoluções (`scripts/compare.mjs`, doc 08);
  - inventário de 142 clicáveis com 100% dos hrefs mapeados (`scripts/audit-links.mjs`, doc 09);
  - docs 10 (mudanças), 11 (matriz), `FUTURA-ADAPTACAO-SYNTROPIC.md`, `PLANO-PAGINAS-INTERNAS.md`.
- Fase 4 (2026-11-07, revisão de detalhes, doc 12):
  - chip "···" com popover "Related articles" (7 popovers capturados do original, posição medida);
  - hover dos cards e sublinhado das linhas;
  - colunas medidas nos dropdowns e chevron girado;
  - footer refeito (subitens na linha do gatilho, layout ≥1512, logo, Customers, Privacy choices, header escuro sobre o footer);
  - acordeões próprios do menu em tela cheia (Sales, ordem de Help/Terms);
  - logo trocado pelo nome "Syntropic Studio" animado (fonte da empresa), no header, no menu e no footer.
- Testes: `npm run test:e2e` (Playwright, 20 testes, desktop+mobile). `npm run check` (lint+typecheck+build).

## Problemas conhecidos
Ver doc 11. Principais:
- collage com posições finais e câmera aproximadas;
- curva de mola do palco estimada;
- entrada dos nós da constelação estimada;
- "Privacy choices" reabre o banner, e não o painel completo do original;
- botão de pausa sem a faixa deslizante dos ícones;
- o nome da Syntropic tem 163px de largura, contra 170px do wordmark original.

## Próxima tarefa
Aguardando aprovação da home. Depois disso, seguir `PLANO-PAGINAS-INTERNAS.md` (começar por /news). Para atualizar a referência: rodar `node scripts/audit-links.mjs` e `node scripts/compare.mjs --shots` e registrar mudanças no doc 10.
