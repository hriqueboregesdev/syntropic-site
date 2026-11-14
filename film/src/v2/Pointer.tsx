import { clamp, ease, mix } from "../../../src/components/intelligence/animations/motion";

/**
 * Ponteiro do filme: seta fina em Ivory com contorno Dark, sombra suave e anel de clique discreto.
 * Desenhado no espaço da tela (tamanho constante, mesmo com a câmera aproximada).
 */
export type PointerKey = { f: number; x: number; y: number };

/** Trajeto em arco suave entre pontos (como uma mão de verdade), com velocidade contínua. */
export function pointerAt(f: number, keys: PointerKey[]) {
  if (f <= keys[0].f) return { x: keys[0].x, y: keys[0].y };
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (f <= b.f) {
      const u = ease.inOut(clamp((f - a.f) / (b.f - a.f)));
      const dx = b.x - a.x, dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const bow = Math.sin(u * Math.PI) * Math.min(90, len * 0.12); // leve curvatura
      return { x: mix(a.x, b.x, u) + (-dy / len) * bow, y: mix(a.y, b.y, u) + (dx / len) * bow };
    }
  }
  const l = keys[keys.length - 1];
  return { x: l.x, y: l.y };
}

/** Pressão do clique (0–1) em torno de cada instante de clique. */
export const pressAt = (f: number, clicks: number[]) =>
  Math.max(0, ...clicks.map((c) => (f >= c - 2 && f < c + 6 ? Math.sin(((f - c + 2) / 8) * Math.PI) : 0)));

export function Pointer({ x, y, opacity, press, clicks, f, size = 62 }: { x: number; y: number; opacity: number; press: number; clicks: { f: number; x: number; y: number }[]; f: number; size?: number }) {
  if (opacity <= 0.001) return null;
  return (
    <>
      {clicks.map((c) => {
        const p = (f - c.f) / 16;
        if (p <= 0 || p >= 1) return null;
        const r = mix(10, 54, ease.out(p));
        return (
          <div
            key={c.f}
            style={{
              position: "absolute",
              left: c.x - r,
              top: c.y - r,
              width: r * 2,
              height: r * 2,
              borderRadius: "50%",
              border: `2px solid rgba(250,249,245,${(0.7 * (1 - p)).toFixed(3)})`,
              boxShadow: `0 0 24px rgba(217,119,87,${(0.45 * (1 - p)).toFixed(3)})`,
            }}
          />
        );
      })}
      <svg
        viewBox="0 0 24 30"
        style={{
          position: "absolute",
          left: x - 3,
          top: y - 2,
          width: size * 0.8,
          height: size,
          opacity,
          transformOrigin: "3px 2px",
          transform: `scale(${(1 - 0.14 * press).toFixed(4)})`,
          filter: "drop-shadow(0 10px 16px rgba(0,0,0,0.45)) drop-shadow(0 2px 3px rgba(0,0,0,0.35))",
        }}
        aria-hidden
      >
        <path
          d="M3.2 2.2 L3.2 23.4 Q3.2 24.6 4.2 23.9 L9.1 19.6 L12.6 27.2 Q13 28 13.8 27.7 L16.3 26.6 Q17.1 26.2 16.7 25.4 L13.3 18 L19.8 17.6 Q21 17.5 20.1 16.6 Z"
          fill="#FAF9F5"
          stroke="#141413"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </svg>
    </>
  );
}
