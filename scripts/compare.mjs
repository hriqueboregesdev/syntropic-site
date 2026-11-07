#!/usr/bin/env node
/**
 * Comparação medida original × local (mesmas condições). Uso:
 *   node scripts/compare.mjs [--shots] [--sizes=1440x900,1024x768,768x1024,390x844]
 * Gera docs/research/anthropic-com/08-comparacao-medida.md (+ capturas com --shots).
 * Método: getBoundingClientRect/getComputedStyle dos mesmos marcos nas duas páginas; tolerância ±2px.
 */
import { chromium } from "@playwright/test";
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const ORIGINAL = "https://www.anthropic.com/";
// logo=anthropic: compara a casca original; o logo Syntropic (substituição autorizada) é medido à parte
const LOCAL = process.env.LOCAL_URL ?? "http://localhost:3101/?collage=final&logo=anthropic";
const args = process.argv.slice(2);
const shots = args.includes("--shots");
const sizes = (args.find((a) => a.startsWith("--sizes="))?.slice(8) ?? "1440x900,1024x768,768x1024,390x844").split(",").map((s) => s.split("x").map(Number));
const TOL = 2;

function chromePath() {
  if (process.env.PW_CHROMIUM) return process.env.PW_CHROMIUM;
  const root = join(homedir(), ".cache", "ms-playwright");
  const d = existsSync(root) && readdirSync(root).filter((x) => x.startsWith("chromium-")).sort().pop();
  return d ? join(root, d, "chrome-linux64", "chrome") : undefined;
}

const measure = () => {
  const q = (s) => document.querySelector(s);
  const all = (s) => [...document.querySelectorAll(s)];
  const r = (e) => { if (!e) return null; const b = e.getBoundingClientRect(); return { x: Math.round(b.x), y: Math.round(b.y + scrollY), w: Math.round(b.width), h: Math.round(b.height) }; };
  const st = (e, k) => (e ? getComputedStyle(e)[k] : null);
  const byText = (root, t) => [...root.querySelectorAll("*")].find((e) => e.children.length === 0 && e.textContent.trim() === t);
  const secs = all("main section");
  const h1 = q("h1");
  const art = secs[2] ? [...secs[2].querySelectorAll("article")] : [];
  const learn = secs[secs.length - 1];
  const foot = q("footer");
  const out = {
    docH: document.documentElement.scrollHeight,
    header: r(q("header")),
    navItems: all("header nav a, header nav button").filter((e) => e.getBoundingClientRect().width > 0).map((e) => ({ t: (e.innerText || e.getAttribute("aria-label") || "").trim().slice(0, 14), ...r(e) })),
    h1: { ...r(h1), fs: st(h1, "fontSize"), lh: st(h1, "lineHeight"), ls: st(h1, "letterSpacing"), lines: h1 ? Math.round(h1.getBoundingClientRect().height / parseFloat(st(h1, "lineHeight"))) : null },
    sections: secs.map(r),
    // caixa visível do palco = ancestral do canvas com o fundo #f5f4ed (no original o pai direto é um wrapper interno)
    stage: r((() => { let e = q("canvas"); while (e && getComputedStyle(e).backgroundColor !== "rgb(245, 244, 237)") e = e.parentElement; return e; })()),
    pbrTitle: { ...r(q("main section h2")), fs: st(q("main section h2"), "fontSize") },
    cards: art.map(r),
    card0: art[0] && { h3: { ...r(art[0].querySelector("h3")), fs: st(art[0].querySelector("h3"), "fontSize") }, p: r([...art[0].querySelectorAll("p")].find((x) => x.innerText.length > 40)), btn: r([...art[0].querySelectorAll("a")].find((a) => /Read announcement/.test(a.innerText))) },
    learnH2: r(learn?.querySelector("h2")),
    learnLis: learn ? [...learn.querySelectorAll("ul li")].slice(0, 4).map(r) : [],
    learnImg: r(learn?.querySelector("li img")),
    footer: r(foot),
    footBtns: foot ? [...foot.querySelectorAll("button[aria-expanded]")].map((b) => ({ y: r(b).y, h: r(b).h })).slice(0, 9) : [],
    mission: foot && r(byText(foot, "Our mission")),
    login: foot && r(byText(foot, "Log in")),
    copyright: foot && r(byText(foot, "© 2026 Anthropic PBC")),
    social: foot && all("footer a").filter((a) => /youtube|x\.com|linkedin|\/@anthropic|AnthropicAI/.test(a.getAttribute("href") || "") || /youtube|X$|LinkedIn/.test(a.getAttribute("aria-label") || "")).map(r),
  };
  return out;
};

