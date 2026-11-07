# Futura adaptação para a Syntropic Studio — planejamento (NÃO autorizado para execução)

> Documento de planejamento. Nada aqui foi aplicado: a réplica continua 100% com a identidade da referência de estudo. Nenhuma marca, cor ou texto da Syntropic foi usado.

## 1. O que é reutilizável (código próprio, sem ativos de terceiros)
| Peça | Arquivo | Reuso |
|---|---|---|
| Header com pílulas, dropdowns (lista ou colunas), estados medidos | `header.tsx` | alto, troca dados em `config/links.ts` |
| Menu em tela cheia (foco, Esc, trava de scroll, acordeões, coluna em loop por roda) | `menu-overlay.tsx`, `menu-marquee.tsx` | alto |
| Carrossel com contador mono e transform | `learn-more.tsx`, `carousel-controls.tsx`, CSS `.a-learn-*` | alto |
| Cards com rodapé de metadados | `announcements.tsx` | médio, parametrizar campos |
| Footer em acordeão + grid de 12 colunas | `footer.tsx` | alto |
| Banner de consentimento local | `cookie-banner.tsx` | médio (exige revisão jurídica própria) |
| Motor de collage em canvas (timeline, campo, flutuação, pausa, reduced motion) | `collage/engine.ts` | alto como técnica; o **roteiro visual** deve ser novo |
| Escala fluida 390→1920 (`--rl`) e grid 32/48/80 | `globals.css` | alto |
| Testes e2e e scripts de medição/inventário | `tests/e2e`, `scripts/*.mjs` | alto |

## 2. O que precisa ser substituído
- **Marca:** wordmark e mark (SVGs em `icons.tsx`: `Wordmark`, `MarkA`), favicon e título.
- **Fontes:** Anthropic Sans/Serif/Mono (proprietárias): trocar por famílias licenciadas e recalibrar tamanhos e entrelinhas.
- **Imagens:** `tiles.webp`, `heroes.webp`, 4 do Learn more e 5 do menu são de terceiros (ver `research/anthropic-com/06`). Não acompanham nenhuma versão comercial.
- **Textos:** toda a copy em `config/links.ts`, `collage/data.ts`, `hero-heading.tsx` e `public-benefit.tsx`.
- **Ícones sociais/contato:** reavaliar a origem; usar biblioteca de ícones licenciada.
- **Paleta:** tokens `--color-gray-*` e acentos em `globals.css`.

## 3. Tokens que receberão a identidade nova
`:root` em `globals.css`: cores, `--grid-margin`/`--grid-gutter`, `--rl` (escala), `.a-h1`/`.a-h2-display`/`.a-h3`/`.a-meta`, raios (pílula 999999px, cards 16px, botões 8px), foco (#154c92/#90c3f6), durações (.15/.2 s) e curvas. Recomendação: mover para um arquivo `theme/<marca>.css` e trocar só o import.

## 4. Estratégias
- **Identidade visual:** criar o tema Syntropic em arquivo separado. Comparar lado a lado com a réplica usando o mesmo `scripts/compare.mjs` apontado para duas URLs locais.
- **Conteúdo:** manter a separação atual (dados em `config/`, componentes só apresentam). Criar `config/syntropic/*.ts` com o mesmo formato.
- **Animações próprias:** reaproveitar o motor de canvas com outro roteiro (`BEATS`, `FIELD`, atlas próprio). Manter durações discretas como no original. Nada de efeitos chamativos sem propósito.
- **Riscos de dependências externas:** nenhuma requisição externa em runtime (teste e2e garante). Riscos: Next.js 16 em evolução e `@playwright/test` só para testes.

## 5. Estrutura recomendada para a versão independente
Novo repositório (não um fork desta réplica) contendo só código próprio: `src/components/<blocos>`, `src/config/<conteúdo>`, `src/theme/`, `public/` só com ativos licenciados. Copiar componentes um a um, revisando cada linha que contenha marca, texto ou ativo de terceiros.

## 6. Ordem segura de migração
1. Aprovação explícita do Henrique.
2. Novo repositório limpo, sem histórico desta réplica.
3. Tokens/tema + fontes licenciadas.
4. Header/footer/menu com dados próprios.
5. Seções da home com conteúdo próprio.
6. Collage com arte própria.
7. Testes, revisão jurídica de ativos e textos, e só então publicação.
