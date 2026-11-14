import type { CSSProperties } from "react";
import { ease, mix } from "../../../src/components/intelligence/animations/motion";

/** Trajeto do ponteiro: pontos (quadro, x, y) no espaço do mundo, com curva suave entre eles. */
export type CursorKey = { f: number; x: number; y: number };

export function cursorAt(frame: number, keys: CursorKey[]) {
  if (frame <= keys[0].f) return { x: keys[0].x, y: keys[0].y };
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (frame <= b.f) {
      const p = ease.inOut((frame - a.f) / (b.f - a.f));
      return { x: mix(a.x, b.x, p), y: mix(a.y, b.y, p) };
    }
  }
  const last = keys[keys.length - 1];
  return { x: last.x, y: last.y };
}

/** Ponteiro do sistema desenhado em vetor (Ivory com contorno Dark), com estado de clique. */
export function Cursor({ x, y, opacity = 1, pressed = 0, size = 46 }: { x: number; y: number; opacity?: number; pressed?: number; size?: number }) {
  const style: CSSProperties = {
    position: "absolute",
    left: x,
    top: y,
    width: size,
    height: size * 1.3,
    opacity,
    transformOrigin: "4px 4px",
    transform: `scale(${(1 - 0.12 * pressed).toFixed(4)})`,
    filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.35))",
    pointerEvents: "none",
    zIndex: 100,
  };
  return (
    <svg viewBox="0 0 20 26" style={style} aria-hidden>
      <path d="M2 1.6v20.6l5.3-5.1 3.3 7.4 3.4-1.5-3.2-7.3h7.3L2 1.6Z" fill="#FAF9F5" stroke="#141413" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

/** Pulso circular de clique (Clay, discreto). */
export function ClickRing({ x, y, p }: { x: number; y: number; p: number }) {
  if (p <= 0 || p >= 1) return null;
  const r = mix(10, 46, ease.out(p));
  return (
    <div
      style={{
        position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%",
        border: "3px solid rgba(217,119,87,0.75)", opacity: 1 - p, pointerEvents: "none", zIndex: 99,
      }}
    />
  );
}
