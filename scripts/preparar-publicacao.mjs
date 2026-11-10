// Limpa out/ antes de publicar no Cloudflare: tira sobras da reconstrução (fontes/imagens da referência em public/sites),
// a rota de estudo e arquivos vazios. Uso: npm run build && node scripts/preparar-publicacao.mjs
import { rmSync, existsSync, readdirSync, statSync, writeFileSync } from "node:fs";
import sharp from "sharp";
import { join } from "node:path";
const fora = ["sites", "estudos", "estudos.html", "estudos.txt", "seo", "images", "videos"];
for (const f of fora) { const p = join("out", f); if (existsSync(p)) { rmSync(p, { recursive: true, force: true }); console.log("fora:", p); } }
const anda = (d) => readdirSync(d, { withFileTypes: true }).forEach((e) => { const p = join(d, e.name); if (e.isDirectory()) anda(p); else if (e.name === ".gitkeep") rmSync(p); });
anda("out");
// Imagens editoriais: o repositório guarda derivados de 2400 px (procedência em creditos.json);
// no site publicado vão versões do tamanho em que aparecem (peças do palco ≤ 900 px, demais ≤ 1600 px).
const ED = join("out", "syntropic", "editorial");
if (existsSync(ED)) {
  let antes = 0, depois = 0;
  for (const f of readdirSync(ED).filter((x) => x.endsWith(".jpg"))) {
    const p = join(ED, f), lado = f.startsWith("palco-") ? 640 : 1600;
    antes += statSync(p).size;
    const buf = await sharp(p).resize({ width: lado, height: lado, fit: "inside", withoutEnlargement: true }).jpeg({ quality: 78, mozjpeg: true, progressive: true }).toBuffer();
    writeFileSync(p, buf); depois += buf.length;
  }
  console.log(`imagens editoriais: ${Math.round(antes / 1024)} KB -> ${Math.round(depois / 1024)} KB`);
}
console.log("out/ pronto para publicar");
