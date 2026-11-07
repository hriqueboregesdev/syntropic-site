// Tratamento de cor das imagens editoriais, conforme syntropic-studio/contexto/marca/direcao-audiovisual
// (02 §3 e 05 "Como trabalhar a cor de uma imagem"; oficial desde 07/11/2026):
//   1. dessaturar 30% (faixa da direção: 20–40%)
//   2. sombras para Dark #141413 e brancos para Ivory #FAF9F5 (mapeamento linear por canal; nunca preto ou branco puro)
//   3. grão de 6% (faixa para imagem parada: 4–8%), com semente fixa por arquivo (reproduzível)
//   + lado maior ≤ 2400 px, sRGB, JPEG q82. Sem crop, sem recorte de conteúdo.
// Uso: node scripts/tratar-editorial.mjs <pasta-de-saída> <pasta-de-originais> [<pasta-de-originais> …]
// Os originais (baixados do Wikimedia Commons) ficam fora do repositório; o JSON de cada saída vai para o stdout.
import sharp from "sharp";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const [out, ...fontes] = process.argv.slice(2);
mkdirSync(out, { recursive: true });

const NOMES = { "1A": "produto-inteiro", "2A": "feito-para-durar", "3A": "clareza", "4A": "todo-o-brasil", P1: "palco-1", P2: "palco-2", P3: "palco-3", P4: "palco-4", P5: "palco-5", Q5: "quem-conduz" };
["P6", "P7", "P8", "P10", "P11", "P12", "P13", "P15", "P16", "P19", "P22", "P23"].forEach((k, i) => { NOMES[k] = `palco-${i + 6}`; });
// espaço (Trouvelot) só no Nível 3 (direção audiovisual, regra 4): fora do site
const FORA = new Set(["P10", "P11", "P12"]);

const DARK = [20, 20, 19], IVORY = [250, 249, 245];
const SAT = 0.7, GRAO = 0.06;
const sha = (b) => createHash("sha256").update(b).digest("hex");

function grao(w, h, seed) {
  // ruído cinza em torno de 128 com alfa = GRAO, misturado em overlay; LCG com semente do nome do arquivo
  const buf = Buffer.alloc(w * h * 4);
  let s = seed >>> 0;
  for (let i = 0; i < w * h; i++) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const v = 128 + ((s >>> 24) - 128) * 0.9;
    const o = i * 4; buf[o] = buf[o + 1] = buf[o + 2] = v; buf[o + 3] = Math.round(255 * GRAO);
  }
  return buf;
}

const vistos = new Set();
for (const dir of fontes) {
  for (const f of readdirSync(dir).filter((x) => /\.jpg$/.test(x)).sort()) {
    const k = f.replace(/\.jpg$/, ""), nome = NOMES[k];
    if (!nome || FORA.has(k) || vistos.has(k)) continue;
    vistos.add(k);
    const buf = readFileSync(join(dir, f));
    const base = sharp(buf).resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true }).toColorspace("srgb").removeAlpha();
    const { data, info } = await base
      .modulate({ saturation: SAT })
      .linear(DARK.map((d, c) => (IVORY[c] - d) / 255), DARK)
      .raw().toBuffer({ resolveWithObject: true });
    const seed = parseInt(sha(Buffer.from(nome)).slice(0, 8), 16);
    const saida = join(out, `${nome}.jpg`);
    const r = await sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } })
      .composite([{ input: grao(info.width, info.height, seed), raw: { width: info.width, height: info.height, channels: 4 }, blend: "overlay" }])
      .jpeg({ quality: 82, mozjpeg: true }).toFile(saida);
    console.log(JSON.stringify({ k, nome, original_sha256: sha(buf), saida: `${nome}.jpg`, w: r.width, h: r.height, bytes: r.size, saida_sha256: sha(readFileSync(saida)) }));
  }
}
