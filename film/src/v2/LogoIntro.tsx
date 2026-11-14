import { AbsoluteFill, useCurrentFrame } from "remotion";
import { bezier, clamp, ease, mix, progress } from "../../../src/components/intelligence/animations/motion";
import { Selo } from "../../../src/components/intelligence/brand/selo";
import { focusIn, focusOut, motionBlur } from "./fx";
import { textWidth } from "./measure";

/**
 * Abertura (000–102): o Selo oficial, estático, entra pelo foco no centro; desliza para a esquerda
 * enquanto o nome sai de trás dele; o conjunto se dissolve suavemente na interface.
 * (O Selo só ganha vida entre 10 s e 12 s, no "Pensando".)
 */
const NAME = "Syntropic";
const PX = 132;
const S = 196;
const GAP = 34;
const CX = 540, CY = 930;

export function LogoIntro() {
  const f = useCurrentFrame();
  if (f > 104) return null;

  const W = textWidth(NAME, PX, 700, -0.02);
  const total = S + GAP + W;
  const seloFinalX = CX - total / 2 + S / 2;
  const textLeft = CX - total / 2 + S + GAP;

  // Selo entra pelo foco (sem giro, sem deformação)
  const seloIn = progress(f, 4, 34, bezier(0.2, 0.8, 0.2, 1));

  // nome saindo de trás do Selo
  const lockEase = bezier(0.65, 0, 0.2, 1);
  const p = lockEase(clamp((f - 36) / 30));
  const seloX = mix(CX, seloFinalX, p);
  const textX = mix(seloX - W - GAP, textLeft, p);
  const dp = lockEase(clamp((f - 35.5) / 30)) - lockEase(clamp((f - 36.5) / 30));
  const textBlur = motionBlur(dp * (W + GAP + S / 2), 0.3, 16);

  // leve aproximação contínua e saída suave pelo foco
  const push = mix(1, 1.04, progress(f, 0, 84, ease.camera));
  const exit = progress(f, 78, 102, ease.inOut);

  return (
    <AbsoluteFill style={{ fontFamily: "'Syntropic Sans', sans-serif", ...focusOut(exit, { blur: 34, y: -30, scale: 1.08 }) }}>
     <AbsoluteFill style={{ transform: `scale(${push.toFixed(4)})` }}>
      {/* nome: só aparece à direita do centro do Selo (sai de trás dele) */}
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
            color: "#FAF9F5",
            whiteSpace: "nowrap",
            opacity: clamp(p * 3),
            filter: textBlur > 0.1 ? `blur(${textBlur.toFixed(2)}px)` : undefined,
          }}
        >
          {NAME}
        </div>
      </div>
      <div style={{ position: "absolute", left: seloX - S / 2, top: CY - S / 2, ...focusIn(seloIn, { blur: 26, y: 0, scale: 0.86 }) }}>
        <Selo color="clay" size={S} />
      </div>
     </AbsoluteFill>
    </AbsoluteFill>
  );
}
