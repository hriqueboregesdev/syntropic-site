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

# O projeto

Site oficial da Syntropic Studio (syntropicstudio.com.br), na marca v6. **Não é um clone:** a base veio de um template de clonagem de sites (licença MIT em `LICENSE`), mas este repositório é o produto da empresa. A skill `clone-website` continua aqui só como ferramenta para estudar referências.

## Stack
- **Framework:** Next.js 16 (App Router, React 19, TypeScript strict), exportado como estático (`output: "export"`, pasta `out/`).
- **Estilo:** Tailwind CSS v4 e CSS por página (`src/app/v6-*.css`); tema v6 em `src/app/v6-tema.css`.
- **Publicação:** Worker `syntropic-studio` na Cloudflare (`wrangler.jsonc`, `worker/`). O Worker serve `out/`, aplica CSP e cabeçalhos, e atende as APIs do briefing (`/api/briefing/*`, com KV) e da medição de toques (`/api/metricas`). A Vercel não é mais usada.

## Comandos
- `npm run dev`: desenvolvimento (para a prévia em artefato, use `npx next dev -p 3100`).
- `npm run check`: lint, tipos e build.
- `npm test`: testes do briefing, do contrato e do Worker.
- `npx playwright test --trace off`: testes de navegador no site exportado (o próprio Playwright faz o build e sobe o Worker local na porta 3101; no container da nuvem use `PW_CHROMIUM=/opt/pw-browsers/chromium`).
- `npm run build && npm run preview`: site exportado servido pelo Worker local na porta 3101, como em produção.
- `node scripts/pente-fino.mjs <url> --saida docs/pente-fino/AAAA-MM-DD`: pente fino obrigatório.
- `LINK_SECRET=... node scripts/link-condicao.mjs servicos=site,google lancamento=1`: link de briefing com condição especial.
- Publicar (só com o ok do Henrique): `npm run build && node scripts/preparar-publicacao.mjs && npx wrangler deploy`.

## Onde está cada coisa
| O quê | Onde |
|---|---|
| Páginas | `src/app/<rota>/page.tsx` |
| Componentes da Syntropic | `src/components/sites/syntropic/` (`*-nitro.tsx` são as abas da v6; `icones-v6.tsx`, os ícones da marca) |
| Textos, menu e rodapé | `src/config/links.ts`, `conteudo.ts`, `legal.ts`, `briefing.ts` |
| **Preços (fonte única)** | `src/lib/briefing/core.js` (`CONFIG`); `src/config/precos.ts` lê de lá |
| Briefing e contrato | `src/lib/briefing/*` e `worker/briefing.js` |
| Modelos de demonstração | `public/modelos-demo/` (gerados no repositório `syntropic-templates`; procedência em `ASSETS.md` de lá) |
| Prévia para o celular | `scripts/previa-artefato/` |
| Testes | `tests/briefing/` (unidade) e `tests/e2e/` (navegador) |
| Relatórios do pente fino | `docs/pente-fino/` |

## Estilo de código
- TypeScript strict, sem `any`; exports nomeados; componentes em PascalCase, utilitários em camelCase; 2 espaços.
- Celular primeiro. Nada de WebGL obrigatório (tem que rodar em Android e PC antigo). Respeitar `prefers-reduced-motion`.
- Antes de mostrar qualquer mudança visível: skill `revisao-visual` e o pente fino.
