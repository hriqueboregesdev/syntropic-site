#!/usr/bin/env node
/**
 * Captura o conteúdo dos popovers "Related articles" (chips "···") da home original
 * e grava docs/research/anthropic-com/related-articles.json (referência dos dados usados em src/config/related.ts).
 * Uso: node scripts/capture-related.mjs   (depois: node scripts/fetch-related-images.mjs)
 */
import { chromium } from "@playwright/test";
import { readdirSync, writeFileSync } from "node:fs";
import { homedir } from "node:os"; import { join } from "node:path";
const root = join(homedir(), ".cache", "ms-playwright");
const d = readdirSync(root).filter((x) => x.startsWith("chromium-")).sort().pop();
const b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM ?? join(root, d, "chrome-linux64", "chrome") });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto("https://www.anthropic.com/", { waitUntil: "networkidle" });
await p.waitForTimeout(1200);
await p.getByRole("button", { name: /Reject/ }).click().catch(() => {});
const chips = p.locator("button[aria-label^='Related to']");
const out = [];
for (let i = 0; i < await chips.count(); i++) {
  const c = chips.nth(i);
  const label = (await c.getAttribute("aria-label")).replace(/^Related to /, "");
  await c.evaluate((e) => e.scrollIntoView({ block: "center" })); await p.waitForTimeout(300);
  await c.evaluate((e) => e.click()); await p.waitForTimeout(900);
  const data = await p.evaluate(() => {
    const dlg = document.querySelector("[role=dialog][aria-label='Related articles']");
    const abs = (u) => new URL(u, location.href).href;
    const nodes = [...dlg.querySelectorAll("svg g[transform^=translate]")].map((g) => {
      const [x, y] = g.getAttribute("transform").match(/[-\d.]+/g).map(Number);
      return { x: +x.toFixed(2), y: +y.toFixed(2), image: abs(g.querySelector("image")?.getAttribute("href") ?? ""), current: !!g.querySelector("[class*=node-current]") };
    });
    const hits = [...dlg.querySelectorAll("svg a")].map((a) => ({ label: a.getAttribute("aria-label").trim(), href: a.getAttribute("href"), cx: +(+a.querySelector("circle").getAttribute("cx")).toFixed(2), cy: +(+a.querySelector("circle").getAttribute("cy")).toFixed(2) }));
    for (const n of nodes) { const h = hits.find((h) => Math.abs(h.cx - n.x) < 0.1 && Math.abs(h.cy - n.y) < 0.1); n.label = h?.label; n.href = h?.href; }
    const edges = [...dlg.querySelectorAll("svg line")].map((l) => ["x1", "y1", "x2", "y2"].map((k) => +(+l.getAttribute(k)).toFixed(2)));
    const r = +(+dlg.querySelector("clipPath circle").getAttribute("r")).toFixed(3);
    const cards = [...dlg.querySelectorAll("ul li")].map((li) => { const ps = [...li.querySelectorAll("header p")].map((x) => x.textContent.trim()); const a = li.querySelector("a"); return { eyebrows: ps, title: a.textContent.trim(), href: a.getAttribute("href"), lines: +(li.querySelector("[data-lines]")?.dataset.lines ?? 3) }; });
    return { summary: dlg.querySelector("[class*=_summary]")?.textContent.trim(), r, nodes, edges, cards, viewMore: dlg.querySelector("a[href^='/search']")?.getAttribute("href") };
  });
  out.push({ label, ...data });
  await p.keyboard.press("Escape"); await p.waitForTimeout(400);
}
writeFileSync("docs/research/anthropic-com/related-articles.json", JSON.stringify({ captured: new Date().toISOString().slice(0, 10), source: "https://www.anthropic.com/", popovers: out }, null, 1));
console.log(out.map((o) => `${o.label}: ${o.nodes.length} nós, ${o.cards.length} card(s)`).join("\n"));
await b.close();
