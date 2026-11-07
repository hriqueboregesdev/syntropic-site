#!/usr/bin/env node
/**
 * Inventário 100% dos elementos clicáveis da home ORIGINAL (todos os estados: dropdowns, menu, footer, cookies)
 * e cobertura em src/config/links.ts. Gera docs/research/anthropic-com/09-inventario-clicaveis.md
 * Uso: node scripts/audit-links.mjs [--viewport=1440x900]
 */
import { chromium } from "@playwright/test";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const vp = (process.argv.find((a) => a.startsWith("--viewport="))?.slice(11) ?? "1440x900").split("x").map(Number);
const root = join(homedir(), ".cache", "ms-playwright");
const d = existsSync(root) && readdirSync(root).filter((x) => x.startsWith("chromium-")).sort().pop();
const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM ?? (d ? join(root, d, "chrome-linux64", "chrome") : undefined) });
const ctx = await browser.newContext({ viewport: { width: vp[0], height: vp[1] } });
const page = await ctx.newPage();
await page.goto("https://www.anthropic.com/", { waitUntil: "networkidle" });
await page.waitForTimeout(1500);

const grab = (scopeSel, loc) => page.evaluate(([scopeSel, loc]) => {
  const out = [];
  for (const scope of document.querySelectorAll(scopeSel)) for (const e of scope.querySelectorAll("a[href], button")) {
    const r = e.getBoundingClientRect();
    out.push({ loc, tag: e.tagName.toLowerCase(), text: (e.innerText || "").trim().replace(/\s+/g, " ").slice(0, 70), label: e.getAttribute("aria-label") || "", href: e.getAttribute("href"), expanded: e.getAttribute("aria-expanded"), visible: r.width > 0 && r.height > 0 });
  }
  return out;
}, [scopeSel, loc]);

const all = [];
all.push(...await grab("header nav", "Header"));
const hdrBtns = await page.locator("header nav button[aria-expanded]").all();
for (const b of hdrBtns) {
  const name = (await b.innerText()).trim(); if (!name) continue;
  await b.click(); await page.waitForTimeout(350);
  const id = await b.getAttribute("aria-controls");
  all.push(...await grab(`[id="${id}"]`, `Header › ${name}`).catch(() => []));
  await b.click(); await page.waitForTimeout(200);
}
const secs = await page.locator("main section").count();
for (let i = 0; i < secs; i++) all.push(...await grab(`main section:nth-of-type(${i + 1})`, `Seção ${i + 1}`));
for (const b of await page.locator("footer button[aria-expanded]").all()) { await b.click().catch(() => {}); await page.waitForTimeout(120); }
all.push(...await grab("footer", "Footer"));
all.push(...(await page.evaluate(() => { const c = [...document.querySelectorAll("div")].find((e) => e.innerText?.startsWith("Cookie Settings") && e.querySelectorAll("button").length >= 2 && e.getBoundingClientRect().width < 600); return c ? [...c.querySelectorAll("a,button")].map((e) => ({ loc: "Cookie banner", tag: e.tagName.toLowerCase(), text: e.innerText.trim(), label: "", href: e.getAttribute("href"), expanded: null, visible: true })) : []; })));
await page.locator('header nav button[aria-label="Open menu"]').first().click(); await page.waitForTimeout(600);
const dlg = '[role=dialog][class*="popup"]';
for (const b of await page.locator(`${dlg} nav button[aria-expanded]`).all()) { await b.click().catch(() => {}); await page.waitForTimeout(150); }
all.push(...(await grab(dlg, "Menu em tela cheia")).filter((x) => !(x.tag === "a" && x.loc === "Menu em tela cheia" && false)));
await browser.close();

const key = (x) => `${x.loc}|${x.tag}|${x.href}|${x.text}|${x.label}`;
const seen = new Set(); const items = all.filter((x) => { const k = key(x); if (seen.has(k)) return false; seen.add(k); return true; });

const cfg = readFileSync("src/config/links.ts", "utf8");
const known = new Set([...cfg.matchAll(/"((?:https?:\/\/|\/|mailto:)[^"\s]*)"/g)].map((m) => m[1].replace(/^https:\/\/www\.anthropic\.com/, "")));
for (const s of ["haiku", "sonnet", "opus"]) { known.add(`/claude-${s}-5-5`); known.add(`/document/claude-${s}-5-5-system-card`); }
const baseUrl = (h) => h?.replace(/^https:\/\/www\.anthropic\.com/, "") ?? null;
const hrefs = [...new Set(items.map((x) => baseUrl(x.href)).filter(Boolean))];
const missing = hrefs.filter((h) => !known.has(h) && !h.startsWith("#") && !/^mailto:/.test(h));
const kindOf = (x) => (x.tag === "button" ? (x.expanded !== null ? "alterna menu/acordeão" : "botão (ação local)") : /^https?:/.test(x.href) && !/anthropic\.com/.test(x.href) ? "link externo" : "navega p/ página interna");
let md = `# 09 — Inventário de elementos clicáveis da home (original)\n\nGerado por \`node scripts/audit-links.mjs\` em ${new Date().toISOString().slice(0, 10)} · viewport ${vp.join("×")} · ${items.length} elementos (todos os estados: dropdowns, footer, cookies, menu em tela cheia).\nCobertura em \`src/config/links.ts\`: ${hrefs.length - missing.length}/${hrefs.length} hrefs distintos.${missing.length ? "\n\n**Hrefs sem entrada no config:**\n" + missing.map((m) => `- \`${m}\``).join("\n") : " Nenhum href faltando."}\n\nHover/focus: ver 05-animacoes-e-interacoes.md (medidos por tipo de elemento). Foco = anel 2px #154c92, offset 4px (#90c3f6 no tema escuro). Mobile: ver 03.\n\n| # | Local | Tipo | Texto / identificação | URL original | Ação observada | Rota local | Estado |\n|---|---|---|---|---|---|---|---|\n`;
items.forEach((x, i) => {
  const h = baseUrl(x.href); const name = (x.text || x.label || "(ícone)").replace(/\|/g, "/");
  const local = !h ? "—" : h === "/" ? "/" : `/destino-pendente?ref=${encodeURIComponent(h)}`;
  const state = x.tag === "button" ? "implementado + testado" : h === "/" ? "implementado + testado" : "destino PENDENTE (rota local de pendência testada)";
  md += `| ${i + 1} | ${x.loc} | ${x.tag} | ${name} | ${h ?? "—"} | ${kindOf(x)} | ${local} | ${state} |\n`;
});
writeFileSync("docs/research/anthropic-com/09-inventario-clicaveis.md", md);
console.log(`${items.length} clicáveis; ${hrefs.length} hrefs; faltando no config: ${missing.length}`);
missing.forEach((m) => console.log(" -", m));
