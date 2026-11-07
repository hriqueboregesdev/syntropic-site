// Captura de um modelo de site (página inteira e a primeira dobra) em 1440 e 390 px.
// Uso: node scripts/capturar-modelo.mjs <url> <pasta-de-saída> <nome>
import { chromium } from "@playwright/test";
import { readdirSync } from "node:fs"; import { homedir } from "node:os"; import { join } from "node:path";
const root = join(homedir(), ".cache", "ms-playwright"); const d = readdirSync(root).filter((x) => x.startsWith("chromium-")).sort().pop();
const [url, OUT, nome] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: join(root, d, "chrome-linux64", "chrome") });
for (const [W, H] of [[1440, 900], [390, 844]]) {
  const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  await p.goto(url, { waitUntil: "networkidle" });
  for (let y = 0; y < 12000; y += 700) { await p.evaluate((v) => scrollTo(0, v), y); await p.waitForTimeout(120); }
  await p.evaluate(async () => { for (const i of document.images) { i.loading = "eager"; if (!i.complete) await new Promise((r) => { i.onload = r; i.onerror = r; }); } scrollTo(0, 0); await document.fonts.ready; });
  await p.waitForTimeout(1500);
  await p.screenshot({ path: join(OUT, `${nome}-${W}-dobra.png`) });
  await p.screenshot({ path: join(OUT, `${nome}-${W}-inteira.png`), fullPage: true });
  console.log(nome, W, "ok");
  await p.close();
}
await b.close();
