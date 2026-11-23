# Syntropic Studio · site oficial

Next.js exportado como estático (`out/`) e servido por um Worker da Cloudflare.

```bash
npm run dev      # localhost
npm run check    # lint, tipos e build
npm run build && node scripts/preparar-publicacao.mjs && npx wrangler deploy
```

Publicar só com ok explícito. Textos em `src/config/`, componentes em `src/components/sites/syntropic/`.

Contexto do site: `docs/syntropic/CONTEXTO-REDESIGN-2026-11-19.md`. Decisões da empresa (preços, prazo, marca): `syntropic-studio/contexto/DECISOES.md`. Antes de mostrar qualquer mudança visível: skill `revisao-visual` e `docs/PENTE-FINO.md`.

Prévias de branches usam `npx wrangler preview` e o bloco `previews` de `wrangler.jsonc`.
Elas exibem o site e os modelos sem KV, e-mail ou WhatsApp de produção. O modo
`PREVIEW_MODE=true` desativa a API de briefing e contrato nas prévias (HTTP 503),
para que nenhum envio de teste alcance dados ou destinatários reais.

Links de briefing com condição especial (lançamento, prazo, entrada, assistente) precisam de assinatura:
`LINK_SECRET=... node scripts/link-condicao.mjs servicos=site,google lancamento=1` (o mesmo segredo do Worker).
Se ligar o aviso por WhatsApp (`CALLMEBOT_APIKEY`), cite o serviço na Política de privacidade (`src/config/legal.ts`).
