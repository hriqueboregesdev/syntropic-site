// Trilha original da Syntropic Intelligence: sintetizada inteiramente em código (sem amostras de terceiros).
// Uso: node audio/score.mjs public/audio/syntropic-intelligence.wav
// Eletrônica minimalista, 120 BPM (1 tempo = 15 quadros), sincronizada com audio/cues.json.
import fs from "node:fs";
import path from "node:path";

const cues = JSON.parse(fs.readFileSync(new URL("./cues.json", import.meta.url), "utf8"));
const out = process.argv[2] ?? "public/audio/syntropic-intelligence.wav";
const SR = 48000;
const DUR = cues.durationInFrames / cues.fps;
const N = Math.ceil(SR * DUR);
const L = new Float32Array(N), R = new Float32Array(N);
const sec = (frame) => frame / cues.fps;
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

// gerador pseudoaleatório determinístico (a trilha é sempre igual)
let seed = 20261114;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);

function add(i, v, pan = 0) {
  if (i < 0 || i >= N) return;
  L[i] += v * Math.cos(((pan + 1) * Math.PI) / 4);
  R[i] += v * Math.sin(((pan + 1) * Math.PI) / 4);
}

/** Envelope ADSR simples (s). */
function env(t, a, d, total) {
  if (t < 0 || t > total) return 0;
  if (t < a) return t / a;
  if (t > total - d) return Math.max(0, (total - t) / d);
  return 1;
}

/** Pad: harmônicos suaves (1/n²), leve desafinação entre canais, ataque e saída lentos. */
function pad(start, dur, notes, amp, attack = 1.6, release = 1.8) {
  const i0 = Math.floor(start * SR), n = Math.floor(dur * SR);
  notes.forEach((m, k) => {
    const f = hz(m);
    const pan = (k / Math.max(1, notes.length - 1)) * 1.2 - 0.6;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const e = env(t, attack, release, dur);
      if (e === 0) continue;
      const trem = 1 + 0.08 * Math.sin(2 * Math.PI * 0.23 * t + k);
      let v = 0;
      for (let h = 1; h <= 5; h++) v += Math.sin(2 * Math.PI * f * h * t * (1 + 0.0009 * (h - 1)) + k * h) / (h * h);
      add(i0 + i, (v * e * trem * amp) / notes.length, pan);
    }
  });
}

/** Grave de impacto: seno descendente com cauda. */
function sub(start, amp = 0.5, from = 62, to = 36, decay = 1.4) {
  const i0 = Math.floor(start * SR), n = Math.floor((decay * 2.2) * SR);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const f = to + (from - to) * Math.exp(-t * 6);
    ph += (2 * Math.PI * f) / SR;
    const e = Math.min(1, t / 0.006) * Math.exp(-t / (decay * 0.55));
    add(i0 + i, Math.sin(ph) * e * amp, 0);
  }
}

/** Sino/tom da marca: parciais inarmônicos suaves. */
function bell(start, midi, amp = 0.18, decay = 2.4, pan = 0) {
  const f = hz(midi), i0 = Math.floor(start * SR), n = Math.floor(decay * 2.5 * SR);
  const partials = [[1, 1], [2.0, 0.35], [2.76, 0.18], [4.07, 0.08]];
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let v = 0;
    for (const [r, a] of partials) v += Math.sin(2 * Math.PI * f * r * t) * a * Math.exp(-t / (decay / r));
    add(i0 + i, v * amp * Math.min(1, t / 0.004), pan);
  }
}

/** Pluck curto (arpejos de processamento e construção). */
function pluck(start, midi, amp = 0.12, decay = 0.45, pan = 0) {
  const f = hz(midi), i0 = Math.floor(start * SR), n = Math.floor(decay * 3 * SR);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const v = Math.sin(2 * Math.PI * f * t) + 0.3 * Math.sin(4 * Math.PI * f * t) * Math.exp(-t * 9);
    add(i0 + i, v * amp * Math.min(1, t / 0.003) * Math.exp(-t / decay), pan);
  }
}

