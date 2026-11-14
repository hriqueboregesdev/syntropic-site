import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { bezier, clamp, ease, mix, progress } from "../../../src/components/intelligence/animations/motion";
import { Selo } from "../../../src/components/intelligence/brand/selo";
import { SIGNATURE } from "../../../src/components/intelligence/content";
import { DashboardPreview } from "../../../src/components/intelligence/Dashboard/DashboardPreview";
import { LightBackground } from "./Background";
import { drift, focusIn, focusOut, motionBlur } from "./fx";
import { textWidth } from "./measure";

const SANS = "'Syntropic Sans', sans-serif";

/** Cortina clara que sobe da borda inferior com borda difusa (292–320) e permanece até o fim. */
export function LightWipe() {
  const f = useCurrentFrame();
  if (f < 290) return null;
  const pos = mix(-45, 150, progress(f, 290, 322, bezier(0.55, 0, 0.25, 1)));
  const mask = `linear-gradient(to top, black ${(pos - 40).toFixed(2)}%, transparent ${pos.toFixed(2)}%)`;
  return (
    <AbsoluteFill style={{ maskImage: mask, WebkitMaskImage: mask }}>
      <LightBackground />
    </AbsoluteFill>
  );
}

/** "Pensando" com brilho que percorre o texto; depois sobe e vira o cabeçalho do código (318–380). */
export function ThinkingV2() {
  const f = useCurrentFrame();
  if (f < 314 || f > 392) return null;
  const inP = progress(f, 316, 334, ease.out);
  const move = progress(f, 356, 378, bezier(0.65, 0, 0.25, 1));
  const out = progress(f, 372, 386, ease.inOut);
  const sweep = ((f - 316) * 2.6) % 260;

  const x = mix(540, 250, move), y = mix(930, 300, move), s = mix(1, 0.62, move);
  return (
    <AbsoluteFill style={{ fontFamily: SANS, opacity: 1 - out }}>
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          transform: `translate(-50%, -50%) scale(${s.toFixed(4)})`,
        }}
      >
       <div style={{ display: "flex", alignItems: "center", gap: 26, ...focusIn(inP, { blur: 22, scale: 0.86, y: 20 }) }}>
        <div style={{ transform: `rotate(${(f * 1.4).toFixed(2)}deg)` }}>
          <Selo color="clay" size={96} />
        </div>
        <span
          style={{
            fontSize: 104,
            fontWeight: 600,
            letterSpacing: "-0.03em",
            backgroundImage: "linear-gradient(100deg, #6E6C66 0%, #6E6C66 38%, #D97757 50%, #6E6C66 62%, #6E6C66 100%)",
            backgroundSize: "260% 100%",
            backgroundPosition: `${(130 - sweep).toFixed(2)}% 0`,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            whiteSpace: "nowrap",
          }}
        >
          Pensando
        </span>
       </div>
      </div>
    </AbsoluteFill>
  );
}

type Tok = [string, "k" | "s" | "f" | "c" | "t" | "p"];
const C: Tok[][] = [
  [["import ", "k"], ["{ Painel, Projetos, Equipe } ", "t"], ["from ", "k"], ['"./modulos"', "s"]],
  [["import ", "k"], ["{ prever, ordenarPor } ", "t"], ["from ", "k"], ['"./inteligencia"', "s"]],
  [],
  [["export default function ", "k"], ["Plataforma", "f"], ["() {", "p"]],
  [["  const ", "k"], ["projetos ", "t"], ["= [", "p"]],
  [['    { nome: ', "p"], ['"Portal do cliente"', "s"], [", fase: ", "p"], ['"Em curso"', "s"], [" },", "p"]],
  [['    { nome: ', "p"], ['"App de campo"', "s"], [", fase: ", "p"], ['"Revisão"', "s"], [" },", "p"]],
  [['    { nome: ', "p"], ['"Financeiro"', "s"], [", fase: ", "p"], ['"Planejado"', "s"], [" },", "p"]],
  [["  ]", "p"]],
  [],
  [["  const ", "k"], ["prioridades ", "t"], ["= ", "p"], ["ordenarPor", "f"], ["(projetos, ", "p"], ['"impacto"', "s"], [")", "p"]],
  [["  const ", "k"], ["entregas ", "t"], ["= ", "p"], ["prever", "f"], ["(prioridades)", "p"]],
  [],
  [["  return ", "k"], ["(", "p"]],
  [["    <", "p"], ["main ", "f"], ["className", "t"], ["=", "p"], ['"plataforma"', "s"], [">", "p"]],
  [["      <", "p"], ["Painel ", "f"], ["indicadores", "t"], ["={entregas} />", "p"]],
  [["      <", "p"], ["Projetos ", "f"], ["lista", "t"], ["={prioridades} />", "p"]],
  [["      <", "p"], ["Equipe ", "f"], ["disponibilidade", "t"], ["=", "p"], ['"semana"', "s"], [" />", "p"]],
  [["    </", "p"], ["main", "f"], [">", "p"]],
  [["  )", "p"]],
  [["}", "p"]],
];
const COLORS: Record<Tok[1], string> = { k: "#A5462B", s: "#56673F", f: "#3F6E9C", c: "#9A988F", t: "#141413", p: "#6E6C66" };

