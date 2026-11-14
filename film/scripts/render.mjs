// Renderização: node scripts/render.mjs preview|final [v2|v1]
//  preview → out/syntropic-intelligence-<versão>-preview-540x960.mp4 (revisão rápida)
//  final   → out/syntropic-intelligence-<versão>-1080x1920.mp4 (H.264, 30 fps, 660 quadros, AAC)
import fs from "node:fs";
import path from "node:path";
import { renderMedia, selectComposition } from "@remotion/renderer";
import { browserExecutable, makeBundle, root } from "./shared.mjs";

const mode = process.argv[2] === "final" ? "final" : "preview";
const version = process.argv[3] === "v1" ? "v1" : "v2";
const id = version === "v1" ? "SyntropicIntelligence-v1" : "SyntropicIntelligence";
const wav = path.join(root, version === "v1" ? "public/audio/syntropic-intelligence.wav" : "public/audio/syntropic-intelligence-v2.wav");
if (!fs.existsSync(wav)) {
  console.error("Trilha ausente: rode antes `npm run audio`.");
  process.exit(1);
}
const outDir = path.join(root, "out");
fs.mkdirSync(outDir, { recursive: true });
const outputLocation = path.join(outDir, `syntropic-intelligence-${version}-${mode === "final" ? "1080x1920" : "preview-540x960"}.mp4`);

const serveUrl = await makeBundle();
const opts = { serveUrl, id, inputProps: { withAudio: true }, browserExecutable: browserExecutable() };
const composition = await selectComposition(opts);
let last = -1;
await renderMedia({
  ...opts,
  composition,
  codec: "h264",
  outputLocation,
  scale: mode === "final" ? 1 : 0.5,
  crf: mode === "final" ? 16 : 23,
  pixelFormat: "yuv420p",
  audioCodec: "aac",
  audioBitrate: "256k",
  imageFormat: "jpeg",
  jpegQuality: mode === "final" ? 95 : 85,
  x264Preset: mode === "final" ? "slow" : "veryfast",
  colorSpace: "bt709",
  concurrency: 4,
  onProgress: ({ progress }) => {
    const p = Math.floor(progress * 10);
    if (p !== last) { last = p; console.log(`${mode}: ${p * 10}%`); }
  },
});
console.log(outputLocation);
