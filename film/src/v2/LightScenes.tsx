import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { bezier, clamp, ease, mix, progress } from "../../../src/components/intelligence/animations/motion";
import { Selo } from "../../../src/components/intelligence/brand/selo";
import { SIGNATURE } from "../../../src/components/intelligence/content";
import { LightBackground } from "./Background";
import { drift, focusIn, focusOut, motionBlur } from "./fx";
import { LiveSelo } from "./LiveSelo";
import { textWidth } from "./measure";
import { SITE_CODE } from "./siteCode";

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
  const out = progress(f, 364, 376, ease.inOut);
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
        <div style={{ transform: `rotate(${(f * 1.6).toFixed(2)}deg)` }}>
          <LiveSelo size={96} t={f * 1.4} amp={1.2} />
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

type Kind = "k" | "s" | "f" | "t" | "p" | "c";
const COLORS: Record<Kind, string> = { k: "#A5462B", s: "#56673F", f: "#3F6E9C", t: "#141413", p: "#6E6C66", c: "#9A988F" };
const KEYWORDS = new Set(["import", "from", "export", "default", "function", "return", "const"]);

/** Realce simples, feito a partir do próprio código real (sem reescrever o texto). */
function tokenize(line: string): [string, Kind][] {
  const out: [string, Kind][] = [];
  const re = /(\/\/.*$)|("[^"]*")|(<\/?[A-Za-z][\w.]*)|([A-Za-z_]\w*)(?==)|([A-Za-z_]\w*)|(\s+|[^\sA-Za-z_"<]+|<)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    if (m[1]) out.push([m[1], "c"]);
    else if (m[2]) out.push([m[2], "s"]);
    else if (m[3]) out.push([m[3], "f"]);
    else if (m[4]) out.push([m[4], "t"]);
    else if (m[5]) out.push([m[5], KEYWORDS.has(m[5]) ? "k" : m[5] === "Home" || m[5] === "map" ? "f" : "t"]);
    else out.push([m[0], "p"]);
  }
  return out;
}
const LINES = SITE_CODE.split("\n").map(tokenize);

