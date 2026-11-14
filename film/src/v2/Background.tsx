import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ease, mix, progress } from "../../../src/components/intelligence/animations/motion";
import { drift } from "./fx";

/**
 * Fundo vivo das partes escuras: Dark com grandes luzes Clay que derivam o tempo todo
 * e uma grade de pontos discreta. Nunca fica parado.
 */
export function DarkBackground({ boost = 0 }: { boost?: number }) {
  const f = useCurrentFrame();
  if (f > 322) return null;

  // luz principal: nasce no canto superior direito e percorre a borda
  const g1x = 78 + drift(f, 210, 10) + mix(10, 0, progress(f, 0, 60, ease.out));
  const g1y = 6 + drift(f, 170, 7, 1.2) + mix(-12, 0, progress(f, 0, 60, ease.out));
  const g1 = mix(0, 1, progress(f, 0, 30, ease.inOut));
  // luz inferior esquerda
  const g2x = 12 + drift(f, 240, 8, 2);
  const g2y = 96 + drift(f, 190, 5, 0.4);
  const g2 = mix(0.25, 0.9, progress(f, 60, 140, ease.inOut));
  const dots = progress(f, 40, 80, ease.inOut) * (1 - progress(f, 150, 190, ease.inOut)) * 0.55;

  return (
    <AbsoluteFill style={{ background: "#141413", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          opacity: g1,
          background: `radial-gradient(62% 40% at ${g1x}% ${g1y}%, rgba(217,119,87,0.95) 0%, rgba(217,119,87,0.42) 32%, rgba(165,70,43,0.12) 60%, rgba(20,20,19,0) 78%)`,
        }}
      />
      <AbsoluteFill
        style={{
          opacity: g2 * (0.85 + boost * 0.4),
          background: `radial-gradient(70% 34% at ${g2x}% ${g2y}%, rgba(217,119,87,0.78) 0%, rgba(165,70,43,0.3) 40%, rgba(20,20,19,0) 75%)`,
        }}
      />
      <AbsoluteFill
        style={{
          opacity: dots,
          backgroundImage: "radial-gradient(rgba(250,249,245,0.16) 1.6px, transparent 1.8px)",
          backgroundSize: "34px 34px",
          backgroundPosition: `${(f * 0.25).toFixed(2)}px ${(f * -0.4).toFixed(2)}px`,
          maskImage: "radial-gradient(60% 45% at 50% 50%, black 0%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(60% 45% at 50% 50%, black 0%, transparent 100%)",
        }}
      />
      {/* vinheta para profundidade */}
      <AbsoluteFill style={{ background: "radial-gradient(120% 80% at 50% 50%, rgba(20,20,19,0) 55%, rgba(10,10,9,0.65) 100%)" }} />
    </AbsoluteFill>
  );
}

/** Fundo claro: Ivory com luz Clay suave no canto inferior esquerdo, também em deriva. */
export function LightBackground() {
  const f = useCurrentFrame();
  const x = 4 + drift(f, 200, 6);
  const y = 92 + drift(f, 160, 5, 1);
  const right = progress(f, 470, 560, ease.inOut);
  return (
    <AbsoluteFill style={{ background: "#FAF9F5", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(58% 34% at ${x}% ${y}%, rgba(217,119,87,0.55) 0%, rgba(217,119,87,0.22) 38%, rgba(250,249,245,0) 72%)`,
        }}
      />
      <AbsoluteFill
        style={{
          opacity: 0.35 + right * 0.4,
          background: `radial-gradient(50% 30% at ${92 + drift(f, 230, 5)}% ${8 + drift(f, 180, 4)}%, rgba(232,166,143,0.6) 0%, rgba(250,249,245,0) 70%)`,
        }}
      />
    </AbsoluteFill>
  );
}
