#!/usr/bin/env bash
# Baixa os recursos visuais de terceiros usados SOMENTE no estudo local (não versionados — ver .gitignore).
# Origem e direitos: docs/research/anthropic-com/06-inventario-recursos-visuais.md
set -euo pipefail
cd "$(dirname "$0")/.."
P=public/sites/anthropic-com; mkdir -p "$P/fonts" "$P/images"
M=https://www.anthropic.com/_next/static/media
C=https://www-cdn.anthropic.com/images/4zrzovbb/website
get() { [ -s "$2" ] || curl -fsSL -o "$2" "$1"; }
get $M/AnthropicMono_Italic_Web-s.p.0x1wr-4z1xgw3.woff2 $P/fonts/AnthropicMono-Italic.woff2
get $M/AnthropicMono_Roman_Web-s.p.16xhthj2n-pap.woff2 $P/fonts/AnthropicMono-Roman.woff2
get $M/AnthropicSans_Italic_Web-s.p.212cqpul8-axk.woff2 $P/fonts/AnthropicSans-Italic.woff2
get $M/AnthropicSans_Roman_Web-s.p.1e3n6bt4oqimz.woff2 $P/fonts/AnthropicSans-Roman.woff2
get $M/AnthropicSerif_Italic_Web-s.p.1fjksu1uimpf3.woff2 $P/fonts/AnthropicSerif-Italic.woff2
get $M/AnthropicSerif_Roman_Web-s.p.0twp0vwi-lncj.woff2 $P/fonts/AnthropicSerif-Roman.woff2
get $M/heroes.24i3yb3bn-tzf.webp $P/images/heroes.webp
get $M/tiles.2si2alug6-tte.webp $P/images/tiles.webp
get $C/1a9fa9ce10043f39139b19fef810307d8fe53c99-1712x2139.jpg $P/images/learn-institute.jpg
get $C/38139f03740c55031bb6a3cc17f3eed4436751a6-642x803.png $P/images/learn-alignment.png
get $C/5796088217c9da0352eca894fbb8331f6f207bc6-1712x2139.jpg $P/images/learn-rsp.jpg
get $C/63773c39b7f3875c5a497e9f3549bdb5dc7c58fa-1712x2139.jpg $P/images/learn-policy.jpg
get $C/c6e91ba9d81b4ae83f8802358b34a37615f09ab4-1280x1280.jpg $P/images/menu-agent-memory.jpg
get $C/4a201fab755a40589f7f087c9db326d32bce62e8-1280x1280.jpg $P/images/menu-scientific-models.jpg
get $C/3d70ee592fadda2eed33c12f180c2576a7eefbbf-1280x1280.jpg $P/images/menu-researchers-claude.jpg
get $C/99ce1c2ac2d0649d677f097132829da2ab3c4e18-1280x1280.jpg $P/images/menu-vault-particles.jpg
get $C/3beff252079b581946520e2617263387de73eccd-1280x1280.jpg $P/images/menu-ai-for-science.jpg
# miniaturas dos popovers "Related articles" (lista em docs/research/anthropic-com/related-articles.json)
node scripts/fetch-related-images.mjs
echo "ok: $(ls $P/fonts $P/images | grep -vc ':')" arquivos
