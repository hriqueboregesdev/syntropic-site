// Quadros soltos para revisão: node scripts/stills.mjs <pasta> 0,30,90 [escala]
import fs from "node:fs";
import path from "node:path";
import { renderStill, selectComposition } from "@remotion/renderer";
import { browserExecutable, makeBundle } from "./shared.mjs";

const [outDir = "out/stills", list = "0,45,100,150,200,250,300,330,380,430,480,530,560,600,659", scale = "0.5"] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const serveUrl = await makeBundle();
const opts = { serveUrl, id: "SyntropicIntelligence", inputProps: { withAudio: false }, browserExecutable: browserExecutable() };
const composition = await selectComposition(opts);
for (const frame of list.split(",").map(Number)) {
  const output = path.join(outDir, `f${String(frame).padStart(3, "0")}.png`);
  await renderStill({ ...opts, composition, frame, output, scale: Number(scale) });
  console.log(output);
}
