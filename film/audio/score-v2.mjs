// Trilha original da v2: eletrônica viva a 120 BPM (1 tempo = 15 quadros), com sopros nos movimentos
// de câmera, impacto na cortina clara e assinatura em acorde aberto. Sintetizada inteiramente em código.
// Uso: node audio/score-v2.mjs public/audio/syntropic-intelligence-v2.wav
import fs from "node:fs";
import { createSynth } from "./synth.mjs";

const cues = JSON.parse(fs.readFileSync(new URL("./cues-v2.json", import.meta.url), "utf8"));
const out = process.argv[2] ?? "public/audio/syntropic-intelligence-v2.wav";
const sec = (frame) => frame / cues.fps;
const { rnd, pad, sub, bell, pluck, click, swell, finish } = createSynth({ seconds: cues.durationInFrames / cues.fps });

const whoosh = (a, b, amp = 0.12, up = true) => swell(sec(a), sec(b - a) + 0.25, amp, up ? 400 : 6000, up ? 7000 : 300, up ? 0.8 : 0.35);

// ─── Abertura do Selo ───────────────────────────────────────
whoosh(cues.logoRise[0], cues.logoRise[1], 0.2, true);
sub(sec(cues.logoSettle), 0.5, 70, 36, 1.3);
bell(sec(cues.logoSettle), 74, 0.12, 2.6);
whoosh(cues.nameSlide[0], cues.nameSlide[0] + 16, 0.09, true);
for (let i = 0; i < 9; i++) click(sec(cues.nameSlide[0] + 6 + i * 2), 0.035, 3400 + i * 90, 0, (i % 2) * 0.4 - 0.2);
cues.blockTicks.forEach((f, k) => click(sec(f), 0.07, 2100 + k * 300, 140, 0.15));
whoosh(cues.logoOut[0], cues.logoOut[1], 0.1, false);
pad(0, sec(300), [38, 45, 52, 57, 64], 0.11, 1.8, 1.0);

// ─── Batida (duas seções) ───────────────────────────────────
const prog = [38, 34, 41, 36]; // Ré, Si♭, Fá, Dó (graves)
const arpBy = { 38: [62, 65, 69, 72], 34: [58, 62, 65, 69], 41: [65, 69, 72, 76], 36: [60, 64, 67, 71] };
for (const [a, b] of cues.beat) {
  for (let f = a, k = 0; f < b; f += 7.5, k++) {
    const beat = k % 2 === 0;
    const bar = Math.floor((f - a) / 120) % 4;
    const root = prog[bar];
    if (beat) sub(sec(f), 0.24, 110, 44, 0.24); // bumbo
    else click(sec(f), 0.03, 7600, 0, (k % 4 === 1 ? 0.3 : -0.3)); // chimbal
    if (k % 8 === 4) click(sec(f), 0.06, 1800, 220, 0); // caixa suave no 3º tempo
    pluck(sec(f), root + (k % 4 === 3 ? 12 : 0), 0.09, 0.2, 0); // baixo em colcheias
    pluck(sec(f), arpBy[root][k % 4] + 12, 0.028, 0.18, (k % 2) * 0.6 - 0.3); // arpejo
  }
}

// ─── Interface ──────────────────────────────────────────────
bell(sec(cues.greeting), 81, 0.05, 1.6, -0.2);
bell(sec(cues.greetingName), 86, 0.04, 1.4, 0.3);
whoosh(cues.composerIn - 4, cues.composerIn + 14, 0.07, true);
const N = Array.from("Crie um site completo para o meu negócio, com WhatsApp e Google.").length;
let typed = 0;
for (let f = cues.typing[0]; f <= cues.typing[1]; f++) {
  const c = Math.round(((f - cues.typing[0]) / (cues.typing[1] - cues.typing[0])) * N);
  for (let j = 0; j < Math.min(c - typed, 2); j++) click(sec(f) + j * 0.016 + rnd() * 0.004, 0.04 + rnd() * 0.02, 3300 + rnd() * 800, 120, rnd() * 0.5 - 0.25);
  typed = c;
}
cues.cameraWhooshes.forEach(([a, b], k) => whoosh(a, b, 0.11, k % 2 === 0));
click(sec(cues.modelHover), 0.04, 2600, 0, 0.2);
click(sec(cues.menuOpen), 0.08, 1900, 170, 0.2);
pluck(sec(cues.menuOpen) + 0.03, 81, 0.05, 0.2, 0.2);
cues.menuHover.forEach((f) => click(sec(f), 0.03, 3000, 0, 0.25));
click(sec(cues.modelSelect), 0.09, 2000, 160, 0.2);
pluck(sec(cues.modelSelect) + 0.02, 86, 0.06, 0.3, 0.2);
click(sec(cues.menuClose), 0.03, 2400, 0, 0.1);
pluck(sec(cues.sendFill), 79, 0.05, 0.25, 0.3);
click(sec(cues.sendPress), 0.15, 1400, 110, 0.25);

