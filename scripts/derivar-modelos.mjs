// Card de cada template na /modelos: a primeira dobra real (hero) a 1440 px, sem tratamento de cor.
// Uso: node scripts/derivar-modelos.mjs  (com o servidor de desenvolvimento na porta 3101)
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { readdirSync } from "node:fs"; import { homedir } from "node:os"; import { join } from "node:path";
const root = join(homedir(), ".cache", "ms-playwright"); const d = readdirSync(root).filter((x) => x.startsWith("chromium-")).sort().pop();
const jobs = [
  { url: "/modelos-demo/caixa-quente/index.html", para: "caixa-quente-capa.jpg" },
  { url: "/modelos-demo/acervo-vhs/index.html", para: "acervo-vhs-capa.jpg" },
  { url: "/modelos-demo/casa-vell/index.html", para: "casa-vell-capa.jpg" },
];
const b = await chromium.launch({ executablePath: join(root, d, "chrome-linux64", "chrome") });
for (const j of jobs) {
  // computador (1440×900) e celular (390×844, card 4:5 cortado do topo)
  for (const [W, H, saida, larg, corte] of [[1440, 900, j.para, 1920, null], [390, 844, j.para.replace("-capa.jpg", "-celular.jpg"), 780, { left: 0, top: 0, width: 780, height: 975 }]]) {
    const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2, isMobile: W < 500, hasTouch: W < 500 });
    await p.goto(`http://localhost:3101${j.url}`, { waitUntil: "networkidle" });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(2000);
    let img = sharp(await p.screenshot());
    if (corte) img = img.extract(corte);
    const r = await img.resize({ width: larg }).jpeg({ quality: 84, mozjpeg: true }).toFile(`public/syntropic/modelos/${saida}`);
    console.log(saida, r.width, r.height, r.size);
    await p.close();
  }
}
await b.close();
