// Derivados web das capturas dos modelos de site (telas reais do trabalho: sem tratamento de cor, só recorte e redimensionamento).
// Uso: node scripts/derivar-modelos.mjs <pasta-das-capturas> <pasta-de-saída>
import sharp from "sharp";
const [src, out] = process.argv.slice(2);
const jobs = [
  { de: "caixa-quente-1440-dobra.png", para: "caixa-quente-computador.jpg", w: 1920 },
  { de: "caixa-quente-390-dobra.png", para: "caixa-quente-celular.jpg", w: 780 },
  // seção "O que oferecemos" (sem rosto): o topo do modelo mostra uma pessoa, e rosto só entra com autorização escrita
  { de: "climatizacao-1440-inteira.png", para: "climatizacao-computador.jpg", w: 1920, recorte: { left: 0, top: 3560, width: 2880, height: 1800 } },
  { de: "climatizacao-390-inteira.png", para: "climatizacao-celular.jpg", w: 780, recorteCel: true },
  { de: "provador-1440-dobra.png", para: "provador-computador.jpg", w: 1920 },
  { de: "provador-390-dobra.png", para: "provador-celular.jpg", w: 780 },
  { de: "arquitetura-1440-dobra.png", para: "arquitetura-computador.jpg", w: 1920 },
  { de: "arquitetura-390-dobra.png", para: "arquitetura-celular.jpg", w: 780 },
];
for (const j of jobs) {
  let s = sharp(`${src}/${j.de}`);
  if (j.recorte) s = s.extract(j.recorte);
  if (j.recorteCel) { const m = await sharp(`${src}/${j.de}`).metadata(); s = s.extract({ left: 0, top: Math.round(m.height * 0.3), width: m.width, height: 1688 }); }
  const r = await s.resize({ width: j.w }).jpeg({ quality: 84, mozjpeg: true }).toFile(`${out}/${j.para}`);
  console.log(j.para, r.width, r.height, r.size);
}
