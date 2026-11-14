import type { CSSProperties } from "react";
import { SELO_PATH, SELO_TRANSFORM, SELO_VIEWBOX } from "../../../src/components/intelligence/brand/selo-path";

/**
 * Selo vivo: a borda orgânica do Selo oficial ondula e respira, como os raios do símbolo da referência.
 * O S vazado nunca muda. Com amp = 0 o desenho é exatamente o vetor oficial (estado de repouso).
 */
const [OUTER, ...INNER] = SELO_PATH.split(" Z ").map((p, i, all) => (i < all.length - 1 ? `${p} Z` : p));
const POINTS = Array.from(OUTER.matchAll(/([\d.]+) ([\d.]+)/g)).map((m) => [Number(m[1]), Number(m[2])] as const);
const CX = 100, CY = 100;
const POLAR = POINTS.map(([x, y]) => ({ a: Math.atan2(y - CY, x - CX), r: Math.hypot(x - CX, y - CY) }));
const FILL = { clay: "#D97757", ivory: "#FAF9F5", dark: "#141413" } as const;

function outerPath(t: number, amp: number) {
  if (amp <= 0.0005) return OUTER;
  let d = "";
  POLAR.forEach(({ a, r }, i) => {
    const dr =
      amp *
      (3.4 * Math.sin(6 * a - t * 0.23) +
        2.1 * Math.sin(11 * a + t * 0.31 + 1.3) +
        1.4 * Math.sin(3 * a - t * 0.12 + 0.6) +
        0.9 * Math.sin(17 * a + t * 0.47));
    const rr = r + dr;
    d += `${i === 0 ? "M" : "L"}${(CX + Math.cos(a) * rr).toFixed(2)} ${(CY + Math.sin(a) * rr).toFixed(2)} `;
  });
  return `${d}Z`;
}

type LiveSeloProps = {
  size: number;
  /** quadro atual (move as ondas) */
  t: number;
  /** intensidade da ondulação: 0 = vetor oficial exato, 1 = bem vivo */
  amp: number;
  color?: keyof typeof FILL;
  style?: CSSProperties;
};

export function LiveSelo({ size, t, amp, color = "clay", style }: LiveSeloProps) {
  const d = `${outerPath(t, amp)} ${INNER.join(" ")}`;
  return (
    <svg viewBox={SELO_VIEWBOX} width={(size * 161.17) / 160.42} height={size} style={{ display: "block", overflow: "visible", ...style }} aria-hidden>
      <g transform={SELO_TRANSFORM}>
        <path fillRule="evenodd" d={d} fill={FILL[color]} />
      </g>
    </svg>
  );
}
