// Limpa out/ antes de publicar no Cloudflare: tira sobras da reconstrução (fontes/imagens da Anthropic em public/sites),
// a rota de estudo e arquivos vazios. Uso: npm run build && node scripts/preparar-publicacao.mjs
import { rmSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
const fora = ["sites", "estudos", "estudos.html", "estudos.txt", "seo", "images", "videos"];
for (const f of fora) { const p = join("out", f); if (existsSync(p)) { rmSync(p, { recursive: true, force: true }); console.log("fora:", p); } }
const anda = (d) => readdirSync(d, { withFileTypes: true }).forEach((e) => { const p = join(d, e.name); if (e.isDirectory()) anda(p); else if (e.name === ".gitkeep") rmSync(p); });
anda("out");
console.log("out/ pronto para publicar");
