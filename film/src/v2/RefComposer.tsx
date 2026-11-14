import { ArrowUp, AudioLines, ChevronDown, ChevronRight, Mic, Plus } from "lucide-react";
import type { CSSProperties } from "react";
import { clamp, ease, mix } from "../../../src/components/intelligence/animations/motion";
import { MODELS, type ModelId } from "../../../src/components/intelligence/content";
import { textWidth } from "./measure";

/**
 * Compositor do filme, desenhado para a tela cheia 9:16 na linguagem da referência:
 * só o essencial (texto, "+", modelo · esforço, microfone, onda de voz e envio que surge no fim),
 * superfície escura translúcida com luz Clay entrando por baixo e letras novas nascendo em Clay.
 * Todas as medidas em px do "mundo" 1080×1920, para a câmera mirar alvos exatos.
 */
export const RC = {
  left: 40,
  top: 860,
  width: 1000,
  height: 300,
  radius: 38,
  pad: 40,
  textSize: 40,
  ui: 32,
  rowY: 860 + 300 - 64, // centro da linha inferior
  send: { cx: 1040 - 34 - 38, size: 76 },
  wave: { cx: 1040 - 34 - 76 - 20 - 28 },
  mic: { cx: 1040 - 34 - 76 - 20 - 56 - 18 - 28 },
};

export function chipBox(model: ModelId) {
  const name = MODELS.find((m) => m.id === model)?.name ?? "";
  const w = 26 + textWidth(name, RC.ui, 600) + 14 + textWidth("Médio", RC.ui, 500) + 12 + 30 + 22;
  const right = RC.mic.cx - 28 - 20;
  return { left: right - w, right, width: w, cx: right - w / 2 };
}

type Props = {
  text: string;
  /** quadro em que cada caractere apareceu (para nascer em Clay e esfriar para Ivory) */
  charBirth: (i: number) => number;
  f: number;
  caret: boolean;
  model: ModelId;
  chipActive: number; // 0–1
  sendIn: number; // 0–1 (aparece)
  sendFill: number; // 0–1 (contorno → preenchido)
  sendScale: number;
  glow: number; // 0–1
};

export function RefComposer({ text, charBirth, f, caret, model, chipActive, sendIn, sendFill, sendScale, glow }: Props) {
  const chip = chipBox(model);
  const name = MODELS.find((m) => m.id === model)?.name ?? "";
  const chars = Array.from(text);
  const icon: CSSProperties = { position: "absolute", top: RC.rowY - RC.top - 28, width: 56, height: 56, display: "grid", placeItems: "center", color: "rgba(250,249,245,0.82)" };
  return (
    <div
      style={{
        position: "absolute",
        left: RC.left,
        top: RC.top,
        width: RC.width,
        height: RC.height,
        borderRadius: RC.radius,
        overflow: "hidden",
        background: "linear-gradient(180deg, rgba(36,35,32,0.92) 0%, rgba(28,27,25,0.94) 100%)",
        boxShadow: "inset 0 0 0 1.5px rgba(250,249,245,0.09), 0 30px 80px rgba(0,0,0,0.45)",
        fontFamily: "'Syntropic Sans', sans-serif",
      }}
    >
      {/* luz Clay entrando pela borda inferior */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: glow,
          background: "radial-gradient(70% 90% at 22% 125%, rgba(217,119,87,0.85) 0%, rgba(165,70,43,0.45) 35%, rgba(36,35,32,0) 70%)",
        }}
      />
      {/* texto */}
      <div style={{ position: "absolute", left: RC.pad, right: RC.pad, top: 38, fontSize: RC.textSize, fontWeight: 500, lineHeight: 1.35, color: "#FAF9F5", letterSpacing: "-0.01em" }}>
        {chars.length === 0 ? (
          <span style={{ color: "rgba(250,249,245,0.42)" }}>
            {caret ? <span style={{ display: "inline-block", width: 3, height: "1.05em", background: "rgba(250,249,245,0.85)", verticalAlign: "-0.18em", marginRight: 2 }} /> : null}
            Como posso ajudar hoje?
          </span>
        ) : (
          <>
            {chars.map((ch, i) => {
              const age = clamp((f - charBirth(i)) / 9);
              const k = ease.out(age);
              const r = Math.round(mix(217, 250, k)), g = Math.round(mix(119, 249, k)), b = Math.round(mix(87, 245, k));
              return <span key={i} style={{ color: `rgb(${r},${g},${b})`, textShadow: age < 1 ? `0 0 ${((1 - age) * 18).toFixed(1)}px rgba(217,119,87,${(0.8 * (1 - age)).toFixed(2)})` : undefined }}>{ch}</span>;
            })}
            {caret ? <span style={{ display: "inline-block", width: 3, height: "1.05em", background: "rgba(250,249,245,0.85)", verticalAlign: "-0.18em", marginLeft: 2 }} /> : null}
          </>
        )}
      </div>
      {/* + */}
      <div style={{ ...icon, left: RC.pad - 12 }}><Plus size={34} strokeWidth={1.8} /></div>
      {/* modelo · esforço */}
      <div
        style={{
          position: "absolute",
          left: chip.left - RC.left,
          top: RC.rowY - RC.top - 32,
          width: chip.width,
          height: 64,
          borderRadius: 16,
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "0 22px 0 26px",
          fontSize: RC.ui,
          whiteSpace: "nowrap",
          background: `linear-gradient(90deg, rgba(217,119,87,${(0.42 * chipActive).toFixed(3)}), rgba(165,70,43,${(0.3 * chipActive).toFixed(3)}))`,
          boxShadow: chipActive > 0.01 ? `inset 0 0 0 1.5px rgba(232,166,143,${(0.35 * chipActive).toFixed(3)})` : undefined,
        }}
      >
        <span style={{ fontWeight: 600, color: "#FAF9F5" }}>{name}</span>
        <span style={{ fontWeight: 500, color: "rgba(250,249,245,0.55)" }}>Médio</span>
        <ChevronDown size={28} strokeWidth={2} color="rgba(250,249,245,0.7)" />
      </div>
      <div style={{ ...icon, left: RC.mic.cx - RC.left - 28 }}><Mic size={34} strokeWidth={1.8} /></div>
      <div style={{ ...icon, left: RC.wave.cx - RC.left - 28 }}><AudioLines size={36} strokeWidth={1.8} /></div>
      {/* envio: surge em contorno e depois se preenche de Clay */}
      <div
        style={{
          position: "absolute",
          left: RC.send.cx - RC.left - RC.send.size / 2,
          top: RC.rowY - RC.top - RC.send.size / 2,
          width: RC.send.size,
          height: RC.send.size,
          borderRadius: 20,
          display: "grid",
          placeItems: "center",
          color: "#FAF9F5",
          opacity: sendIn,
          filter: sendIn < 0.98 ? `blur(${((1 - sendIn) * 8).toFixed(2)}px)` : undefined,
          transform: `scale(${(mix(0.7, 1, sendIn) * sendScale).toFixed(4)})`,
          background: `rgba(217,119,87,${sendFill.toFixed(3)})`,
          boxShadow: `inset 0 0 0 ${mix(2.5, 1.5, sendFill).toFixed(2)}px rgba(${sendFill > 0.5 ? "232,166,143" : "250,249,245"},${mix(0.75, 0.9, sendFill).toFixed(2)}), 0 0 ${(sendFill * 40).toFixed(1)}px rgba(217,119,87,${(sendFill * 0.6).toFixed(2)})`,
        }}
      >
        <ArrowUp size={40} strokeWidth={2.2} />
      </div>
    </div>
  );
}

