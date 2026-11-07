// Imagens dos modelos de demonstração "Ateliê Prova" e "Traço Arquitetura" (domínio público/CC0, só redimensionadas).
// Uso: node scripts/derivar-modelos-demo.mjs <pasta-dos-originais>
import sharp from "sharp";
import { existsSync } from "node:fs";
const src = process.argv[2];
const jobs = [
  ...[1, 2, 3, 4, 5, 6].map((n) => ({ de: `F${n}.jpg`, para: `public/modelos-demo/provador/img/look-${n}.jpg`, h: 1400 })),
  ...[1, 2, 3, 4, 5, 6].map((n) => ({ de: `A${n}.jpg`, para: `public/modelos-demo/arquitetura/img/${n}.jpg`, w: 1400 })),
];
for (const j of jobs) {
  if (!existsSync(`${src}/${j.de}`)) { console.log("falta", j.de); continue; }
  const r = await sharp(`${src}/${j.de}`).resize(j.h ? { height: j.h } : { width: j.w }).toColorspace("srgb").jpeg({ quality: 80, mozjpeg: true }).toFile(j.para);
  console.log(j.para, r.width, r.height, r.size);
}