function flat(o, p = "", acc = {}) {
  if (o === null || o === undefined) return acc;
  if (typeof o === "number" || typeof o === "string") { acc[p] = o; return acc; }
  if (Array.isArray(o)) o.forEach((v, i) => flat(v, `${p}[${i}]`, acc)); else for (const k of Object.keys(o)) flat(o[k], p ? `${p}.${k}` : k, acc);
  return acc;
}

const browser = await chromium.launch({ executablePath: chromePath() });
const results = [];
const shotDir = "docs/design-references/anthropic-com/compare";
if (shots) mkdirSync(shotDir, { recursive: true });
for (const [w, h] of sizes) {
  const row = { size: `${w}x${h}` };
  for (const [name, url] of [["orig", ORIGINAL], ["local", LOCAL]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 768, isMobile: w < 768 });
    await ctx.addInitScript(() => { try { localStorage.setItem("anthropic-replica-cookie-choice", "x"); } catch {} });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForTimeout(2200);
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 90)); } scrollTo(0, 0); });
    await page.waitForTimeout(2500); // deixa a mola do palco do collage assentar
    row[name] = await page.evaluate(measure);
    if (shots) {
      const stops = { top: 0, pbr: row[name].sections?.[1]?.y - 84 || 300, cards: row[name].sections?.[2]?.y - 20 || 1100, learn: row[name].sections?.[3]?.y - 100 || 1700, footer: 99999 };
      for (const [k, y] of Object.entries(stops)) { await page.evaluate((yy) => scrollTo(0, yy), y); await page.waitForTimeout(700); await page.screenshot({ path: `${shotDir}/${name}-${w}x${h}-${k}.png` }); }
    }
    await ctx.close();
  }
  results.push(row);
}
await browser.close();

let md = `# 08 — Comparação medida original × local\n\nGerado por \`node scripts/compare.mjs\` em ${new Date().toISOString().slice(0, 10)}. Original: ${ORIGINAL} · Local: ${LOCAL}\nMétodo: mesmos marcos medidos nas duas páginas (viewport idêntico, fontes carregadas, collage congelado no estado final, rolagem 0); tolerância ±${TOL}px para posição/tamanho. Células de texto comparadas por igualdade.\n`;
const summary = [];
for (const row of results) {
  const a = flat(row.orig), b = flat(row.local);
  const keys = [...new Set([...Object.keys(a), ...Object.keys(b)])].filter((k) => !/navItems\[\d+\]\.t$/.test(k));
  const diffs = []; let ok = 0;
  for (const k of keys) {
    const x = a[k], y = b[k];
    if (typeof x === "number" && typeof y === "number") { if (Math.abs(x - y) <= TOL) ok++; else diffs.push(`| \`${k}\` | ${x} | ${y} | ${y - x > 0 ? "+" : ""}${y - x} |`); }
    else if (x === y) ok++; else diffs.push(`| \`${k}\` | ${x ?? "—"} | ${y ?? "—"} | |`);
  }
  summary.push(`${row.size}: ${ok}/${keys.length} marcos dentro da tolerância`);
  md += `\n## ${row.size} — ${ok}/${keys.length} marcos dentro da tolerância\n\n${diffs.length ? "| Marco | Original | Local | Δ |\n|---|---|---|---|\n" + diffs.join("\n") : "Sem diferenças acima da tolerância."}\n`;
}
writeFileSync("docs/research/anthropic-com/08-comparacao-medida.md", md);
writeFileSync("docs/research/anthropic-com/08-comparacao-medida.json", JSON.stringify(results, null, 1));
console.log(summary.join("\n"));
