// Trilha original da v1 (storyboard original): sintetizada inteiramente em código.
// Uso: node audio/score.mjs public/audio/syntropic-intelligence.wav
import fs from "node:fs";
import { createSynth } from "./synth.mjs";

const cues = JSON.parse(fs.readFileSync(new URL("./cues.json", import.meta.url), "utf8"));
const out = process.argv[2] ?? "public/audio/syntropic-intelligence.wav";
const sec = (frame) => frame / cues.fps;
const { hz, rnd, pad, sub, bell, pluck, click, swell, finish } = createSynth({ seconds: cues.durationInFrames / cues.fps });
void hz;

// ─── Composição ────────────────────────────────────────────────
// Ré menor com nona (escuro) → Si♭ maior com sétima (Ivory) → Fá com nona (construção) → Ré com nona (assinatura)
const Dm9 = [38, 45, 53, 57, 64];
const Bbmaj7 = [46, 53, 57, 62, 69];
const Fadd9 = [41, 48, 57, 60, 67];
const Dadd9 = [38, 45, 52, 57, 64, 66];

// Atmosfera inicial e interface escura
pad(0, sec(345), Dm9, 0.16, 2.2, 1.6);
swell(0, 3.2, 0.05, 300, 900, 0.6); // ar e zumbido de tela

// Entrada da marca
sub(sec(cues.brandEntrance), 0.42);
bell(sec(cues.brandEntrance) + 0.05, 74, 0.11, 2.8);
bell(sec(cues.brandName), 81, 0.07, 2.2, 0.2);

// Sons discretos de interface (entradas)
cues.interfaceTicks.forEach((f, k) => click(sec(f), 0.05, 2600 - k * 120, 0, k % 2 ? 0.25 : -0.25));
click(sec(cues.focus), 0.07, 2200, 0, 0);

// Digitação: um toque por caractere novo, na mesma curva do filme
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2); // aproximação da curva inOut
const PROMPT_LEN = Array.from("Crie uma plataforma digital completa para gestão inteligente de projetos.").length;
let typed = 0;
for (let f = cues.typingStart; f <= cues.typingEnd; f++) {
  const t = Math.min(1, Math.max(0, (f - cues.typingStart) / (cues.typingEnd - cues.typingStart)));
  const count = Math.round((0.5 * t + 0.5 * ease(t)) * PROMPT_LEN);
  const fresh = count - typed;
  for (let c = 0; c < Math.min(fresh, 3); c++) {
    click(sec(f) + (c / 3) * (1 / cues.fps) + rnd() * 0.004, 0.045 + rnd() * 0.02, 3200 + rnd() * 900, 120, rnd() * 0.5 - 0.25);
  }
  typed = count;
}

// Seletor de modelos
pluck(sec(cues.selectorOpen), 76, 0.06, 0.18, 0.2);
pluck(sec(cues.selectorOpen) + 0.06, 81, 0.05, 0.2, 0.25);
click(sec(cues.modelHover), 0.03, 2900, 0, 0.3);
click(sec(cues.modelSelect), 0.08, 2000, 160, 0.2);
pluck(sec(cues.modelSelect) + 0.02, 86, 0.05, 0.3, 0.2);

// Envio
click(sec(cues.sendPress), 0.13, 1500, 110, 0.25);
sub(sec(cues.messageSent), 0.18, 80, 50, 0.6);

// Transição de ambiente (escuro → Ivory)
swell(sec(cues.transition[0]), sec(cues.transition[1] - cues.transition[0]) + 0.9, 0.16, 180, 5200, 0.62);
bell(sec(330), 86, 0.06, 2.6, -0.2);

// Processamento (Ivory)
pad(sec(328), sec(452 - 328), Bbmaj7, 0.12, 1.2, 1.2);
for (let f = cues.processing[0]; f < cues.processing[1]; f += 15) {
  const notes = [77, 81, 84, 86];
  pluck(sec(f), notes[((f - cues.processing[0]) / 15) % 4], 0.045, 0.35, ((f / 15) % 2) * 0.6 - 0.3);
}
cues.processingLines.forEach((f) => bell(sec(f), 89, 0.03, 1.4, 0.3));

// Construção do produto: pulso a 120 BPM
pad(sec(448), sec(584 - 448), Fadd9, 0.12, 0.8, 0.9);
sub(sec(cues.buildTitle), 0.22, 70, 40, 0.8);
for (let f = cues.buildTitle; f < cues.subtraction; f += 15) {
  sub(sec(f), 0.14, 96, 46, 0.22); // pulso grave curto
  click(sec(f + 7.5), 0.022, 7000, 0, 0.35); // contratempo agudo, muito discreto
}
const arp = [65, 69, 72, 76, 77, 76, 72, 69];
for (let f = cues.buildTitle, k = 0; f < cues.subtraction; f += 7.5, k++) pluck(sec(f), arp[k % 8], 0.03, 0.22, (k % 2) * 0.5 - 0.25);
cues.buildCards.forEach((f, k) => { pluck(sec(f), [81, 84, 88][k], 0.07, 0.5, 0.15); click(sec(f), 0.04, 2400, 0, 0.1); });
cues.buildDashboard.forEach((f, k) => bell(sec(f), [79, 83, 86][k], 0.05, 1.2, -0.15));
bell(sec(cues.buildHold), 88, 0.04, 1.8, 0.2);

// Subtração (570–584) e assinatura final
sub(sec(cues.signatureSelo), 0.5, 58, 34, 1.8);
pad(sec(cues.signatureSelo) - 0.1, sec(cues.end - cues.signatureSelo) + 0.1, Dadd9, 0.15, 0.9, 1.4);
bell(sec(cues.signatureSelo) + 0.02, 74, 0.1, 3.4);
bell(sec(cues.signatureName), 81, 0.06, 2.6, 0.15);
bell(sec(cues.signatureTagline), 78, 0.035, 2.4, -0.2);

finish(out, { fadeFrom: sec(cues.end - 22) });
