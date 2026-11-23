<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# CONTEXTO DA SYNTROPIC (leia antes de mexer)

- Decisões da empresa em vigor (preços, prazo, garantia, marca v6, voz, IA): `syntropic-studio/contexto/DECISOES.md` (repositório `hriqueboregesdev/syntropic-studio`). Prevalece sobre qualquer outro documento.
- Doc mestre do site: [docs/syntropic/CONTEXTO-REDESIGN-2026-11-19.md](docs/syntropic/CONTEXTO-REDESIGN-2026-11-19.md). Preços: só no `CONFIG` de `src/lib/briefing/core.js`.
- Marca v6: nenhum verde, botões nunca pretos, cores só da especificação v6, voz de equipe (nunca uma pessoa só), sem prazo em dias no site.
- Revisão visual antes de mostrar ao Henrique: skill `.claude/skills/revisao-visual`.
- O que veio antes de 23/11/2026 e saiu da `main` está no branch `arquivo/2026-11-23`.

# REGRA DA SYNTROPIC: pente fino antes de mandar (16/11/2026)

Nenhum site, página ou modelo de `/modelos-demo/` vai a cliente, ao ar ou para aprovação sem o processo de **[docs/PENTE-FINO.md](docs/PENTE-FINO.md)**:
`node scripts/pente-fino.mjs <url> --saida docs/pente-fino/AAAA-MM-DD`, zerar os bloqueios, fazer a lista manual e registrar o relatório no GitHub.
Corrigir não é mudar: num pedido de correção, texto, layout e dados de modelo ficam como estão. Prévia que o Henrique abra no celular antes de publicar; publicar só com o ok dele.
Último relatório completo: [docs/pente-fino/2026-11-19-varredura/README.md](docs/pente-fino/2026-11-19-varredura/README.md) (varredura completa no celular); depois vieram `2026-11-21-seo` e `2026-11-21-briefing-mobile`. Contexto do redesenho, decisões do Henrique e o que falta para ir ao ar: [docs/syntropic/CONTEXTO-REDESIGN-2026-11-19.md](docs/syntropic/CONTEXTO-REDESIGN-2026-11-19.md).

# Website Reverse-Engineer Template

## What This Is
A reusable template for reverse-engineering any website into a clean, modern Next.js codebase using AI coding agents. The Next.js + shadcn/ui + Tailwind v4 base is pre-scaffolded — just run `/clone-website <url1> [<url2> ...]`.

## Tech Stack
- **Framework:** Next.js 16 (App Router, React 19, TypeScript strict)
- **UI:** shadcn/ui (Base UI primitives, Tailwind CSS v4, `cn()` utility)
- **Icons:** Lucide React (default — will be replaced/supplemented by extracted SVGs)
- **Styling:** Tailwind CSS v4 with oklch design tokens
- **Deployment:** Cloudflare Workers (Worker `syntropic-studio`, ver `wrangler.jsonc`); a Vercel não é mais usada

## Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — ESLint check
- `npm run typecheck` — TypeScript check
- `npm run check` — Run lint + typecheck + build

## Code Style
- TypeScript strict mode, no `any`
- Named exports, PascalCase components, camelCase utils
- Tailwind utilities or scoped CSS; avoid inline styles unless behavior needs dynamic values
- 2-space indentation
- Responsive: mobile-first

## Design Principles
- **Pixel-perfect emulation** — match the target's spacing, colors, typography exactly
- **No personal aesthetic changes during emulation phase** — match 1:1 first, customize later
- **Real content** — use actual text and assets from the target site, not placeholders
- **Beauty-first** — every pixel matters

## Project Structure
```
src/
  app/              # Next.js routes
  components/       # React components
    ui/             # shadcn/ui primitives
    sites/<site>/   # Source-specific components, including extracted SVGs
  lib/
    utils.ts        # cn() utility (shadcn)
  types/            # TypeScript interfaces
  hooks/            # Custom React hooks
public/
  sites/<site>/     # Source-specific images, fonts, video, and other assets
docs/
  research/<site>/  # Page brief, asset map, and inspection evidence
  design-references/ # Screenshots and visual references
scripts/            # Asset download scripts
.agents/
  skills/
    clone-website/  # Canonical cross-agent cloning workflow
.claude/
  commands/
    clone-website.md # Thin Claude Code invocation bridge
```

## Agent Workflow
- Edit `.agents/skills/clone-website/` for cloning-workflow changes. It is the canonical skill used by Codex, Cursor, and OpenCode.
- Keep `.claude/commands/clone-website.md` as a thin Claude Code bridge to the canonical skill; do not duplicate the workflow there.
