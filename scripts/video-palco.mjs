// Prévia em vídeo do palco (rajada de trocas ao entrar na tela): capturas em sequência + ffmpeg do sistema → MP4.
// Uso: node scripts/video-palco.mjs <pasta-de-saída> [largura]
import { chromium } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync } from "node:fs"; import { homedir, tmpdir } from "node:os"; import { join } from "node:path";
const root = join(homedir(), ".cache", "ms-playwright"); const d = readdirSync(root).filter((x) => x.startsWith("chromium-")).sort().pop();
const OUT = process.argv[2]; const W = Number(process.argv[3] ?? 1440), H = W >= 768 ? 900 : 800;
const tmp = mkdtempSync(join(tmpdir(), "palco-"));
const b = await chromium.launch({ executablePath: join(root, d, "chrome-linux64", "chrome") });
const p = await b.newPage({ viewport: { width: W, height: H } });
await p.addInitScript(() => localStorage.setItem("syntropic-cookie-choice", "test"));
await p.goto("http://localhost:3101/", { waitUntil: "networkidle" });
await p.evaluate(async () => { for (const i of document.images) { i.loading = "eager"; if (!i.complete) await new Promise((r) => { i.onload = r; i.onerror = r; }); } });
await p.waitForTimeout(800);
let n = 0; const t0 = Date.now(); const shot = () => p.screenshot({ path: join(tmp, `f${String(n++).padStart(4, "0")}.jpg`), type: "jpeg", quality: 80 });
for (let y = 0; y < 13; y++) { await p.mouse.wheel(0, 40); await shot(); }
while (Date.now() - t0 < 8500) await shot();
const fps = (n / ((Date.now() - t0) / 1000)).toFixed(2);
await b.close();
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", fps, "-i", join(tmp, "f%04d.jpg"), "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", join(OUT, `palco-previa-${W}.mp4`)]);
rmSync(tmp, { recursive: true, force: true });
console.log(`palco-previa-${W}.mp4`, n, "quadros a", fps, "fps");
