// Verificação da seção de demonstração "Diagnóstico" em 360, 768 e 1440 px (Claude 02, issue #59).
// Uso: node scripts/check-diagnostico.mjs [pastaDeSaida]  (servidor em http://localhost:3101)
import { chromium } from "@playwright/test";
import { readdirSync, writeFileSync } from "node:fs";
import { homedir } from "node:os"; import { join } from "node:path";
const root = join(homedir(), ".cache", "ms-playwright");
const d = readdirSync(root).filter((x) => x.startsWith("chromium-")).sort().pop();
const OUT = process.argv[2] ?? "docs/syntropic/capturas";
const b = await chromium.launch({ executablePath: join(root, d, "chrome-linux64", "chrome") });
const lum = (hex) => { const c = hex.match(/\d+/g).slice(0, 3).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return +((x + 0.05) / (y + 0.05)).toFixed(2); };
const report = [];
for (const W of [360, 768, 1440]) {
  const p = await b.newPage({ viewport: { width: W, height: 900 } });
  await p.goto("http://localhost:3101/estudos/diagnostico", { waitUntil: "networkidle" });
  await p.getByRole("button", { name: /Reject/ }).click().catch(() => {});
  const sec = p.locator("#diagnostico");
  await sec.scrollIntoViewIfNeeded();
  const img = sec.locator("img");
  await img.evaluate((el) => (el.complete ? 0 : new Promise((r) => (el.onload = r))));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
  const r = await p.evaluate(() => {
    const s = document.querySelector("#diagnostico"), im = s.querySelector("img"), fig = s.querySelector("figure");
    const ib = im.getBoundingClientRect(), fb = fig.getBoundingClientRect(), sb = s.getBoundingClientRect();
    const cs = (el) => getComputedStyle(el);
    const h2 = s.querySelector("h2"), p = s.querySelector(".s-texto"), btn = s.querySelector(".s-botao"), et = s.querySelector(".s-etiqueta"), nota = s.querySelector(".s-nota");
    return {
      scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth,
      img: { w: +ib.width.toFixed(1), h: +ib.height.toFixed(1), natural: [im.naturalWidth, im.naturalHeight], fit: cs(im).objectFit, filter: cs(im).filter, blend: cs(im).mixBlendMode, transform: cs(im).transform, insideSection: ib.left >= sb.left - 0.5 && ib.right <= sb.right + 0.5, insideViewport: ib.left >= 0 && ib.right <= innerWidth },
      figBg: cs(fig).backgroundColor, secBg: cs(s).backgroundColor, figOverflow: cs(fig).overflow, figW: +fb.width.toFixed(1),
      fonts: { h2: [cs(h2).fontFamily.split(",")[0], cs(h2).fontWeight, cs(h2).fontStyle, cs(h2).fontSize], texto: [cs(p).fontFamily.split(",")[0], cs(p).fontWeight, cs(p).fontSize], botao: [cs(btn).fontWeight, cs(btn).fontStretch], etiqueta: [cs(et).fontWeight, cs(et).fontStretch] },
      loaded: { newsreader: document.fonts.check('500 40px "Newsreader"'), instrument: document.fonts.check('400 16px "Instrument Sans"') },
      colors: { h2: cs(h2).color, et: cs(et).color, nota: cs(nota).color, btn: cs(btn).color, btnBg: cs(btn).backgroundColor },
    };
  });
  r.contraste = { titulo: ratio(r.colors.h2, r.secBg), etiquetaClay700: ratio(r.colors.et, r.secBg), nota: ratio(r.colors.nota, r.secBg), botao: ratio(r.colors.btn, r.colors.btnBg) };
  r.semRolagemHorizontal = r.scrollW <= r.clientW;
  r.proporcao1x1 = Math.abs(r.img.w - r.img.h) < 1;
  report.push({ W, ...r });
  // captura da página inteira recortada na seção, com a página no topo: o header fixo não cobre a seção
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(300);
  const box = await sec.evaluate((el) => { const r = el.getBoundingClientRect(); return { x: 0, y: r.top + scrollY, width: document.documentElement.clientWidth, height: r.height }; });
  await p.screenshot({ path: `${OUT}/diagnostico-${W}.png`, fullPage: true, clip: box });
  await p.close();
}
await b.close();
writeFileSync(`${OUT}/diagnostico-verificacao.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 1));
