// Capturas da home (página inteira) em 360, 768 e 1440 px + checagem de rolagem horizontal e erros de console.
// Uso: node scripts/shots-home.mjs [pastaDeSaida]
import { chromium } from "@playwright/test";
import { readdirSync } from "node:fs"; import { homedir } from "node:os"; import { join } from "node:path";
const root = join(homedir(), ".cache", "ms-playwright"); const d = readdirSync(root).filter((x) => x.startsWith("chromium-")).sort().pop();
const OUT = process.argv[2] ?? "docs/syntropic/capturas";
const b = await chromium.launch({ executablePath: join(root, d, "chrome-linux64", "chrome") });
for (const W of [360, 768, 1440]) {
  const p = await b.newPage({ viewport: { width: W, height: 900 } });
  const errors = []; p.on("console", (m) => m.type() === "error" && errors.push(m.text())); p.on("pageerror", (e) => errors.push(String(e)));
  await p.addInitScript(() => localStorage.setItem("syntropic-cookie-choice", "test"));
  await p.goto("http://localhost:3101/", { waitUntil: "networkidle" });
  // rola até o fim para carregar imagens lazy e expandir o palco, depois volta ao topo
  for (let y = 0; y < 8000; y += 600) { await p.evaluate((v) => scrollTo(0, v), y); await p.waitForTimeout(80); }
  await p.evaluate(async () => { for (const i of document.images) { i.loading = "eager"; if (!i.complete) await new Promise((r) => { i.onload = r; i.onerror = r; }); } scrollTo(0, 0); }); await p.waitForTimeout(2000);
  const m = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, imgs: [...document.images].map((i) => [i.getAttribute("src")?.slice(0, 60), i.complete && i.naturalWidth > 0, Math.round(i.getBoundingClientRect().width), Math.round(i.getBoundingClientRect().height)]) }));
  console.log(W, "rolagem horizontal:", m.sw > m.cw, "erros:", errors.length, errors.slice(0, 2), JSON.stringify(m.imgs));
  await p.screenshot({ path: `${OUT}/home-${W}.png`, fullPage: true, animations: "disabled" });
  await p.close();
}
await b.close();