/** Código sendo escrito, linha a linha, com a câmera rolando junto (366–452). */
export function CodeStream() {
  const f = useCurrentFrame();
  if (f < 364 || f > 456) return null;
  const START = 370, STEP = 3.0, LH = 72, TOP = 400;
  const n = (f - START) / STEP; // linhas já iniciadas (contínuo)
  const scroll = Math.max(0, TOP + n * LH - 1420);
  const smoothScroll = scroll; // a própria entrada contínua já é suave
  const out = progress(f, 440, 454, ease.inOut);
  const push = mix(1, 1.07, progress(f, 366, 452, ease.camera));

  return (
    <AbsoluteFill style={{ fontFamily: SANS, ...focusOut(out, { blur: 24, scale: 1.05, y: -30 }) }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${push.toFixed(4)}) translateY(${(-smoothScroll).toFixed(2)}px)`,
          transformOrigin: "50% 40%",
          maskImage: "linear-gradient(to bottom, transparent 6%, black 18%, black 86%, transparent 97%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 6%, black 18%, black 86%, transparent 97%)",
        }}
      >
        {/* Selo + "Pensando" ficam como cabeçalho do código */}
        <div style={{ position: "absolute", left: 96, top: 270, display: "flex", alignItems: "center", gap: 16, opacity: progress(f, 382, 394, ease.inOut) }}>
          <Selo color="clay" size={64} />
          <span style={{ fontSize: 44, fontWeight: 600, color: "#6E6C66" }}>Escrevendo a plataforma</span>
        </div>
        {C.map((line, i) => {
          const lp = clamp((f - START - i * STEP) / 7);
          if (lp <= 0) return null;
          const chars = Math.round(ease.out(clamp((f - START - i * STEP) / 9)) * line.reduce((a, [t]) => a + t.length, 0));
          let left = chars;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 96,
                top: TOP + i * LH,
                fontSize: 34,
                fontWeight: 500,
                fontStretch: "88%",
                whiteSpace: "pre",
                fontVariantNumeric: "tabular-nums",
                ...focusIn(ease.out(lp), { blur: 10, x: 26, y: 0 }),
              }}
            >
              {line.map(([t, k], j) => {
                const shown = t.slice(0, Math.max(0, left));
                left -= t.length;
                return <span key={j} style={{ color: COLORS[k], fontWeight: k === "k" || k === "f" ? 700 : 500 }}>{shown}</span>;
              })}
              {lp < 1 && i === Math.floor(n) ? <span style={{ display: "inline-block", width: 16, height: 34, marginLeft: 4, background: "#D97757", verticalAlign: -4, borderRadius: 2 }} /> : null}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}

/** A plataforma ganha forma (446–488). */
export function BuildPreview() {
  const f = useCurrentFrame();
  if (f < 444 || f > 492) return null;
  const inP = progress(f, 446, 466, ease.out);
  const out = progress(f, 478, 490, ease.inOut);
  const style: CSSProperties = f < 478 ? focusIn(inP, { blur: 24, y: 140, scale: 0.9 }) : focusOut(out, { blur: 22, scale: 1.08, y: -40 });
  return (
    <AbsoluteFill style={{ fontFamily: SANS }}>
      <div className="si-film" style={{ position: "absolute", left: 60, right: 60, top: 560, fontSize: 30, transform: `rotate(${mix(-2.5, 0, inP).toFixed(3)}deg)`, ...style }}>
        <div className="si-app si-theme-light" style={{ display: "block", background: "transparent", fontSize: 30, height: "auto", overflow: "visible" }}>
          <DashboardPreview
            reveal={{
              rail: progress(f, 448, 460, ease.out),
              top: progress(f, 450, 462, ease.out),
              kpis: progress(f, 452, 468, ease.linear),
              chart: progress(f, 455, 474, ease.inOut),
              projects: progress(f, 458, 476, ease.inOut),
              tasks: progress(f, 462, 476, ease.linear),
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
}

const WORDS = ["horas", "minutos", "segundos"];
const SWAP = [496, 516, 536];

/** Tipografia cinética: "Crie plataformas em horas → minutos → segundos" (482–572). */
export function Kinetic() {
  const f = useCurrentFrame();
  if (f < 480 || f > 574) return null;
  const PX = 140;
  const line1 = "Crie plataformas";
  const typedN = Math.round(ease.out(clamp((f - 484) / 12)) * line1.length);
  const blockVisible = f >= 482 && f < 498;
  const em = progress(f, 494, 504, ease.out);
  const out = progress(f, 558, 572, ease.inOut);
  const cam = progress(f, 482, 572, ease.camera);

  const word = (i: number): ReactNode => {
    const start = SWAP[i], end = SWAP[i + 1] ?? 9999;
    if (f < start - 1 || f > end + 10) return null;
    const pin = progress(f, start, start + 10, ease.out);
    const pout = progress(f, end, end + 9, ease.inOut);
    const st: CSSProperties = f < end ? focusIn(pin, { blur: 24, y: -90, scale: 1 }) : focusOut(pout, { blur: 24, y: 90 });
    return (
      <span key={i} style={{ position: "absolute", left: 0, top: 0, color: "#D97757", whiteSpace: "nowrap", ...st }}>
        {WORDS[i]}
      </span>
    );
  };

  const emW = textWidth("em ", PX, 700, -0.03);
  return (
    <AbsoluteFill style={{ fontFamily: SANS, ...focusOut(out, { blur: 28, y: -30, scale: 1.04 }) }}>
      <div
        style={{
          position: "absolute",
          left: 92,
          top: 700,
          fontSize: PX,
          fontWeight: 700,
          letterSpacing: "-0.03em",
          lineHeight: 1.04,
          color: "#141413",
          transform: `translate(${mix(0, -26, cam).toFixed(2)}px, ${mix(0, -20, cam).toFixed(2)}px) scale(${mix(1, 1.06, cam).toFixed(4)})`,
          transformOrigin: "0 50%",
        }}
      >
        {["Crie", "plataformas"].map((w, li) => {
          const offset = li === 0 ? 0 : 5;
          const last = li === 1;
          return (
            <div key={w} style={{ whiteSpace: "nowrap", position: "relative", minHeight: "1.04em" }}>
              {Array.from(w).map((ch, i) =>
                offset + i < typedN ? (
                  <span key={i} style={{ display: "inline-block", ...focusIn(clamp((f - 484 - ((offset + i) / line1.length) * 12) / 3 + 0.4), { blur: 12, y: 0 }) }}>{ch}</span>
                ) : null,
              )}
              {blockVisible && ((last && typedN > 5) || (!last && typedN <= 5)) && (
                <span style={{ display: "inline-block", width: "0.46em", height: "0.7em", marginLeft: "0.06em", background: "#D97757", borderRadius: 8, verticalAlign: "-0.04em" }} />
              )}
            </div>
          );
        })}
        <div style={{ position: "relative", height: "1.1em", whiteSpace: "nowrap" }}>
          <span style={{ display: "inline-block", ...focusIn(em, { blur: 14, x: -30, y: 0 }) }}>em&nbsp;</span>
          <span style={{ position: "absolute", left: emW, top: 0 }}>{WORDS.map((_, i) => word(i))}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
}

/** Assinatura: Selo entra girando, o nome sai de trás dele, a frase entra pelo foco; fecha em Dark (566–660). */
export function SignatureV2() {
  const f = useCurrentFrame();
  if (f < 564) return null;
  const S = 150, PX = 74, GAP = 26, CX = 540, CY = 900;
  const W = textWidth("Syntropic Studio", PX, 700, -0.02);
  const total = S + GAP + W;
  const seloIn = progress(f, 566, 592, bezier(0.2, 0.9, 0.25, 1));
  const lockP = bezier(0.65, 0, 0.2, 1)(clamp((f - 584) / 22));
  const seloX = mix(CX, CX - total / 2 + S / 2, lockP);
  const textLeft = CX - total / 2 + S + GAP;
  const textX = mix(seloX - W - GAP, textLeft, lockP);
  const dp = bezier(0.65, 0, 0.2, 1)(clamp((f - 583.5) / 22)) - bezier(0.65, 0, 0.2, 1)(clamp((f - 584.5) / 22));
  const tBlur = motionBlur(dp * (W + GAP + S / 2), 0.3, 16);
  const tag = progress(f, 604, 622, ease.out);
  const black = progress(f, 638, 659, ease.inOut);
  const breathe = 1 + drift(f, 90, 0.006);

  return (
    <AbsoluteFill style={{ fontFamily: SANS }}>
      <div style={{ position: "absolute", left: seloX, top: 0, right: 0, bottom: 0, overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            left: textX - seloX,
            top: CY - PX * 0.62,
            fontSize: PX,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.2,
            color: "#141413",
            whiteSpace: "nowrap",
            opacity: clamp(lockP * 3),
            filter: tBlur > 0.1 ? `blur(${tBlur.toFixed(2)}px)` : undefined,
          }}
        >
          Syntropic Studio
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: seloX - S / 2,
          top: CY - S / 2,
          transform: `rotate(${mix(-260, 0, seloIn).toFixed(2)}deg) scale(${(mix(0.4, 1, seloIn) * breathe).toFixed(4)})`,
          opacity: clamp(seloIn * 2.5),
          filter: seloIn < 0.98 ? `blur(${((1 - seloIn) * 16).toFixed(2)}px)` : undefined,
        }}
      >
        <Selo color="clay" size={S} />
      </div>
      <p
        style={{
          position: "absolute",
          left: 120,
          right: 120,
          top: CY + 130,
          margin: 0,
          textAlign: "center",
          fontSize: 36,
          fontWeight: 500,
          lineHeight: 1.35,
          color: "#6E6C66",
          ...focusIn(tag, { blur: 14, y: 24 }),
        }}
      >
        {SIGNATURE.tagline}
      </p>
      <AbsoluteFill style={{ background: "#141413", opacity: black }} />
    </AbsoluteFill>
  );
}
