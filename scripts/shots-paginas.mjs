// Capturas de página inteira das páginas internas em 360, 768 e 1440 px. Uso: node scripts/shots-paginas.mjs [saída]
import { chromium } from "@playwright/test";
import { readdirSync } from "node:fs"; import { homedir } from "node:os"; import { join } from "node:path";
const root = join(homedir(), ".cache", "ms-playwright"); const d = readdirSync(root).filter((x) => x.startsWith("chromium-")).sort().pop();
const OUT = process.argv[2] ?? "docs/syntropic/capturas";
const b = await chromium.launch({ executablePath: join(root, d, "chrome-linux64", "chrome") });
for (const rota of (process.argv[3] ?? "sobre,servicos,contato,como-trabalhamos").split(",")) for (const W of [360, 768, 1440]) {
  const p = await b.newPage({ viewport: { width: W, height: 900 } });
  const erros = []; p.on("console", (m) => m.type() === "error" && erros.push(m.text()));
  await p.addInitScript(() => localStorage.setItem("syntropic-cookie-choice", "test"));
  await p.goto(`http://localhost:3101/${rota}`, { waitUntil: "networkidle" });
  await p.evaluate(async () => { for (const i of document.images) { i.loading = "eager"; if (!i.complete) await new Promise((r) => { i.onload = r; i.onerror = r; }); } await document.fonts.ready; });
  await p.waitForTimeout(500);
  const sw = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  console.log(rota, W, "rolagem lateral:", sw, "erros:", erros.length);
  await p.screenshot({ path: `${OUT}/${rota}-${W}.png`, fullPage: true, animations: "disabled" });
  await p.close();
}
await b.close();
