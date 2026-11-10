// Gera derivados web (lado maior ≤ 2400 px, JPEG q82, sRGB) das imagens editoriais de domínio público.
// Uso: node scripts/derivar-editorial.mjs <pasta-dos-originais> <pasta-de-saída>
// Só redimensiona: sem crop, filtro ou recoloração. Os originais ficam fora do repositório.
import sharp from "sharp";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, mkdirSync } from "node:fs";
import { join } from "node:path";
const [src, out] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const NOMES = { "1A": "produto-inteiro", "2A": "feito-para-durar", "3A": "clareza", "4A": "todo-o-brasil", P1: "palco-1", P2: "palco-2", P3: "palco-3", P4: "palco-4", P5: "palco-5" };
// segundo lote do palco (P6…P23 → palco-6…palco-17, na ordem escolhida)
["P6", "P7", "P8", "P10", "P11", "P12", "P13", "P15", "P16", "P19", "P22", "P23"].forEach((k, i) => { NOMES[k] = `palco-${i + 6}`; });
NOMES.Q5 = "quem-conduz";
for (const f of readdirSync(src).filter((x) => /\.jpg$/.test(x)).sort()) {
  const k = f.replace(/\.jpg$/, ""), nome = NOMES[k]; if (!nome) continue;
  const buf = readFileSync(join(src, f));
  const info = await sharp(buf).resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true }).toColorspace("srgb").jpeg({ quality: 82, mozjpeg: true }).toFile(join(out, `${nome}.jpg`));
  const sha = (b) => createHash("sha256").update(b).digest("hex");
  console.log(JSON.stringify({ k, nome, original_sha256: sha(buf), saida: `${nome}.jpg`, w: info.width, h: info.height, bytes: info.size, saida_sha256: sha(readFileSync(join(out, `${nome}.jpg`))) }));
}