// ─── Cortina clara ──────────────────────────────────────────
swell(sec(cues.riser[0]), sec(cues.riser[1] - cues.riser[0]), 0.22, 200, 9000, 0.97);
for (let i = 0; i < 16; i++) pluck(sec(cues.riser[0] + i * 2), 62 + i, 0.02 + i * 0.002, 0.12, (i % 2) * 0.5 - 0.25);
sub(sec(cues.lightImpact), 0.55, 64, 34, 1.6);
bell(sec(cues.lightImpact), 77, 0.1, 3, 0);
bell(sec(cues.lightImpact) + 0.01, 84, 0.06, 2.6, 0.3);

// ─── Pensando, código, plataforma ──────────────────────────
pad(sec(cues.thinking[0]), sec(cues.thinking[1] - cues.thinking[0]) + 1.2, [46, 53, 57, 62, 69], 0.13, 0.5, 1.2);
for (let f = cues.thinking[0] + 6; f < cues.thinking[1]; f += 6) pluck(sec(f), [81, 84, 88, 86][Math.floor((f - cues.thinking[0]) / 6) % 4], 0.025, 0.25, Math.sin(f) * 0.4);
const { start, step, count } = cues.codeLines;
for (let i = 0; i < count; i++) click(sec(start + i * step), 0.03, 4200 - (i % 5) * 200, 0, (i % 2) * 0.4 - 0.2);
pad(sec(362), sec(578 - 362), [41, 48, 57, 60, 67], 0.1, 0.8, 0.8);
whoosh(cues.site - 6, cues.site + 10, 0.1, true);
cues.siteSections.forEach((f, k) => { bell(sec(f), [79, 83, 86, 81, 88][k], 0.045, 1.2, (k % 2) * 0.4 - 0.2); click(sec(f), 0.03, 2600, 0, 0); });
whoosh(cues.siteScroll[0], cues.siteScroll[1], 0.1, false);

// ─── Tipografia cinética ────────────────────────────────────
for (let f = cues.kineticType[0]; f < cues.kineticType[1]; f += 1) click(sec(f), 0.035, 3600, 100, 0);
cues.wordSwaps.forEach((f, k) => { whoosh(f - 3, f + 8, 0.1, k % 2 === 0); pluck(sec(f), [74, 77, 81][k], 0.08, 0.35, 0); sub(sec(f), 0.2, 90, 45, 0.3); });

// ─── Assinatura ─────────────────────────────────────────────
whoosh(cues.signatureSelo - 10, cues.signatureSelo + 6, 0.12, true);
sub(sec(cues.signatureSelo + 6), 0.55, 58, 32, 1.9);
pad(sec(cues.signatureSelo), sec(cues.fadeOut[1] - cues.signatureSelo), [38, 45, 52, 57, 64, 66], 0.15, 0.6, 1.2);
bell(sec(cues.signatureSelo + 6), 74, 0.11, 3.4);
whoosh(cues.signatureName, cues.signatureName + 14, 0.06, true);
bell(sec(cues.signatureName + 10), 81, 0.06, 2.6, 0.15);
bell(sec(cues.signatureTagline), 78, 0.04, 2.4, -0.2);

finish(out, { fadeFrom: sec(cues.fadeOut[0]), reverbMix: 0.24, drive: 1.6 });
