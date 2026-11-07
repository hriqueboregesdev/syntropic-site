# 01 — Mapa de páginas e navegação (homepage)

**URL analisada:** https://www.anthropic.com/ — **Capturada em:** 2026-11-02 (Chromium/Playwright). Título: `Home \ Anthropic`. Altura total 3204px em 1440×900 (scrollbar 15px → conteúdo 1425px).

## Verificado
Ordem da home: header sticky (84px) → h1 → seção "2026 Public Benefit Report" (canvas animado) → Announcements (3 cards) → Learn more (4 cards, carrossel no mobile) → footer escuro. Banner de cookies fixo (canto inferior direito).

### Header (nav)
Esquerda: News (link `/news`), Research▾, Policy▾, Commitments▾. Centro: logo (`/`). Direita: Company▾, Try Claude▾, busca (`/search`), botão "Open menu". Mobile (≤~390): apenas logo "A\", Try Claude▾, busca e menu.
Dropdowns (painel branco, raio 16px, top 64px, abre em click, `aria-expanded`): ver `src/config/links.ts` (fonte única — contém todos os hrefs originais como referência).

### Rotas públicas referenciadas pela home (somente referência; não visitadas)
/news, /news/announcements, /news/policy, /news/core-views-on-ai-safety, /search, /search?topic=institute, /search?topic=responsible-scaling-policy, /public-benefit-charter, /public-benefit-report, /claude-haiku-5-5, /claude-sonnet-5-5, /claude-opus-5-5, /claude/{haiku,sonnet,opus,fable,mythos}, /document/claude-*-5-5-system-card, /institute, /constitution, /responsible-scaling-policy, /research..., /policy, /commitments..., /company..., /legal/*.
Externos: claude.ai, platform.claude.com, claude.com/*, trust.anthropic.com, status.claude.com, support.claude.com, YouTube/X/LinkedIn.

## Limitações
Páginas internas **não** foram inspecionadas. Menu "Open menu" (hamburger) e busca não foram abertos nesta fase (pendente).
