# 06 — Inventário de recursos visuais (home, capturado 2026-11-02)

| Recurso | Origem | Local no site | Formato/dim. | Acesso | Direitos | Arquivo local |
|---|---|---|---|---|---|---|
| AnthropicSans Roman/Italic | /_next/static/media/AnthropicSans_*_Web | todo o site | woff2 | público (HTTP 200) | **proprietária Anthropic — pendente de autorização**; só estudo privado | public/sites/anthropic-com/fonts/ |
| AnthropicSerif Roman/Italic | idem | h1, títulos canvas | woff2 | idem | idem | idem |
| AnthropicMono Roman/Italic | idem | contador carrossel | woff2 | idem | idem | idem |
| tiles.webp | /_next/static/media/tiles.2si2alug6-tte.webp | canvas (118 tiles) | WebP 3312×2760 | público | arte de terceiros/Anthropic — **pendente** | images/tiles.webp |
| heroes.webp | /_next/static/media/heroes.24i3yb3bn-tzf.webp | canvas (10 featured) | WebP 2560×1920 | idem | idem | images/heroes.webp |
| Learn more ×4 | www-cdn.anthropic.com/images/4zrzovbb/website/{1a9fa9ce…, 38139f03…, 5796088…, 63773c39…} | Learn more | JPG/PNG 1712×2139 (alignment PNG 642×803) | público | idem | images/learn-*.{jpg,png} |
| Logo wordmark/mark, ícones (busca, menu, chevron, seta, download, pause, YouTube/X/LinkedIn) | SVG inline | header/cards/footer | SVG | — | marca registrada Anthropic | **a redesenhar como SVG local** (pendente extrair) |
| favicon | /images/icons/favicon-32x32.png | head | PNG | público | — | não baixado |
Imagens tardias: as 4 imagens do Learn more carregam após scroll (lazy). Sem vídeos.
**Projeto privado. Uso comercial não autorizado.** Substitutos: nenhum aplicado.

## Atualização 2026-11-07
- +5 imagens do menu em tela cheia (www-cdn.anthropic.com, 1280×1280 JPG): `menu-*.jpg`. Direitos: terceiros, **pendente**.
- Ícones Press/Support (SVG inline do original) adicionados em `icons.tsx`: marca de terceiros, só para estudo.
- **Recursos de terceiros não são mais versionados no Git** (`.gitignore`). Para recriá-los: `scripts/fetch-reference-assets.sh`.
