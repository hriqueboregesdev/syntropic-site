import { AbsoluteFill, useCurrentFrame } from "remotion";
import { bezier, clamp, ease, mix, progress } from "../../../src/components/intelligence/animations/motion";
import { drift, focusOut, motionBlur } from "./fx";
import { LiveSelo } from "./LiveSelo";
import { textWidth } from "./measure";

/**
 * Abertura (000–096), na linguagem da referência:
 * o Selo sobe girando da borda inferior, desacelera e assenta; desliza para a esquerda
 * enquanto o nome sai de trás dele; um bloco Clay percorre as letras; tudo se dissolve pelo foco.
 */
const NAME = "Syntropic";
const PX = 132;
const S = 196; // altura do Selo
const GAP = 34;
const CX = 540, CY = 930;

const flyEase = bezier(0.12, 0.9, 0.2, 1);
const seloY = (f: number) => mix(1180, 0, flyEase(clamp(f / 40)));

export function LogoIntro() {
  const f = useCurrentFrame();
  if (f > 100) return null;

  const W = textWidth(NAME, PX, 700, -0.02);
  const total = S + GAP + W;
  const seloFinalX = CX - total / 2 + S / 2;
  const textLeft = CX - total / 2 + S + GAP;

  // subida com giro
  const y = seloY(f);
  const rot = mix(-190, 0, ease.out(clamp(f / 46))) + drift(f, 70, 5);
  const live = mix(1.15, 0.7, progress(f, 36, 70, ease.inOut));
  const pop = f < 30 ? mix(0.72, 1.1, ease.out(f / 30)) : mix(1.1, 1, ease.inOut(clamp((f - 30) / 18)));
  const vBlur = motionBlur(seloY(f + 0.5) - seloY(f - 0.5), 0.22, 22);

  // nome saindo de trás do Selo
  const lockEase = bezier(0.65, 0, 0.2, 1);
  const p = lockEase(clamp((f - 44) / 26));
  const seloX = mix(CX, seloFinalX, p);
  const textX = mix(seloX - W - GAP, textLeft, p);
  const dp = lockEase(clamp((f - 43.5) / 26)) - lockEase(clamp((f - 44.5) / 26));
  const textBlur = motionBlur(dp * (W + GAP + S / 2), 0.3, 18);

  // bloco Clay percorrendo as letras (072–086)
  const letters = Array.from(NAME);
  const blockAt = f >= 70 && f < 86 ? (f < 74 ? letters.length : f < 79 ? 3 : 5) : -1;
  const prefix = (i: number) => textWidth(letters.slice(0, i).join(""), PX, 700, -0.02);
  const blockX = blockAt >= 0 ? prefix(blockAt) + (blockAt === letters.length ? 10 : 0) : 0;
  const blockW = blockAt >= 0 && blockAt < letters.length ? prefix(blockAt + 1) - prefix(blockAt) : PX * 0.42;

  const exit = progress(f, 84, 98, ease.inOut);

  return (
    <AbsoluteFill style={{ fontFamily: "'Syntropic Sans', sans-serif", ...focusOut(exit, { blur: 30, y: 26, scale: 0.94 }) }}>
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
          {letters.map((ch, i) => (
            <span key={i} style={{ opacity: i === blockAt ? 0 : 1 }}>{ch}</span>
          ))}
          {blockAt >= 0 && (
            <span
              style={{
                position: "absolute",
                left: blockX,
                top: "0.24em",
                width: blockW,
                height: "0.74em",
                background: "#D97757",
                borderRadius: 6,
              }}
            />
          )}
        </div>
      </div>
      {/* Selo vivo: a borda ondula como os raios do símbolo da referência; o S não muda */}
      <div
        style={{
          position: "absolute",
          left: seloX - S / 2,
          top: CY - S / 2 + y,
          width: S,
          height: S,
          transform: `rotate(${(rot - 28 * p).toFixed(2)}deg) scale(${(pop * (1 + drift(f, 46, 0.025))).toFixed(4)})`,
          filter: vBlur > 0.1 ? `blur(${vBlur.toFixed(2)}px)` : undefined,
        }}
      >
        <LiveSelo size={S} t={f} amp={live} />
      </div>
    </AbsoluteFill>
  );
}
