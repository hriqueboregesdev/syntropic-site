// Card de cada template na /modelos: a primeira dobra real (hero) a 1440 px, sem tratamento de cor.
// Uso: node scripts/derivar-modelos.mjs  (com o servidor de desenvolvimento na porta 3101)
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { readdirSync } from "node:fs"; import { homedir } from "node:os"; import { join } from "node:path";
const root = join(homedir(), ".cache", "ms-playwright"); const d = readdirSync(root).filter((x) => x.startsWith("chromium-")).sort().pop();
const jobs = [
  { url: "/modelos-demo/caixa-quente/index.html", para: "caixa-quente-hero-computador.jpg" },
  { url: "/modelos-demo/acervo-vhs/index.html", para: "acervo-vhs-computador.jpg" },
  { url: "/modelos-demo/casa-vell/index.html", para: "casa-vell-hero-computador.jpg" },
];
const b = await chromium.launch({ executablePath: join(root, d, "chrome-linux64", "chrome") });
for (const j of jobs) {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await p.goto(`http://localhost:3101${j.url}`, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(2000);
  const r = await sharp(await p.screenshot()).resize({ width: 1920 }).jpeg({ quality: 84, mozjpeg: true }).toFile(`public/syntropic/modelos/${j.para}`);
  console.log(j.para, r.width, r.height, r.size);
  await p.close();
}
await b.close();