/** Menu de modelos que abre para baixo, com a linha ativa em degradê Clay e as linhas "Esforço" e "Mais modelos". */
export const MENU = { width: 620, rowH: 108, top: 1176 };

export function menuRowY(i: number) {
  return MENU.top + 22 + i * MENU.rowH + MENU.rowH / 2;
}

export function RefModelMenu({ left, progress, highlight, selected }: { left: number; progress: number; highlight: number; selected: ModelId }) {
  if (progress <= 0.001) return null;
  return (
    <div
      style={{
        position: "absolute",
        left,
        top: MENU.top,
        width: MENU.width,
        padding: "22px 14px 14px",
        borderRadius: 26,
        background: "linear-gradient(180deg, rgba(40,38,35,0.96), rgba(30,29,27,0.97))",
        boxShadow: "inset 0 0 0 1.5px rgba(250,249,245,0.08), 0 40px 90px rgba(0,0,0,0.55)",
        fontFamily: "'Syntropic Sans', sans-serif",
        opacity: clamp(progress * 1.6),
        transformOrigin: "30% 0%",
        transform: `translateY(${((1 - progress) * -26).toFixed(2)}px) scale(${mix(0.94, 1, progress).toFixed(4)})`,
        filter: progress < 0.99 ? `blur(${((1 - progress) * 14).toFixed(2)}px)` : undefined,
      }}
    >
      {/* barra de destaque que desliza entre as linhas */}
      <div
        style={{
          position: "absolute",
          left: 14,
          right: 14,
          top: 22 + highlight * MENU.rowH,
          height: MENU.rowH - 8,
          borderRadius: 16,
          background: "linear-gradient(90deg, rgba(217,119,87,0.62), rgba(165,70,43,0.38))",
          boxShadow: "inset 0 0 0 1.5px rgba(232,166,143,0.35)",
        }}
      />
      {MODELS.map((m) => (
        <div key={m.id} style={{ position: "relative", height: MENU.rowH, padding: "14px 22px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <span style={{ fontSize: 32, fontWeight: 600, color: "#FAF9F5", display: "flex", justifyContent: "space-between" }}>
            {m.name}
            {selected === m.id ? <span style={{ color: "#E8A68F", fontSize: 28 }}>✓</span> : null}
          </span>
          <span style={{ fontSize: 25, fontWeight: 500, color: "rgba(250,249,245,0.5)", marginTop: 4 }}>{m.description}</span>
        </div>
      ))}
      <div style={{ height: 1.5, background: "rgba(250,249,245,0.08)", margin: "10px 22px" }} />
      {[
        ["Esforço", "Médio"],
        ["Mais modelos", ""],
      ].map(([a, b]) => (
        <div key={a} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 66, padding: "0 22px", fontSize: 29, fontWeight: 500, color: "rgba(250,249,245,0.55)" }}>
          {a}
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>{b}<ChevronRight size={26} strokeWidth={2} /></span>
        </div>
      ))}
    </div>
  );
}