/** Código real do site sendo escrito, linha a linha, com a câmera rolando junto (375–486). */
export function CodeStream() {
  const f = useCurrentFrame();
  if (f < 364 || f > 488) return null;
  const START = 375, STEP = 2.6, LH = 70, TOP = 380;
  const n = (f - START) / STEP;
  const scroll = Math.max(0, TOP + n * LH - 1560);
  const out = progress(f, 474, 486, ease.inOut);
  const push = mix(1, 1.08, progress(f, 366, 486, ease.camera));

  return (
    <AbsoluteFill style={{ fontFamily: SANS, ...focusOut(out, { blur: 24, scale: 1.05, y: -30 }) }}>
      <div style={{ position: "absolute", inset: 0, maskImage: "linear-gradient(to bottom, transparent 6%, black 17%, black 88%, transparent 98%)", WebkitMaskImage: "linear-gradient(to bottom, transparent 6%, black 17%, black 88%, transparent 98%)" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${push.toFixed(4)}) translateY(${(-scroll).toFixed(2)}px)`,
          transformOrigin: "50% 40%",
        }}
      >
        <div style={{ position: "absolute", left: 64, top: 270, display: "flex", alignItems: "center", gap: 16, opacity: progress(f, 382, 394, ease.inOut) }}>
          <Selo color="clay" size={64} />
          <span style={{ fontSize: 44, fontWeight: 600, color: "#6E6C66" }}>Escrevendo o site</span>
        </div>
        {LINES.map((line, i) => {
          const lp = clamp((f - START - i * STEP) / 7);
          if (lp <= 0) return null;
          const total = line.reduce((acc, [t]) => acc + t.length, 0);
          let left = Math.round(ease.out(clamp((f - START - i * STEP) / 9)) * total);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 64,
                top: TOP + i * LH,
                fontSize: 35,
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
      </div>
    </AbsoluteFill>
  );
}

const WORDS = ["horas", "minutos", "segundos"];
const SWAP = [502, 522, 542];

/** Tipografia cinética, como na referência: "Crie sites em horas → minutos → segundos" (484–578). */
export function Kinetic() {
  const f = useCurrentFrame();
  if (f < 482 || f > 580) return null;
  const PX = 146;
  const line1 = "Crie sites";
  const PER = 12 / line1.length;
  const typedN = Math.min(line1.length, Math.floor(Math.max(0, f - 486) / PER) + (f >= 486 ? 1 : 0));
  const em = progress(f, 498, 508, ease.out);
  const out = progress(f, 564, 578, ease.inOut);
  const cam = progress(f, 484, 578, ease.camera);

  // cada palavra entra e sai letra a letra, com desfoque (mais suave e viva)
  const word = (i: number): ReactNode => {
    const start = SWAP[i], end = SWAP[i + 1] ?? 9999;
    if (f < start - 1 || f > end + 16) return null;
    const letters = Array.from(WORDS[i]);
    return (
      <span key={i} style={{ position: "absolute", left: 0, top: 0, color: "#D97757", whiteSpace: "nowrap" }}>
        {letters.map((ch, j) => {
          const pin = progress(f, start + j * 1.1, start + j * 1.1 + 12, ease.out);
          const pout = progress(f, end + j * 0.8, end + j * 0.8 + 10, ease.inOut);
          const st: CSSProperties = f < end ? focusIn(pin, { blur: 18, y: -70, scale: 1 }) : focusOut(pout, { blur: 18, y: 70 });
          return <span key={j} style={{ display: "inline-block", ...st }}>{ch}</span>;
        })}
      </span>
    );
  };

  const emW = textWidth("em ", PX, 700, -0.03);
  return (
    <AbsoluteFill style={{ fontFamily: SANS, ...focusOut(out, { blur: 28, y: -30, scale: 1.04 }) }}>
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 640,
          fontSize: PX,
          fontWeight: 700,
          letterSpacing: "-0.03em",
          lineHeight: 1.04,
          color: "#141413",
          transform: `translate(${mix(0, -24, cam).toFixed(2)}px, ${mix(0, -16, cam).toFixed(2)}px) scale(${mix(1, 1.06, cam).toFixed(4)})`,
          transformOrigin: "0 50%",
        }}
      >
        {[["Crie", 0], ["sites", 5]].map(([w, offset]) => (
          <div key={w as string} style={{ whiteSpace: "nowrap", minHeight: "1.04em" }}>
            {Array.from(w as string).map((ch, k) => {
              const i = (offset as number) + k;
              return i < typedN ? (
                <span key={k} style={{ display: "inline-block", ...focusIn(clamp((f - 486 - i * PER) / 3 + 0.25), { blur: 14, y: 24 }) }}>{ch}</span>
              ) : null;
            })}
          </div>
        ))}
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
  if (f < 578) return null;
  const S = 150, PX = 74, GAP = 26, CX = 540, CY = 900;
  const W = textWidth("Syntropic Studio", PX, 700, -0.02);
  const total = S + GAP + W;
  const seloIn = progress(f, 580, 606, bezier(0.2, 0.9, 0.25, 1));
  const lockP = bezier(0.65, 0, 0.2, 1)(clamp((f - 598) / 22));
  const seloX = mix(CX, CX - total / 2 + S / 2, lockP);
  const textLeft = CX - total / 2 + S + GAP;
  const textX = mix(seloX - W - GAP, textLeft, lockP);
  const dp = bezier(0.65, 0, 0.2, 1)(clamp((f - 597.5) / 22)) - bezier(0.65, 0, 0.2, 1)(clamp((f - 598.5) / 22));
  const tBlur = motionBlur(dp * (W + GAP + S / 2), 0.3, 16);
  const tag = progress(f, 618, 636, ease.out);
  const black = progress(f, 648, 659, ease.inOut);
  const breathe = 1 + drift(f, 90, 0.01);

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
          transform: `translateY(${mix(220, 0, seloIn).toFixed(2)}px) rotate(${mix(-70, 0, seloIn).toFixed(2)}deg) scale(${(mix(0.7, 1, seloIn) * breathe).toFixed(4)})`,
          opacity: clamp(seloIn * 2.5),
          filter: seloIn < 0.98 ? `blur(${((1 - seloIn) * 16).toFixed(2)}px)` : undefined,
        }}
      >
        {/* vivo enquanto entra; em repouso volta a ser exatamente o vetor oficial */}
        <LiveSelo size={S} t={f} amp={mix(1, 0.5, progress(f, 606, 630, ease.inOut)) * (1 - progress(f, 646, 658, ease.inOut))} />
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
