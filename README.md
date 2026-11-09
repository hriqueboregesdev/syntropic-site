# Syntropic Studio · site oficial

Next.js exportado como estático (`out/`) e servido por um Worker da Cloudflare.

```bash
npm run dev      # localhost
npm run check    # lint, tipos e build
npm run build && node scripts/preparar-publicacao.mjs && npx wrangler deploy
```

Publicar só com ok explícito. Textos em `src/config/`, componentes em `src/components/sites/syntropic/`.
