#!/usr/bin/env bash
# Gera uma prévia estática (um único HTML) de uma página do site local para publicar como artefato no claude.ai.
# Uso: bash scripts/previa-artefato/previa.sh <rota> <arquivo-de-saida.html> "<Título>"
#   ex.: bash scripts/previa-artefato/previa.sh / /tmp/previa-home.html "Syntropic — Home v6"
# Requer o site rodando em http://localhost:3100 (npx next dev -p 3100) e o Playwright instalado.
set -euo pipefail
AQUI="$(cd "$(dirname "$0")" && pwd)"
ROTA="${1:-/}"; SAIDA="${2:?arquivo de saída}"; TITULO="${3:-Prévia Syntropic}"
node "$AQUI/capture-menu.js"
node "$AQUI/capture.js" "$ROTA"
if [ "$ROTA" = "/" ]; then python3 "$AQUI/build-full.py" "$SAIDA" "$TITULO" home; else python3 "$AQUI/build-full.py" "$SAIDA" "$TITULO"; fi
