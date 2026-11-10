// Captura do palco "Sintropia" visto na tela (a captura de página inteira omite peças animadas). Uso: node scripts/shots-palco.mjs [saída]
import { chromium } from "@playwright/test";
import { readdirSync } from "node:fs"; import { homedir } from "node:os"; import { join } from "node:path";
const root = join(homedir(), ".cache", "ms-playwright"); const d = readdirSync(root).filter((x) => x.startsWith("chromium-")).sort().pop();
const OUT = process.argv[2] ?? "docs/syntropic/capturas";
const b = await chromium.launch({ executablePath: join(root, d, "chrome-linux64", "chrome") });
for (const [W, H] of [[1440, 900], [768, 1024], [360, 800]]) {
  const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.addInitScript(() => localStorage.setItem("syntropic-cookie-choice", "test"));
  await p.goto("http://localhost:3101/", { waitUntil: "networkidle" });
  await p.evaluate(() => document.querySelector('section[aria-labelledby="sintropia-title"]').scrollIntoView({ block: "center" }));
  await p.evaluate(async () => { for (const i of document.querySelectorAll(".s-peca img")) { i.loading = "eager"; if (!i.complete) await new Promise((r) => { i.onload = r; i.onerror = r; }); } });
  await p.waitForTimeout(2500);
  await p.screenshot({ path: `${OUT}/palco-${W}.png` });
  await p.close();
}
await b.close();