/** Clique de interface: ruído filtrado muito curto + corpo tonal. */
function click(start, amp = 0.12, tone = 1800, body = 0, pan = 0) {
  const i0 = Math.floor(start * SR), n = Math.floor(0.06 * SR);
  let lp = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    lp += 0.35 * ((rnd() * 2 - 1) - lp);
    const noise = lp * Math.exp(-t / 0.004);
    const tonal = Math.sin(2 * Math.PI * tone * t) * Math.exp(-t / 0.012) * 0.5;
    const low = body ? Math.sin(2 * Math.PI * body * t) * Math.exp(-t / 0.03) * 0.8 : 0;
    add(i0 + i, (noise + tonal + low) * amp, pan);
  }
}

/** Ruído filtrado com corte em movimento (passagens de ambiente). */
function swell(start, dur, amp, cutFrom, cutTo, peakAt = 0.75) {
  const i0 = Math.floor(start * SR), n = Math.floor(dur * SR);
  let a = 0, b = 0;
  for (let i = 0; i < n; i++) {
    const p = i / n;
    const cut = cutFrom * (cutTo / cutFrom) ** p;
    const k = 1 - Math.exp((-2 * Math.PI * cut) / SR);
    a += k * ((rnd() * 2 - 1) - a);
    b += k * (a - b);
    const e = p < peakAt ? (p / peakAt) ** 2 : Math.max(0, 1 - (p - peakAt) / (1 - peakAt)) ** 1.5;
    add(i0 + i, b * e * amp, Math.sin(p * 3) * 0.3);
  }
}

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

// ─── Espaço (reverberação de Schroeder) e masterização ────────
function reverb(x, mix) {
  const combs = [1557, 1617, 1491, 1422].map((d) => ({ d: Math.round((d * SR) / 44100), buf: null, i: 0, g: 0.8 }));
  const aps = [225, 556].map((d) => ({ d: Math.round((d * SR) / 44100), buf: null, i: 0 }));
  combs.forEach((c) => (c.buf = new Float32Array(c.d)));
  aps.forEach((a) => (a.buf = new Float32Array(a.d)));
  const y = new Float32Array(x.length);
  for (let n = 0; n < x.length; n++) {
    let s = 0;
    for (const c of combs) { const o = c.buf[c.i]; c.buf[c.i] = x[n] + o * c.g; c.i = (c.i + 1) % c.d; s += o; }
    s /= combs.length;
    for (const a of aps) { const o = a.buf[a.i]; const v = -0.5 * s + o; a.buf[a.i] = s + 0.5 * o; a.i = (a.i + 1) % a.d; s = v; }
    y[n] = x[n] * (1 - mix) + s * mix;
  }
  return y;
}
const outL = reverb(L, 0.28), outR = reverb(R, 0.28);

// fade final e limitador suave
const fadeStart = Math.floor(sec(cues.end - 22) * SR);
let peak = 0;
for (let i = 0; i < N; i++) {
  const f = i >= fadeStart ? Math.max(0, 1 - (i - fadeStart) / (N - fadeStart)) : 1;
  outL[i] = Math.tanh(outL[i] * 1.4 * f) / 1.4;
  outR[i] = Math.tanh(outR[i] * 1.4 * f) / 1.4;
  peak = Math.max(peak, Math.abs(outL[i]), Math.abs(outR[i]));
}
const gain = 0.89 / peak; // pico em −1 dBFS
let sumSq = 0;
const pcm = Buffer.alloc(N * 4);
for (let i = 0; i < N; i++) {
  const l = outL[i] * gain, r = outR[i] * gain;
  sumSq += l * l + r * r;
  pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, l)) * 32767), i * 4);
  pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, r)) * 32767), i * 4 + 2);
}
const header = Buffer.alloc(44);
header.write("RIFF", 0); header.writeUInt32LE(36 + pcm.length, 4); header.write("WAVE", 8);
header.write("fmt ", 12); header.writeUInt32LE(16, 16); header.writeUInt16LE(1, 20); header.writeUInt16LE(2, 22);
header.writeUInt32LE(SR, 24); header.writeUInt32LE(SR * 4, 28); header.writeUInt16LE(4, 32); header.writeUInt16LE(16, 34);
header.write("data", 36); header.writeUInt32LE(pcm.length, 40);
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, Buffer.concat([header, pcm]));
console.log(`${out} · ${DUR.toFixed(2)} s · RMS ${(10 * Math.log10(sumSq / (2 * N))).toFixed(1)} dBFS`);
