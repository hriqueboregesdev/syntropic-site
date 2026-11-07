// "Como pensamos": capturas da seção em 360, 768 e 1440 px (+ cada card no carrossel de 360) e verificação das 4 artes.
// Uso: node scripts/check-como-pensamos.mjs [pastaDeSaida]   (servidor em http://localhost:3101)
import { chromium } from "@playwright/test";
import { readdirSync, writeFileSync } from "node:fs"; import { homedir } from "node:os"; import { join } from "node:path";
const root = join(homedir(), ".cache", "ms-playwright"); const d = readdirSync(root).filter((x) => x.startsWith("chromium-")).sort().pop();
const OUT = process.argv[2] ?? "docs/syntropic/capturas";
const b = await chromium.launch({ executablePath: join(root, d, "chrome-linux64", "chrome") });
const report = [];
for (const W of [360, 768, 1440]) {
  const p = await b.newPage({ viewport: { width: W, height: 900 } });
  await p.addInitScript(() => localStorage.setItem("syntropic-cookie-choice", "test"));
  await p.goto("http://localhost:3101/", { waitUntil: "networkidle" });
  const sec = p.locator("section", { has: p.getByRole("heading", { name: "Como pensamos" }) });
  await sec.scrollIntoViewIfNeeded();
  await p.evaluate(async () => { for (const i of document.querySelectorAll("section img")) { i.loading = "eager"; if (!i.complete) await new Promise((r) => { i.onload = r; i.onerror = r; }); } await document.fonts.ready; });
  await p.waitForTimeout(500);
  const r = await sec.evaluate((s) => ({
    sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
    cards: [...s.querySelectorAll("li")].map((li) => { const im = li.querySelector("img"), b = im.getBoundingClientRect(), cs = getComputedStyle(im); const src = decodeURIComponent(im.currentSrc).match(/como-pensamos\/[^&]+/)?.[0];
      return { titulo: li.querySelector("h3").textContent, src, natural: [im.naturalWidth, im.naturalHeight], box: [Math.round(b.width), Math.round(b.height)], fit: cs.objectFit, filter: cs.filter, blend: cs.mixBlendMode, estudo: !!li.querySelector(".s-estado") }; }),
  }));
  report.push({ W, semRolagemHorizontal: r.sw <= r.cw, ...r });
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(200);
  const box = await sec.evaluate((el) => { const q = el.getBoundingClientRect(); return { x: 0, y: q.top + scrollY, width: document.documentElement.clientWidth, height: q.height }; });
  await p.screenshot({ path: `${OUT}/como-pensamos-${W}.png`, fullPage: true, clip: box });
  if (W === 360) for (let i = 1; i < 4; i++) {
    await p.getByRole("button", { name: "Próximo" }).first().click(); await p.waitForTimeout(700); await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(300);
    await p.screenshot({ path: `${OUT}/como-pensamos-360-card${i + 1}.png`, fullPage: true, clip: box });
  }
  await p.close();
}
await b.close();
writeFileSync(`${OUT}/como-pensamos-verificacao.json`, JSON.stringify(report, null, 2));
for (const r of report) console.log(r.W, "sem rolagem:", r.semRolagemHorizontal, r.cards.map((c) => `${c.titulo}=${c.src?.split("/")[1]?.slice(0, 14)} ${c.natural.join("x")} ${c.box.join("x")} ${c.fit} ${c.filter} ${c.blend} estudo:${c.estudo}`).join(" | "));
